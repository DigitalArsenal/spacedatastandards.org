#!/usr/bin/env node
// E2E for a metric field on a grid (package 1.361.0): DigitalArsenal/spacedatanetwork-stack#3331. $CVG carries one RF metric
// (a jammer's J/S at every cell) on an ENU_RASTER, with the emitters, receivers and provenance behind it, so a module can contour
// it into a $CVP INTERFERENCE_ZONE that names it in CVG_COVERAGE_ID:
//   a. the IDL against 1.359.0: every released $CVG slot is unchanged and in place and exactly these fields are appended, last;
//      $CVG includes $CVP and reuses its vocabularies (rflBudgetTerm, cvpAltitudeReference, CVPEmitterRef, CVPReceiverRef,
//      CVPProvenance) without a copy; $CVP is as released; no enum shadows a field; FIXED_ALTITUDE_M unset is NaN;
//   b. a J/S field on a 4 x 3 raster, an access-only H3 record as 1.359.0 wrote them, and a populated record are byte-equal after
//      JS -> C++ -> Go -> JS; unset reads NaN, UNSPECIFIED and empty, an explicit 0 dB is data; copies that drop a field are caught;
//   c. the $CVP contoured from the field takes its metric, altitude reference, emitters, receivers and provenance across
//      unchanged, in the same wire values;
//   d. flatc JSON keys are the IDL's UPPER_SNAKE names and JSON -> binary gives back each record;
//   e. the 1.359.0 bindings read the new bytes with every field they know unchanged;
//   f. fbjson defines every appended field.
// Values are wire-test values for a notional setting, not computed or measured figures.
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
const PRIOR = '037b84b154'; // 1.359.0, the last release before these additions
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-cvg-metric-field-3331-e2e-'));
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
const LATER = ['PLUME_VISIBILITY_REF_ID:string=()', 'TERRAIN_OCCLUDED:bool=false()']; // 1.390.0
const APPENDED = ['METRIC:rflBudgetTerm=UNSPECIFIED()', 'METRIC_UNITS:string=()', 'METRIC_VALUES:[double]=()', 'GRID_WIDTH:uint32=()', 'GRID_HEIGHT:uint32=()',
  'CELL_LONGITUDE_DEG:[double]=()', 'CELL_LATITUDE_DEG:[double]=()', 'CELL_ALTITUDE_M:[double]=()', 'ALTITUDE_REFERENCE:cvpAltitudeReference=UNSPECIFIED()',
  'FIXED_ALTITUDE_M:double=nan()', 'CONTRIBUTING_EMITTERS:[CVPEmitterRef]=()', 'RECEIVERS:[CVPReceiverRef]=()', 'PROVENANCE:CVPProvenance=()'];

