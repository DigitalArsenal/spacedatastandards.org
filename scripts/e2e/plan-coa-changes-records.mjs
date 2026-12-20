#!/usr/bin/env node
// E2E for courses of action kept with the plan and a reversible desired effect (package 1.361.0):
// DigitalArsenal/spacedatanetwork-stack#3317 ($PLN) and #3326 ($CTE).
//   a. the IDL against 1.360.0: every released slot of $PLN and $CTE is unchanged and in place; PLNVariant.CHANGES,
//      PLN.DECISION_POINTS and CTE.DESIRED_EFFECT_REVERSIBILITY are appended, last; plnChangeKind and cteEffectReversibility
//      are new enums with exactly these values; every other table and enum of both is as released; no enum shadows a field;
//   b. a plan with its own decision points and two courses of action, each with a change list (one on a branch $SCN, one
//      without), three candidate entries (reversible, irreversible, not stated) and populated records are byte-equal after
//      JS -> C++ -> Go -> JS; copies that drop a field are caught;
//   c. each course of action's set for each task, read back from every leg, is the set the writer stated: the changes apply
//      in order, to the task named or to every task; a variant with neither a branch scenario nor changes is refused;
//   d. flatc JSON keys are the IDL's UPPER_SNAKE names and JSON -> binary gives back each record;
//   e. the 1.360.0 bindings read the new bytes with every field they know unchanged;
//   f. fbjson defines every appended field.
// Values are wire-test values for a notional exercise plan, not computed or measured figures.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { FlatcRunner } from 'flatc-wasm';
import { allArms, closure, cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const PRIOR = 'c336a4917c'; // 1.360.0, the last release before these additions
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-plan-coa-3317-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const T = (C, o) => Object.assign(new C(), o);
const plain = (o) => JSON.parse(JSON.stringify(o, (k, v) => (typeof v === 'bigint' ? Number(v) : typeof v === 'number' && Number.isNaN(v) ? 'NaN' : v)));
const camel = (s) => s.toLowerCase().replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
const cidOf = (bytes) => {
  const id = Buffer.concat([Buffer.from([0x01, 0x55, 0x12, 0x20]), crypto.createHash('sha256').update(bytes).digest()]);
  const alphabet = 'abcdefghijklmnopqrstuvwxyz234567';
  let bits = 0, value = 0, out = 'b';
  for (const byte of id) {
    value = (value << 8) | byte; bits += 8;
    while (bits >= 5) { out += alphabet[(value >>> (bits - 5)) & 31]; bits -= 5; }
  }
  return bits > 0 ? out + alphabet[(value << (5 - bits)) & 31] : out;
};
/** Every standard flatc needs to read `code`, transitively through its include lines. */
const needs = (code, seen = new Set()) => {
  for (const m of fs.readFileSync(path.join(schemaRoot, code, 'main.fbs'), 'utf8').matchAll(/^include "\.\.\/(\w+)\/main\.fbs";$/gm)) if (!seen.has(m[1])) { seen.add(m[1]); needs(m[1], seen); }
  return [...seen];
};
/** A table's declared fields as written, deprecated ones included, with type, default and attributes. */
const declared = (file, table) => {
  const body = fs.readFileSync(file, 'utf8').replace(/\/\/[^\n]*/g, '').match(new RegExp(`\\btable\\s+${table}\\s*\\{([^}]*)\\}`))?.[1];
  assert.ok(body, `${file} declares ${table}`);
  return body.split(';').map((f) => f.trim()).filter(Boolean).map((f) => {
    const m = f.match(/^(\w+)\s*:\s*(\[?\w+\]?)\s*(?:=\s*([^()]+?))?\s*(?:\(([^)]*)\))?$/s);
    assert.ok(m, `cannot parse ${table} field "${f}"`);
    return `${m[1]}:${m[2]}=${m[3] ?? ''}(${m[4] ?? ''})`;
  });
};
const APPENDED = {
  PLNTask: ['SET_SIDE:plnSide=UNSPECIFIED()', 'MOP_GAP_THRESHOLD_S:double=nan()'], // stack #3343, #3344; scripts/e2e/plan-side-gaps-records.mjs checks them
  PLNVariant: ['CHANGES:[PLNVariantChange]=()'],
  PLN: ['DECISION_POINTS:[PLNDecisionPoint]=()'],
  CTE: ['DESIRED_EFFECT_REVERSIBILITY:cteEffectReversibility=UNSPECIFIED()'],
};
const NEW_TABLES = { PLN: ['PLNVariantChange'], CTE: [] };
const NEW_ENUMS = {
  plnChangeKind: ['UNSPECIFIED=0', 'ADD_ENTITY=1', 'REMOVE_ENTITY=2', 'ADD_SITE=3', 'REMOVE_SITE=4', 'ADD_LINK=5', 'REMOVE_LINK=6'],
  cteEffectReversibility: ['UNSPECIFIED=0', 'REVERSIBLE=1', 'IRREVERSIBLE=2'],
  plnSide: ['UNSPECIFIED=0', 'FRIENDLY=1', 'ADVERSARY=2', 'NEUTRAL=3'], // stack #3343; plan-side-gaps-records.mjs
};

