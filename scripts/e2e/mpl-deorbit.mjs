#!/usr/bin/env node
// One E2E for the deorbit of an object by its own burn in $MPL (PROBLEM Deorbit): the object brought down at a ground
// point, the burn solved by a corrector over the caller's propagator, the atmospheric phase flown on daily $SPW space
// weather.
//   a. the IDL against the last release (origin/main): mplProblem appends Deorbit, mplRequest appends DEORBIT, MPL
//      appends DEORBIT, the two new tables have their fields in order, $SPW joins the family through MPL's include
//      (unchanged from its own release), and every other type of the $MPL family is unchanged; no NaN defaults;
//   b. JS -> C++ -> Go -> JS: a Deorbit plan request (the initial state, the vehicle with its source, the window, two
//      $SPW rows), a flight answer (the burn in RIC, DEORBIT with the hand-over state and the miss components, an
//      Earth-fixed TRAJECTORY) and a populated $MPL, byte-equal after every leg; copies that drop DRAG_COEFFICIENT are
//      caught in C++ and Go;
//   c. fbjson: mplDeorbitRequest names VEHICLE_SOURCE and SPACE_WEATHER, and the two new tables are defined.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { allArms, closure, cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-mpl-deorbit-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}`;
const tableSig = (t) => t.fields.map(fieldSig).join(';');
const enumSig = (e) => `${e.base}|${e.members.map((m) => `${m.name}=${m.value}`).join(';')}`;

const NEW_TABLES = {
  mplDeorbitRequest: ['INITIAL:mplOrbit=', 'COAST:mplTrajectory=', 'TARGET_LATITUDE_DEG:double=', 'TARGET_LONGITUDE_DEG:double=',
    'MASS_KG:double=', 'REFERENCE_AREA_M2:double=', 'DRAG_COEFFICIENT:double=', 'LIFT_TO_DRAG:double=', 'NOSE_RADIUS_M:double=',
    'REFLECTIVITY_COEFFICIENT:double=', 'VEHICLE_SOURCE:string=', 'HANDOVER_ALTITUDE_KM:double=121.92', 'END_ALTITUDE_KM:double=',
    'DEORBIT_IN_TRACK_KM_S:double=', 'MAX_DELTA_V_KM_S:double=', 'EARLIEST_BURN_S:double=', 'LATEST_BURN_S:double=',
    'SPACE_WEATHER:[SPW]='],
  mplDeorbitSolution: ['HANDOVER_OFFSET_S:double=', 'HANDOVER_STATE:[double]=', 'HANDOVER_FLIGHT_PATH_ANGLE_DEG:double=',
    'HANDOVER_SPEED_KM_S:double=', 'END_OFFSET_S:double=', 'END_LATITUDE_DEG:double=', 'END_LONGITUDE_DEG:double=', 'MISS_KM:double=',
    'DOWNRANGE_MISS_KM:double=', 'CROSSRANGE_MISS_KM:double=', 'GUIDANCE:string=', 'BANK_REVERSALS:uint32=', 'ATMOSPHERE:string='],
};
// $SPW's own types, which MPL now includes: new to the family, unchanged from their own release.
const INCLUDED = ['TSPW', 'TSPWCOLLECTION', 'EFluxQualifier', 'EF107DataType'];
const APPENDS = {
  TmplRequest: ['DEORBIT:mplDeorbitRequest='],
  TMPL: ['DEORBIT:mplDeorbitSolution='],
  EmplProblem: ['Deorbit'],
};

