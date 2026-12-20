#!/usr/bin/env node
// E2E for space weather in link figures (package 1.361.0): DigitalArsenal/spacedatanetwork-stack#3304 ($MSR states the space
// weather a value used and what cost the block its time), #3282 ($SIT states a site's rain climate for ITU-R P.618) and #3305
// ($ION states the frequency, ray and signal of S4 and STEC):
//   a. the IDL against 1.358.0: every released table slot and enum value of $MSR, $RFL, $SIT and $ION is unchanged and in place,
//      and exactly these fields and values are appended, last; the outage cause reuses $RFL's rflConstraint (no copy); new
//      enums start UNSPECIFIED = 0 and shadow no field; unknown doubles are NaN;
//   b. a path-availability row with space weather and its outage causes, a row with none, a GNSS scintillation observation, a
//      site with its rain climate, and a populated record of each standard are byte-equal after JS -> C++ -> Go -> JS; unset reads
//      NaN, UNSPECIFIED and empty, an explicit 0 is data; copies that drop a field are caught;
//   c. flatc JSON keys are the IDL's UPPER_SNAKE names and JSON -> binary gives back each record;
//   d. the 1.358.0 bindings read the new bytes with every field they know unchanged;
//   e. fbjson defines every appended field.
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
const PRIOR = '779018a42'; // 1.358.0, the last release before 1.359.0 and these additions
const CODES = ['MSR', 'ION', 'SIT'];
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-space-weather-link-e2e-'));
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

