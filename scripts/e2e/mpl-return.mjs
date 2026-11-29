#!/usr/bin/env node
// One E2E for the return of a released body in $MPL (PROBLEM Return and GroundPass): a body released from the plan's
// object (a return capsule) brought down at a ground point, and the circular orbit whose ground track passes over it.
//   a. the IDL against the last release (origin/main): mplProblem appends Return and GroundPass, mplAxes appends
//      EarthFixed, mplRequest appends RETURN_FLIGHT and GROUND_PASS, MPL appends RETURN_FLIGHT and GROUND_PASS, the four new tables
//      have their fields in order, and every other type of the $MPL family is unchanged; no NaN defaults;
//   b. JS -> C++ -> Go -> JS: a Return plan request (an Earth-fixed host track and the body), its answer (the release
//      burn in RIC, the passes weighed, RETURN_FLIGHT with the release and hand-over states, an Earth-fixed TRAJECTORY), a
//      GroundPass request and answer, and a populated $MPL, byte-equal after every leg; copies that drop LIFT_TO_DRAG
//      are caught in C++ and Go;
//   c. fbjson: mplReturnRequest names LIFT_TO_DRAG and the four new tables are defined.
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
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-mpl-return-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}`;
const tableSig = (t) => t.fields.map(fieldSig).join(';');
const enumSig = (e) => `${e.base}|${e.members.map((m) => `${m.name}=${m.value}`).join(';')}`;

const NEW_TABLES = {
  mplReturnRequest: ['HOST:mplTrajectory=', 'COAST:mplTrajectory=', 'TARGET_LATITUDE_DEG:double=', 'TARGET_LONGITUDE_DEG:double=',
    'MASS_KG:double=', 'REFERENCE_AREA_M2:double=', 'DRAG_COEFFICIENT:double=1.3', 'LIFT_TO_DRAG:double=', 'NOSE_RADIUS_M:double=0.5',
    'HANDOVER_ALTITUDE_KM:double=121.92', 'END_ALTITUDE_KM:double=5.486', 'DEORBIT_IN_TRACK_KM_S:double=-0.15', 'MAX_DELTA_V_KM_S:double=0.3',
    'PLANNING_BANK_DEG:double=60', 'SCAN_FROM_S:double=', 'HAS_SCAN_FROM:bool=false', 'AIM_LATITUDE_DEG:double=', 'AIM_LONGITUDE_DEG:double=',
    'END_LATITUDE_DEG:double=', 'END_LONGITUDE_DEG:double=', 'HAS_CORRECTION:bool=false'],
  mplReturnSolution: ['AIM_LATITUDE_DEG:double=', 'AIM_LONGITUDE_DEG:double=', 'RELEASE_STATE:[double]=', 'HANDOVER_OFFSET_S:double=',
    'HANDOVER_STATE:[double]=', 'END_OFFSET_S:double=', 'END_LATITUDE_DEG:double=', 'END_LONGITUDE_DEG:double=', 'MISS_KM:double=',
    'CROSS_TRACK_REACH_KM:double=', 'GUIDANCE:string=', 'BANK_REVERSALS:uint32='],
  mplGroundPassRequest: ['ALTITUDE_KM:double=', 'INCLINATION_DEG:double=', 'LATITUDE_DEG:double=', 'LONGITUDE_DEG:double=',
    'PASS_OFFSET_S:double=7200', 'DESCENDING:bool=false'],
  mplGroundPassSolution: ['ELEMENTS:mplElements=', 'MEAN_MOTION_REV_PER_DAY:double='],
};
const APPENDS = {
  TmplRequest: ['RETURN_FLIGHT:mplReturnRequest=', 'GROUND_PASS:mplGroundPassRequest='],
  TMPL: ['RETURN_FLIGHT:mplReturnSolution=', 'GROUND_PASS:mplGroundPassSolution='],
  EmplProblem: ['Return', 'GroundPass'],
  EmplAxes: ['EarthFixed'],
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
  assert.deepEqual([...now.keys()].filter((k) => !was.has(k)).sort(), Object.keys(NEW_TABLES).map((n) => `T${n}`).sort(), 'only the four tables are new');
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
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsmplreturn\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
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
    if (cppDrop) { assert.ok(cppSource.includes(cppDrop), 'the C++ control applies'); cppSource = cppSource.replace(cppDrop, ''); }
    if (goDrop) { assert.ok(goSource.includes(goDrop), 'the Go control applies'); goSource = goSource.replace(goDrop, ''); }
    run('tar', ['-xzf', path.join(root, `dist/${code}/${code}.cpp.tar.gz`), '-C', path.join(dir, 'cpp')]);
    fs.writeFileSync(path.join(dir, 'copy.cpp'), cppSource);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);
    const goDir = path.join(tmp, `${tag}${code}`);
    run('cp', ['-R', path.join(root, 'lib/go', code), goDir]); run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goSource);
    fs.mkdirSync(path.join(tmp, `run${tag}${code}`));
    fs.writeFileSync(path.join(tmp, `run${tag}${code}/main.go`), `package main\nimport (\n "os"\n p "sdsmplreturn/${tag}${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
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

  // A 500 km host track (two Earth-fixed states, km and km/s) and a 1,600 kg lifting capsule, as a plan request.
  const track = (offsets) => T(M.mplTrajectoryT, { AXES: M.mplAxes.EarthFixed, STATE_SIZE: 6, OFFSETS_S: offsets,
    STATES: offsets.flatMap((t) => [6878.137 * Math.cos(t / 900), 6878.137 * Math.sin(t / 900), 0, -7.6 * Math.sin(t / 900), 7.6 * Math.cos(t / 900), 0]) });
  const body = { TARGET_LATITUDE_DEG: 35, TARGET_LONGITUDE_DEG: -105, MASS_KG: 1600, REFERENCE_AREA_M2: 4.52, LIFT_TO_DRAG: 0.2, NOSE_RADIUS_M: 1.2 };
  const question = (problem, request) => T(M.MPLT, { ID: 'return-1369', PROBLEM: problem, PLAN_EPOCH_MS: 1796126400000n, OBJECT_ID: '2026-999A',
    REQUEST: T(M.mplRequestT, request) });
  const plan = question(M.mplProblem.Return, { RETURN_FLIGHT: T(M.mplReturnRequestT, { HOST: track([0, 60, 120]), ...body }) });
  const answer = question(M.mplProblem.Return, { RETURN_FLIGHT: T(M.mplReturnRequestT, { COAST: track([5000, 5010]), ...body, HAS_CORRECTION: true,
    AIM_LATITUDE_DEG: 34.9, AIM_LONGITUDE_DEG: -105.1, END_LATITUDE_DEG: 35.02, END_LONGITUDE_DEG: -104.97 }) });
  Object.assign(answer, {
    STATUS: M.mplStatus.Solved,
    BURNS: [T(M.mplBurnT, { NAME: 'release', PURPOSE: 7, OFFSET_S: 5000, AXES: M.mplAxes.RIC, DELTA_V: [0, -0.15, -0.049], MAGNITUDE_KM_S: 0.1578 })],
    OPTIONS: [T(M.mplOptionT, { NAME: '5000', SELECTED: true, BURN_DELTA_V_KM_S: [0.1578], TOTAL_DELTA_V_KM_S: 0.1578, WITHIN_BUDGET: true })],
    TRAJECTORY: track([6800, 6802, 6804]),
    RETURN_FLIGHT: T(M.mplReturnSolutionT, { AIM_LATITUDE_DEG: 34.9, AIM_LONGITUDE_DEG: -105.1, RELEASE_STATE: [6878.1, 0, 0, 0, 7.45, 0],
      HANDOVER_OFFSET_S: 1797.1, HANDOVER_STATE: [6500.2, 1, 2, 0.3, 7.6, 0.1], END_OFFSET_S: 2290.8, END_LATITUDE_DEG: 35.00001,
      END_LONGITUDE_DEG: -104.99998, MISS_KM: 0.0027, CROSS_TRACK_REACH_KM: 151.6, GUIDANCE: 'predictor-corrector', BANK_REVERSALS: 5 }),
  });
  const pass = question(M.mplProblem.GroundPass, { GROUND_PASS: T(M.mplGroundPassRequestT, { ALTITUDE_KM: 500, INCLINATION_DEG: 51.6, LATITUDE_DEG: 35, LONGITUDE_DEG: -105 }) });
  Object.assign(pass, { STATUS: M.mplStatus.Solved, GROUND_PASS: T(M.mplGroundPassSolutionT, { MEAN_MOTION_REV_PER_DAY: 15.2193648744,
    ELEMENTS: T(M.mplElementsT, { SEMI_MAJOR_AXIS_KM: 6878.137, INCLINATION_DEG: 51.6, RAAN_DEG: 142.38, MEAN_ANOMALY_DEG: 309.84 }) }) });
  const visited = new Set();
  const populated = populate(mpl, M, 'MPL', visited);
  assert.deepEqual([...visited].sort(), closure(mpl, 'MPL').sort(), '$MPL: every reachable table populated');
  const back = wire([['plan', plan], ['answer', answer], ['pass', pass], ['populated', populated, true]]);
  const r = back.answer.go.REQUEST.RETURN_FLIGHT, s = back.answer.go.RETURN_FLIGHT;
  assert.deepEqual([r.LIFT_TO_DRAG, r.MASS_KG, r.HAS_CORRECTION, r.COAST.AXES], [0.2, 1600, true, M.mplAxes.EarthFixed], 'the request after the Go leg');
  assert.deepEqual([s.MISS_KM, s.GUIDANCE, s.BANK_REVERSALS, back.answer.go.BURNS[0].DELTA_V[2]], [0.0027, 'predictor-corrector', 5, -0.049], 'the answer after the Go leg');
  assert.equal(back.pass.cpp.GROUND_PASS.ELEMENTS.RAAN_DEG, 142.38, 'the ground pass after the C++ leg');
  const unstated = M.MPL.getRootAsMPL(new fb.ByteBuffer(new Uint8Array(encode(question(M.mplProblem.Return, { RETURN_FLIGHT: new M.mplReturnRequestT() }))))).REQUEST().RETURN_FLIGHT();
  assert.deepEqual([unstated.DRAG_COEFFICIENT(), unstated.HANDOVER_ALTITUDE_KM(), unstated.END_ALTITUDE_KM(), unstated.DEORBIT_IN_TRACK_KM_S(),
    unstated.MAX_DELTA_V_KM_S(), unstated.LIFT_TO_DRAG(), unstated.HAS_CORRECTION()], [1.3, 121.92, 5.486, -0.15, 0.3, 0, false], 'the defaults');
  // Controls: a copy that drops LIFT_TO_DRAG reads 0 (ballistic) and the comparison catches it.
  const cppControl = wire([['answer', answer]], { cppDrop: 'x.add_LIFT_TO_DRAG(s->LIFT_TO_DRAG());' });
  assert.equal(cppControl.answer.cpp.REQUEST.RETURN_FLIGHT.LIFT_TO_DRAG, 0, 'a C++ copy without the slot reads 0');
  assert.throws(() => assert.deepStrictEqual(cppControl.answer.cpp, back.answer.go), 'a C++ copy that drops LIFT_TO_DRAG must differ');
  const goControl = wire([['answer', answer]], { goDrop: 'mplReturnRequestAddLIFT_TO_DRAG(b, s.LIFT_TO_DRAG())' });
  assert.equal(goControl.answer.go.REQUEST.RETURN_FLIGHT.LIFT_TO_DRAG, 0, 'a Go copy without the slot reads 0');
  assert.throws(() => assert.deepStrictEqual(goControl.answer.go, back.answer.go), 'a Go copy that drops LIFT_TO_DRAG must differ');

  // ---- c. fbjson.
  const definitions = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/MPL/main.fb.schema.json'), 'utf8')).definitions;
  for (const name of Object.keys(NEW_TABLES)) assert.ok(definitions[name], `fbjson defines ${name}`);
  assert.ok(Object.keys(definitions.mplReturnRequest.properties).includes('LIFT_TO_DRAG'), 'fbjson mplReturnRequest names LIFT_TO_DRAG');

  const version = text.match(/^\/\/ Version: (\S+)$/m)[1];
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version.split('+')[0];
  console.log(`PASS: SDS ${pkg} $MPL ${version} Return and GroundPass: 4 new tables, mplProblem + 2, mplAxes + 1, mplRequest + 2, MPL + 2, `
    + `${unchanged} other types unchanged; byte-equal JS -> C++ -> Go -> JS: ${summary.join(', ')}; the defaults read back; `
    + 'dropped LIFT_TO_DRAG caught in C++ and Go; fbjson defines the four tables');
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
