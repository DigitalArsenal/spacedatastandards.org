#!/usr/bin/env node
// E2E for the planning-request records $SSR (space support request), $SPE (space estimate), $CTE (candidate target entry) and
// $TLN (tasking list), DigitalArsenal/spacedatanetwork-stack#3196 and #3197 (planning mode #3194, JP 3-14 of 10 April 2018 with Change 1):
//   a. the IDL against 1.356.0: only the four directories and four wide ordinals (CTE 341, SPE 342, SSR 343, TLN 344) are new, every other
//      standard is byte-identical; the naming rules hold; every plan-level record is NOTIONAL = true by default; no field of $CTE or any
//      other new table names a weapon, munition or means of engagement;
//   b. an SSR with an assumed part, an SPE, a TLN, and a CTE with legal review unset (reads NOT_REVIEWED) are byte-equal after
//      JS -> C++ -> Go -> JS, plus a fully populated record of each; references to $MSR / $ACW are by CID and resolve;
//   c. flatc JSON keys are the IDL's UPPER_SNAKE names and JSON -> binary gives back the record;
//   d. the 1.356.0 $REC bindings read a $REC carrying the new wide records (standard and ordinal) with the bytes unchanged;
//   e. fbjson defines every field.
// Values are wire-test values for a notional setting, not computed figures.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { FlatcRunner } from 'flatc-wasm';
import { closure, cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const PRIOR = '7e1094360'; // 1.356.0, the last release before these standards
const WIDE = { CTE: 341, SPE: 342, SSR: 343, TLN: 344 };
const added = Object.keys(WIDE);
const LATER = ['REC', 'SPC', 'PLN', 'MSR', 'RFL', 'SBM', 'CSA', 'SIT', 'ION', 'ADJ', 'DVA', 'OPS', 'ORD', 'WRS', 'ARM', 'COT', 'DMG', 'EWR', 'FCS', 'MSL', 'PRS', 'RFE', 'RPC', 'SCN', 'SRM', 'WKS', 'WPN', 'CVG']; // changed or added by releases after 1.357.0 (stack #3276, #3298, #3299, #3319, #3304, #3282, #3305, #3331)
const VERSION = { CTE: '0.0.2' }; // 1.361.0 appends CTE.DESIRED_EFFECT_REVERSIBILITY (stack #3326; scripts/e2e/plan-coa-changes-records.mjs checks it)
const NEEDS = { SSR: ['GJN', 'PLN', 'XRC'], SPE: ['XRC'], CTE: ['XRC', 'MSR', 'RFL', 'RFB', 'LKS', 'TIM', 'TMX'], TLN: ['XRC'] };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-plan-requests-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const T = (C, o) => Object.assign(new C(), o);
const plain = (o) => JSON.parse(JSON.stringify(o, (k, v) => (typeof v === 'bigint' ? Number(v) : v)));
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

try {
  // ---- a. The IDL.
  const prior = path.join(tmp, 'prior');
  fs.mkdirSync(prior);
  run('sh', ['-c', `git -C "${root}" archive ${PRIOR} schema lib/js/REC | tar -x -C "${prior}"`]);
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const dirs = fs.readdirSync(schemaRoot).sort();
  assert.deepEqual(dirs.filter((d) => !fs.existsSync(path.join(prior, 'schema', d)) && !LATER.includes(d)).sort(), [...added].sort(), 'only CTE, SPE, SSR and TLN are added since 1.356.0 (later releases add more)');
  let unchanged = 0;
  for (const dir of dirs.filter((d) => !added.includes(d) && !LATER.includes(d) && fs.existsSync(path.join(prior, 'schema', d)))) {
    assert.equal(fs.readFileSync(path.join(schemaRoot, dir, 'main.fbs'), 'utf8'), fs.readFileSync(path.join(prior, 'schema', dir, 'main.fbs'), 'utf8'), `$${dir} is unchanged`);
    unchanged += 1;
  }
  const recNow = parseIdl(schemaRoot, 'REC'), recWas = parseIdl(path.join(prior, 'schema'), 'REC');
  const wide = (m) => m.enums.get('RecordTypeExtended').members.map((x) => `${x.name}=${x.value}`);
  assert.deepEqual(recNow.unions.get('RecordType').arms, recWas.unions.get('RecordType').arms, 'union RecordType is untouched');
  assert.deepEqual(wide(recNow).slice(0, wide(recWas).length), wide(recWas), 'released wide ordinals untouched');
  assert.deepEqual(wide(recNow).slice(wide(recWas).length, wide(recWas).length + 4), ['CTE=341', 'SPE=342', 'SSR=343', 'TLN=344'], 'the four appended, in order, first after 1.356.0');
  const ordinals = JSON.parse(fs.readFileSync(path.join(schemaRoot, 'REC/RECORDTYPE_ORDINALS.json'), 'utf8')).extended_ordinals;
  for (const [code, n] of Object.entries(WIDE)) assert.equal(ordinals[code], n, `the ordinal contract records ${code}`);

  const models = {};
  const own = {};
  for (const code of added) {
    const text = fs.readFileSync(path.join(schemaRoot, code, 'main.fbs'), 'utf8');
    assert.match(text, new RegExp(`^root_type ${code};$`, 'm'), `${code}: root type`);
    assert.match(text, new RegExp(`^file_identifier "\\$${code}";$`, 'm'), `${code}: file identifier`);
    assert.equal(text.match(/^\/\/ Version: (\S+)$/m)?.[1], VERSION[code] ?? '0.0.1', `${code}: version ${VERSION[code] ?? '0.0.1'}`);
    assert.match(text, /JP 3-14/, `${code}: documents its public JP 3-14 basis`);
    const model = models[code] = parseIdl(schemaRoot, code);
    const incl = new Set(NEEDS[code].flatMap((c) => [...parseIdl(schemaRoot, c).tables.keys()]));
    own[code] = [...model.tables.keys()].filter((n) => !incl.has(n));
    for (const name of own[code]) {
      assert.ok(name.startsWith(code), `${name}: table names carry the standard's code`);
      const seen = new Set();
      for (const f of model.tables.get(name).fields) {
        assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `${name}.${f.name}: UPPER_SNAKE_CASE`);
        assert.ok(!seen.has(f.name), `${name}.${f.name}: unique`); seen.add(f.name);
        if (['double', 'float'].includes(f.elem) && !f.vector) assert.equal(f.def, 'nan', `${name}.${f.name}: unknown is NaN`);
        // $CTE names no weapon, munition or means of engagement; the same holds for every new table.
        assert.ok(!/WEAPON|MUNITION|MEANS|ORDNANCE|WARHEAD|ENGAGE|NOMINAT|APPROV|AUTHORI/.test(f.name), `${name}.${f.name}: names no weapon, munition, means of engagement or authority`);
      }
    }
    for (const [name, e] of model.enums) {
      if (!name.startsWith(code.toLowerCase())) continue;
      assert.ok(['UNSPECIFIED', 'NOT_REVIEWED'].includes(e.members[0].name) && e.members[0].value === 0, `${name}: zero value first`);
      e.members.forEach((m, i) => assert.equal(m.value, i, `${name}.${m.name}: dense and in order`));
      for (const m of e.members) assert.ok(!/^(MIN|MAX)$/i.test(m.name) && !/WEAPON|MUNITION|ENGAGE/.test(m.name), `${name}.${m.name} is allowed`);
    }
  }
  const field = (code, table, name) => models[code].tables.get(table).fields.find((f) => f.name === name);
  for (const code of added) assert.equal(field(code, code, 'NOTIONAL').def, 'true', `${code} is notional unless stated`);
  assert.equal(field('SSR', 'SSR', 'AREA').elem, 'GJNGeometry', 'AREA reuses $GJN');
  assert.equal(field('SSR', 'SSR', 'CAPABILITY').elem, 'plnCapability', 'CAPABILITY reuses $PLN capability areas');
  assert.equal(field('SSR', 'SSR', 'MEASURE_REFS').elem, 'XRCArtifact', 'the justification cites $MSR by reference');
  assert.equal(field('CTE', 'CTE', 'LEGAL_REVIEW').def, 'NOT_REVIEWED', 'legal review defaults to not reviewed');
  assert.equal(field('CTE', 'CTE', 'WINDOW_REFS').elem, 'XRCArtifact', 'measured windows are references');
  assert.equal(field('SPE', 'SPESection', 'RESULT_REFS').elem, 'XRCArtifact', 'estimate results are references');
  assert.deepEqual(models.SSR.enums.get('ssrPart').members.map((m) => m.name),
    ['UNSPECIFIED', 'REQUESTER', 'SUPPORTED_OPERATION', 'CAPABILITY_REQUESTED', 'AREA', 'PERIOD', 'PRIORITY', 'JUSTIFICATION'], 'the seven named parts');
  assert.ok(!/NOMINATION AUTHORITY: YES/i.test(fs.readFileSync(path.join(schemaRoot, 'CTE/main.fbs'), 'utf8')) && /NOT a nomination/.test(fs.readFileSync(path.join(schemaRoot, 'CTE/main.fbs'), 'utf8')), '$CTE documents that it is not a nomination');

  // ---- b. Round trip JS -> C++ -> Go -> JS.
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const lib = Object.fromEntries(await Promise.all(added.map(async (c) => [c, await import(pathToFileURL(path.join(root, `lib/js/${c}/main.js`)))])));
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsreq\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
  let leg = 0;
  const encode = (code, o) => { const b = new fb.Builder(4096); lib[code][code][`finish${code}Buffer`](b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
  const decode = (code, bytes) => lib[code][code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(bytes))).unpack();
  const wire = (code, messages, { cppDrop = null } = {}) => {
    const model = models[code];
    const tag = `${code}${leg++}`;
    const dir = path.join(tmp, tag); fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, l) => path.join(dir, `${name}.${l}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(code, o));
    const copyTables = closure(model, code);
    let cppSource = cppCopySource({ model, root: code, include: `${code}/main_generated.h`, populated: copyTables });
    const goSource = goCopySource({ model, root: code, pkg: code, populated: copyTables });
    if (cppDrop) { assert.ok(cppSource.includes(cppDrop), `the C++ control applies: ${cppDrop}`); cppSource = cppSource.replace(cppDrop, ''); }
    run('tar', ['-xzf', path.join(root, `dist/${code}/${code}.cpp.tar.gz`), '-C', path.join(dir, 'cpp')]);
    fs.writeFileSync(path.join(dir, 'copy.cpp'), cppSource);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);
    const goDir = path.join(tmp, `go${tag}`);
    run('cp', ['-R', path.join(root, 'lib/go', code), goDir]); run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goSource);
    fs.mkdirSync(path.join(tmp, `run${tag}`));
    fs.writeFileSync(path.join(tmp, `run${tag}/main.go`), `package main\nimport (\n "os"\n p "sdsreq/go${tag}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
    run('go', ['run', '-mod=mod', `./run${tag}`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);
    const back = {};
    for (const [name, o] of messages) {
      const js = fs.readFileSync(file(name, 'js'));
      const first = decode(code, js);
      assert.deepStrictEqual(first, o, `${name}: JS changed a field`);
      back[name] = { js, first, cpp: decode(code, fs.readFileSync(file(name, 'cpp'))), go: decode(code, fs.readFileSync(file(name, 'go'))) };
      if (!cppDrop) for (const l of ['cpp', 'go']) {
        assert.deepStrictEqual(back[name][l], first, `${name}: ${l} changed a field`);
        assert.equal(Buffer.compare(encode(code, back[name][l]), js), 0, `${name}: the ${l} leg re-encodes to the JS bytes`);
      }
    }
    return back;
  };
  const populatedOf = (code) => {
    const model = models[code];
    const cut = { ...model, tables: new Map(model.tables) };
    if (cut.tables.has('GJNGeometry')) {
      const g = cut.tables.get('GJNGeometry');
      cut.tables.set('GJNGeometry', { ...g, fields: g.fields.filter((f) => f.name !== 'GEOMETRIES') });
    }
    const visited = new Set();
    const o = populate(cut, lib[code], code, visited, { n: 1 });
    assert.deepEqual([...visited].sort(), closure(model, code).sort(), `${code}: every table and field populated`);
    return o;
  };

  const planCid = cidOf(Buffer.from('notional $PLN revision'));
  const msrCid = [1, 2].map((n) => cidOf(Buffer.from(`notional $MSR row ${n}`)));
  const acwCid = cidOf(Buffer.from('notional $ACW result'));
  const ref = (L, standard, cid) => T(L.XRCArtifactT, { STANDARD: standard, CID: cid, AVAILABLE_AT: '2026-12-20T05:00:00Z' });

  // $SSR: the requester gave six parts; the planner assumed the priority.
  const S = lib.SSR;
  const ssr = T(S.SSRT, {
    ID: 'ssr-1', PLAN_ID: 'tide-watch', PLAN_CID: planCid, NOTIONAL: true, SUBMITTED_AT: '2026-12-20T06:00:00Z',
    REQUESTER: 'Notional Task Group Commander', SUPPORTED_OPERATION: 'TIDE WATCH', CAPABILITY: S.plnCapability.SATCOM, CAPABILITY_TEXT: 'Uninterrupted beyond-line-of-sight communications',
    AREA: T(S.GJNGeometryT, { TYPE: S.GJNGeometryType.POINT, POINT: T(S.GJNPositionT, { LONGITUDE: 124, LATITUDE: 18 }) }),
    START_TIME: '2026-12-21T00:00:00Z', STOP_TIME: '2026-12-24T00:00:00Z', PRIORITY: 2, PRIORITY_TEXT: 'Planner assumed: routine',
    JUSTIFICATION_TEXT: 'The measured availability in the cited results falls below the task minimum in the second phase.', MEASURE_REFS: msrCid.map((c) => ref(S, 'MSR', c)),
    ASSUMED: [S.ssrPart.PRIORITY],
  });
  const ssrFull = T(S.SSRT, { ...ssr, ASSUMED: [], PRIORITY: 1, PRIORITY_TEXT: 'Immediate' });
  const ssrBack = wire('SSR', [['ssr', ssr], ['full', ssrFull], ['populated', populatedOf('SSR')]]);
  assert.deepEqual(ssrBack.ssr.go.ASSUMED, [S.ssrPart.PRIORITY], 'the assumed part survives C++ and Go');
  assert.equal(ssrBack.full.go.ASSUMED.length, 0, 'a request with every part given lists none as assumed');
  assert.ok(ssrBack.ssr.go.MEASURE_REFS.every((r) => r.STANDARD === 'MSR' && msrCid.includes(r.CID)), 'the justification cites $MSR rows by CID');
  assert.ok(!/\d/.test(ssrBack.ssr.go.JUSTIFICATION_TEXT), 'the justification text copies no figure');
  const bareSsr = decode('SSR', encode('SSR', T(S.SSRT, { ID: 'x' })));
  assert.deepEqual([bareSsr.NOTIONAL, bareSsr.ASSUMED.length, bareSsr.PRIORITY], [true, 0, 0], 'unset reads notional, nothing assumed, priority 0 (not stated)');

  // $SPE: sections by reference.
  const E = lib.SPE;
  const spe = T(E.SPET, { ID: 'spe-1', TITLE: 'Space estimate for TIDE WATCH', PLAN_ID: 'tide-watch', PLAN_CID: planCid, NOTIONAL: true, PREPARED_AT: '2026-12-20T07:00:00Z',
    SECTIONS: [
      T(E.SPESectionT, { HEADING: 'Satellite communications', TEXT: 'Availability is read from the cited results, each with its basis.', TASK_IDS: ['satcom-wgs'], RESULT_REFS: msrCid.map((c) => ref(E, 'MSR', c)) }),
      T(E.SPESectionT, { HEADING: 'Assumptions', TEXT: 'None of the inputs is observed.', TASK_IDS: [], RESULT_REFS: [] }),
    ] });
  const speBack = wire('SPE', [['spe', spe], ['populated', populatedOf('SPE')]]);
  assert.deepEqual(speBack.spe.go.SECTIONS.map((s) => [s.HEADING, s.TASK_IDS.length, s.RESULT_REFS.length]), [['Satellite communications', 1, 2], ['Assumptions', 0, 0]], 'sections keep tasks and result references');

  // $TLN.
  const N = lib.TLN;
  const tln = T(N.TLNT, { ID: 'tln-1', TITLE: 'Tasking list for TIDE WATCH', PLAN_ID: 'tide-watch', PLAN_CID: planCid, NOTIONAL: true, PREPARED_AT: '2026-12-20T07:30:00Z',
    LINES: [
      T(N.TLNLineT, { TASK_ID: 'satcom-wgs', UNIT_OR_ASSET_ID: 'wgs-81003', NORAD_CAT_ID: 81003, START_TIME: '2026-12-21T00:00:00Z', STOP_TIME: '2026-12-24T00:00:00Z', RESULT_REFS: [ref(N, 'MSR', msrCid[0])], NOTE: 'Primary' }),
      T(N.TLNLineT, { TASK_ID: 'pnt-gps', UNIT_OR_ASSET_ID: 'walker-03', NORAD_CAT_ID: 0, START_TIME: '2026-12-21T00:00:00Z', STOP_TIME: '2026-12-22T00:00:00Z' }),
    ] });
  const tlnBack = wire('TLN', [['tln', tln], ['populated', populatedOf('TLN')]]);
  assert.deepEqual(tlnBack.tln.go.LINES.map((l) => [l.TASK_ID, l.NORAD_CAT_ID]), [['satcom-wgs', 81003], ['pnt-gps', 0]], 'lines keep task and asset');

  // $CTE: legal review unset reads NOT_REVIEWED; one reviewed entry for contrast.
  const C = lib.CTE;
  const cte = T(C.CTET, { ID: 'cte-1', PLAN_ID: 'tide-watch', PLAN_CID: planCid, TASK_ID: 'satcom-wgs', NOTIONAL: true,
    OBJECTIVE: 'Deny the adversary use of a notional relay during phase 2', DESIRED_EFFECT_TEXT: 'The relay is unavailable to the adversary for the period of the windows',
    WINDOW_REFS: [ref(C, 'ACW', acwCid), ref(C, 'MSR', msrCid[1])], MOE_TEXT: 'Adversary relay availability in the cited measure falls below its stated minimum',
    CONSEQUENCES: T(C.CTEConsequencesT, { DEBRIS_TEXT: 'No debris expected by the planner', DEBRIS_REFS: [], THIRD_PARTY_NORAD_CAT_IDS: [81005], THIRD_PARTY_IDS: ['notional-operator'], BASIS: C.msrBasis.ASSUMED }),
    PREPARED_AT: '2026-12-20T08:00:00Z' });
  assert.equal(cte.LEGAL_REVIEW, C.cteLegalReview.NOT_REVIEWED, 'unset legal review is NOT_REVIEWED in the object API');
  const cteReviewed = T(C.CTET, { ...cte, ID: 'cte-2', LEGAL_REVIEW: C.cteLegalReview.COMPLETED_NO_OBJECTION, LEGAL_REVIEWER: 'Notional legal advisor', LEGAL_REVIEWED_AT: '2026-12-20T09:00:00Z', LEGAL_NOTE: 'Notional' });
  const cteBack = wire('CTE', [['cte', cte], ['reviewed', cteReviewed], ['populated', populatedOf('CTE')]]);
  assert.equal(cteBack.cte.go.LEGAL_REVIEW, C.cteLegalReview.NOT_REVIEWED, 'legal review unset reads "not reviewed" after C++ and Go');
  assert.equal(cteBack.reviewed.go.LEGAL_REVIEW, C.cteLegalReview.COMPLETED_NO_OBJECTION, 'a stated review survives');
  assert.ok(cteBack.cte.go.WINDOW_REFS.every((r) => ['ACW', 'MSR'].includes(r.STANDARD)), 'windows are $ACW and $MSR references');
  assert.deepEqual(cteBack.cte.go.CONSEQUENCES.THIRD_PARTY_NORAD_CAT_IDS, [81005], 'third parties survive');
  const bareCte = decode('CTE', encode('CTE', T(C.CTET, { ID: 'x', PLAN_ID: 'p' })));
  assert.deepEqual([bareCte.NOTIONAL, bareCte.LEGAL_REVIEW], [true, C.cteLegalReview.NOT_REVIEWED], 'a bare entry is notional and not reviewed');
  const cppDropped = wire('SSR', [['ssr', ssr]], { cppDrop: 'x.add_ASSUMED(v_ASSUMED);' });
  assert.equal(cppDropped.ssr.cpp.ASSUMED.length, 0, 'a C++ copy without ASSUMED reads nothing assumed');
  assert.notDeepStrictEqual(cppDropped.ssr.cpp, cppDropped.ssr.first, 'and the comparison catches it');

  // ---- c. flatc JSON keys.
  const flatc = await FlatcRunner.init();
  let keys = 0;
  for (const [code, name, o] of [['SSR', 'ssr', ssr], ['SPE', 'spe', spe], ['CTE', 'cte', cte], ['TLN', 'tln', tln]]) {
    const files = {};
    for (const c of [code, ...NEEDS[code]]) files[`/schema/${c}/main.fbs`] = fs.readFileSync(path.join(schemaRoot, c, 'main.fbs'), 'utf8');
    const schemaInput = { entry: `/schema/${code}/main.fbs`, files };
    const bytes = encode(code, o);
    const sized = new Uint8Array(4 + bytes.length);
    new DataView(sized.buffer).setUint32(0, bytes.length, true);
    sized.set(bytes, 4);
    const text = flatc.generateJSON(schemaInput, { path: `/${code}.bin`, data: sized }, { strictJson: true });
    const known = new Set([...models[code].tables.values()].flatMap((t) => t.fields.map((f) => f.name)));
    const walk = (v) => {
      if (Array.isArray(v)) return v.forEach(walk);
      if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) { assert.ok(known.has(k) && k === k.toUpperCase(), `${code} JSON key ${k} is an IDL field name`); keys += 1; walk(x); }
    };
    walk(JSON.parse(text.replace(/(:\s*)-?nan\b/g, '$1"NaN"')));
    const backBytes = flatc.generateBinary(schemaInput, text).subarray(4);
    assert.deepStrictEqual(plain(decode(code, backBytes)), plain(decode(code, bytes)), `${name}: JSON -> binary gives back the same record`);
  }

  // ---- d. The 1.356.0 $REC bindings read the new wide records.
  const Old = await import(pathToFileURL(path.join(prior, 'lib/js/REC/main.js')));
  const New = await import(pathToFileURL(path.join(root, 'lib/js/REC/main.js')));
  const wideRecord = (code, bytes) => T(New.RecordT, { value_type: New.RecordType.NONE, standard: code, EXTENDED_TYPE: New.RecordTypeExtended[code], EXTENDED_VALUE: [...bytes] });
  const carried = [['SSR', ssrBack.ssr.js], ['SPE', speBack.spe.js], ['CTE', cteBack.cte.js], ['TLN', tlnBack.tln.js]];
  const rec = T(New.RECT, { version: 'plan-requests-e2e', RECORDS: carried.map(([c, b]) => wideRecord(c, b)) });
  const w = new fb.Builder(1024); New.REC.finishRECBuffer(w, rec.pack(w));
  const viaOld = Old.REC.getRootAsREC(new fb.ByteBuffer(new Uint8Array(w.asUint8Array()))).unpack();
  assert.deepStrictEqual(viaOld.RECORDS.map((r) => [r.standard, r.EXTENDED_TYPE]), carried.map(([c]) => [c, WIDE[c]]), '1.356.0 reads each record\'s standard and ordinal');
  carried.forEach(([c, b], i) => assert.equal(Buffer.compare(Buffer.from(viaOld.RECORDS[i].EXTENDED_VALUE), b), 0, `1.356.0 carries ${c} unchanged`));

  // ---- e. fbjson.
  for (const code of added) {
    const definitions = JSON.parse(fs.readFileSync(path.join(root, `lib/fbjson/${code}/main.fb.schema.json`), 'utf8')).definitions;
    for (const [name, t] of models[code].tables) for (const f of t.fields) assert.ok(definitions[name]?.properties?.[f.name], `fbjson ${name} defines ${f.name}`);
  }
  console.log(`PASS: $SSR, $SPE, $CTE, $TLN added at 0.0.1 ($CTE 0.0.2 from 1.361.0; wide ordinals CTE 341, SPE 342, SSR 343, TLN 344), ${unchanged} standards byte-identical to 1.356.0; `
    + 'an SSR with an assumed part, an SPE, a TLN, a CTE with legal review unset (reads NOT_REVIEWED) and a populated record of each are byte-equal JS -> C++ -> Go -> JS; '
    + `references are by CID, no field names a weapon or authority, dropped ASSUMED (C++) caught; ${keys} JSON keys are IDL names and JSON -> binary round-trips; `
    + '1.356.0 $REC bindings carry the new records; fbjson defines every field');
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