try {
  // ---- a. The IDL.
  const prior = path.join(tmp, 'prior');
  fs.mkdirSync(prior);
  run('sh', ['-c', `git -C "${root}" archive ${PRIOR} schema lib/js/MSR lib/js/ION lib/js/SIT | tar -x -C "${prior}"`]);
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const priorRoot = path.join(prior, 'schema');
  const now = (c) => path.join(schemaRoot, c, 'main.fbs'), was = (c) => path.join(priorRoot, c, 'main.fbs');
  const members = (where, code, name) => parseIdl(where, code).enums.get(name)?.members.map((m) => `${m.name}=${m.value}`);
  const enumAppended = (code, name, extra) => {
    const a = members(priorRoot, code, name), b = members(schemaRoot, code, name);
    assert.deepEqual(b.slice(0, a.length), a, `${name}: released values untouched`);
    assert.deepEqual(b.slice(a.length), extra, `${name}: exactly the new values appended`);
  };
  const D = (n) => `${n}:double=nan()`;
  // #3304: $MSR (1.359.0 appended its DOP figures first; plan-measure-records.mjs checks those).
  const msrWas = declared(was('MSR'), 'MSR'), msrNow = declared(now('MSR'), 'MSR');
  assert.deepEqual(msrNow.slice(0, msrWas.length), msrWas, 'MSR: every 1.358.0 slot unchanged, in place');
  // GAPS and GAP_COUNT_OVER_THRESHOLD follow them (#3344; scripts/e2e/plan-side-gaps-records.mjs checks those).
  assert.deepEqual(msrNow.slice(-4), ['SPACE_WEATHER_SOURCES:[msrSpaceWeatherSource]=()', 'OUTAGE_CAUSES:[MSROutageCause]=()', 'GAPS:[MSRGap]=()', 'GAP_COUNT_OVER_THRESHOLD:int=-1()'],
    'MSR: SPACE_WEATHER_SOURCES and OUTAGE_CAUSES appended, then only GAPS and GAP_COUNT_OVER_THRESHOLD');
  assert.deepEqual(declared(now('MSR'), 'MSROutageCause'), ['LIMITING_CONSTRAINT:rflConstraint=UNSPECIFIED()', 'LIMITING_CONSTRAINT_NOTE:string=()', D('OUTAGE_S'), D('MAX_LOSS_DB')], 'MSROutageCause');
  assert.deepEqual(members(schemaRoot, 'MSR', 'msrSpaceWeatherSource'), ['UNSPECIFIED=0', 'NONE=1', 'SWS_SERIES=2', 'SWA_MESSAGE=3', 'SPW_INDICES=4', 'ION_OBSERVATION=5', 'CLIMATOLOGY=6'], 'msrSpaceWeatherSource');
  assert.deepEqual([...fs.readFileSync(now('MSR'), 'utf8').matchAll(/^include "\.\.\/(\w+)\/main\.fbs";$/gm)].map((m) => m[1]), ['RFL', 'TMX', 'XRC'], 'MSR includes $RFL for its constraint vocabulary');
  assert.ok(![...parseIdl(schemaRoot, 'MSR').enums.keys()].some((n) => n.startsWith('msr') && n.toLowerCase().includes('constraint')), 'MSR copies no constraint enum');
  enumAppended('RFL', 'rflConstraint', ['IONOSPHERIC_SCINTILLATION=28', 'IONOSPHERIC_ABSORPTION=29']);
  // #3282: $SIT rain climate as two quantity kinds.
  enumAppended('SIT', 'sitQuantityKind', ['RAIN_RATE_0_01_PERCENT=5', 'RAIN_HEIGHT=6']);
  // #3305: $ION frequency, ray and signal.
  const ionWas = declared(was('ION'), 'ION'), ionNow = declared(now('ION'), 'ION');
  assert.deepEqual(ionNow.slice(0, ionWas.length), ionWas, 'ION: every released slot unchanged, in place');
  assert.deepEqual(ionNow.slice(ionWas.length), [D('S4_FREQUENCY_HZ'), D('RAY_ELEVATION_DEG'), D('RAY_AZIMUTH_DEG'), D('IPP_LATITUDE_DEG'), D('IPP_LONGITUDE_DEG'), D('IPP_HEIGHT_KM'),
    'SIGNAL_SYSTEM:ionoSignalSystem=UNSPECIFIED()', 'SIGNAL_CODE:string=()'], 'ION: exactly the new fields appended, last');
  assert.deepEqual(members(schemaRoot, 'ION', 'ionoSignalSystem'), ['UNSPECIFIED=0', 'GPS=1', 'GLONASS=2', 'GALILEO=3', 'BEIDOU=4', 'QZSS=5', 'IRNSS=6', 'SBAS=7', 'BEACON=8', 'SATCOM=9'], 'ionoSignalSystem');
  // Everything else in these four standards is as released (rflBudgetTerm gained JAMMER_TO_SIGNAL in 1.359.0).
  let kept = 0;
  for (const code of ['MSR', 'RFL', 'SIT', 'ION']) {
    const a = parseIdl(priorRoot, code), b = parseIdl(schemaRoot, code);
    for (const [name, t] of a.tables) if (!['MSR', 'ION'].includes(name)) { assert.deepEqual(b.tables.get(name), t, `${code}: table ${name} unchanged`); kept += 1; }
    for (const [name, e] of a.enums) if (!['rflConstraint', 'sitQuantityKind', 'rflBudgetTerm'].includes(name)) { assert.deepEqual(b.enums.get(name), e, `${code}: enum ${name} unchanged`); kept += 1; }
    assert.equal(b.root, code, `${code}: root type`);
    assert.match(fs.readFileSync(now(code), 'utf8'), new RegExp(`^file_identifier "\\$${code}";$`, 'm'), `${code}: file identifier`);
  }
  for (const [code, table, enums] of [['MSR', 'MSR', ['msrSpaceWeatherSource']], ['MSR', 'MSROutageCause', []], ['ION', 'ION', ['ionoSignalSystem']]]) {
    const fields = parseIdl(schemaRoot, code).tables.get(table).fields;
    const names = new Set(fields.map((f) => camel(f.name)));
    for (const e of enums) assert.ok(!names.has(e) && !names.has(e.toLowerCase()), `enum ${e} cannot shadow a field of ${table}`);
    for (const f of fields) assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `${table}.${f.name}: UPPER_SNAKE_CASE`);
  }

  // ---- b. Round trip JS -> C++ -> Go -> JS.
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const lib = {}, model = {};
  for (const c of CODES) { lib[c] = await import(pathToFileURL(path.join(root, `lib/js/${c}/main.js`))); model[c] = parseIdl(schemaRoot, c); }
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsswl\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
  let leg = 0;
  const encode = (o, code) => { const b = new fb.Builder(4096); lib[code][code][`finish${code}Buffer`](b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
  const decode = (bytes, code) => lib[code][code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(bytes))).unpack();
  const wire = (code, messages, { cppDrop = null, goDrop = null } = {}) => {
    const m = model[code], tag = `${code}${leg++}`;
    const dir = path.join(tmp, tag); fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, l) => path.join(dir, `${name}.${l}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(o, code));
    const tables = [...new Set([code, ...closure(m, code, { arms: allArms })])]; // every arm of $SIT's REFERENCE_FRAME union has a copy
    let cppSource = cppCopySource({ model: m, root: code, include: `${code}/main_generated.h`, populated: tables });
    let goSource = goCopySource({ model: m, root: code, pkg: code, populated: tables });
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
    fs.writeFileSync(path.join(tmp, `run${tag}/main.go`), `package main\nimport (\n "os"\n p "sdsswl/go${tag}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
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
  const populatedOf = (code) => {
    const visited = new Set();
    const o = populate(model[code], lib[code], code, visited, { n: 1 });
    assert.deepEqual([...visited].sort(), closure(model[code], code).sort(), `${code}: every table and field populated`);
    return o;
  };

  // #3304: a path-availability row that used $SWS and $ION, with four causes; a row with no space weather and no outage.
  const M = lib.MSR;
  const ref = (standard, cid) => T(M.XRCArtifactT, { STANDARD: standard, CID: cid, AVAILABLE_AT: '2026-12-20T06:00:00Z' });
  const cause = (o) => T(M.MSROutageCauseT, o);
  const row = (o) => T(M.MSRT, { PLAN_ID: 'plan-notional', TASK_ID: 'path-ka', START_TIME: '2026-12-21T00:00:00Z', STOP_TIME: '2026-12-22T00:00:00Z', BASIS: M.msrBasis.COMPUTED,
    METHOD_ID: 'evaluate_path_availability', STEP_S: 60, COMPUTED_AT: '2026-12-20T07:00:00Z', ...o });
  const withSw = row({ VALUE: 96.25, LONGEST_GAP_S: 1800, WEATHER_SOURCE: M.msrWeatherSource.WXF_FIELD,
    INPUTS: [ref('PLN', 'bafkreiplan'), ref('WXF', 'bafkreiwxf'), ref('SWS', 'bafkreisws'), ref('ION', 'bafkreiion')],
    SPACE_WEATHER_SOURCES: [M.msrSpaceWeatherSource.SWS_SERIES, M.msrSpaceWeatherSource.ION_OBSERVATION],
    OUTAGE_CAUSES: [
      cause({ LIMITING_CONSTRAINT: M.rflConstraint.RAIN_ATTENUATION, OUTAGE_S: 1800, MAX_LOSS_DB: 12.5 }),
      cause({ LIMITING_CONSTRAINT: M.rflConstraint.IONOSPHERIC_SCINTILLATION, OUTAGE_S: 900, MAX_LOSS_DB: 6.25 }),
      cause({ LIMITING_CONSTRAINT: M.rflConstraint.IONOSPHERIC_ABSORPTION, OUTAGE_S: 420, MAX_LOSS_DB: 20 }),
      cause({ LIMITING_CONSTRAINT: M.rflConstraint.ELEVATION_MASK, OUTAGE_S: 120 }),
    ] });
  const none = row({ VALUE: 100, LONGEST_GAP_S: 0, WEATHER_SOURCE: M.msrWeatherSource.NONE, SPACE_WEATHER_SOURCES: [M.msrSpaceWeatherSource.NONE], OUTAGE_CAUSES: [] });
  const msrBack = wire('MSR', [['sw', withSw], ['none', none], ['populated', populatedOf('MSR')]]);
  for (const l of ['first', 'cpp', 'go']) {
    const r = msrBack.sw[l];
    assert.deepEqual(r.SPACE_WEATHER_SOURCES, [M.msrSpaceWeatherSource.SWS_SERIES, M.msrSpaceWeatherSource.ION_OBSERVATION], `${l}: both space-weather sources`);
    assert.deepEqual(r.OUTAGE_CAUSES.map((c) => [c.LIMITING_CONSTRAINT, c.OUTAGE_S]), [[M.rflConstraint.RAIN_ATTENUATION, 1800], [M.rflConstraint.IONOSPHERIC_SCINTILLATION, 900], [M.rflConstraint.IONOSPHERIC_ABSORPTION, 420], [M.rflConstraint.ELEVATION_MASK, 120]], `${l}: causes, highest first`);
    assert.equal(r.OUTAGE_CAUSES.reduce((s, c) => s + c.OUTAGE_S, 0), 86400 - (86400 * r.VALUE) / 100, `${l}: causes add up to the time the condition did not hold`);
    assert.ok(Number.isNaN(r.OUTAGE_CAUSES[3].MAX_LOSS_DB), `${l}: a constraint that is not a loss reads NaN`);
    assert.deepEqual([msrBack.none[l].SPACE_WEATHER_SOURCES, msrBack.none[l].OUTAGE_CAUSES], [[M.msrSpaceWeatherSource.NONE], []], `${l}: [NONE] and no outage`);
  }
  const msrBare = decode(encode(T(M.MSRT, { PLAN_ID: 'p', TASK_ID: 't' }), 'MSR'), 'MSR');
  assert.deepEqual([msrBare.SPACE_WEATHER_SOURCES, msrBare.OUTAGE_CAUSES], [[], []], 'a row that states no space weather reads empty: not stated');
  const bareCause = decode(encode(T(M.MSRT, { PLAN_ID: 'p', TASK_ID: 't', OUTAGE_CAUSES: [cause({})] }), 'MSR'), 'MSR').OUTAGE_CAUSES[0];
  assert.ok(bareCause.LIMITING_CONSTRAINT === M.rflConstraint.UNSPECIFIED && Number.isNaN(bareCause.OUTAGE_S) && Number.isNaN(bareCause.MAX_LOSS_DB), 'an unset cause reads UNSPECIFIED and NaN');

  // #3305: one GNSS scintillation observation (one station, one ray).
  const I = lib.ION;
  const ion = T(I.IONT, { ID: 'ion-notional-1', SOURCE: I.ionoSource.GPS_TEC, STATION_ID: 'stn-notional', LATITUDE: 18.5, LONGITUDE: -66.75, ALTITUDE: 120,
    START_TIME: '2026-12-20T02:00:00Z', STOP_TIME: '2026-12-20T02:01:00Z', STEC: 38.5, S4: 0.42, S4_FREQUENCY_HZ: 1575420000, RAY_ELEVATION_DEG: 35.25, RAY_AZIMUTH_DEG: 0,
    IPP_LATITUDE_DEG: 22.0, IPP_LONGITUDE_DEG: -66.5, IPP_HEIGHT_KM: 350, SIGNAL_SYSTEM: I.ionoSignalSystem.GPS, SIGNAL_CODE: 'S1C' });
  const ionBack = wire('ION', [['obs', ion], ['populated', populatedOf('ION')]]);
  for (const l of ['first', 'cpp', 'go']) {
    const r = ionBack.obs[l];
    assert.deepEqual([r.S4, r.S4_FREQUENCY_HZ, r.RAY_ELEVATION_DEG, r.RAY_AZIMUTH_DEG, r.IPP_HEIGHT_KM, r.SIGNAL_SYSTEM, r.SIGNAL_CODE], [0.42, 1575420000, 35.25, 0, 350, I.ionoSignalSystem.GPS, 'S1C'], `${l}: S4 with its frequency, ray and signal; azimuth 0 (north) is data`);
  }
  const ionBare = decode(encode(T(I.IONT, { ID: 'old', S4: 0.3 }), 'ION'), 'ION');
  assert.ok([ionBare.S4_FREQUENCY_HZ, ionBare.RAY_ELEVATION_DEG, ionBare.RAY_AZIMUTH_DEG, ionBare.IPP_LATITUDE_DEG, ionBare.IPP_LONGITUDE_DEG, ionBare.IPP_HEIGHT_KM].every(Number.isNaN), 'an $ION that states no frequency or ray reads NaN, never zero');
  assert.deepEqual([ionBare.SIGNAL_SYSTEM, ionBare.SIGNAL_CODE], [I.ionoSignalSystem.UNSPECIFIED, null], 'and no signal');

  // #3282: a notional site with its rain climate, each quantity citing where it was read.
  const S = lib.SIT;
  const cite = (o) => T(S.SITCitationT, { RETRIEVED_AT: '2026-12-20T06:30:00Z', ...o });
  const qty = (o) => T(S.SITQuantityT, o);
  const site = T(S.SITT, { ID: 'sit-notional-teleport', NAME: 'NOTIONAL TELEPORT', SITE_TYPE: S.SiteType.SATELLITE_GROUND_STATION, LATITUDE: 18.5, LONGITUDE: -66.75,
    QUANTITIES: [
      qty({ KIND: S.sitQuantityKind.ELEVATION, VALUE: 120, UNITS: 'm', CITATION: cite({ SOURCE_RECORD_ID: 'notional-survey', SOURCE_FIELD: 'register:elev' }) }),
      qty({ KIND: S.sitQuantityKind.RAIN_RATE_0_01_PERCENT, VALUE: 95, UNITS: 'mm/h', CITATION: cite({ SOURCE_RECORD_ID: 'ITU-R P.837', SOURCE_VERSION: 'notional-edition', SOURCE_FIELD: 'map:notional-r001' }) }),
      qty({ KIND: S.sitQuantityKind.RAIN_HEIGHT, VALUE: 4.9, UNITS: 'km', CITATION: cite({ SOURCE_RECORD_ID: 'ITU-R P.839', SOURCE_VERSION: 'notional-edition', SOURCE_FIELD: 'map:notional-h0' }) }),
    ] });
  const sitBack = wire('SIT', [['site', site], ['populated', populatedOf('SIT')]]);
  for (const l of ['first', 'cpp', 'go']) {
    const q = sitBack.site[l].QUANTITIES;
    assert.deepEqual(q.map((x) => [x.KIND, x.VALUE, x.UNITS, x.CITATION.SOURCE_FIELD]), [[S.sitQuantityKind.ELEVATION, 120, 'm', 'register:elev'], [S.sitQuantityKind.RAIN_RATE_0_01_PERCENT, 95, 'mm/h', 'map:notional-r001'],
      [S.sitQuantityKind.RAIN_HEIGHT, 4.9, 'km', 'map:notional-h0']], `${l}: the site's altitude, R0.01 and rain height, each with its source`);
  }
  // Controls: a copy that drops a field is caught.
  const cppDropped = wire('ION', [['obs', ion]], { cppDrop: 'x.add_S4_FREQUENCY_HZ(s->S4_FREQUENCY_HZ());' });
  assert.ok(Number.isNaN(cppDropped.obs.cpp.S4_FREQUENCY_HZ) && cppDropped.obs.first.S4_FREQUENCY_HZ === 1575420000, 'a C++ copy without S4_FREQUENCY_HZ reads NaN and is caught');
  const goDropped = wire('MSR', [['sw', withSw]], { goDrop: 'MSROutageCauseAddOUTAGE_S(b, s.OUTAGE_S())' });
  assert.ok(goDropped.sw.go.OUTAGE_CAUSES.every((c) => Number.isNaN(c.OUTAGE_S)), 'a Go copy without OUTAGE_S is caught');

  // ---- c. flatc JSON keys.
  const flatc = await FlatcRunner.init();
  let keys = 0;
  for (const [code, name, o] of [['MSR', 'sw', withSw], ['MSR', 'none', none], ['ION', 'obs', ion], ['SIT', 'site', site]]) {
    const files = {};
    for (const c of [code, ...needs(code)]) files[`/schema/${c}/main.fbs`] = fs.readFileSync(path.join(schemaRoot, c, 'main.fbs'), 'utf8');
    const schemaInput = { entry: `/schema/${code}/main.fbs`, files };
    const bytes = encode(o, code);
    const sized = new Uint8Array(4 + bytes.length);
    new DataView(sized.buffer).setUint32(0, bytes.length, true);
    sized.set(bytes, 4);
    const out = flatc.generateJSON(schemaInput, { path: `/${code}.bin`, data: sized }, { strictJson: true });
    const known = new Set([...model[code].tables.values()].flatMap((t) => t.fields.map((f) => f.name)));
    const walk = (v) => {
      if (Array.isArray(v)) return v.forEach(walk);
      if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) { assert.ok(known.has(k) && k === k.toUpperCase(), `JSON key ${k} is an IDL field name`); keys += 1; walk(x); }
    };
    const json = JSON.parse(out.replace(/(:\s*)-?nan\b/g, '$1"NaN"'));
    walk(json);
    if (name === 'sw') assert.deepEqual(json.SPACE_WEATHER_SOURCES, ['SWS_SERIES', 'ION_OBSERVATION'], 'JSON names the sources');
    const backBytes = flatc.generateBinary(schemaInput, out).subarray(4);
    assert.deepStrictEqual(plain(decode(backBytes, code)), plain(decode(bytes, code)), `${code} ${name}: JSON -> binary gives back the same record`);
  }

  // ---- d. The 1.358.0 bindings read the new bytes.
  let oldKeys = 0;
  for (const [code, bytes, first] of [['MSR', msrBack.sw.js, msrBack.sw.first], ['ION', ionBack.obs.js, ionBack.obs.first], ['SIT', sitBack.site.js, sitBack.site.first]]) {
    const Old = await import(pathToFileURL(path.join(prior, `lib/js/${code}/main.js`)));
    const o = Old[code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(bytes))).unpack();
    for (const k of Object.keys(o)) { assert.deepStrictEqual(plain(o[k]), plain(first[k]), `1.358.0 reads ${code}.${k} unchanged`); oldKeys += 1; }
  }

  // ---- e. fbjson.
  for (const [code, table, names] of [['MSR', 'MSR', ['SPACE_WEATHER_SOURCES', 'OUTAGE_CAUSES']], ['MSR', 'MSROutageCause', ['LIMITING_CONSTRAINT', 'LIMITING_CONSTRAINT_NOTE', 'OUTAGE_S', 'MAX_LOSS_DB']],
    ['ION', 'ION', ['S4_FREQUENCY_HZ', 'RAY_ELEVATION_DEG', 'RAY_AZIMUTH_DEG', 'IPP_LATITUDE_DEG', 'IPP_LONGITUDE_DEG', 'IPP_HEIGHT_KM', 'SIGNAL_SYSTEM', 'SIGNAL_CODE']]]) {
    const definitions = JSON.parse(fs.readFileSync(path.join(root, `lib/fbjson/${code}/main.fb.schema.json`), 'utf8')).definitions;
    for (const n of names) assert.ok(definitions[table]?.properties?.[n], `fbjson ${table} defines ${n}`);
  }
  console.log(`PASS: $MSR, $RFL, $SIT and $ION appended to only (${kept} other tables and enums as in 1.358.0); a path-availability row with space weather and four outage causes, a row with none, `
    + `a GNSS scintillation observation, a site with its rain climate and a populated record of each are byte-equal JS -> C++ -> Go -> JS; unset reads NaN, UNSPECIFIED and empty, zero is data; `
    + `dropped S4_FREQUENCY_HZ (C++) and OUTAGE_S (Go) caught; ${keys} JSON keys are IDL names and JSON -> binary round-trips; 1.358.0 bindings read ${oldKeys} fields unchanged; fbjson defines every appended field`);
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