try {
  // ---- a. The IDL.
  const prior = path.join(tmp, 'prior');
  fs.mkdirSync(prior);
  run('sh', ['-c', `git -C "${root}" archive ${PRIOR} schema lib/js/PLN lib/js/CTE | tar -x -C "${prior}"`]);
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const priorRoot = path.join(prior, 'schema');
  const now = (c) => path.join(schemaRoot, c, 'main.fbs'), was = (c) => path.join(priorRoot, c, 'main.fbs');
  const model = {}, modelWas = {};
  let kept = 0;
  for (const code of ['PLN', 'CTE']) {
    model[code] = parseIdl(schemaRoot, code); modelWas[code] = parseIdl(priorRoot, code);
    assert.equal(model[code].root, code, `${code}: root type`);
    assert.match(fs.readFileSync(now(code), 'utf8'), new RegExp(`^file_identifier "\\$${code}";$`, 'm'), `${code}: file identifier`);
    // The standard's own types; the standards it includes are checked by their own E2Es.
    const ownText = fs.readFileSync(now(code), 'utf8').replace(/\/\/[^\n]*/g, '');
    const own = new Set([...ownText.matchAll(/^\s*(?:table|enum)\s+(\w+)/gm)].map((m) => m[1]));
    for (const [name, t] of modelWas[code].tables) {
      if (!own.has(name)) continue;
      const extra = APPENDED[name];
      if (!extra) { assert.deepEqual(model[code].tables.get(name), t, `${code}: table ${name} as released`); kept += 1; continue; }
      const w = declared(was(code), name), n = declared(now(code), name);
      assert.deepEqual(n.slice(0, w.length), w, `${name}: every 1.360.0 slot unchanged, in place`);
      assert.deepEqual(n.slice(w.length), extra, `${name}: exactly ${extra.join(', ')} appended, last`);
    }
    const added = [...model[code].tables.keys()].filter((n) => own.has(n) && !modelWas[code].tables.has(n));
    assert.deepEqual(added, NEW_TABLES[code], `${code}: new tables`);
    for (const [name, e] of modelWas[code].enums) if (own.has(name)) { assert.deepEqual(model[code].enums.get(name), e, `${code}: enum ${name} as released`); kept += 1; }
    for (const name of [...model[code].enums.keys()].filter((n) => own.has(n) && !modelWas[code].enums.has(n))) {
      assert.deepEqual(model[code].enums.get(name).members.map((m) => `${m.name}=${m.value}`), NEW_ENUMS[name], `${code}: new enum ${name}, exactly these values`);
    }
    for (const [table, t] of model[code].tables) {
      const fields = new Set(t.fields.map((f) => camel(f.name)));
      for (const e of model[code].enums.keys()) assert.ok(!fields.has(e) && !fields.has(e.toLowerCase()), `enum ${e} cannot shadow a field of ${table}`);
      for (const f of t.fields) assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `${table}.${f.name}: UPPER_SNAKE_CASE`);
    }
  }
  assert.ok(model.PLN.enums.has('plnChangeKind') && model.CTE.enums.has('cteEffectReversibility'), 'both new enums are declared');

  // ---- b. Round trip JS -> C++ -> Go -> JS.
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const lib = { PLN: await import(pathToFileURL(path.join(root, 'lib/js/PLN/main.js'))), CTE: await import(pathToFileURL(path.join(root, 'lib/js/CTE/main.js'))) };
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsplancoa\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
  let leg = 0;
  const encode = (o, code) => { const b = new fb.Builder(4096); lib[code][code][`finish${code}Buffer`](b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
  const decode = (bytes, code) => lib[code][code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(bytes))).unpack();
  const wire = (code, messages, { cppDrop = null, goDrop = null } = {}) => {
    const tag = `${code}${leg++}`;
    const dir = path.join(tmp, tag); fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, l) => path.join(dir, `${name}.${l}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(o, code));
    const tables = [...new Set([code, ...closure(model[code], code, { arms: allArms })])];
    let cppSource = cppCopySource({ model: model[code], root: code, include: `${code}/main_generated.h`, populated: tables });
    let goSource = goCopySource({ model: model[code], root: code, pkg: code, populated: tables });
    if (cppDrop) { assert.ok(cppSource.includes(cppDrop), `the C++ control applies: ${cppDrop}`); cppSource = cppSource.replace(cppDrop, ''); }
    if (goDrop) { assert.ok(goSource.includes(goDrop), `the Go control applies: ${goDrop}`); goSource = goSource.replace(goDrop, ''); }
    run('tar', ['-xzf', path.join(root, `dist/${code}/${code}.cpp.tar.gz`), '-C', path.join(dir, 'cpp')]);
    fs.writeFileSync(path.join(dir, 'copy.cpp'), cppSource);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);
    const goDir = path.join(tmp, `go${tag}`);
    run('cp', ['-R', path.join(root, 'lib/go', code), goDir]); run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goSource);
    fs.mkdirSync(path.join(tmp, `run${tag}`));
    fs.writeFileSync(path.join(tmp, `run${tag}/main.go`), `package main\nimport (\n "os"\n p "sdsplancoa/go${tag}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
    run('go', ['run', '-mod=mod', `./run${tag}`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);
    const back = {};
    for (const [name, o] of messages) {
      const js = fs.readFileSync(file(name, 'js'));
      const first = decode(js, code);
      assert.deepStrictEqual(first, o, `${code} ${name}: JS changed a field`);
      back[name] = { js, first, cpp: decode(fs.readFileSync(file(name, 'cpp')), code), go: decode(fs.readFileSync(file(name, 'go')), code) };
      if (!cppDrop && !goDrop) for (const l of ['cpp', 'go']) {
        assert.deepStrictEqual(back[name][l], first, `${code} ${name}: ${l} changed a field`);
        assert.equal(Buffer.compare(encode(back[name][l], code), js), 0, `${code} ${name}: the ${l} leg re-encodes to the JS bytes`);
      }
    }
    return back;
  };
  // Every table and field populated. GJNGeometry nests itself (GEOMETRIES), so it is built one level deep by hand.
  const populated = {};
  for (const code of ['PLN', 'CTE']) {
    const cut = { ...model[code], tables: new Map(model[code].tables) };
    if (cut.tables.has('GJNGeometry')) {
      const g = cut.tables.get('GJNGeometry');
      cut.tables.set('GJNGeometry', { ...g, fields: g.fields.filter((f) => f.name !== 'GEOMETRIES') });
    }
    const visited = new Set();
    const seed = { n: 1 };
    populated[code] = populate(cut, lib[code], code, visited, seed);
    if (code === 'PLN') for (const task of populated[code].TASKS) task.AREA.GEOMETRIES = [populate(cut, lib.PLN, 'GJNGeometry', visited, seed)];
    assert.deepEqual([...visited].sort(), closure(model[code], code).sort(), `${code}: every table and field populated`);
  }

  // A notional exercise plan: one SATCOM task over three satellites and a PNT task over one group. COA B adds a satellite to the
  // SATCOM task, takes one out and adds a site, on the plan's scenario; COA C adds a planned satellite (no catalog number yet) to
  // every task and drops a link, on its own branch $SCN.
  const P = lib.PLN, K = P.plnChangeKind;
  const change = (o) => T(P.PLNVariantChangeT, o);
  const point = (o) => T(P.PLNDecisionPointT, o);
  const siteCid = cidOf(Buffer.from('notional $SIT site-north rev 1')), ommCid = cidOf(Buffer.from('notional $OMM planned-sat-1 rev 1'));
  const plan = T(P.PLNT, {
    ID: 'plan-notional-1', NAME: 'NOTIONAL EXERCISE PLAN', OBJECTIVE: 'Provide uninterrupted notional SATCOM', START_TIME: '2026-12-21T00:00:00Z', STOP_TIME: '2026-12-24T00:00:00Z',
    SCENARIO_ID: 'scn-notional', SCENARIO_CID: cidOf(Buffer.from('notional $SCN rev 1')),
    TASKS: [
      T(P.PLNTaskT, { ID: 'satcom', NORAD_CAT_IDS: [90001, 90002, 90003], MOP_KIND: P.plnMeasureKind.PERCENT_TIME_IN_VIEW, MOP_BLOCK_S: 86400, MOP_MIN_COUNT: 1, MOP_MASK_DEG: 10, MOP_REQUIRED: 95 }),
      T(P.PLNTaskT, { ID: 'pnt', GROUP_IDS: ['egp-notional-pnt'], MOP_KIND: P.plnMeasureKind.PERCENT_TIME_DOP_UNDER_LIMIT, MOP_BLOCK_S: 86400, MOP_MIN_COUNT: 4, MOP_MASK_DEG: 5, MOP_REQUIRED: 99, MOP_MAX_PDOP: 6 }),
    ],
    VARIANTS: [
      T(P.PLNVariantT, { ID: 'coa-b', NAME: 'COA B', DECISION_POINTS: [point({ EPOCH: '2026-12-22T00:00:00Z', DECISION: 'Commit the spare', TRIGGER: 'Loss of 90002' })],
        CHANGES: [
          change({ KIND: K.ADD_ENTITY, TASK_ID: 'satcom', NORAD_CAT_ID: 90004, NOTE: 'Move the on-orbit spare into the set' }),
          change({ KIND: K.REMOVE_ENTITY, TASK_ID: 'satcom', NORAD_CAT_ID: 90002 }),
          change({ KIND: K.ADD_SITE, TARGET_ID: 'site-north', RECORD_STANDARD: 'SIT', RECORD_CID: siteCid }),
        ] }),
      T(P.PLNVariantT, { ID: 'coa-c', NAME: 'COA C', SCENARIO_ID: 'scn-notional-coa-c', SCENARIO_CID: cidOf(Buffer.from('notional $SCN coa-c rev 1')),
        CHANGES: [
          change({ KIND: K.ADD_ENTITY, TARGET_ID: 'planned-sat-1', RECORD_STANDARD: 'OMM', RECORD_CID: ommCid, NOTE: 'Launch on demand' }),
          change({ KIND: K.REMOVE_LINK, TARGET_ID: 'link-gw-2' }),
        ] }),
    ],
    DECISION_POINTS: [point({ EPOCH: '2026-12-21T12:00:00Z', DECISION: 'Hold the plan as written', TRIGGER: 'No loss by noon' })],
  });
  // A plan as 1.360.0 wrote it: variants on branch scenarios only, no change list, no decision points of its own.
  const plan360 = T(P.PLNT, { ID: 'plan-notional-0', TASKS: [T(P.PLNTaskT, { ID: 'satcom', NORAD_CAT_IDS: [90001] })],
    VARIANTS: [T(P.PLNVariantT, { ID: 'coa-a', SCENARIO_ID: 'scn-a', SCENARIO_CID: cidOf(Buffer.from('notional $SCN a')) })] });
  const C = lib.CTE, R = C.cteEffectReversibility;
  const entry = (id, o) => T(C.CTET, { ID: id, PLAN_ID: 'plan-notional-1', TASK_ID: 'satcom', DESIRED_EFFECT_TEXT: 'Deny a notional adversary uplink for the window', ...o });
  const cteRev = entry('cte-1', { DESIRED_EFFECT_REVERSIBILITY: R.REVERSIBLE });
  const cteIrr = entry('cte-2', { DESIRED_EFFECT_REVERSIBILITY: R.IRREVERSIBLE });
  const cteUnstated = entry('cte-3', {});
  const planBack = wire('PLN', [['plan', plan], ['plan360', plan360], ['populated', populated.PLN]]);
  const cteBack = wire('CTE', [['rev', cteRev], ['irr', cteIrr], ['unstated', cteUnstated], ['populated', populated.CTE]]);
  for (const l of ['first', 'cpp', 'go']) {
    const p = planBack.plan[l];
    assert.deepEqual(p.DECISION_POINTS.map((d) => d.DECISION), ['Hold the plan as written'], `${l}: the plan keeps its own decision points`);
    assert.deepEqual(p.VARIANTS.map((v) => v.CHANGES.map((c) => c.KIND)), [[K.ADD_ENTITY, K.REMOVE_ENTITY, K.ADD_SITE], [K.ADD_ENTITY, K.REMOVE_LINK]], `${l}: each course of action keeps its change list, in order`);
    const old = planBack.plan360[l];
    assert.deepEqual([old.DECISION_POINTS, old.VARIANTS[0].CHANGES], [[], []], `${l}: a 1.360.0 plan reads no changes and no plan decision points`);
    assert.deepEqual(['rev', 'irr', 'unstated'].map((n) => cteBack[n][l].DESIRED_EFFECT_REVERSIBILITY), [R.REVERSIBLE, R.IRREVERSIBLE, R.UNSPECIFIED], `${l}: reversible, irreversible, not stated`);
  }
  // Controls: a copy that drops a field is caught.
  const cppDropped = wire('PLN', [['plan', plan]], { cppDrop: '  if (s->CHANGES()) x.add_CHANGES(v_CHANGES);' });
  assert.ok(cppDropped.plan.cpp.VARIANTS.every((v) => v.CHANGES.length === 0) && cppDropped.plan.first.VARIANTS[0].CHANGES.length === 3, 'a C++ copy without CHANGES is caught');
  const goDropped = wire('PLN', [['plan', plan]], { goDrop: '  PLNVariantChangeAddKIND(b, s.KIND())' });
  assert.ok(goDropped.plan.go.VARIANTS[0].CHANGES.every((c) => c.KIND === K.UNSPECIFIED) && goDropped.plan.first.VARIANTS[0].CHANGES[0].KIND === K.ADD_ENTITY, 'a Go copy without a change\'s KIND is caught');
  const cteCppDropped = wire('CTE', [['irr', cteIrr]], { cppDrop: '  x.add_DESIRED_EFFECT_REVERSIBILITY(s->DESIRED_EFFECT_REVERSIBILITY());' });
  assert.equal(cteCppDropped.irr.cpp.DESIRED_EFFECT_REVERSIBILITY, R.UNSPECIFIED, 'a C++ copy without DESIRED_EFFECT_REVERSIBILITY reads not stated, and is caught');
  const cteGoDropped = wire('CTE', [['rev', cteRev]], { goDrop: '  CTEAddDESIRED_EFFECT_REVERSIBILITY(b, s.DESIRED_EFFECT_REVERSIBILITY())' });
  assert.equal(cteGoDropped.rev.go.DESIRED_EFFECT_REVERSIBILITY, R.UNSPECIFIED, 'a Go copy without DESIRED_EFFECT_REVERSIBILITY is caught');

  // ---- c. Each course of action's set, as a reader states it from the record alone.
  const variantOf = (p, id) => {
    if (id === '') return { changes: [] };
    const v = p.VARIANTS.find((x) => x.ID === id);
    assert.ok(v.SCENARIO_ID || v.SCENARIO_CID || v.CHANGES.length, `variant ${id} states a branch scenario or changes`);
    return { changes: v.CHANGES };
  };
  const members = (p, id, taskId) => {
    const task = p.TASKS.find((t) => t.ID === taskId);
    const set = [...task.NORAD_CAT_IDS.map((n) => `norad:${n}`), ...task.GROUP_IDS.map((g) => `group:${g}`)];
    for (const c of variantOf(p, id).changes) {
      if (c.TASK_ID && c.TASK_ID !== taskId) continue;
      const key = c.NORAD_CAT_ID ? `norad:${c.NORAD_CAT_ID}` : `entity:${c.TARGET_ID}`;
      if (c.KIND === K.ADD_ENTITY && !set.includes(key)) set.push(key);
      if (c.KIND === K.REMOVE_ENTITY && set.includes(key)) set.splice(set.indexOf(key), 1);
    }
    return set;
  };
  const expected = {
    '': { satcom: ['norad:90001', 'norad:90002', 'norad:90003'], pnt: ['group:egp-notional-pnt'] },
    'coa-b': { satcom: ['norad:90001', 'norad:90003', 'norad:90004'], pnt: ['group:egp-notional-pnt'] },
    'coa-c': { satcom: ['norad:90001', 'norad:90002', 'norad:90003', 'entity:planned-sat-1'], pnt: ['group:egp-notional-pnt', 'entity:planned-sat-1'] },
  };
  let sets = 0;
  for (const l of ['first', 'cpp', 'go']) for (const [id, tasks] of Object.entries(expected)) for (const [taskId, want] of Object.entries(tasks)) {
    assert.deepEqual(members(planBack.plan[l], id, taskId), want, `${l}: ${id || 'the plan'} / ${taskId} reads the set the writer stated`);
    sets += 1;
  }
  const bare = T(P.PLNT, { ID: 'plan-bare', TASKS: [T(P.PLNTaskT, { ID: 'satcom', NORAD_CAT_IDS: [90001] })], VARIANTS: [T(P.PLNVariantT, { ID: 'coa-bare', NAME: 'No branch, no changes' })] });
  assert.throws(() => members(decode(encode(bare, 'PLN'), 'PLN'), 'coa-bare', 'satcom'), /states a branch scenario or changes/, 'a variant with neither a branch scenario nor changes is refused');

  // ---- d. flatc JSON keys.
  const flatc = await FlatcRunner.init();
  let keys = 0;
  for (const [code, records] of [['PLN', [['plan', plan], ['plan360', plan360]]], ['CTE', [['rev', cteRev], ['irr', cteIrr], ['unstated', cteUnstated]]]]) {
    const files = {};
    for (const c of [code, ...needs(code)]) files[`/schema/${c}/main.fbs`] = fs.readFileSync(path.join(schemaRoot, c, 'main.fbs'), 'utf8');
    const schemaInput = { entry: `/schema/${code}/main.fbs`, files };
    const known = new Set([...model[code].tables.values()].flatMap((t) => t.fields.map((x) => x.name)));
    for (const [name, o] of records) {
      const bytes = encode(o, code);
      const sized = new Uint8Array(4 + bytes.length);
      new DataView(sized.buffer).setUint32(0, bytes.length, true);
      sized.set(bytes, 4);
      const out = flatc.generateJSON(schemaInput, { path: `/${code}.bin`, data: sized }, { strictJson: true });
      const walk = (v) => {
        if (Array.isArray(v)) return v.forEach(walk);
        if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) { assert.ok(known.has(k) && k === k.toUpperCase(), `JSON key ${k} is an IDL field name`); keys += 1; walk(x); }
      };
      const json = JSON.parse(out.replace(/([:[,]\s*)-?nan\b/g, '$1"NaN"'));
      walk(json);
      if (name === 'plan') assert.deepEqual(json.VARIANTS[0].CHANGES.map((c) => c.KIND), ['ADD_ENTITY', 'REMOVE_ENTITY', 'ADD_SITE'], 'JSON names each change');
      if (name === 'irr') assert.equal(json.DESIRED_EFFECT_REVERSIBILITY, 'IRREVERSIBLE', 'JSON names the reversibility');
      if (name === 'unstated') assert.equal(json.DESIRED_EFFECT_REVERSIBILITY, undefined, 'not stated is absent from JSON');
      const backBytes = flatc.generateBinary(schemaInput, out).subarray(4);
      assert.deepStrictEqual(plain(decode(backBytes, code)), plain(decode(bytes, code)), `${code} ${name}: JSON -> binary gives back the same record`);
    }
  }

  // ---- e. The 1.360.0 bindings read the new bytes.
  let oldKeys = 0;
  const Old = { PLN: await import(pathToFileURL(path.join(prior, 'lib/js/PLN/main.js'))), CTE: await import(pathToFileURL(path.join(prior, 'lib/js/CTE/main.js'))) };
  const subset = (o, n, where) => {
    if (Array.isArray(o)) { assert.equal(o.length, n.length, `${where}: length`); o.forEach((x, i) => subset(x, n[i], `${where}[${i}]`)); return; }
    if (o && typeof o === 'object') { for (const k of Object.keys(o)) { subset(o[k], n[k], `${where}.${k}`); oldKeys += 1; } return; }
    assert.deepStrictEqual(o, n, `${where}: 1.360.0 reads it unchanged`);
  };
  for (const [code, back] of [['PLN', planBack], ['CTE', cteBack]]) for (const [name, b] of Object.entries(back)) {
    subset(plain(Old[code][code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(b.js))).unpack()), plain(b.first), `${code} ${name}`);
  }

  // ---- f. fbjson.
  for (const [code, list] of [['PLN', [['PLNVariant', 'CHANGES'], ['PLN', 'DECISION_POINTS'], ['PLNVariantChange', 'KIND']]], ['CTE', [['CTE', 'DESIRED_EFFECT_REVERSIBILITY']]]]) {
    const definitions = JSON.parse(fs.readFileSync(path.join(root, `lib/fbjson/${code}/main.fb.schema.json`), 'utf8')).definitions;
    for (const [table, n] of list) assert.ok(Object.entries(definitions).some(([k, d]) => k.endsWith(table) && d?.properties?.[n]), `fbjson ${code} defines ${table}.${n}`);
  }
  console.log(`PASS: $PLN and $CTE appended to only (PLNVariant.CHANGES, PLN.DECISION_POINTS, CTE.DESIRED_EFFECT_REVERSIBILITY last; PLNVariantChange, plnChangeKind and `
    + `cteEffectReversibility new; ${kept} released tables and enums as in 1.360.0); a plan with two courses of action and their change lists, a 1.360.0-shaped plan, `
    + `three candidate entries and populated records are byte-equal JS -> C++ -> Go -> JS; dropped CHANGES (C++), a change's KIND (Go) and DESIRED_EFFECT_REVERSIBILITY `
    + `(C++, Go) caught; ${sets} course-of-action sets read back as written; a bare variant refused; ${keys} JSON keys are IDL names and JSON -> binary round-trips; `
    + `1.360.0 bindings read ${oldKeys} fields unchanged; fbjson defines every appended field`);
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
