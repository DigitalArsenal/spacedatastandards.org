#!/usr/bin/env node
// One E2E for a deorbit flight's descent under parachutes and its winds in $MPL
// (DigitalArsenal/spacedatanetwork-stack#1427, phase 3).
//   a. the IDL against the last release (origin/main): two new tables (mplReefStage, mplParachute); $WXF's own types
//      join the family through MPL's new include, unchanged from their own release; mplDeorbitRequest appends
//      PARACHUTES, PARACHUTE_SOURCE, END_ALTITUDE_SOURCE, WINDS, FLOWN_WINDS, UPPER_WINDS_HWM14 (default false), last;
//      mplDeorbitSolution appends the deploy point, the aim, the drift flown and predicted, the landing's vertical speed
//      and WINDS, last; every other type of the $MPL family is unchanged; no NaN defaults;
//   b. JS -> C++ -> Go -> JS: a flight with a reefed drogue and mains, forecast and flown $WXF winds and HWM14 above, its
//      answer with the new solution fields, a request without them, and a populated $MPL, byte-equal after every leg; a
//      request without them reads no parachutes, no winds and UPPER_WINDS_HWM14 false; copies that drop
//      UPPER_WINDS_HWM14 are caught in C++ and Go;
//   c. fbjson: mplDeorbitRequest, mplDeorbitSolution and mplParachute name their fields.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { allArms, closure, cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-mpl-deorbit-parachutes-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}`;
const NEW_TABLES = {
  TmplReefStage: ['DRAG_AREA_FRACTION:double=', 'DURATION_S:double='],
  TmplParachute: ['NAME:string=', 'COUNT:uint32=', 'NOMINAL_DIAMETER_M:double=', 'DRAG_COEFFICIENT:double=', 'DEPLOY_HEIGHT_M:double=',
    'INFLATION_S:double=', 'REEFING:[mplReefStage]=', 'RELEASED_AT_NEXT:bool=true'],
};
const APPENDS = {
  TmplDeorbitRequest: ['PARACHUTES:[mplParachute]=', 'PARACHUTE_SOURCE:string=', 'END_ALTITUDE_SOURCE:string=', 'WINDS:[WXF]=',
    'FLOWN_WINDS:[WXF]=', 'UPPER_WINDS_HWM14:bool=false'],
  TmplDeorbitSolution: ['DEPLOY_OFFSET_S:double=', 'DEPLOY_LATITUDE_DEG:double=', 'DEPLOY_LONGITUDE_DEG:double=', 'AIM_LATITUDE_DEG:double=',
    'AIM_LONGITUDE_DEG:double=', 'DRIFT_EAST_KM:double=', 'DRIFT_NORTH_KM:double=', 'PREDICTED_DRIFT_EAST_KM:double=',
    'PREDICTED_DRIFT_NORTH_KM:double=', 'LANDING_VERTICAL_SPEED_M_S:double=', 'WINDS:string='],
};