try {
  // ---- a. The IDL, against the last release.
  const before = path.join(tmp, 'before');
  fs.mkdirSync(before);
  run('sh', ['-c', `git -C "${root}" archive origin/main schema | tar -x -C "${before}"`]);
  const mpl = parseIdl(schemaRoot, 'MPL');
  const old = parseIdl(path.join(before, 'schema'), 'MPL');
  for (const [name, fields] of Object.entries(NEW_TABLES)) {
    assert.ok(!old.tables.has(name), `${name} is new`);
    assert.deepEqual(mpl.tables.get(name).fields.map(fieldSig), fields, `${name}: its fields, in order`);
  }
  const kinds = (model) => {
    const out = new Map();
    for (const [n, x] of model.tables) out.set(`T${n}`, x.fields.map(fieldSig));
    for (const [n, e] of model.enums) out.set(`E${n}`, [e.base, ...e.members.map((m) => `${m.name}=${m.value}`)]);
    return out;
  };
  const now = kinds(mpl);
  const was = kinds(old);
  let unchanged = 0;
  for (const [key, signature] of was) {
    assert.ok(now.has(key), `${key} is kept`);
    if (APPENDS[key]) {
      const added = now.get(key).slice(signature.length);
      assert.deepEqual(now.get(key).slice(0, signature.length), signature, `${key}: the released members are untouched`);
      assert.deepEqual(added.map((m) => m.replace(/=\d+$/, '')), APPENDS[key], `${key}: the additions, last`);
    } else {
      assert.deepEqual(now.get(key), signature, `${key} is unchanged`);
      unchanged += 1;
    }
  }
  assert.deepEqual([...now.keys()].filter((k) => !was.has(k)).sort(), [...Object.keys(NEW_TABLES).map((n) => `T${n}`), ...INCLUDED].sort(),
    'only the two tables and $SPW\'s own types are new');
  const spw = kinds(parseIdl(schemaRoot, 'SPW'));
  const spwBefore = kinds(parseIdl(path.join(before, 'schema'), 'SPW'));
  for (const key of INCLUDED) assert.deepEqual(spw.get(key), spwBefore.get(key), `${key} is $SPW's released type`);
  const text = fs.readFileSync(path.join(schemaRoot, 'MPL/main.fbs'), 'utf8');
  for (const name of Object.keys(NEW_TABLES)) {
    const body = text.slice(text.indexOf(`table ${name} {`), text.indexOf('}', text.indexOf(`table ${name} {`)));
    assert.ok(!/=\s*nan/i.test(body), `${name}: no NaN defaults`);
  }

  // ---- b. JS -> C++ -> Go -> JS.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const M = await import(pathToFileURL(path.join(root, 'lib/js/MPL/main.js')));
  const T = (cls, v) => Object.assign(new cls(), v);
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsmpldeorbit\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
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
      // The slot of the table named by the builder, not the same-named slot of another table (mplReturnRequest).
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
    fs.writeFileSync(path.join(tmp, `run${tag}${code}/main.go`), `package main\nimport (\n "os"\n p "sdsmpldeorbit/${tag}${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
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

  // A 450 km object (inertial state, km and km/s), a 2,000 kg ballistic vehicle with its source, two $SPW rows; a flight
  // answer with the burn, the hand-over and the miss components.
  const track = (offsets) => T(M.mplTrajectoryT, { AXES: M.mplAxes.EarthFixed, STATE_SIZE: 6, OFFSETS_S: offsets,
    STATES: offsets.flatMap((t) => [6578.137 * Math.cos(t / 900), 6578.137 * Math.sin(t / 900), 0, -7.6 * Math.sin(t / 900), 7.6 * Math.cos(t / 900), 0]) });
  const day = (DATE, F107_OBS, AP_AVG) => T(M.SPWT, { DATE, F107_OBS, F107_OBS_CENTER81: 148.2, AP_AVG, KP1: 13, F107_DATA_TYPE: M.F107DataType.OBS });
  const vehicle = { TARGET_LATITUDE_DEG: -48.9, TARGET_LONGITUDE_DEG: -123.4, MASS_KG: 2000, REFERENCE_AREA_M2: 6.5, DRAG_COEFFICIENT: 2.2,
    LIFT_TO_DRAG: 0, NOSE_RADIUS_M: 1.1, REFLECTIVITY_COEFFICIENT: 1.3, VEHICLE_SOURCE: 'operator data sheet rev C', DEORBIT_IN_TRACK_KM_S: -0.12,
    MAX_DELTA_V_KM_S: 0.2, EARLIEST_BURN_S: 600, LATEST_BURN_S: 86400, SPACE_WEATHER: [day('2026-11-29', 151.3, 9), day('2026-11-30', 149.8, 12)] };
  const question = (request) => T(M.MPLT, { ID: 'deorbit-1427', PROBLEM: M.mplProblem.Deorbit, PLAN_EPOCH_MS: 1796126400000n, OBJECT_ID: '2019-999A',
    REQUEST: T(M.mplRequestT, { INITIAL_MASS_KG: 2040, SPECIFIC_IMPULSE_S: 220, DEORBIT: T(M.mplDeorbitRequestT, request) }) });
  const plan = question({ INITIAL: T(M.mplOrbitT, { OBJECT_ID: '2019-999A', STATE: T(M.ephemerisDataLineT, { EPOCH: '2026-11-30T00:00:00.000Z',
    X: 6828.137, Y: 0, Z: 0, X_DOT: 0, Y_DOT: 4.75, Z_DOT: 5.95 }) }), ...vehicle });
  const answer = question({ COAST: track([3000, 3010]), ...vehicle });
  Object.assign(answer, {
    STATUS: M.mplStatus.Solved,
    BURNS: [T(M.mplBurnT, { NAME: 'deorbit', PURPOSE: 7, OFFSET_S: 1234.5, AXES: M.mplAxes.RIC, DELTA_V: [0, -0.12, 0.0042], MAGNITUDE_KM_S: 0.12007 })],
    SOLVER: T(M.mplSolverT, { CONVERGED: true, ITERATIONS: 4, STATUS_TEXT: 'converged', RESIDUAL: 0.0003, RESIDUAL_TOLERANCE: 0.01 }),
    TRAJECTORY: track([4800, 4802, 4804]),
    DEORBIT: T(M.mplDeorbitSolutionT, { HANDOVER_OFFSET_S: 3005.2, HANDOVER_STATE: [6500.2, 1, 2, 0.3, 7.6, 0.1], HANDOVER_FLIGHT_PATH_ANGLE_DEG: -1.48,
      HANDOVER_SPEED_KM_S: 7.71, END_OFFSET_S: 3561.9, END_LATITUDE_DEG: -48.90001, END_LONGITUDE_DEG: -123.39998, MISS_KM: 0.0027,
      DOWNRANGE_MISS_KM: 0.0021, CROSSRANGE_MISS_KM: -0.0017, GUIDANCE: 'ballistic', BANK_REVERSALS: 0,
      ATMOSPHERE: 'NRLMSISE-00 above 86 km driven by SPACE_WEATHER; US76 below' }),
  });
  const visited = new Set();
  const populated = populate(mpl, M, 'MPL', visited);
  assert.deepEqual([...visited].sort(), closure(mpl, 'MPL').sort(), '$MPL: every reachable table populated');
  const back = wire([['plan', plan], ['answer', answer], ['populated', populated, true]]);
  const r = back.answer.go.REQUEST.DEORBIT, s = back.answer.go.DEORBIT;
  assert.deepEqual([r.DRAG_COEFFICIENT, r.VEHICLE_SOURCE, r.SPACE_WEATHER[1].AP_AVG, r.COAST.AXES], [2.2, 'operator data sheet rev C', 12, M.mplAxes.EarthFixed],
    'the request after the Go leg');
  assert.deepEqual([s.DOWNRANGE_MISS_KM, s.CROSSRANGE_MISS_KM, s.GUIDANCE, back.answer.go.BURNS[0].DELTA_V[2]], [0.0021, -0.0017, 'ballistic', 0.0042],
    'the answer after the Go leg');
  assert.equal(back.plan.cpp.REQUEST.DEORBIT.INITIAL.STATE.Z_DOT, 5.95, 'the plan request after the C++ leg');
  const unstated = M.MPL.getRootAsMPL(new fb.ByteBuffer(new Uint8Array(encode(question({}))))).REQUEST().DEORBIT();
  assert.deepEqual([unstated.DRAG_COEFFICIENT(), unstated.HANDOVER_ALTITUDE_KM(), unstated.END_ALTITUDE_KM(), unstated.DEORBIT_IN_TRACK_KM_S(),
    unstated.MAX_DELTA_V_KM_S(), unstated.LIFT_TO_DRAG(), unstated.spaceWeatherLength()], [0, 121.92, 0, 0, 0, 0, 0], 'the defaults: no vehicle number has one');
  // Controls: a copy that drops DRAG_COEFFICIENT reads 0 and the comparison catches it.
  const cppControl = wire([['answer', answer]], { cppDrop: 'x.add_DRAG_COEFFICIENT(s->DRAG_COEFFICIENT());' });
  assert.equal(cppControl.answer.cpp.REQUEST.DEORBIT.DRAG_COEFFICIENT, 0, 'a C++ copy without the slot reads 0');
  assert.throws(() => assert.deepStrictEqual(cppControl.answer.cpp, back.answer.go), 'a C++ copy that drops DRAG_COEFFICIENT must differ');
  const goControl = wire([['answer', answer]], { goDrop: 'mplDeorbitRequestAddDRAG_COEFFICIENT(b, s.DRAG_COEFFICIENT())' });
  assert.equal(goControl.answer.go.REQUEST.DEORBIT.DRAG_COEFFICIENT, 0, 'a Go copy without the slot reads 0');
  assert.throws(() => assert.deepStrictEqual(goControl.answer.go, back.answer.go), 'a Go copy that drops DRAG_COEFFICIENT must differ');

  // ---- c. fbjson.
  const definitions = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/MPL/main.fb.schema.json'), 'utf8')).definitions;
  for (const name of Object.keys(NEW_TABLES)) assert.ok(definitions[name], `fbjson defines ${name}`);
  for (const field of ['VEHICLE_SOURCE', 'SPACE_WEATHER']) {
    assert.ok(Object.keys(definitions.mplDeorbitRequest.properties).includes(field), `fbjson mplDeorbitRequest names ${field}`);
  }

  const version = text.match(/^\/\/ Version: (\S+)$/m)[1];
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version.split('+')[0];
  console.log(`PASS: SDS ${pkg} $MPL ${version} Deorbit: 2 new tables, $SPW's ${INCLUDED.length} types through the include, mplProblem + 1, `
    + `mplRequest + 1, MPL + 1, ${unchanged} other types unchanged; byte-equal JS -> C++ -> Go -> JS: ${summary.join(', ')}; the defaults read back; `
    + 'dropped DRAG_COEFFICIENT caught in C++ and Go; fbjson defines the two tables');
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
