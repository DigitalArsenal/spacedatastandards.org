#!/usr/bin/env node
// E2E for the consequence assessment record $CSA (DigitalArsenal/spacedatanetwork-stack#3299, for #3202 in planning mode #3194):
//   a. the IDL against 1.358.0: only the directory $CSA and the wide ordinal CSA 345 are new, the released standards other than the ones
//      #3298 appends to ($MSR, $PLN, $RFL, $REC) are byte-identical; the naming and unknown-is-not-zero rules hold; NOTIONAL defaults true;
//   b. a debris-cloud assessment (two objects, owner and operator groups) and an RF-denial-area assessment (two sites) and a populated record
//      are byte-equal after JS -> C++ -> Go -> JS; unset reads NaN / -1, an explicit 0 is data; dropped fields are caught;
//   c. flatc JSON keys are the IDL's UPPER_SNAKE names and JSON -> binary gives back the record;
//   d. the 1.358.0 $REC bindings read a $REC carrying the new wide record with the bytes unchanged;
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
const PRIOR = '779018a42'; // 1.358.0, the last release before $CSA
const APPENDED = ['MSR', 'PLN', 'RFL', 'SBM', 'REC', 'SIT', 'ION', 'ARM', 'COT', 'DMG', 'EWR', 'FCS', 'MSL', 'PRS', 'RFE', 'RPC', 'SCN', 'SRM', 'WKS', 'WPN', 'CVG', 'CTE']; // changed since 1.358.0 (#3298 appends to the first three; #3299 appends the ordinal to $REC; 1.360.0 (#3319) appends to $ARM to $WPN; 1.361.0 appends to $MSR, $RFL, $SIT, $ION, $CVG, $PLN, $CTE)
const LATER = ['ADJ', 'DVA', 'OPS', 'ORD', 'WRS']; // added in 1.360.0 (#3319), after $CSA; scripts/e2e/p2p-ops-records.mjs checks them
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-csa-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const T = (C, o) => Object.assign(new C(), o);
const plain = (o) => JSON.parse(JSON.stringify(o, (k, v) => (typeof v === 'bigint' ? Number(v) : typeof v === 'number' && Number.isNaN(v) ? 'NaN' : v)));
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