try {
  // ---- a. The IDL.
  const prior = path.join(tmp, 'prior');
  fs.mkdirSync(prior);
  run('sh', ['-c', `git -C "${root}" archive ${PRIOR} schema lib/js/CVG | tar -x -C "${prior}"`]);
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const priorRoot = path.join(prior, 'schema');
  const now = (c) => path.join(schemaRoot, c, 'main.fbs'), was = (c) => path.join(priorRoot, c, 'main.fbs');
  const cvgWas = declared(was('CVG'), 'CVG'), cvgNow = declared(now('CVG'), 'CVG');
  assert.deepEqual(cvgNow.slice(0, cvgWas.length), cvgWas, 'CVG: every 1.359.0 slot unchanged, in place');
  assert.deepEqual(cvgNow.slice(cvgWas.length), [...APPENDED, ...LATER], 'CVG: exactly the metric field, raster, altitude, emitters, receivers and provenance appended, then the fields of 1.390.0');
  const cvgText = fs.readFileSync(now('CVG'), 'utf8').replace(/\/\/[^\n]*/g, '');
  assert.deepEqual([...cvgText.matchAll(/^include "\.\.\/(\w+)\/main\.fbs";$/gm)].map((m) => m[1]), ['CVP'], 'CVG includes $CVP for its vocabularies');
  assert.deepEqual([...cvgText.matchAll(/^\s*(table|struct|enum|union)\s+(\w+)/gm)].map((m) => m[2]), ['CVG'], 'CVG declares no type of its own beside CVG: no copied vocabulary');
  assert.equal(fs.readFileSync(now('CVP'), 'utf8'), fs.readFileSync(was('CVP'), 'utf8'), '$CVP is as released in 1.359.0');
  const model = parseIdl(schemaRoot, 'CVG');
  assert.equal(model.root, 'CVG', 'CVG: root type');
  assert.match(fs.readFileSync(now('CVG'), 'utf8'), /^file_identifier "\$CVG";$/m, 'CVG: file identifier');
  const names = new Set(model.tables.get('CVG').fields.map((f) => camel(f.name)));
  for (const e of ['rflBudgetTerm', 'cvpAltitudeReference']) assert.ok(!names.has(e) && !names.has(e.toLowerCase()), `enum ${e} cannot shadow a field of CVG`);
  for (const f of model.tables.get('CVG').fields) assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `CVG.${f.name}: UPPER_SNAKE_CASE`);
  const cvpModel = parseIdl(schemaRoot, 'CVP');
  let kept = 0;
  for (const [n, t] of cvpModel.tables) { assert.deepEqual(model.tables.get(n), t, `CVG reads ${n} exactly as $CVP declares it`); kept += 1; }
  for (const [n, e] of cvpModel.enums) { assert.deepEqual(model.enums.get(n), e, `CVG reads enum ${n} exactly as $CVP declares it`); kept += 1; }

  // ---- b. Round trip JS -> C++ -> Go -> JS.
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const lib = { CVG: await import(pathToFileURL(path.join(root, 'lib/js/CVG/main.js'))), CVP: await import(pathToFileURL(path.join(root, 'lib/js/CVP/main.js'))) };
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdscvgmf\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
  let leg = 0;
  const encode = (o, code) => { const b = new fb.Builder(4096); lib[code][code][`finish${code}Buffer`](b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
  const decode = (bytes, code) => lib[code][code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(bytes))).unpack();
  const wire = (messages, { cppDrop = null, goDrop = null } = {}) => {
    const code = 'CVG', tag = `${code}${leg++}`;
    const dir = path.join(tmp, tag); fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, l) => path.join(dir, `${name}.${l}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(o, code));
    const tables = [...new Set([code, ...closure(model, code, { arms: allArms })])];
    let cppSource = cppCopySource({ model, root: code, include: `${code}/main_generated.h`, populated: tables });
    let goSource = goCopySource({ model, root: code, pkg: code, populated: tables });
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
    fs.writeFileSync(path.join(tmp, `run${tag}/main.go`), `package main\nimport (\n "os"\n p "sdscvgmf/go${tag}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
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
  const visited = new Set();
  const populated = populate(model, lib.CVG, 'CVG', visited, { n: 1 });
  assert.deepEqual([...visited].sort(), closure(model, 'CVG').sort(), 'CVG: every table and field populated');

  // A jammer's J/S on a 4 x 3 raster for a receiving antenna 2 m above the ground. Cell (x, y) is entry y * 4 + x: x east, y north.
  const C = lib.CVG;
  const W = 4, H = 3, EPOCH = 1797811200;
  const lon = [], lat = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { lon.push(-117.5 + 0.01 * x); lat.push(35.25 + 0.01 * y); }
  const JS = [12.5, 6.25, 0, -3.5, 18.75, 9.5, 2.25, Number.NaN, 22, 11, 4.75, -1.25]; // NaN: one cell not evaluated; 0 dB is a value
  const emitter = (o) => T(C.CVPEmitterRefT, o);
  const binding = (o) => T(C.RFLModelBindingT, o);
  const param = (o) => T(C.RFLModelParameterT, o);
  const field = T(C.CVGT, {
    COVERAGE_ID: 'cvg-notional-js-1', NAME: 'NOTIONAL JAMMER J/S', GRID_SCHEME: 'ENU_RASTER', GRID_RESOLUTION: 0,
    WINDOW_START: EPOCH, WINDOW_STOP: EPOCH, STEP_SIZE: 0, COMPUTED_AT: 1797811260000n,
    METRIC: C.rflBudgetTerm.JAMMER_TO_SIGNAL, METRIC_UNITS: 'dB', METRIC_VALUES: JS, GRID_WIDTH: W, GRID_HEIGHT: H,
    CELL_LONGITUDE_DEG: lon, CELL_LATITUDE_DEG: lat, CELL_ALTITUDE_M: JS.map(() => 2), ALTITUDE_REFERENCE: C.cvpAltitudeReference.TERRAIN,
    CONTRIBUTING_EMITTERS: [
      emitter({ EMITTER_ID: 'jammer-notional', EMITTER_ROLE: C.cvpEmitterRole.INTERFERER, CENTER_FREQUENCY_MHZ: 1575.42, EIRP_DBW: 10, LATITUDE_DEG: 35.26, LONGITUDE_DEG: -117.49, ALTITUDE_M: 5 }),
      emitter({ EMITTER_ID: 'gnss-l1-notional', EMITTER_ROLE: C.cvpEmitterRole.WANTED, CENTER_FREQUENCY_MHZ: 1575.42 }),
    ],
    RECEIVERS: [T(C.CVPReceiverRefT, { RECEIVER_ID: 'rx-notional', ENDPOINT_KIND: C.rflEndpointKind.USER_TERMINAL, ANTENNA_GAIN_DBI: 0 })],
    PROVENANCE: T(C.CVPProvenanceT, {
      METHOD: C.rflMethod.MODELED, SOURCE: 'notional area-denial solve', MODULE_ID: 'notional.rf-link-budget', MODULE_VERSION: '0.0.0', TERRAIN_DATASET: 'notional-dem',
      COMPUTED_AT: 1797811260000n,
      MODELS: [
        binding({ TERM: C.rflBudgetTerm.RECEIVED_POWER, MODEL_NAME: 'notional interface specification, minimum received power', PARAMETERS: [param({ NAME: 'WANTED_RECEIVED_POWER', VALUE: -158.5, UNITS: 'dBW' })] }),
        binding({ TERM: C.rflBudgetTerm.TERRAIN_DIFFRACTION_LOSS, MODEL_NAME: 'notional diffraction model' }),
      ],
    }),
  });
  // An access-only H3 grid as 1.359.0 wrote it: no metric field.
  const access = T(C.CVGT, { COVERAGE_ID: 'cvg-notional-access', GRID_SCHEME: 'H3', GRID_RESOLUTION: 4, CELL_INDEXES: [0x8429a1dffffffffn, 0x8429a1bffffffffn],
    WINDOW_START: EPOCH, WINDOW_STOP: EPOCH + 86400, STEP_SIZE: 60, ACCESS_COUNTS: [3, 0], COVERAGE_FRACTION: [0.125, 0] });
  const back = wire([['field', field], ['access', access], ['populated', populated]]);
  for (const l of ['first', 'cpp', 'go']) {
    const r = back.field[l];
    assert.deepEqual([r.METRIC, r.METRIC_UNITS, r.GRID_SCHEME, r.GRID_WIDTH, r.GRID_HEIGHT, r.ALTITUDE_REFERENCE], [C.rflBudgetTerm.JAMMER_TO_SIGNAL, 'dB', 'ENU_RASTER', 4, 3, C.cvpAltitudeReference.TERRAIN], `${l}: a J/S field in dB on a 4 x 3 raster, above terrain`);
    for (const k of ['METRIC_VALUES', 'CELL_LONGITUDE_DEG', 'CELL_LATITUDE_DEG', 'CELL_ALTITUDE_M']) assert.equal(r[k].length, W * H, `${l}: ${k} has GRID_WIDTH * GRID_HEIGHT entries`);
    assert.ok(r.CELL_LONGITUDE_DEG[1] > r.CELL_LONGITUDE_DEG[0] && r.CELL_LATITUDE_DEG[W] > r.CELL_LATITUDE_DEG[0] && r.CELL_LONGITUDE_DEG[W] === r.CELL_LONGITUDE_DEG[0], `${l}: row-major, x east, y north`);
    assert.ok(r.METRIC_VALUES[2] === 0 && Number.isNaN(r.METRIC_VALUES[7]), `${l}: 0 dB is a value; NaN is a cell not evaluated`);
    assert.ok(Number.isNaN(r.FIXED_ALTITUDE_M), `${l}: FIXED_ALTITUDE_M unset reads NaN`);
    assert.deepEqual(r.CONTRIBUTING_EMITTERS.map((e) => e.EMITTER_ROLE), [C.cvpEmitterRole.INTERFERER, C.cvpEmitterRole.WANTED], `${l}: the jammer and the wanted signal`);
    const wanted = r.PROVENANCE.MODELS[0];
    assert.deepEqual([wanted.TERM, wanted.PARAMETERS[0].NAME, wanted.PARAMETERS[0].VALUE, wanted.PARAMETERS[0].UNITS], [C.rflBudgetTerm.RECEIVED_POWER, 'WANTED_RECEIVED_POWER', -158.5, 'dBW'], `${l}: the wanted signal's level, with its unit, under its model`);
    const a = back.access[l];
    assert.deepEqual([a.METRIC, a.METRIC_UNITS, a.METRIC_VALUES, a.GRID_WIDTH, a.CELL_LONGITUDE_DEG, a.ALTITUDE_REFERENCE, a.CONTRIBUTING_EMITTERS, a.PROVENANCE],
      [C.rflBudgetTerm.UNSPECIFIED, null, [], 0, [], C.cvpAltitudeReference.UNSPECIFIED, [], null], `${l}: an access-only grid states no metric field`);
    assert.ok(Number.isNaN(a.FIXED_ALTITUDE_M), `${l}: and no fixed altitude`);
  }
  // Controls: a copy that drops a field is caught.
  const cppDropped = wire([['field', field]], { cppDrop: '  if (s->METRIC_VALUES()) x.add_METRIC_VALUES(v_METRIC_VALUES);' });
  assert.ok(cppDropped.field.cpp.METRIC_VALUES.length === 0 && cppDropped.field.first.METRIC_VALUES.length === W * H, 'a C++ copy without METRIC_VALUES is caught');
  const goDropped = wire([['field', field]], { goDrop: 'CVGAddGRID_WIDTH(b, s.GRID_WIDTH())' });
  assert.ok(goDropped.field.go.GRID_WIDTH === 0 && goDropped.field.first.GRID_WIDTH === W, 'a Go copy without GRID_WIDTH is caught');

  // ---- c. The $CVP contoured from the field takes its vocabularies across unchanged.
  const P = lib.CVP, f = back.field.first;
  for (const [n, e] of [['rflBudgetTerm', 'JAMMER_TO_SIGNAL'], ['rflBudgetTerm', 'RECEIVED_POWER'], ['cvpAltitudeReference', 'TERRAIN'], ['cvpEmitterRole', 'INTERFERER'], ['rflEndpointKind', 'USER_TERMINAL']]) {
    assert.equal(P[n][e], C[n][e], `${n}.${e} is one wire value in $CVG and $CVP`);
  }
  const zone = T(P.CVPT, {
    COVERAGE_ID: 'cvp-notional-zone-1', GEOMETRY_KIND: P.cvpGeometryKind.INTERFERENCE_ZONE, METRIC: f.METRIC, METRIC_UNITS: f.METRIC_UNITS,
    THRESHOLD_VALUE: 6, THRESHOLD_UNITS: 'dB', THRESHOLD_COMPARISON: P.rflComparison.GREATER_THAN_OR_EQUAL, EPOCH: f.WINDOW_START,
    VERTEX_LONGITUDE_DEG: [-117.5, -117.49, -117.49, -117.5, -117.5], VERTEX_LATITUDE_DEG: [35.25, 35.25, 35.27, 35.27, 35.25], RING_OFFSETS: [0, 5], RING_POLYGON_INDEXES: [0], RING_ROLES: [P.cvpRingRole.OUTER], POLYGON_COUNT: 1,
    ALTITUDE_REFERENCE: f.ALTITUDE_REFERENCE, VERTEX_ALTITUDE_M: [2, 2, 2, 2, 2],
    GRID_SCHEME: f.GRID_SCHEME, GRID_CELL_COUNT: BigInt(f.GRID_WIDTH * f.GRID_HEIGHT), CVG_COVERAGE_ID: f.COVERAGE_ID,
    CONTRIBUTING_EMITTERS: f.CONTRIBUTING_EMITTERS.map((e) => T(P.CVPEmitterRefT, { ...e })), RECEIVERS: f.RECEIVERS.map((r) => T(P.CVPReceiverRefT, { ...r })),
    PROVENANCE: T(P.CVPProvenanceT, { ...f.PROVENANCE, MODELS: f.PROVENANCE.MODELS.map((m) => T(P.RFLModelBindingT, { ...m, PARAMETERS: m.PARAMETERS.map((p) => T(P.RFLModelParameterT, { ...p })) })) }),
  });
  const zb = new fb.Builder(4096); P.CVP.finishCVPBuffer(zb, zone.pack(zb));
  const z = P.CVP.getRootAsCVP(new fb.ByteBuffer(zb.asUint8Array())).unpack();
  assert.deepEqual([z.CVG_COVERAGE_ID, z.METRIC, z.GRID_SCHEME, Number(z.GRID_CELL_COUNT), z.ALTITUDE_REFERENCE], [f.COVERAGE_ID, f.METRIC, 'ENU_RASTER', 12, f.ALTITUDE_REFERENCE], '$CVP names its field, metric and grid');
  assert.deepStrictEqual(plain([z.CONTRIBUTING_EMITTERS, z.RECEIVERS, z.PROVENANCE]), plain([f.CONTRIBUTING_EMITTERS, f.RECEIVERS, f.PROVENANCE]), '$CVP carries the field\'s emitters, receivers and provenance unchanged');

  // ---- d. flatc JSON keys.
  const flatc = await FlatcRunner.init();
  let keys = 0;
  const files = {};
  for (const c of ['CVG', ...needs('CVG')]) files[`/schema/${c}/main.fbs`] = fs.readFileSync(path.join(schemaRoot, c, 'main.fbs'), 'utf8');
  const schemaInput = { entry: '/schema/CVG/main.fbs', files };
  const known = new Set([...model.tables.values()].flatMap((t) => t.fields.map((x) => x.name)));
  for (const [name, o] of [['field', field], ['access', access]]) {
    const bytes = encode(o, 'CVG');
    const sized = new Uint8Array(4 + bytes.length);
    new DataView(sized.buffer).setUint32(0, bytes.length, true);
    sized.set(bytes, 4);
    const out = flatc.generateJSON(schemaInput, { path: '/CVG.bin', data: sized }, { strictJson: true });
    const walk = (v) => {
      if (Array.isArray(v)) return v.forEach(walk);
      if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) { assert.ok(known.has(k) && k === k.toUpperCase(), `JSON key ${k} is an IDL field name`); keys += 1; walk(x); }
    };
    const json = JSON.parse(out.replace(/([:[,]\s*)-?nan\b/g, '$1"NaN"'));
    walk(json);
    if (name === 'field') assert.deepEqual([json.METRIC, json.ALTITUDE_REFERENCE, json.CONTRIBUTING_EMITTERS[0].EMITTER_ROLE], ['JAMMER_TO_SIGNAL', 'TERRAIN', 'INTERFERER'], 'JSON names the metric, the reference and the role');
    const backBytes = flatc.generateBinary(schemaInput, out).subarray(4);
    assert.deepStrictEqual(plain(decode(backBytes, 'CVG')), plain(decode(bytes, 'CVG')), `CVG ${name}: JSON -> binary gives back the same record`);
  }

  // ---- e. The 1.359.0 bindings read the new bytes.
  let oldKeys = 0;
  const Old = await import(pathToFileURL(path.join(prior, 'lib/js/CVG/main.js')));
  for (const name of ['field', 'access']) {
    const o = Old.CVG.getRootAsCVG(new fb.ByteBuffer(new Uint8Array(back[name].js))).unpack();
    for (const k of Object.keys(o)) { assert.deepStrictEqual(plain(o[k]), plain(back[name].first[k]), `1.359.0 reads CVG.${k} unchanged (${name})`); oldKeys += 1; }
  }

  // ---- f. fbjson.
  const definitions = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/CVG/main.fb.schema.json'), 'utf8')).definitions;
  for (const n of APPENDED.map((d) => d.split(':')[0])) assert.ok(definitions.CVG?.properties?.[n], `fbjson CVG defines ${n}`);
  console.log(`PASS: $CVG appended to only (13 fields, then those of 1.390.0; ${kept} $CVP tables and enums read as declared; $CVP as in 1.359.0); a J/S field on a 4 x 3 raster, an access-only H3 grid and a populated record `
    + `are byte-equal JS -> C++ -> Go -> JS; unset reads NaN, UNSPECIFIED and empty, 0 dB is data; dropped METRIC_VALUES (C++) and GRID_WIDTH (Go) caught; the $CVP INTERFERENCE_ZONE takes `
    + `the field's metric, grid, emitters, receivers and provenance unchanged; ${keys} JSON keys are IDL names and JSON -> binary round-trips; 1.359.0 bindings read ${oldKeys} fields unchanged; fbjson defines every appended field`);
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
