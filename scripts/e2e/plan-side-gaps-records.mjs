#!/usr/bin/env node
// E2E for the side of a plan task's set and the gap intervals of a measure (package 1.361.0):
// DigitalArsenal/spacedatanetwork-stack#3343 ($PLN) and the record half of #3344 ($PLN, $MSR; the engine half is OrbPro's).
//   a. the IDL against 1.360.0: PLNTask.SET_SIDE and MOP_GAP_THRESHOLD_S are appended, last; MSR.GAPS and GAP_COUNT_OVER_THRESHOLD
//      are appended after the two slots #3304 appends, last; plnSide and MSRGap are new with exactly these values and fields; every
//      other own table and enum of both is as released or belongs to another 1.361.0 addition with its own E2E; no enum shadows a field;
//   b. a plan with one task of each side and a gap threshold, a 1.360.0-shaped task, a measure row with its gaps and count, a row with
//      no gap and populated records are byte-equal after JS -> C++ -> Go -> JS; copies that drop a field are caught;
//   c. from the records alone, on every leg: only the plan's own task is tasked and each other side is stated apart; a 1.360.0 task
//      reads as the plan's own; the gaps are the complement, in the block, of the union of the members' windows, longest first, the
//      first is LONGEST_GAP_S, each DURATION_S is STOP_TIME minus START_TIME, and the count over the task's threshold matches;
//      no gap and not stated are told apart by LONGEST_GAP_S;
//   d. flatc JSON keys are the IDL's UPPER_SNAKE names, the side is named, an unstated side is absent, and JSON -> binary gives back
//      each record;
//   e. the 1.360.0 bindings read the new bytes with every field they know unchanged;
//   f. fbjson defines every appended field.
// Values are wire-test values for a notional exercise plan, not computed or measured figures.
import assert from 'node:assert/strict';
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
const CODES = ['PLN', 'MSR'];
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-plan-side-gaps-3343-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const T = (C, o) => Object.assign(new C(), o);
const plain = (o) => JSON.parse(JSON.stringify(o, (k, v) => (typeof v === 'bigint' ? Number(v) : typeof v === 'number' && Number.isNaN(v) ? 'NaN' : v)));
const camel = (s) => s.toLowerCase().replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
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
  PLNTask: ['SET_SIDE:plnSide=UNSPECIFIED()', 'MOP_GAP_THRESHOLD_S:double=nan()'],
  // The first two are #3304's (scripts/e2e/space-weather-link-records.mjs checks them).
  MSR: ['SPACE_WEATHER_SOURCES:[msrSpaceWeatherSource]=()', 'OUTAGE_CAUSES:[MSROutageCause]=()', 'GAPS:[MSRGap]=()', 'GAP_COUNT_OVER_THRESHOLD:int=-1()'],
};
// Other 1.361.0 additions to these two standards: plan-coa-changes-records.mjs (#3317) and space-weather-link-records.mjs (#3304).
const ELSEWHERE = new Set(['PLNVariant', 'PLN', 'PLNVariantChange', 'plnChangeKind', 'MSROutageCause', 'msrSpaceWeatherSource']);
const NEW_TABLES = { PLN: [], MSR: ['MSRGap'] };
const NEW_ENUMS = { plnSide: ['UNSPECIFIED=0', 'FRIENDLY=1', 'ADVERSARY=2', 'NEUTRAL=3'] };
const MSR_GAP = ['START_TIME:string=()', 'STOP_TIME:string=()', 'DURATION_S:double=nan()'];

