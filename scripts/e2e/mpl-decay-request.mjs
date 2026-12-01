#!/usr/bin/env node
// One E2E for an uncontrolled reentry's request in $MPL (DigitalArsenal/spacedatanetwork-stack#1427, phase 4).
//   a. the IDL against the last release (origin/main): one new table (mplDecayRequest); mplProblem appends Decay and
//      mplRequest appends DECAY, last; every other type of the $MPL family is unchanged; REENTRY_ALTITUDE_KM defaults to
//      80 and GROUND_TRACK_STEP_S to 30; no NaN defaults;
//   b. JS -> C++ -> Go -> JS: a decay request (COAST, a fitted drag term, space weather with its source, a cutoff, a
//      dispersion), a request without COAST or dispersion, and a populated $MPL, byte-equal after every leg; copies that
//      drop REENTRY_ALTITUDE_KM are caught in C++ and Go (they read the default 80);
//   c. fbjson: the new table and the append name their fields.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { allArms, closure, cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-mpl-decay-request-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}`;
const NEW_TABLES = {
  TmplDecayRequest: ['COAST:mplTrajectory=', 'COAST_SOURCE:string=', 'DRAG_AREA_OVER_MASS_M2_KG:double=', 'DRAG_SOURCE:string=',
    'SPACE_WEATHER:[SPW]=', 'SPACE_WEATHER_SOURCE:string=', 'CUTOFF:string=', 'REENTRY_ALTITUDE_KM:double=80',
    'GROUND_TRACK_STEP_S:double=30', 'DISPERSION:mplDispersion='],
};
const APPENDS = {
  TmplRequest: ['DECAY:mplDecayRequest='],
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
  assert.deepEqual([...now.keys()].filter((k) => !was.has(k)).sort(), Object.keys(NEW_TABLES).sort(), 'only mplDecayRequest is new');
  for (const [key, fields] of Object.entries(NEW_TABLES)) assert.deepEqual(now.get(key), fields, `${key}: its fields in order`);
  let unchanged = 0;
  for (const [key, signature] of was) {
    if (key === 'EmplProblem') {
      const appended = now.get(key).slice(signature.length);
      assert.deepEqual(now.get(key).slice(0, signature.length), signature, 'mplProblem: the released members are untouched');
      assert.deepEqual(appended, [`Decay=${Number(signature.at(-1).split('=')[1]) + 1}`], 'mplProblem: Decay, last');
    } else if (APPENDS[key]) {
      assert.deepEqual(now.get(key).slice(0, signature.length), signature, `${key}: the released fields are untouched`);
      assert.deepEqual(now.get(key).slice(signature.length), APPENDS[key], `${key}: the additions, last`);
    } else {
      assert.deepEqual(now.get(key), signature, `${key} is unchanged`);
      unchanged += 1;
    }
  }
  const text = fs.readFileSync(path.join(schemaRoot, 'MPL/main.fbs'), 'utf8');
  for (const table of ['mplDecayRequest', 'mplRequest']) {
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
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsmpldecayrequest\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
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
      const at = cppSource.indexOf(cppDrop, cppSource.indexOf('mplDecayRequestBuilder x(b);'));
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
    fs.writeFileSync(path.join(tmp, `run${tag}${code}/main.go`), `package main\nimport (\n "os"\n p "sdsmpldecayrequest/${tag}${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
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

  // A decay request: the caller's coast, the fitted drag term, two days of space weather, a cutoff, a dispersion with
  // every error's source and a seed above 2^53; a request without coast or dispersion (the fit alone).
  const track = (offsets) => T(M.mplTrajectoryT, { AXES: M.mplAxes.EarthFixed, STATE_SIZE: 6, OFFSETS_S: offsets,
    STATES: offsets.flatMap((t) => [6578.137 * Math.cos(t / 900), 6578.137 * Math.sin(t / 900), 0, -7.6 * Math.sin(t / 900), 7.6 * Math.cos(t / 900), 0]) });
  const day = (DATE, F107_OBS, AP_AVG, F107_DATA_TYPE) => T(M.SPWT, { DATE, F107_OBS, F107_OBS_CENTER81: 111.4, AP_AVG, AP3: 15, KP1: 13, F107_DATA_TYPE });
  const dispersion = T(M.mplDispersionT, { SAMPLES: 500, SEED: 18446744073709551557n, CONFIDENCE_PERCENT: [50, 95, 99.7],
    DENSITY_SCALE_SIGMA: 0.15, DENSITY_PROFILE_SIGMA: 0.05, DENSITY_PROFILE_CORRELATION_KM: 10, DENSITY_ERROR_SOURCE: 'NRLMSISE-00 quiet-time error',
    F107_SIGMA: 0.1, AP_SIGMA: 0.5, SPACE_WEATHER_ERROR_SOURCE: 'SWPC 3-day forecast verification', BALLISTIC_COEFFICIENT_SIGMA: 0.1,
    VEHICLE_ERROR_SOURCE: 'the drag term changing after the fit' });
  const decay = (extra) => T(M.MPLT, { ID: 'decay-41892', PROBLEM: M.mplProblem.Decay, PLAN_EPOCH_MS: 1791584265371n, OBJECT_ID: '2016-062B',
    REQUEST: T(M.mplRequestT, { DECAY: T(M.mplDecayRequestT, { DRAG_AREA_OVER_MASS_M2_KG: 0.0138, DRAG_SOURCE: 'fitted from 8 element sets',
      SPACE_WEATHER: [day('2026-10-08', 119.4, 5, M.F107DataType.OBS), day('2026-10-09', 120, 35, M.F107DataType.PRD)],
      SPACE_WEATHER_SOURCE: 'GFZ observed before 2026-10-08; SWPC RSGA issued 2026-10-07T22:00Z', CUTOFF: '2026-10-08T19:25:00.000Z',
      REENTRY_ALTITUDE_KM: 78, GROUND_TRACK_STEP_S: 60, ...extra }) }) });
  const full = decay({ COAST: track([0, 120, 240]), COAST_SOURCE: 'FFM catalog profile to 110 km', DISPERSION: dispersion });
  const fitOnly = decay({});
  const visited = new Set();
  const populated = populate(mpl, M, 'MPL', visited);
  assert.deepEqual([...visited].sort(), closure(mpl, 'MPL').sort(), '$MPL: every reachable table populated');
  const back = wire([['decay', full], ['fit-only', fitOnly], ['populated', populated, true]]);
  const r = back.decay.go.REQUEST.DECAY;
  assert.deepEqual([r.REENTRY_ALTITUDE_KM, r.GROUND_TRACK_STEP_S, r.CUTOFF, r.SPACE_WEATHER.length, r.DISPERSION.SEED, r.COAST.OFFSETS_S.length],
    [78, 60, '2026-10-08T19:25:00.000Z', 2, 18446744073709551557n, 3], 'the decay request after the Go leg');
  assert.equal(back.decay.cpp.PROBLEM, M.mplProblem.Decay, 'PROBLEM Decay after the C++ leg');
  assert.equal(back['fit-only'].cpp.REQUEST.DECAY.COAST, null, 'a request without COAST reads none after the C++ leg');
  assert.equal(back['fit-only'].cpp.REQUEST.DECAY.DISPERSION, null, 'a request without DISPERSION reads none after the C++ leg');
  assert.deepEqual([new M.mplDecayRequestT().REENTRY_ALTITUDE_KM, new M.mplDecayRequestT().GROUND_TRACK_STEP_S], [80, 30], 'the defaults');
  // Controls: a copy that drops REENTRY_ALTITUDE_KM reads the default 80 and the comparison catches it.
  const cppControl = wire([['decay', full]], { cppDrop: 'x.add_REENTRY_ALTITUDE_KM(s->REENTRY_ALTITUDE_KM());' });
  assert.equal(cppControl.decay.cpp.REQUEST.DECAY.REENTRY_ALTITUDE_KM, 80, 'a C++ copy without the slot reads 80');
  assert.throws(() => assert.deepStrictEqual(cppControl.decay.cpp, back.decay.go), 'a C++ copy that drops REENTRY_ALTITUDE_KM must differ');
  const goControl = wire([['decay', full]], { goDrop: 'mplDecayRequestAddREENTRY_ALTITUDE_KM(b, s.REENTRY_ALTITUDE_KM())' });
  assert.equal(goControl.decay.go.REQUEST.DECAY.REENTRY_ALTITUDE_KM, 80, 'a Go copy without the slot reads 80');
  assert.throws(() => assert.deepStrictEqual(goControl.decay.go, back.decay.go), 'a Go copy that drops REENTRY_ALTITUDE_KM must differ');

  // ---- c. fbjson.
  const definitions = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/MPL/main.fb.schema.json'), 'utf8')).definitions;
  for (const [table, fields] of [['mplRequest', APPENDS.TmplRequest], ...Object.entries(NEW_TABLES).map(([key, list]) => [key.slice(1), list])]) {
    for (const field of fields.map((x) => x.split(':')[0])) {
      assert.ok(Object.keys(definitions[table]?.properties ?? {}).includes(field), `fbjson ${table} names ${field}`);
    }
  }

  const version = text.match(/^\/\/ Version: (\S+)$/m)[1];
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version.split('+')[0];
  console.log(`PASS: SDS ${pkg} $MPL ${version}: mplDecayRequest new; mplProblem + Decay and mplRequest + DECAY (last), `
    + `${unchanged} other types unchanged; byte-equal JS -> C++ -> Go -> JS: ${summary.join(', ')}; a request without COAST or `
    + 'DISPERSION reads none; dropped REENTRY_ALTITUDE_KM caught in C++ and Go (the default 80); fbjson names every new field');
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
