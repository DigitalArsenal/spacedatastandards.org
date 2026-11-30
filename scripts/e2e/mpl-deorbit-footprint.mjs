#!/usr/bin/env node
// One E2E for a deorbit flight's landing footprint by dispersion in $MPL
// (DigitalArsenal/spacedatanetwork-stack#1427, phase 2).
//   a. the IDL against the last release (origin/main): four new tables (mplDispersion, mplFootprintEllipse,
//      mplFootprintSample, mplFootprint); mplDeorbitRequest appends DISPERSION and mplDeorbitSolution appends FOOTPRINT,
//      last; every other type of the $MPL family is unchanged; SAMPLES defaults to 1,000; no NaN defaults;
//   b. JS -> C++ -> Go -> JS: a footprint request (every error with its source, a 21-value covariance, three confidence
//      levels, a 64-bit seed), its answer (three ellipses, two flights, one that did not land), a request without them,
//      and a populated $MPL, byte-equal after every leg; a request without them reads no dispersion; copies that drop
//      SAMPLES are caught in C++ and Go (they read the default 1,000);
//   c. fbjson: the four new tables and the two appends name their fields.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { allArms, closure, cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-mpl-deorbit-footprint-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}`;
const NEW_TABLES = {
  TmplDispersion: ['SAMPLES:uint32=1000', 'SEED:uint64=', 'CONFIDENCE_PERCENT:[double]=', 'BURN_MAGNITUDE_FIXED_SIGMA_M_S:double=',
    'BURN_MAGNITUDE_PROPORTIONAL_SIGMA:double=', 'BURN_POINTING_FIXED_SIGMA_M_S:double=', 'BURN_POINTING_PROPORTIONAL_SIGMA_RAD:double=',
    'BURN_ERROR_SOURCE:string=', 'STATE_COVARIANCE_RIC:[double]=', 'STATE_COVARIANCE_SOURCE:string=', 'DENSITY_SCALE_SIGMA:double=',
    'DENSITY_PROFILE_SIGMA:double=', 'DENSITY_PROFILE_CORRELATION_KM:double=', 'DENSITY_ERROR_SOURCE:string=', 'F107_SIGMA:double=',
    'AP_SIGMA:double=', 'SPACE_WEATHER_ERROR_SOURCE:string=', 'BALLISTIC_COEFFICIENT_SIGMA:double=', 'LIFT_TO_DRAG_SIGMA:double=',
    'BANK_SIGMA_DEG:double=', 'VEHICLE_ERROR_SOURCE:string=', 'WIND_SIGMA_M_S:double=', 'WIND_CORRELATION_KM:double=', 'WIND_ERROR_SOURCE:string='],
  TmplFootprintEllipse: ['CONFIDENCE_PERCENT:double=', 'CENTER_LATITUDE_DEG:double=', 'CENTER_LONGITUDE_DEG:double=', 'SEMI_MAJOR_KM:double=',
    'SEMI_MINOR_KM:double=', 'MAJOR_AXIS_AZIMUTH_DEG:double=', 'INSIDE:uint32='],
  TmplFootprintSample: ['INDEX:uint32=', 'LANDED:bool=', 'ERROR_CODE:string=', 'END_LATITUDE_DEG:double=', 'END_LONGITUDE_DEG:double=',
    'END_OFFSET_S:double=', 'MISS_KM:double=', 'DOWNRANGE_MISS_KM:double=', 'CROSSRANGE_MISS_KM:double=', 'BURN_ERROR_RIC_M_S:[double]=',
    'STATE_ERROR_RIC:[double]=', 'DENSITY_SCALE:double=', 'F107_SCALE:double=', 'AP_SCALE:double=', 'BALLISTIC_COEFFICIENT_SCALE:double=',
    'LIFT_TO_DRAG_SCALE:double=', 'BANK_ERROR_DEG:double='],
  TmplFootprint: ['SAMPLES:uint32=', 'LANDED:uint32=', 'SEED:uint64=', 'MEAN_EAST_KM:double=', 'MEAN_NORTH_KM:double=', 'EAST_EAST_KM2:double=',
    'EAST_NORTH_KM2:double=', 'NORTH_NORTH_KM2:double=', 'DOWNRANGE_SIGMA_KM:double=', 'CROSSRANGE_SIGMA_KM:double=',
    'ELLIPSES:[mplFootprintEllipse]=', 'FLIGHTS:[mplFootprintSample]=', 'METHOD:string='],
};
const APPENDS = {
  TmplDeorbitRequest: ['DISPERSION:mplDispersion='],
  TmplDeorbitSolution: ['FOOTPRINT:mplFootprint='],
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
  assert.deepEqual([...was.keys()].filter((k) => !now.has(k)), [], 'no type is removed');
  assert.deepEqual([...now.keys()].filter((k) => !was.has(k)).sort(), Object.keys(NEW_TABLES).sort(), 'only the four tables are new');
  for (const [key, fields] of Object.entries(NEW_TABLES)) assert.deepEqual(now.get(key), fields, `${key}: its fields in order`);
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
  for (const table of ['mplDeorbitRequest', 'mplDeorbitSolution', 'mplDispersion', 'mplFootprintEllipse', 'mplFootprintSample', 'mplFootprint']) {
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
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsmpldeorbitfootprint\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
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
      const at = cppSource.indexOf(cppDrop, cppSource.indexOf('mplDispersionBuilder x(b);'));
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
    fs.writeFileSync(path.join(tmp, `run${tag}${code}/main.go`), `package main\nimport (\n "os"\n p "sdsmpldeorbitfootprint/${tag}${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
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

  // A capsule's footprint: every error with its source, a GPS-class covariance, three confidence levels, a seed above
  // 2^53; its answer with three ellipses and two flights (the second skipped out).
  const track = (offsets) => T(M.mplTrajectoryT, { AXES: M.mplAxes.EarthFixed, STATE_SIZE: 6, OFFSETS_S: offsets,
    STATES: offsets.flatMap((t) => [6578.137 * Math.cos(t / 900), 6578.137 * Math.sin(t / 900), 0, -7.6 * Math.sin(t / 900), 7.6 * Math.cos(t / 900), 0]) });
  const day = (DATE, F107_OBS, AP_AVG) => T(M.SPWT, { DATE, F107_OBS, F107_OBS_CENTER81: 148.2, AP_AVG, AP3: 15, KP1: 13, F107_DATA_TYPE: M.F107DataType.OBS });
  const covariance = [100, 0.5, 2500, 0, 0, 100, 0.01, -0.2, 0, 1e-4, -0.3, 0.02, 0, 0, 4e-4, 0, 0, 0.001, 0, 0, 1e-4];
  const dispersion = T(M.mplDispersionT, { SAMPLES: 2500, SEED: 18446744073709551557n, CONFIDENCE_PERCENT: [50, 95, 99.7],
    BURN_MAGNITUDE_FIXED_SIGMA_M_S: 0.05, BURN_MAGNITUDE_PROPORTIONAL_SIGMA: 0.002, BURN_POINTING_FIXED_SIGMA_M_S: 0.05,
    BURN_POINTING_PROPORTIONAL_SIGMA_RAD: 0.002, BURN_ERROR_SOURCE: 'operator burn report rev B', STATE_COVARIANCE_RIC: covariance,
    STATE_COVARIANCE_SOURCE: 'onboard GPS navigation filter at the burn', DENSITY_SCALE_SIGMA: 0.15, DENSITY_PROFILE_SIGMA: 0.05,
    DENSITY_PROFILE_CORRELATION_KM: 10, DENSITY_ERROR_SOURCE: 'NRLMSISE-00 quiet-time error', F107_SIGMA: 0.1, AP_SIGMA: 0.5,
    SPACE_WEATHER_ERROR_SOURCE: 'SWPC 3-day forecast verification', BALLISTIC_COEFFICIENT_SIGMA: 0.05, LIFT_TO_DRAG_SIGMA: 0.1, BANK_SIGMA_DEG: 2,
    VEHICLE_ERROR_SOURCE: 'operator aerodynamic database', WIND_SIGMA_M_S: 2.53, WIND_CORRELATION_KM: 1.18, WIND_ERROR_SOURCE: 'GFS day-old forecast less analysis' });
  const ellipse = (CONFIDENCE_PERCENT, SEMI_MAJOR_KM, SEMI_MINOR_KM, INSIDE) => T(M.mplFootprintEllipseT, { CONFIDENCE_PERCENT,
    CENTER_LATITUDE_DEG: -19.0262, CENTER_LONGITUDE_DEG: 49.3655, SEMI_MAJOR_KM, SEMI_MINOR_KM, MAJOR_AXIS_AZIMUTH_DEG: 101.25, INSIDE });
  const sample = (INDEX, LANDED, extra) => T(M.mplFootprintSampleT, { INDEX, LANDED, BURN_ERROR_RIC_M_S: [0, -0.21, 0.013],
    STATE_ERROR_RIC: [3.1, -12.5, 0.4, 0.002, -0.011, 0.0007], DENSITY_SCALE: 1.083, F107_SCALE: 0.97, AP_SCALE: 1.41,
    BALLISTIC_COEFFICIENT_SCALE: 0.995, LIFT_TO_DRAG_SCALE: 1.04, BANK_ERROR_DEG: -1.7, ...extra });
  const footprint = T(M.mplFootprintT, { SAMPLES: 2500, LANDED: 2499, SEED: 18446744073709551557n, MEAN_EAST_KM: 0.012, MEAN_NORTH_KM: -0.031,
    EAST_EAST_KM2: 0.41, EAST_NORTH_KM2: -0.07, NORTH_NORTH_KM2: 0.22, DOWNRANGE_SIGMA_KM: 0.63, CROSSRANGE_SIGMA_KM: 0.47,
    ELLIPSES: [ellipse(50, 0.76, 0.55, 1250), ellipse(95, 1.58, 1.14, 2375), ellipse(99.7, 2.2, 1.6, 2492)],
    FLIGHTS: [sample(0, true, { END_LATITUDE_DEG: -19.0301, END_LONGITUDE_DEG: 49.3702, END_OFFSET_S: 4920.4, MISS_KM: 0.62, DOWNRANGE_MISS_KM: 0.41,
      CROSSRANGE_MISS_KM: -0.47 }), sample(1, false, { ERROR_CODE: 'skip-out' })],
    METHOD: 'each flight from the burn to the ground; empirical Mahalanobis quantiles' });
  const flight = (extra, answer) => T(M.MPLT, { ID: 'deorbit-1427-footprint', PROBLEM: M.mplProblem.Deorbit, PLAN_EPOCH_MS: 1796126400000n, OBJECT_ID: '2019-999A',
    REQUEST: T(M.mplRequestT, { DEORBIT: T(M.mplDeorbitRequestT, { COAST: track([2445, 3000, 3010]), TARGET_LATITUDE_DEG: -19.026, TARGET_LONGITUDE_DEG: 49.365,
      MASS_KG: 9616, REFERENCE_AREA_M2: 12.3, DRAG_COEFFICIENT: 1.3, LIFT_TO_DRAG: 0.25, NOSE_RADIUS_M: 4.7, REFLECTIVITY_COEFFICIENT: 1.3,
      VEHICLE_SOURCE: 'operator data sheet rev C', DEORBIT_IN_TRACK_KM_S: -0.1, SPACE_WEATHER: [day('2026-11-29', 151.3, 9), day('2026-11-30', 149.8, 12)],
      ...extra }) }), ...(answer ? { DEORBIT: T(M.mplDeorbitSolutionT, { END_LATITUDE_DEG: -19.02603, END_LONGITUDE_DEG: 49.36499, MISS_KM: 0.0104,
      FOOTPRINT: answer }) } : {}) });
  const withFootprint = flight({ DISPERSION: dispersion }, footprint);
  const without = flight({}, null);
  const visited = new Set();
  const populated = populate(mpl, M, 'MPL', visited);
  assert.deepEqual([...visited].sort(), closure(mpl, 'MPL').sort(), '$MPL: every reachable table populated');
  const back = wire([['footprint', withFootprint], ['without', without], ['populated', populated, true]]);
  const r = back.footprint.go.REQUEST.DEORBIT.DISPERSION;
  assert.deepEqual([r.SAMPLES, r.SEED, r.CONFIDENCE_PERCENT, r.STATE_COVARIANCE_RIC.length, r.WIND_CORRELATION_KM],
    [2500, 18446744073709551557n, [50, 95, 99.7], 21, 1.18], 'the dispersion after the Go leg');
  const f = back.footprint.cpp.DEORBIT.FOOTPRINT;
  assert.deepEqual([f.ELLIPSES.length, f.ELLIPSES[2].INSIDE, f.FLIGHTS[1].LANDED, f.FLIGHTS[1].ERROR_CODE, f.FLIGHTS[0].STATE_ERROR_RIC.length],
    [3, 2492, false, 'skip-out', 6], 'the footprint after the C++ leg');
  assert.equal(back.without.cpp.REQUEST.DEORBIT.DISPERSION, null, 'a request without it reads no dispersion after the C++ leg');
  assert.equal(new M.mplDispersionT().SAMPLES, 1000, 'a dispersion flies 1,000 flights by default');
  // Controls: a copy that drops SAMPLES reads the default 1,000 and the comparison catches it.
  const cppControl = wire([['footprint', withFootprint]], { cppDrop: 'x.add_SAMPLES(s->SAMPLES());' });
  assert.equal(cppControl.footprint.cpp.REQUEST.DEORBIT.DISPERSION.SAMPLES, 1000, 'a C++ copy without the slot reads 1,000');
  assert.throws(() => assert.deepStrictEqual(cppControl.footprint.cpp, back.footprint.go), 'a C++ copy that drops SAMPLES must differ');
  const goControl = wire([['footprint', withFootprint]], { goDrop: 'mplDispersionAddSAMPLES(b, s.SAMPLES())' });
  assert.equal(goControl.footprint.go.REQUEST.DEORBIT.DISPERSION.SAMPLES, 1000, 'a Go copy without the slot reads 1,000');
  assert.throws(() => assert.deepStrictEqual(goControl.footprint.go, back.footprint.go), 'a Go copy that drops SAMPLES must differ');

  // ---- c. fbjson.
  const definitions = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/MPL/main.fb.schema.json'), 'utf8')).definitions;
  for (const [table, fields] of [['mplDeorbitRequest', APPENDS.TmplDeorbitRequest], ['mplDeorbitSolution', APPENDS.TmplDeorbitSolution],
    ...Object.entries(NEW_TABLES).map(([key, list]) => [key.slice(1), list])]) {
    for (const field of fields.map((x) => x.split(':')[0])) {
      assert.ok(Object.keys(definitions[table]?.properties ?? {}).includes(field), `fbjson ${table} names ${field}`);
    }
  }

  const version = text.match(/^\/\/ Version: (\S+)$/m)[1];
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version.split('+')[0];
  console.log(`PASS: SDS ${pkg} $MPL ${version}: mplDispersion, mplFootprintEllipse, mplFootprintSample and mplFootprint new; `
    + `mplDeorbitRequest + DISPERSION and mplDeorbitSolution + FOOTPRINT (last), ${unchanged} other types unchanged; byte-equal `
    + `JS -> C++ -> Go -> JS: ${summary.join(', ')}; a request without it reads no dispersion; dropped SAMPLES caught in C++ and Go `
    + '(the default 1,000); fbjson names every new field');
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
