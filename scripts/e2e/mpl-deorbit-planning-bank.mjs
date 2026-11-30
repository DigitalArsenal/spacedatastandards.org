#!/usr/bin/env node
// One E2E for the planning bank of a lifting body's deorbit in $MPL (DigitalArsenal/spacedatanetwork-stack#1427): a
// lifting body's burn is planned on flights that fly the vertical part of its lift at a planning bank, unsteered, and
// the planned burn is then flown steered.
//   a. the IDL against the last release (origin/main): mplDeorbitRequest appends PLANNING_BANK_DEG and
//      HAS_PLANNING_BANK, last; every other type of the $MPL family is unchanged; no NaN defaults;
//   b. JS -> C++ -> Go -> JS: a planning flight (HAS_PLANNING_BANK, 60 deg) and a populated $MPL, byte-equal after
//      every leg; a request without them reads HAS_PLANNING_BANK false (a steered flight); copies that drop
//      HAS_PLANNING_BANK are caught in C++ and Go;
//   c. fbjson: mplDeorbitRequest names both fields.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { allArms, closure, cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-mpl-planning-bank-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}`;
const APPENDS = { TmplDeorbitRequest: ['PLANNING_BANK_DEG:double=', 'HAS_PLANNING_BANK:bool=false'] };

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
  assert.deepEqual([...now.keys()].sort(), [...was.keys()].sort(), 'no type is added or removed');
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
  const body = text.slice(text.indexOf('table mplDeorbitRequest {'), text.indexOf('}', text.indexOf('table mplDeorbitRequest {')));
  assert.ok(!/=\s*nan/i.test(body), 'mplDeorbitRequest: no NaN defaults');

  // ---- b. JS -> C++ -> Go -> JS.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const M = await import(pathToFileURL(path.join(root, 'lib/js/MPL/main.js')));
  const T = (cls, v) => Object.assign(new cls(), v);
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsmplplanningbank\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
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
    fs.writeFileSync(path.join(tmp, `run${tag}${code}/main.go`), `package main\nimport (\n "os"\n p "sdsmplplanningbank/${tag}${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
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

  // A planning flight of a lifting capsule (L/D 0.25) at a 60 deg planning bank: its coast, its vehicle with the source.
  const track = (offsets) => T(M.mplTrajectoryT, { AXES: M.mplAxes.EarthFixed, STATE_SIZE: 6, OFFSETS_S: offsets,
    STATES: offsets.flatMap((t) => [6578.137 * Math.cos(t / 900), 6578.137 * Math.sin(t / 900), 0, -7.6 * Math.sin(t / 900), 7.6 * Math.cos(t / 900), 0]) });
  const day = (DATE, F107_OBS, AP_AVG) => T(M.SPWT, { DATE, F107_OBS, F107_OBS_CENTER81: 148.2, AP_AVG, KP1: 13, F107_DATA_TYPE: M.F107DataType.OBS });
  const flight = (planning) => T(M.MPLT, { ID: 'deorbit-1427-planning', PROBLEM: M.mplProblem.Deorbit, PLAN_EPOCH_MS: 1796126400000n, OBJECT_ID: '2019-999A',
    REQUEST: T(M.mplRequestT, { DEORBIT: T(M.mplDeorbitRequestT, { COAST: track([3000, 3010]), TARGET_LATITUDE_DEG: 32.6, TARGET_LONGITUDE_DEG: -117.9,
      MASS_KG: 9616, REFERENCE_AREA_M2: 10.52, DRAG_COEFFICIENT: 1.3, LIFT_TO_DRAG: 0.25, NOSE_RADIUS_M: 4.7, REFLECTIVITY_COEFFICIENT: 1.3,
      VEHICLE_SOURCE: 'operator data sheet rev C', DEORBIT_IN_TRACK_KM_S: -0.1, SPACE_WEATHER: [day('2026-11-29', 151.3, 9), day('2026-11-30', 149.8, 12)],
      ...planning }) }) });
  const planning = flight({ PLANNING_BANK_DEG: 60, HAS_PLANNING_BANK: true });
  const steered = flight({});
  const visited = new Set();
  const populated = populate(mpl, M, 'MPL', visited);
  assert.deepEqual([...visited].sort(), closure(mpl, 'MPL').sort(), '$MPL: every reachable table populated');
  const back = wire([['planning', planning], ['steered', steered], ['populated', populated, true]]);
  const r = back.planning.go.REQUEST.DEORBIT;
  assert.deepEqual([r.PLANNING_BANK_DEG, r.HAS_PLANNING_BANK, r.LIFT_TO_DRAG], [60, true, 0.25], 'the planning flight after the Go leg');
  assert.deepEqual([back.steered.cpp.REQUEST.DEORBIT.HAS_PLANNING_BANK, back.steered.cpp.REQUEST.DEORBIT.PLANNING_BANK_DEG], [false, 0],
    'a request without them is a steered flight after the C++ leg');
  // Controls: a copy that drops HAS_PLANNING_BANK reads false and the comparison catches it.
  const cppControl = wire([['planning', planning]], { cppDrop: 'x.add_HAS_PLANNING_BANK(s->HAS_PLANNING_BANK());' });
  assert.equal(cppControl.planning.cpp.REQUEST.DEORBIT.HAS_PLANNING_BANK, false, 'a C++ copy without the slot reads false');
  assert.throws(() => assert.deepStrictEqual(cppControl.planning.cpp, back.planning.go), 'a C++ copy that drops HAS_PLANNING_BANK must differ');
  const goControl = wire([['planning', planning]], { goDrop: 'mplDeorbitRequestAddHAS_PLANNING_BANK(b, s.HAS_PLANNING_BANK())' });
  assert.equal(goControl.planning.go.REQUEST.DEORBIT.HAS_PLANNING_BANK, false, 'a Go copy without the slot reads false');
  assert.throws(() => assert.deepStrictEqual(goControl.planning.go, back.planning.go), 'a Go copy that drops HAS_PLANNING_BANK must differ');

  // ---- c. fbjson.
  const definitions = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/MPL/main.fb.schema.json'), 'utf8')).definitions;
  for (const field of ['PLANNING_BANK_DEG', 'HAS_PLANNING_BANK']) {
    assert.ok(Object.keys(definitions.mplDeorbitRequest.properties).includes(field), `fbjson mplDeorbitRequest names ${field}`);
  }

  const version = text.match(/^\/\/ Version: (\S+)$/m)[1];
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version.split('+')[0];
  console.log(`PASS: SDS ${pkg} $MPL ${version}: mplDeorbitRequest + PLANNING_BANK_DEG, HAS_PLANNING_BANK (last), ${unchanged} other types unchanged; `
    + `byte-equal JS -> C++ -> Go -> JS: ${summary.join(', ')}; a request without them reads a steered flight; dropped HAS_PLANNING_BANK caught in C++ `
    + 'and Go; fbjson names both');
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