try {
  // ---- a. The IDL.
  const prior = path.join(tmp, 'prior');
  fs.mkdirSync(prior);
  run('sh', ['-c', `git -C "${root}" archive ${PRIOR} schema lib/js/REC lib/js/SBM | tar -x -C "${prior}"`]);
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const dirs = fs.readdirSync(schemaRoot).filter((d) => !LATER.includes(d)).sort();
  assert.deepEqual(dirs, [...fs.readdirSync(path.join(prior, 'schema')), 'CSA'].sort(), 'only CSA is added since 1.358.0, before 1.360.0');
  let unchanged = 0;
  for (const dir of dirs.filter((d) => d !== 'CSA' && !APPENDED.includes(d))) {
    assert.equal(fs.readFileSync(path.join(schemaRoot, dir, 'main.fbs'), 'utf8'), fs.readFileSync(path.join(prior, 'schema', dir, 'main.fbs'), 'utf8'), `$${dir} is unchanged`);
    unchanged += 1;
  }
  const recNow = parseIdl(schemaRoot, 'REC'), recWas = parseIdl(path.join(prior, 'schema'), 'REC');
  const wide = (m) => m.enums.get('RecordTypeExtended').members.map((x) => `${x.name}=${x.value}`);
  assert.deepEqual(recNow.unions.get('RecordType').arms, recWas.unions.get('RecordType').arms, 'union RecordType is untouched');
  assert.deepEqual(wide(recNow).slice(0, wide(recWas).length), wide(recWas), 'released wide ordinals untouched');
  assert.deepEqual(wide(recNow).slice(wide(recWas).length), ['CSA=345', ...LATER.map((c, i) => `${c}=${346 + i}`)], 'CSA appended, then only the 1.360.0 standards');
  const ordinals = JSON.parse(fs.readFileSync(path.join(schemaRoot, 'REC/RECORDTYPE_ORDINALS.json'), 'utf8')).extended_ordinals;
  assert.equal(ordinals.CSA, 345, 'the ordinal contract records CSA');

  const text = fs.readFileSync(path.join(schemaRoot, 'CSA/main.fbs'), 'utf8');
  assert.match(text, /^root_type CSA;$/m, 'root type');
  assert.match(text, /^file_identifier "\$CSA";$/m, 'file identifier');
  assert.match(text, /^\/\/ Version: 0\.0\.\d+$/m, 'a new standard starts at 0.0.x');
  const model = parseIdl(schemaRoot, 'CSA');
  const incl = new Set(needs('CSA').flatMap((c) => [...parseIdl(schemaRoot, c).tables.keys()]));
  const own = [...model.tables.keys()].filter((n) => !incl.has(n));
  assert.deepEqual(own.sort(), ['CSA', 'CSAAffected', 'CSAGroup'], 'three own tables');
  for (const name of own) {
    const seen = new Set();
    for (const f of model.tables.get(name).fields) {
      assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `${name}.${f.name}: UPPER_SNAKE_CASE`);
      assert.ok(!seen.has(f.name), `${name}.${f.name}: unique`); seen.add(f.name);
      if (['double', 'float'].includes(f.elem) && !f.vector) assert.equal(f.def, 'nan', `${name}.${f.name}: unknown is NaN`);
      if (f.elem === 'int') assert.equal(f.def, '-1', `${name}.${f.name}: an unstated count is -1`);
    }
  }
  const camel = (s) => s.toLowerCase().replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
  const fieldNames = new Set(own.flatMap((n) => model.tables.get(n).fields.map((f) => camel(f.name))));
  for (const [name, e] of model.enums) {
    if (!name.startsWith('csa')) continue;
    assert.deepEqual(e.members[0], { name: 'UNSPECIFIED', value: 0 }, `${name}: UNSPECIFIED = 0 first`);
    e.members.forEach((m, i) => assert.equal(m.value, i, `${name}.${m.name}: dense and in order`));
    assert.ok(!fieldNames.has(name) && !fieldNames.has(name.toLowerCase()), `enum ${name} cannot shadow a field`);
  }
  const field = (table, name) => model.tables.get(table).fields.find((f) => f.name === name);
  assert.equal(field('CSA', 'NOTIONAL').def, 'true', 'notional unless stated');
  assert.equal(field('CSA', 'EVENT').elem, 'XRCArtifact', 'the event is cited by CID');
  assert.equal(field('CSA', 'PROBABILITY_ALGORITHM').elem, 'cqrProbabilityAlgorithm', 'reuses $CQR probability algorithms');
  assert.equal(field('CSA', 'PROPAGATOR').elem, 'tmxPropagatorKind', 'reuses the propagator kinds');

  // ---- b. Round trip JS -> C++ -> Go -> JS.
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const L = await import(pathToFileURL(path.join(root, 'lib/js/CSA/main.js')));
  const LS = await import(pathToFileURL(path.join(root, 'lib/js/SBM/main.js')));
  const sbmModel = parseIdl(schemaRoot, 'SBM');
  const libOf = { CSA: L, SBM: LS }, modelOf = { CSA: model, SBM: sbmModel };
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdscsa\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
  let leg = 0;
  const encode = (o, code = 'CSA') => { const b = new fb.Builder(4096); libOf[code][code][`finish${code}Buffer`](b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
  const decode = (bytes, code = 'CSA') => libOf[code][code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(bytes))).unpack();
  const wire = (messages, { cppDrop = null, goDrop = null, code = 'CSA' } = {}) => {
    const model = modelOf[code];
    const tag = `${code}${leg++}`;
    const dir = path.join(tmp, tag); fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, l) => path.join(dir, `${name}.${l}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(o, code));
    const copyTables = closure(model, code);
    let cppSource = cppCopySource({ model, root: code, include: `${code}/main_generated.h`, populated: copyTables });
    let goSource = goCopySource({ model, root: code, pkg: code, populated: copyTables });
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
    fs.writeFileSync(path.join(tmp, `run${tag}/main.go`), `package main\nimport (\n "os"\n p "sdscsa/go${tag}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
    run('go', ['run', '-mod=mod', `./run${tag}`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);
    const back = {};
    for (const [name, o] of messages) {
      const js = fs.readFileSync(file(name, 'js'));
      const first = decode(js, code);
      assert.deepStrictEqual(first, o, `${name}: JS changed a field`);
      back[name] = { js, first, cpp: decode(fs.readFileSync(file(name, 'cpp')), code), go: decode(fs.readFileSync(file(name, 'go')), code) };
      if (!cppDrop && !goDrop) for (const l of ['cpp', 'go']) {
        assert.deepStrictEqual(back[name][l], first, `${name}: ${l} changed a field`);
        assert.equal(Buffer.compare(encode(back[name][l], code), js), 0, `${name}: the ${l} leg re-encodes to the JS bytes`);
      }
    }
    return back;
  };
  const populatedOf = () => {
    const visited = new Set();
    const o = populate(model, L, 'CSA', visited, { n: 1 });
    assert.deepEqual([...visited].sort(), closure(model, 'CSA').sort(), 'CSA: every table and field populated');
    return o;
  };

  const sbmCid = cidOf(Buffer.from('notional $SBM breakup'));
  const cvpCid = cidOf(Buffer.from('notional $CVP interference zone'));
  const ref = (standard, cid) => T(L.XRCArtifactT, { STANDARD: standard, CID: cid, AVAILABLE_AT: '2026-12-20T05:00:00Z' });
  const common = { NOTIONAL: true, METHOD_ID: 'screen_debris_cloud', IMPLEMENTATION_ID: 'org.sdn.analysis.consequence', IMPLEMENTATION_VERSION: '0.0.0-e2e', BASIS: L.msrBasis.COMPUTED,
    COMPUTED_AT: '2026-12-20T05:30:00Z', INPUTS: [ref('SBM', sbmCid)] };
  const affected = (o) => T(L.CSAAffectedT, o);
  const debris = T(L.CSAT, { ...common, ID: 'csa-debris', EVENT_KIND: L.csaEventKind.DEBRIS_CLOUD, EVENT: ref('SBM', sbmCid), START_TIME: '2026-12-21T00:00:00Z', STOP_TIME: '2026-12-28T00:00:00Z',
    PROPAGATOR: L.tmxPropagatorKind.SGP4, STEP_S: 60, THRESHOLD_M: 5000, PROBABILITY_ALGORITHM: L.cqrProbabilityAlgorithm.FOSTER, FRAGMENT_COUNT: 420, SCREENED_COUNT: 9000,
    AFFECTED: [
      affected({ KIND: L.csaAffectedKind.SPACE_OBJECT, ID: 'sat-60001', NORAD_CAT_ID: 60001, NAME: 'NOTIONAL SAT A', OWNER: 'US', OWNER_SCHEME: L.csaOwnerScheme.LEGACY_COUNTRY_CODE,
        OPERATOR_IDS: ['op-alpha'], ENCOUNTER_COUNT: 3, FRAGMENT_COUNT: 2, MIN_MISS_DISTANCE_M: 850, FIRST_TCA: '2026-12-21T03:10:00Z', MAX_PROBABILITY: 2.5e-5 }),
      affected({ KIND: L.csaAffectedKind.SPACE_OBJECT, ID: 'sat-60002', NORAD_CAT_ID: 60002, NAME: 'NOTIONAL SAT B', OWNER: 'PRC', OWNER_SCHEME: L.csaOwnerScheme.LEGACY_COUNTRY_CODE,
        OPERATOR_IDS: ['op-beta', 'op-gamma'], ENCOUNTER_COUNT: 1, FRAGMENT_COUNT: 1, MIN_MISS_DISTANCE_M: 4200, FIRST_TCA: '2026-12-22T11:00:00Z' }),
    ],
    GROUPS: [
      T(L.CSAGroupT, { KEY_KIND: L.csaGroupKind.OWNER, KEY: 'US', AFFECTED_COUNT: 1, ENCOUNTER_COUNT: 3, MAX_PROBABILITY: 2.5e-5 }),
      T(L.CSAGroupT, { KEY_KIND: L.csaGroupKind.OWNER, KEY: 'PRC', AFFECTED_COUNT: 1, ENCOUNTER_COUNT: 1 }),
      T(L.CSAGroupT, { KEY_KIND: L.csaGroupKind.OPERATOR, KEY: 'op-alpha', AFFECTED_COUNT: 1, ENCOUNTER_COUNT: 3, MAX_PROBABILITY: 2.5e-5 }),
    ] });
  const area = T(L.CSAT, { ...common, ID: 'csa-area', METHOD_ID: 'find_sites_in_area', EVENT_KIND: L.csaEventKind.RF_DENIAL_AREA, EVENT: ref('CVP', cvpCid),
    INPUTS: [ref('CVP', cvpCid)], START_TIME: '2026-12-21T00:00:00Z', STOP_TIME: '2026-12-22T00:00:00Z', SCREENED_COUNT: 1200,
    AFFECTED: [
      affected({ KIND: L.csaAffectedKind.GROUND_SITE, ID: 'sit-900', NAME: 'NOTIONAL GROUND STATION', OWNER: '840', OWNER_SCHEME: L.csaOwnerScheme.ISO_3166_NUMERIC, OPERATOR_IDS: ['org-delta'] }),
      affected({ KIND: L.csaAffectedKind.GROUND_SITE, ID: 'sit-901', NAME: 'NOTIONAL TELEPORT', OWNER: '276', OWNER_SCHEME: L.csaOwnerScheme.ISO_3166_NUMERIC }),
    ],
    GROUPS: [T(L.CSAGroupT, { KEY_KIND: L.csaGroupKind.OWNER, KEY: '840', AFFECTED_COUNT: 1 }), T(L.CSAGroupT, { KEY_KIND: L.csaGroupKind.OWNER, KEY: '276', AFFECTED_COUNT: 1 })] });
  const back = wire([['debris', debris], ['area', area], ['populated', populatedOf()]]);
  for (const l of ['first', 'cpp', 'go']) {
    const d = back.debris[l], a = back.area[l];
    assert.deepEqual(d.AFFECTED.map((x) => [x.ID, x.OWNER, x.OPERATOR_IDS.length, x.ENCOUNTER_COUNT]), [['sat-60001', 'US', 1, 3], ['sat-60002', 'PRC', 2, 1]], `${l}: affected objects and their order`);
    assert.ok(Number.isNaN(d.AFFECTED[1].MAX_PROBABILITY), `${l}: a probability not computed reads NaN, never zero`);
    assert.deepEqual(d.GROUPS.map((g) => [g.KEY_KIND, g.KEY, g.AFFECTED_COUNT]), [[L.csaGroupKind.OWNER, 'US', 1], [L.csaGroupKind.OWNER, 'PRC', 1], [L.csaGroupKind.OPERATOR, 'op-alpha', 1]], `${l}: owner and operator groups`);
    assert.deepEqual([d.EVENT.STANDARD, d.EVENT.CID, a.EVENT.STANDARD, a.EVENT.CID], ['SBM', sbmCid, 'CVP', cvpCid], `${l}: the events are cited by CID`);
    assert.deepEqual(a.AFFECTED.map((x) => [x.KIND, x.NORAD_CAT_ID, x.ENCOUNTER_COUNT, x.OWNER_SCHEME]), [[L.csaAffectedKind.GROUND_SITE, 0, -1, L.csaOwnerScheme.ISO_3166_NUMERIC], [L.csaAffectedKind.GROUND_SITE, 0, -1, L.csaOwnerScheme.ISO_3166_NUMERIC]], `${l}: sites carry no NORAD number and no encounter count`);
  }
  // Unset reads as stated in the IDL.
  const bare = decode(encode(T(L.CSAT, { ID: 'x' })));
  assert.deepEqual([bare.NOTIONAL, bare.FRAGMENT_COUNT, bare.SCREENED_COUNT, bare.EVENT_KIND, bare.AFFECTED.length], [true, -1, -1, L.csaEventKind.UNSPECIFIED, 0], 'a bare record is notional with nothing stated');
  assert.ok(Number.isNaN(bare.STEP_S) && Number.isNaN(bare.THRESHOLD_M), 'and no step or distance');
  const zero = decode(encode(T(L.CSAT, { ID: 'z', AFFECTED: [affected({ ID: 'o', MAX_PROBABILITY: 0, ENCOUNTER_COUNT: 0 })] }))).AFFECTED[0];
  assert.deepEqual([zero.MAX_PROBABILITY, zero.ENCOUNTER_COUNT], [0, 0], 'an explicit zero is data');
  // Controls: a copy that drops a field is caught.
  const cppDropped = wire([['debris', debris]], { cppDrop: 'x.add_MIN_MISS_DISTANCE_M(s->MIN_MISS_DISTANCE_M());' });
  assert.ok(Number.isNaN(cppDropped.debris.cpp.AFFECTED[0].MIN_MISS_DISTANCE_M), 'a C++ copy without MIN_MISS_DISTANCE_M reads NaN');
  assert.notDeepStrictEqual(cppDropped.debris.cpp, cppDropped.debris.first, 'and the comparison catches it');
  const goDropped = wire([['debris', debris]], { goDrop: 'CSAGroupAddKEY(b, v_KEY)' });
  assert.notDeepStrictEqual(goDropped.debris.go.GROUPS.map((g) => g.KEY), debris.GROUPS.map((g) => g.KEY), 'a Go copy without KEY is caught');

  // $SBM (stack #3301): the appended impactor velocity, impactor class, mass-conservation setting and explosion scale factor.
  const sbmPrior = parseIdl(path.join(prior, 'schema'), 'SBM');
  const sbmNames = (m) => m.tables.get('SBM').fields.map((f) => f.name);
  assert.deepEqual(sbmNames(sbmModel).slice(0, sbmNames(sbmPrior).length), sbmNames(sbmPrior), '$SBM: every released slot unchanged, in place');
  assert.deepEqual(sbmNames(sbmModel).slice(sbmNames(sbmPrior).length), ['IMPACTOR_VELOCITY_X_KM_PER_S', 'IMPACTOR_VELOCITY_Y_KM_PER_S', 'IMPACTOR_VELOCITY_Z_KM_PER_S', 'IMPACTOR_OBJECT_CLASS', 'ENFORCE_MASS_CONSERVATION', 'EXPLOSION_SCALE_FACTOR'], '$SBM: six fields appended last');
  assert.deepEqual(sbmModel.enums.get('sbmMassConservation').members.map((m) => m.name), ['UNSPECIFIED', 'OFF', 'ON'], 'sbmMassConservation');
  const sbmFull = T(LS.SBMT, { MESSAGE_ID: 'sbm-1', EVENT_TYPE: LS.sbmEventType.COLLISION, OBJECT_CLASS: LS.sbmObjectClass.SPACECRAFT, EPOCH: '2026-12-21T00:00:00Z', REF_FRAME: 'GCRF', NORAD_CAT_ID: 60001, SEED: 42,
    IMPACTOR_MASS_KG: 12, RELATIVE_VELOCITY_M_PER_S: 9500, IMPACTOR_VELOCITY_X_KM_PER_S: -7.5, IMPACTOR_VELOCITY_Y_KM_PER_S: 0, IMPACTOR_VELOCITY_Z_KM_PER_S: 1.25,
    IMPACTOR_OBJECT_CLASS: LS.sbmObjectClass.ROCKET_BODY, ENFORCE_MASS_CONSERVATION: LS.sbmMassConservation.ON, EXPLOSION_SCALE_FACTOR: 1.5, ASSUMPTIONS: ['notional'] });
  const sbmPopulated = (() => { const visited = new Set(); const o = populate(sbmModel, LS, 'SBM', visited, { n: 1 }); assert.deepEqual([...visited].sort(), closure(sbmModel, 'SBM').sort(), 'SBM: every table and field populated'); return o; })();
  const sbmBack = wire([['full', sbmFull], ['populated', sbmPopulated]], { code: 'SBM' });
  for (const l of ['first', 'cpp', 'go']) {
    const r = sbmBack.full[l];
    assert.deepEqual([r.IMPACTOR_VELOCITY_X_KM_PER_S, r.IMPACTOR_VELOCITY_Y_KM_PER_S, r.IMPACTOR_VELOCITY_Z_KM_PER_S, r.IMPACTOR_OBJECT_CLASS, r.ENFORCE_MASS_CONSERVATION, r.EXPLOSION_SCALE_FACTOR],
      [-7.5, 0, 1.25, LS.sbmObjectClass.ROCKET_BODY, LS.sbmMassConservation.ON, 1.5], `${l}: the new $SBM fields; an explicit 0 velocity component is data`);
  }
  const sbmBare = decode(encode(T(LS.SBMT, { MESSAGE_ID: 'old' }), 'SBM'), 'SBM');
  assert.ok([sbmBare.IMPACTOR_VELOCITY_X_KM_PER_S, sbmBare.IMPACTOR_VELOCITY_Y_KM_PER_S, sbmBare.IMPACTOR_VELOCITY_Z_KM_PER_S, sbmBare.EXPLOSION_SCALE_FACTOR].every(Number.isNaN), 'an $SBM that states no impactor velocity or scale reads NaN, never zero');
  assert.deepEqual([sbmBare.IMPACTOR_OBJECT_CLASS, sbmBare.ENFORCE_MASS_CONSERVATION], [LS.sbmObjectClass.UNKNOWN, LS.sbmMassConservation.UNSPECIFIED], 'and no class and no mass-conservation setting');
  const OldS = await import(pathToFileURL(path.join(prior, 'lib/js/SBM/main.js')));
  const oldReads = OldS.SBM.getRootAsSBM(new fb.ByteBuffer(new Uint8Array(sbmBack.full.js))).unpack();
  for (const k of Object.keys(oldReads)) assert.deepStrictEqual(plain(oldReads[k]), plain(sbmBack.full.first[k]), `1.358.0 reads $SBM.${k} of a record with the new fields unchanged`);

  // ---- c. flatc JSON keys.
  const flatc = await FlatcRunner.init();
  const files = {};
  for (const c of ['CSA', ...needs('CSA')]) files[`/schema/${c}/main.fbs`] = fs.readFileSync(path.join(schemaRoot, c, 'main.fbs'), 'utf8');
  const schemaInput = { entry: '/schema/CSA/main.fbs', files };
  let keys = 0;
  for (const [name, o] of [['debris', debris], ['area', area]]) {
    const bytes = encode(o);
    const sized = new Uint8Array(4 + bytes.length);
    new DataView(sized.buffer).setUint32(0, bytes.length, true);
    sized.set(bytes, 4);
    const out = flatc.generateJSON(schemaInput, { path: '/CSA.bin', data: sized }, { strictJson: true });
    const known = new Set([...model.tables.values()].flatMap((t) => t.fields.map((f) => f.name)));
    const walk = (v) => {
      if (Array.isArray(v)) return v.forEach(walk);
      if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) { assert.ok(known.has(k) && k === k.toUpperCase(), `JSON key ${k} is an IDL field name`); keys += 1; walk(x); }
    };
    walk(JSON.parse(out.replace(/(:\s*)-?nan\b/g, '$1"NaN"')));
    const backBytes = flatc.generateBinary(schemaInput, out).subarray(4);
    assert.deepStrictEqual(plain(decode(backBytes)), plain(decode(bytes)), `${name}: JSON -> binary gives back the same record`);
  }

  // ---- d. The 1.358.0 $REC bindings read the new wide record.
  const Old = await import(pathToFileURL(path.join(prior, 'lib/js/REC/main.js')));
  const New = await import(pathToFileURL(path.join(root, 'lib/js/REC/main.js')));
  const rec = T(New.RECT, { version: 'csa-e2e', RECORDS: [back.debris.js, back.area.js].map((b) => T(New.RecordT, { value_type: New.RecordType.NONE, standard: 'CSA', EXTENDED_TYPE: New.RecordTypeExtended.CSA, EXTENDED_VALUE: [...b] })) });
  const w = new fb.Builder(1024); New.REC.finishRECBuffer(w, rec.pack(w));
  const viaOld = Old.REC.getRootAsREC(new fb.ByteBuffer(new Uint8Array(w.asUint8Array()))).unpack();
  assert.deepStrictEqual(viaOld.RECORDS.map((r) => [r.standard, r.EXTENDED_TYPE]), [['CSA', 345], ['CSA', 345]], '1.358.0 reads each record\'s standard and ordinal');
  [back.debris.js, back.area.js].forEach((b, i) => assert.equal(Buffer.compare(Buffer.from(viaOld.RECORDS[i].EXTENDED_VALUE), b), 0, `1.358.0 carries record ${i} unchanged`));

  // ---- e. fbjson.
  const definitions = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/CSA/main.fb.schema.json'), 'utf8')).definitions;
  for (const [name, t] of model.tables) if (own.includes(name)) for (const f of t.fields) assert.ok(definitions[name]?.properties?.[f.name], `fbjson ${name} defines ${f.name}`);
  console.log(`PASS: $CSA added (wide ordinal 345), ${unchanged} standards byte-identical to 1.358.0; a debris-cloud assessment, an RF-denial-area assessment and a populated record are byte-equal JS -> C++ -> Go -> JS; `
    + `unset reads NaN and -1, zero is data, dropped MIN_MISS_DISTANCE_M (C++) and KEY (Go) caught; ${keys} JSON keys are IDL names and JSON -> binary round-trips; 1.358.0 $REC bindings carry the new record; fbjson defines every field`);
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