try {
  // ---- a. The IDL.
  const prior = path.join(tmp, 'prior');
  fs.mkdirSync(prior);
  run('sh', ['-c', `git -C "${root}" archive ${PRIOR} schema lib/js/PLN lib/js/MSR | tar -x -C "${prior}"`]);
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const priorRoot = path.join(prior, 'schema');
  const now = (c) => path.join(schemaRoot, c, 'main.fbs'), was = (c) => path.join(priorRoot, c, 'main.fbs');
  const model = {}, modelWas = {};
  let kept = 0;
  for (const code of CODES) {
    model[code] = parseIdl(schemaRoot, code); modelWas[code] = parseIdl(priorRoot, code);
    assert.equal(model[code].root, code, `${code}: root type`);
    assert.match(fs.readFileSync(now(code), 'utf8'), new RegExp(`^file_identifier "\\$${code}";$`, 'm'), `${code}: file identifier`);
    // The standard's own types; the standards it includes are checked by their own E2Es.
    const ownText = fs.readFileSync(now(code), 'utf8').replace(/\/\/[^\n]*/g, '');
    const own = new Set([...ownText.matchAll(/^\s*(?:table|enum)\s+(\w+)/gm)].map((m) => m[1]));
    for (const [name, t] of modelWas[code].tables) {
      if (!own.has(name) || (ELSEWHERE.has(name) && !APPENDED[name])) continue;
      const extra = APPENDED[name];
      if (!extra) { assert.deepEqual(model[code].tables.get(name), t, `${code}: table ${name} as released`); kept += 1; continue; }
      const w = declared(was(code), name), n = declared(now(code), name);
      assert.deepEqual(n.slice(0, w.length), w, `${name}: every 1.360.0 slot unchanged, in place`);
      assert.deepEqual(n.slice(w.length), extra, `${name}: exactly ${extra.join(', ')} appended, last`);
    }
    const added = [...model[code].tables.keys()].filter((n) => own.has(n) && !modelWas[code].tables.has(n) && !ELSEWHERE.has(n));
    assert.deepEqual(added.sort(), NEW_TABLES[code], `${code}: new tables`);
    for (const [name, e] of modelWas[code].enums) if (own.has(name)) { assert.deepEqual(model[code].enums.get(name), e, `${code}: enum ${name} as released`); kept += 1; }
    for (const name of [...model[code].enums.keys()].filter((n) => own.has(n) && !modelWas[code].enums.has(n) && !ELSEWHERE.has(n))) {
      assert.deepEqual(model[code].enums.get(name).members.map((m) => `${m.name}=${m.value}`), NEW_ENUMS[name], `${code}: new enum ${name}, exactly these values`);
    }
    for (const [table, t] of model[code].tables) {
      const fields = new Set(t.fields.map((f) => camel(f.name)));
      for (const e of model[code].enums.keys()) assert.ok(!fields.has(e) && !fields.has(e.toLowerCase()), `enum ${e} cannot shadow a field of ${table}`);
      for (const f of t.fields) assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `${table}.${f.name}: UPPER_SNAKE_CASE`);
    }
  }
  assert.ok(model.PLN.enums.has('plnSide'), 'plnSide is declared');
  assert.deepEqual(declared(now('MSR'), 'MSRGap'), MSR_GAP, 'MSRGap: its edges and its length');
  assert.deepEqual([...fs.readFileSync(now('PLN'), 'utf8').matchAll(/^include "\.\.\/(\w+)\/main\.fbs";$/gm)].map((m) => m[1]), ['GJN'], 'PLN includes no new standard ($OPS is not included)');

  // ---- b. Round trip JS -> C++ -> Go -> JS.
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const lib = {};
  for (const c of CODES) lib[c] = await import(pathToFileURL(path.join(root, `lib/js/${c}/main.js`)));
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsplanside\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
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
    fs.writeFileSync(path.join(tmp, `run${tag}/main.go`), `package main\nimport (\n "os"\n p "sdsplanside/go${tag}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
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
  for (const code of CODES) {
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

  // A notional exercise plan: the plan's own SATCOM task, a partner relay, the other side's imaging coverage (what the console's
  // ADVERSARY COVERAGE card keeps as a task, with a gap threshold) and a third party's imaging.
  const P = lib.PLN, S = P.plnSide, K = P.plnMeasureKind;
  const task = (o) => T(P.PLNTaskT, { MOP_BLOCK_S: 86400, MOP_MIN_COUNT: 1, MOP_MASK_DEG: 10, ...o });
  const plan = T(P.PLNT, {
    ID: 'plan-notional-sides', NAME: 'NOTIONAL EXERCISE PLAN', START_TIME: '2026-12-21T00:00:00Z', STOP_TIME: '2026-12-22T00:00:00Z',
    TASKS: [
      task({ ID: 'satcom-own', NORAD_CAT_IDS: [90001, 90002], MOP_KIND: K.PERCENT_TIME_IN_VIEW, MOP_REQUIRED: 95, MOP_GAP_THRESHOLD_S: 3600 }),
      task({ ID: 'relay-partner', NORAD_CAT_IDS: [90101], MOP_KIND: K.PERCENT_TIME_IN_VIEW, SET_SIDE: S.FRIENDLY }),
      task({ ID: 'coverage-adversary', GROUP_IDS: ['egp-notional-red-isr'], MOP_KIND: K.PERCENT_USABLE_ACCESS_TIME, SET_SIDE: S.ADVERSARY,
        MOP_MAX_CLOUD_FRACTION: 0.3, MOP_MIN_SUN_ELEVATION_DEG: 10, MOP_MAX_OFF_NADIR_DEG: 30, MOP_GAP_THRESHOLD_S: 3600 }),
      task({ ID: 'imaging-neutral', NORAD_CAT_IDS: [90201], MOP_KIND: K.PERCENT_TIME_IN_VIEW, SET_SIDE: S.NEUTRAL }),
    ],
  });
  // A task as 1.360.0 wrote it: no side, no threshold.
  const plan360 = T(P.PLNT, { ID: 'plan-notional-0', TASKS: [T(P.PLNTaskT, { ID: 'satcom', NORAD_CAT_IDS: [90001] })] });

  // The adversary coverage task's row for one day: two members' notional usable windows, in seconds from the block's start; the gaps
  // are the complement of their union in the block, as the engine's sweep gives them (one edge has a fraction of a second).
  const BLOCK_START = Date.parse('2026-12-21T00:00:00Z'), BLOCK_S = 86400;
  const at = (s) => new Date(BLOCK_START + s * 1000).toISOString();
  const sec = (t) => (Date.parse(t) - BLOCK_START) / 1000;
  const windows = { 'red-isr-1': [[0, 3000], [10000, 14000], [40000, 52000]], 'red-isr-2': [[2000, 9000.25], [13000, 20000], [60000, 70000], [85000, 86400]] };
  const union = Object.values(windows).flat().sort((a, b) => a[0] - b[0]).reduce((u, [a, b]) => {
    if (u.length && a <= u[u.length - 1][1]) u[u.length - 1][1] = Math.max(u[u.length - 1][1], b); else u.push([a, b]);
    return u;
  }, []);
  const complement = [];
  let edge = 0;
  for (const [a, b] of union) { if (a > edge) complement.push([edge, a]); edge = Math.max(edge, b); }
  if (edge < BLOCK_S) complement.push([edge, BLOCK_S]);
  const M = lib.MSR;
  const gaps = complement.map(([a, b]) => T(M.MSRGapT, { START_TIME: at(a), STOP_TIME: at(b), DURATION_S: b - a }))
    .sort((x, y) => y.DURATION_S - x.DURATION_S || x.START_TIME.localeCompare(y.START_TIME));
  const covered = union.reduce((s, [a, b]) => s + (b - a), 0);
  const row = (o) => T(M.MSRT, { PLAN_ID: plan.ID, TASK_ID: 'coverage-adversary', START_TIME: at(0), STOP_TIME: at(BLOCK_S), BASIS: M.msrBasis.COMPUTED,
    METHOD_ID: 'compute_optical_access_usability', STEP_S: NaN, COMPUTED_AT: '2026-12-20T18:00:00Z', ...o });
  // VALUE is stated to 0.0001 percent: flatc's JSON prints 12 significant digits, so a full double would not come back from text.
  const withGaps = row({ VALUE: Math.round((1e6 * covered) / BLOCK_S) / 1e4, LONGEST_GAP_S: gaps[0].DURATION_S, GAPS: gaps, GAP_COUNT_OVER_THRESHOLD: gaps.filter((g) => g.DURATION_S >= 3600).length });
  const noGap = row({ TASK_ID: 'satcom-own', VALUE: 100, LONGEST_GAP_S: 0, GAPS: [], GAP_COUNT_OVER_THRESHOLD: 0 });
  const unstated = row({ TASK_ID: 'relay-partner', VALUE: 80, LONGEST_GAP_S: 7200 }); // a writer that states no gap list and no count

  const planBack = wire('PLN', [['plan', plan], ['plan360', plan360], ['populated', populated.PLN]]);
  const msrBack = wire('MSR', [['gaps', withGaps], ['noGap', noGap], ['unstated', unstated], ['populated', populated.MSR]]);
  // Controls: a copy that drops a field is caught.
  const goDropped = wire('PLN', [['plan', plan]], { goDrop: '  PLNTaskAddSET_SIDE(b, s.SET_SIDE())' });
  assert.ok(goDropped.plan.go.TASKS.every((t) => t.SET_SIDE === S.UNSPECIFIED) && goDropped.plan.first.TASKS[2].SET_SIDE === S.ADVERSARY, 'a Go copy without SET_SIDE reads every set as the plan\'s own, and is caught');
  const cppDropped = wire('MSR', [['gaps', withGaps]], { cppDrop: '  if (s->GAPS()) x.add_GAPS(v_GAPS);' });
  assert.ok(cppDropped.gaps.cpp.GAPS.length === 0 && cppDropped.gaps.first.GAPS.length === 4, 'a C++ copy without GAPS is caught');

  // ---- c. Read from the records alone.
  const tasked = (p) => p.TASKS.filter((t) => t.SET_SIDE === S.UNSPECIFIED).map((t) => t.ID);
  const apart = (p) => Object.fromEntries(['FRIENDLY', 'ADVERSARY', 'NEUTRAL'].map((side) => [side, p.TASKS.filter((t) => t.SET_SIDE === S[side]).map((t) => t.ID)]));
  const gapList = (r) => {
    if (r.GAPS.length) return r.GAPS;
    if (r.LONGEST_GAP_S === 0) return [];
    return null; // not stated
  };
  let reads = 0;
  for (const l of ['first', 'cpp', 'go']) {
    const p = planBack.plan[l];
    assert.deepEqual(tasked(p), ['satcom-own'], `${l}: only the plan's own task is tasked`);
    assert.deepEqual(apart(p), { FRIENDLY: ['relay-partner'], ADVERSARY: ['coverage-adversary'], NEUTRAL: ['imaging-neutral'] }, `${l}: each other side is stated apart`);
    assert.deepEqual(tasked(planBack.plan360[l]), ['satcom'], `${l}: a 1.360.0 task reads as the plan's own`);
    assert.ok(Number.isNaN(planBack.plan360[l].TASKS[0].MOP_GAP_THRESHOLD_S), `${l}: a 1.360.0 task states no threshold`);
    const r = msrBack.gaps[l];
    const threshold = p.TASKS.find((t) => t.ID === r.TASK_ID).MOP_GAP_THRESHOLD_S;
    const list = gapList(r);
    assert.deepEqual(list.map((g) => [sec(g.START_TIME), sec(g.STOP_TIME)]), [[20000, 40000], [70000, 85000], [52000, 60000], [9000.25, 10000]], `${l}: the gaps, longest first`);
    for (let i = 1; i < list.length; i += 1) assert.ok(list[i - 1].DURATION_S >= list[i].DURATION_S, `${l}: listed by DURATION_S, longest first`);
    assert.equal(list[0].DURATION_S, r.LONGEST_GAP_S, `${l}: the first gap is LONGEST_GAP_S`);
    for (const g of list) {
      assert.equal(g.DURATION_S, sec(g.STOP_TIME) - sec(g.START_TIME), `${l}: DURATION_S is STOP_TIME minus START_TIME`);
      assert.ok(sec(g.START_TIME) >= 0 && sec(g.STOP_TIME) <= BLOCK_S, `${l}: a gap is cut at the block's edges`);
      assert.ok(union.every(([a, b]) => sec(g.STOP_TIME) <= a || sec(g.START_TIME) >= b), `${l}: no member has a window inside a gap`);
    }
    assert.equal(list.reduce((s, g) => s + g.DURATION_S, 0) + covered, BLOCK_S, `${l}: gaps and windows fill the block`);
    assert.equal(r.GAP_COUNT_OVER_THRESHOLD, list.filter((g) => g.DURATION_S >= threshold).length, `${l}: the count over the task's threshold`);
    assert.equal(r.GAP_COUNT_OVER_THRESHOLD, 3, `${l}: three gaps of an hour or more`);
    assert.deepEqual(gapList(msrBack.noGap[l]), [], `${l}: LONGEST_GAP_S 0 and no list: no gap`);
    assert.equal(gapList(msrBack.unstated[l]), null, `${l}: a longest gap with no list: not stated`);
    assert.equal(msrBack.unstated[l].GAP_COUNT_OVER_THRESHOLD, -1, `${l}: an unwritten count reads -1, not stated`);
    reads += 1;
  }

  // ---- d. flatc JSON keys.
  const flatc = await FlatcRunner.init();
  let keys = 0;
  for (const [code, records] of [['PLN', [['plan', plan], ['plan360', plan360]]], ['MSR', [['gaps', withGaps], ['noGap', noGap], ['unstated', unstated]]]]) {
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
      if (name === 'plan') assert.deepEqual(json.TASKS.map((t) => t.SET_SIDE), [undefined, 'FRIENDLY', 'ADVERSARY', 'NEUTRAL'], 'JSON names each side; the plan\'s own is absent');
      if (name === 'gaps') assert.deepEqual([json.GAPS.length, json.GAP_COUNT_OVER_THRESHOLD, Object.keys(json.GAPS[0])], [4, 3, ['START_TIME', 'STOP_TIME', 'DURATION_S']], 'JSON lists the gaps and the count');
      const backBytes = flatc.generateBinary(schemaInput, out).subarray(4);
      assert.deepStrictEqual(plain(decode(backBytes, code)), plain(decode(bytes, code)), `${code} ${name}: JSON -> binary gives back the same record`);
    }
  }

  // ---- e. The 1.360.0 bindings read the new bytes.
  let oldKeys = 0;
  const Old = { PLN: await import(pathToFileURL(path.join(prior, 'lib/js/PLN/main.js'))), MSR: await import(pathToFileURL(path.join(prior, 'lib/js/MSR/main.js'))) };
  const subset = (o, n, where) => {
    if (Array.isArray(o)) { assert.equal(o.length, n.length, `${where}: length`); o.forEach((x, i) => subset(x, n[i], `${where}[${i}]`)); return; }
    if (o && typeof o === 'object') { for (const k of Object.keys(o)) { subset(o[k], n[k], `${where}.${k}`); oldKeys += 1; } return; }
    assert.deepStrictEqual(o, n, `${where}: 1.360.0 reads it unchanged`);
  };
  for (const [code, back] of [['PLN', planBack], ['MSR', msrBack]]) for (const [name, b] of Object.entries(back)) {
    subset(plain(Old[code][code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(b.js))).unpack()), plain(b.first), `${code} ${name}`);
  }

  // ---- f. fbjson.
  for (const [code, list] of [['PLN', [['PLNTask', 'SET_SIDE'], ['PLNTask', 'MOP_GAP_THRESHOLD_S']]], ['MSR', [['MSR', 'GAPS'], ['MSR', 'GAP_COUNT_OVER_THRESHOLD'], ['MSRGap', 'DURATION_S']]]]) {
    const definitions = JSON.parse(fs.readFileSync(path.join(root, `lib/fbjson/${code}/main.fb.schema.json`), 'utf8')).definitions;
    for (const [table, n] of list) assert.ok(Object.entries(definitions).some(([k, d]) => k.endsWith(table) && d?.properties?.[n]), `fbjson ${code} defines ${table}.${n}`);
  }
  console.log(`PASS: PLNTask.SET_SIDE and MOP_GAP_THRESHOLD_S, MSR.GAPS and GAP_COUNT_OVER_THRESHOLD appended last (plnSide, MSRGap new; ${kept} released tables and enums `
    + `as in 1.360.0); a plan with a task of each side, a 1.360.0-shaped task, rows with gaps, with no gap and not stated, and populated records are byte-equal `
    + `JS -> C++ -> Go -> JS; dropped SET_SIDE (Go) and GAPS (C++) caught; on ${reads} legs only the plan's own task is tasked, the other three sides read apart, `
    + `the four gaps are the complement of the windows, longest first, and 3 are over the threshold; ${keys} JSON keys are IDL names and JSON -> binary round-trips; `
    + `1.360.0 bindings read ${oldKeys} fields unchanged; fbjson defines every appended field`);
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