try {
  // ---- a. The IDL, against the last release.
  const before = path.join(tmp, 'before');
  fs.mkdirSync(before);
  run('sh', ['-c', `git -C "${root}" archive origin/main schema | tar -x -C "${before}"`]);
  const mpl = parseIdl(schemaRoot, 'MPL');
  const old = parseIdl(path.join(before, 'schema'), 'MPL');
  const kinds = (model) => {
    const out = new Map();
    for (const [n, x] of model.tables) out.set(`T${n}`, x.fields.map(fieldSig));
    for (const [n, e] of model.enums) out.set(`E${n}`, [e.base, ...e.members.map((m) => `${m.name}=${m.value}`)]);
    return out;
  };
  const now = kinds(mpl);
  const was = kinds(old);
  const wxf = kinds(parseIdl(schemaRoot, 'WXF'));
  const wxfBefore = kinds(parseIdl(path.join(before, 'schema'), 'WXF'));
  const included = [...wxf.keys()];
  assert.deepEqual([...was.keys()].filter((k) => !now.has(k)), [], 'no type is removed');
  assert.deepEqual([...now.keys()].filter((k) => !was.has(k)).sort(), [...Object.keys(NEW_TABLES), ...included].sort(),
    'only the two tables and $WXF\'s own types are new');
  for (const [key, fields] of Object.entries(NEW_TABLES)) assert.deepEqual(now.get(key), fields, `${key}: its fields in order`);
  for (const key of included) assert.deepEqual(wxf.get(key), wxfBefore.get(key), `${key} is $WXF's released type`);
  let unchanged = 0;
  for (const [key, signature] of was) {
    if (APPENDS[key]) {
      assert.deepEqual(now.get(key).slice(0, signature.length), signature, `${key}: the released fields are untouched`);
      assert.deepEqual(now.get(key).slice(signature.length), APPENDS[key], `${key}: the additions, last`);
    } else {
      assert.deepEqual(now.get(key), signature, `${key} is unchanged`);
      unchanged += 1;
    }
  }
  const text = fs.readFileSync(path.join(schemaRoot, 'MPL/main.fbs'), 'utf8');
  for (const table of ['mplDeorbitRequest', 'mplDeorbitSolution', 'mplParachute', 'mplReefStage']) {
    const at = text.indexOf(`table ${table} {`);
    assert.ok(at > 0, `${table} is declared`);
    assert.ok(!/=\s*nan/i.test(text.slice(at, text.indexOf('}', at))), `${table}: no NaN defaults`);
  }

  // ---- b. JS -> C++ -> Go -> JS.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const M = await import(pathToFileURL(path.join(root, 'lib/js/MPL/main.js')));
  const T = (cls, v) => Object.assign(new cls(), v);
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsmpldeorbitparachutes\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
  const summary = [];
  const code = 'MPL';
  const encode = (o) => { const b = new fb.Builder(4096); M.MPL.finishMPLBuffer(b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
  const decode = (f) => M.MPL.getRootAsMPL(new fb.ByteBuffer(new Uint8Array(fs.readFileSync(f)))).unpack();
  const wire = (messages, { cppDrop = null, goDrop = null } = {}) => {
    const tag = cppDrop ? 'controlcpp' : goDrop ? 'controlgo' : 'wire';
    const dir = path.join(tmp, `${tag}-${code}`); fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(o));
    const copyTables = [...new Set([code, ...closure(mpl, code, { arms: allArms })])];
    let cppSource = cppCopySource({ model: mpl, root: code, include: `${code}/main_generated.h`, populated: copyTables });
    let goSource = goCopySource({ model: mpl, root: code, pkg: code, populated: copyTables });
    if (cppDrop) {
      const at = cppSource.indexOf(cppDrop, cppSource.indexOf('mplDeorbitRequestBuilder x(b);'));
      assert.ok(at > 0, 'the C++ control applies');
      cppSource = cppSource.slice(0, at) + cppSource.slice(at + cppDrop.length);
    }
    if (goDrop) { assert.ok(goSource.includes(goDrop), 'the Go control applies'); goSource = goSource.replace(goDrop, ''); }
    run('tar', ['-xzf', path.join(root, `dist/${code}/${code}.cpp.tar.gz`), '-C', path.join(dir, 'cpp')]);
    fs.writeFileSync(path.join(dir, 'copy.cpp'), cppSource);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);
    const goDir = path.join(tmp, `${tag}${code}`);
    run('cp', ['-R', path.join(root, 'lib/go', code), goDir]); run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goSource);
    fs.mkdirSync(path.join(tmp, `run${tag}${code}`));
    fs.writeFileSync(path.join(tmp, `run${tag}${code}/main.go`), `package main\nimport (\n "os"\n p "sdsmpldeorbitparachutes/${tag}${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
    run('go', ['run', '-mod=mod', `./run${tag}${code}`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);
    const back = {};
    for (const [name, o, populatedValue] of messages) {
      const js = fs.readFileSync(file(name, 'js'));
      const first = decode(file(name, 'js'));
      if (populatedValue) assert.deepStrictEqual(first, o, `${name}: JS changed a field`);
      back[name] = { cpp: decode(file(name, 'cpp')), go: decode(file(name, 'go')) };
      if (tag === 'wire') {
        for (const leg of ['cpp', 'go']) {
          assert.deepStrictEqual(back[name][leg], first, `${name}: ${leg} changed a field`);
          assert.equal(Buffer.compare(encode(back[name][leg]), js), 0, `${name}: the ${leg} leg re-encodes to the JS bytes`);
        }
        summary.push(`${name} ${js.length} B`);
      }
    }
    return back;
  };

  // A capsule's flight to a sea landing: two reefed drogues, four reefed mains, a GFS forecast's 850 hPa winds and
  // geopotential height (quantized, as the parser writes them) and the analysis flown, HWM14 above.
  const track = (offsets) => T(M.mplTrajectoryT, { AXES: M.mplAxes.EarthFixed, STATE_SIZE: 6, OFFSETS_S: offsets,
    STATES: offsets.flatMap((t) => [6578.137 * Math.cos(t / 900), 6578.137 * Math.sin(t / 900), 0, -7.6 * Math.sin(t / 900), 7.6 * Math.cos(t / 900), 0]) });
  const day = (DATE, F107_OBS, AP_AVG) => T(M.SPWT, { DATE, F107_OBS, F107_OBS_CENTER81: 148.2, AP_AVG, AP3: 15, KP1: 13, F107_DATA_TYPE: M.F107DataType.OBS });
  const field = (VARIABLE, LEVEL_VALUE, LEAD_HOURS, codes) => T(M.WXFT, { FIELD_ID: `gfs:20261129T12:f${String(LEAD_HOURS).padStart(3, '0')}:${VARIABLE}:${LEVEL_VALUE}`,
    MODEL_CLASS: M.wxfModelClass.NumericalGlobalDeterministic, MODEL_ID: 'gfs', INIT_TIME_MS: 1796040000000n, LEAD_HOURS,
    VALID_TIME_MS: 1796040000000n + BigInt(LEAD_HOURS * 3600000), MEMBER_KIND: M.wxfMemberKind.Unspecified, VARIABLE,
    UNITS: VARIABLE === M.wxfVariable.GeopotentialHeight ? 'gpm' : 'm s-1', LEVEL_KIND: M.wxfLevelKind.PressureLevel, LEVEL_VALUE,
    GRID: T(M.WXFGridT, { KIND: M.wxfGridKind.RegularLatLon, LAT0: 29.5, LON0: 272, DLAT: 0.25, DLON: 0.25, NLAT: 2, NLON: 2, PERIODIC_LON: false }),
    VALUES_ENCODING: M.wxfValuesEncoding.InlineQuantizedUint16, QUANTIZED_U16: codes, SCALE_FACTOR: 0.01, ADD_OFFSET: -40,
    SOURCE_URL: 'https://noaa-gfs-bdp-pds.s3.amazonaws.com/gfs.20261129/12/atmos/gfs.t12z.pgrb2.0p25.f018', LICENSE_CLASS: M.wxfLicenseClass.OpenAttribution });
  const winds = (lead) => [field(M.wxfVariable.WindU, 85000, lead, [4512, 4530, 4499, 4507]), field(M.wxfVariable.WindV, 85000, lead, [3870, 3902, 3911, 3890]),
    field(M.wxfVariable.GeopotentialHeight, 85000, lead, [19500, 19512, 19490, 19501])];
  const reef = (DRAG_AREA_FRACTION, DURATION_S) => T(M.mplReefStageT, { DRAG_AREA_FRACTION, DURATION_S });
  const chute = (NAME, COUNT, NOMINAL_DIAMETER_M, DRAG_COEFFICIENT, DEPLOY_HEIGHT_M, REEFING, RELEASED_AT_NEXT) => T(M.mplParachuteT, {
    NAME, COUNT, NOMINAL_DIAMETER_M, DRAG_COEFFICIENT, DEPLOY_HEIGHT_M, INFLATION_S: 2.5, REEFING, RELEASED_AT_NEXT });
  const descent = {
    PARACHUTES: [chute('drogue', 2, 7.1, 0.55, 5486, [reef(0.4, 10)], true), chute('main', 4, 35.4, 0.8, 1829, [reef(0.12, 6), reef(0.4, 6)], false)],
    PARACHUTE_SOURCE: 'operator data sheet rev C', END_ALTITUDE_KM: -0.0281, END_ALTITUDE_SOURCE: 'sea level: the EGM2008 geoid height at the point',
    WINDS: winds(18), FLOWN_WINDS: winds(0), UPPER_WINDS_HWM14: true,
  };
  const flight = (extra) => T(M.MPLT, { ID: 'deorbit-1427-parachutes', PROBLEM: M.mplProblem.Deorbit, PLAN_EPOCH_MS: 1796126400000n, OBJECT_ID: '2019-999A',
    REQUEST: T(M.mplRequestT, { DEORBIT: T(M.mplDeorbitRequestT, { COAST: track([3000, 3010]), TARGET_LATITUDE_DEG: 29.8, TARGET_LONGITUDE_DEG: -87.6,
      MASS_KG: 9616, REFERENCE_AREA_M2: 12.3, DRAG_COEFFICIENT: 1.3, LIFT_TO_DRAG: 0.25, NOSE_RADIUS_M: 4.7, REFLECTIVITY_COEFFICIENT: 1.3,
      VEHICLE_SOURCE: 'operator data sheet rev C', DEORBIT_IN_TRACK_KM_S: -0.1, SPACE_WEATHER: [day('2026-11-29', 151.3, 9), day('2026-11-30', 149.8, 12)],
      ...extra }) }), ...(extra.PARACHUTES ? { DEORBIT: T(M.mplDeorbitSolutionT, { END_LATITUDE_DEG: 29.80003, END_LONGITUDE_DEG: -87.59996,
      MISS_KM: 0.0051, DEPLOY_OFFSET_S: 3612.4, DEPLOY_LATITUDE_DEG: 29.791, DEPLOY_LONGITUDE_DEG: -87.62, AIM_LATITUDE_DEG: 29.7911,
      AIM_LONGITUDE_DEG: -87.6198, DRIFT_EAST_KM: 1.93, DRIFT_NORTH_KM: 1.0, PREDICTED_DRIFT_EAST_KM: 1.91, PREDICTED_DRIFT_NORTH_KM: 0.99,
      LANDING_VERTICAL_SPEED_M_S: 7.2, WINDS: 'GFS 0.25 deg run 2026-11-29 12Z, lead 18 h (planning) and 0 h (flown); HWM14 above 100 hPa' }) } : {}) });
  const withChutes = flight(descent);
  const without = flight({});
  const visited = new Set();
  const populated = populate(mpl, M, 'MPL', visited);
  assert.deepEqual([...visited].sort(), closure(mpl, 'MPL').sort(), '$MPL: every reachable table populated');
  const back = wire([['parachutes', withChutes], ['without', without], ['populated', populated, true]]);
  const r = back.parachutes.go.REQUEST.DEORBIT;
  assert.deepEqual([r.PARACHUTES.length, r.PARACHUTES[1].REEFING.length, r.PARACHUTES[1].RELEASED_AT_NEXT, r.WINDS.length, r.FLOWN_WINDS[0].LEAD_HOURS,
    r.WINDS[0].QUANTIZED_U16, r.UPPER_WINDS_HWM14], [2, 2, false, 3, 0, [4512, 4530, 4499, 4507], true], 'the flight after the Go leg');
  assert.equal(back.parachutes.cpp.DEORBIT.PREDICTED_DRIFT_EAST_KM, 1.91, 'the answer after the C++ leg');
  const w = back.without.cpp.REQUEST.DEORBIT;
  assert.deepEqual([w.PARACHUTES.length, w.WINDS.length, w.FLOWN_WINDS.length, w.UPPER_WINDS_HWM14], [0, 0, 0, false],
    'a request without them reads no parachutes, no winds and no HWM14 after the C++ leg');
  assert.equal(new M.mplParachuteT().RELEASED_AT_NEXT, true, 'a stage is released at the next by default');
  // Controls: a copy that drops UPPER_WINDS_HWM14 reads false and the comparison catches it.
  const cppControl = wire([['parachutes', withChutes]], { cppDrop: 'x.add_UPPER_WINDS_HWM14(s->UPPER_WINDS_HWM14());' });
  assert.equal(cppControl.parachutes.cpp.REQUEST.DEORBIT.UPPER_WINDS_HWM14, false, 'a C++ copy without the slot reads false');
  assert.throws(() => assert.deepStrictEqual(cppControl.parachutes.cpp, back.parachutes.go), 'a C++ copy that drops UPPER_WINDS_HWM14 must differ');
  const goControl = wire([['parachutes', withChutes]], { goDrop: 'mplDeorbitRequestAddUPPER_WINDS_HWM14(b, s.UPPER_WINDS_HWM14())' });
  assert.equal(goControl.parachutes.go.REQUEST.DEORBIT.UPPER_WINDS_HWM14, false, 'a Go copy without the slot reads false');
  assert.throws(() => assert.deepStrictEqual(goControl.parachutes.go, back.parachutes.go), 'a Go copy that drops UPPER_WINDS_HWM14 must differ');

  // ---- c. fbjson.
  const definitions = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/MPL/main.fb.schema.json'), 'utf8')).definitions;
  for (const [table, fields] of [['mplDeorbitRequest', APPENDS.TmplDeorbitRequest], ['mplDeorbitSolution', APPENDS.TmplDeorbitSolution],
    ['mplParachute', NEW_TABLES.TmplParachute], ['mplReefStage', NEW_TABLES.TmplReefStage]]) {
    for (const field of fields.map((f) => f.split(':')[0])) {
      assert.ok(Object.keys(definitions[table]?.properties ?? {}).includes(field), `fbjson ${table} names ${field}`);
    }
  }

  const version = text.match(/^\/\/ Version: (\S+)$/m)[1];
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version.split('+')[0];
  console.log(`PASS: SDS ${pkg} $MPL ${version}: mplReefStage, mplParachute and $WXF's ${included.length} types new; mplDeorbitRequest + `
    + `${APPENDS.TmplDeorbitRequest.length} fields and mplDeorbitSolution + ${APPENDS.TmplDeorbitSolution.length} (last), ${unchanged} other types `
    + `unchanged; byte-equal JS -> C++ -> Go -> JS: ${summary.join(', ')}; a request without them reads no parachutes, no winds, no HWM14; `
    + 'dropped UPPER_WINDS_HWM14 caught in C++ and Go; fbjson names every new field');
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
