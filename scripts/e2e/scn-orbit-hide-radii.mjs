#!/usr/bin/env node
// One E2E for the orbit hide distance in centered-body radii in $SCN (stack #1397; owner 2026-11-30: "the 'show orbits'
// for the planets needs to be set in center body radius multiplier, defaults to 50"):
//   a. the IDL against the last release (origin/main): SCNSceneSettings and SCNBodyDisplay each append
//      ORBIT_HIDE_RADII:double = nan last, ORBIT_HIDE_KM is kept where it was, and every other type of the $SCN family
//      is unchanged;
//   b. JS -> C++ -> Go -> JS: a $SCN with every body's orbits hidden inside 50 radii and Mars's own at 20 (and its old
//      km field beside it), the Moon's own at 0 (never), and a $SCN whose scene settings are fully populated are
//      byte-equal after every leg; copies that drop ORBIT_HIDE_RADII are caught in C++ and Go; unset reads NaN;
//   c. fbjson: both tables define ORBIT_HIDE_RADII.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-scn-radii-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}`;

const RADII = 'ORBIT_HIDE_RADII:double=nan';
const APPENDS = { TSCNBodyDisplay: [RADII], TSCNSceneSettings: [RADII] };

try {
  // ---- a. The IDL, against the last release.
  const before = path.join(tmp, 'before');
  fs.mkdirSync(before);
  run('sh', ['-c', `git -C "${root}" archive origin/main schema | tar -x -C "${before}"`]);
  const scn = parseIdl(schemaRoot, 'SCN');
  const old = parseIdl(path.join(before, 'schema'), 'SCN');
  const kinds = (model) => {
    const out = new Map();
    for (const [n, x] of model.tables) out.set(`T${n}`, x.fields.map(fieldSig));
    for (const [n, e] of model.enums) out.set(`E${n}`, [e.base, ...e.members.map((m) => `${m.name}=${m.value}`)]);
    return out;
  };
  const now = kinds(scn);
  const was = kinds(old);
  let unchanged = 0;
  for (const [key, signature] of was) {
    assert.ok(now.has(key), `${key} is kept`);
    if (APPENDS[key]) {
      assert.deepEqual(now.get(key).slice(0, signature.length), signature, `${key}: the released fields are untouched`);
      assert.deepEqual(now.get(key).slice(signature.length), APPENDS[key], `${key}: the addition, last`);
    } else {
      assert.deepEqual(now.get(key), signature, `${key} is unchanged`);
      unchanged += 1;
    }
  }
  assert.deepEqual([...now.keys()].filter((k) => !was.has(k)), [], 'no type is new');
  for (const key of Object.keys(APPENDS)) assert.ok(now.get(key).includes('ORBIT_HIDE_KM:double=nan'), `${key} keeps ORBIT_HIDE_KM`);

  // ---- b. JS -> C++ -> Go -> JS.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const M = await import(pathToFileURL(path.join(root, 'lib/js/SCN/main.js')));
  const T = (cls, v) => Object.assign(new cls(), v);
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsscnradii\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
  const summary = [];
  const code = 'SCN';
  const encode = (o) => { const b = new fb.Builder(4096); M.SCN.finishSCNBuffer(b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
  const decode = (f) => M.SCN.getRootAsSCN(new fb.ByteBuffer(new Uint8Array(fs.readFileSync(f)))).unpack();
  const wire = (messages, { cppDrop = null, goDrop = null, suffix = '' } = {}) => {
    const tag = (cppDrop ? 'controlcpp' : goDrop ? 'controlgo' : 'wire') + suffix;
    const dir = path.join(tmp, `${tag}-${code}`); fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(o));
    // The copies carry the scene settings: the rest of $SCN (its references hold a recursive geometry) is not written here.
    const copyTables = ['SCN', 'SCNSceneSettings', 'SCNBodyDisplay'];
    let cppSource = cppCopySource({ model: scn, root: code, include: `${code}/main_generated.h`, populated: copyTables });
    let goSource = goCopySource({ model: scn, root: code, pkg: code, populated: copyTables });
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
    fs.writeFileSync(path.join(tmp, `run${tag}${code}/main.go`), `package main\nimport (\n "os"\n p "sdsscnradii/${tag}${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
    run('go', ['run', '-mod=mod', `./run${tag}${code}`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);
    const back = {};
    for (const [name, o, populatedValue] of messages) {
      const js = fs.readFileSync(file(name, 'js'));
      const first = decode(file(name, 'js'));
      if (populatedValue) assert.deepStrictEqual(first, o, `${name}: JS changed a field`);
      back[name] = { cpp: decode(file(name, 'cpp')), go: decode(file(name, 'go')) };
      if (!cppDrop && !goDrop) {
        for (const leg of ['cpp', 'go']) {
          assert.deepStrictEqual(back[name][leg], first, `${name}: ${leg} changed a field`);
          assert.equal(Buffer.compare(encode(back[name][leg]), js), 0, `${name}: the ${leg} leg re-encodes to the JS bytes`);
        }
        summary.push(`${name} ${js.length} B`);
      }
    }
    return back;
  };

  const tg = M.scnToggle;
  const body = (v) => T(M.SCNBodyDisplayT, v);
  const settings = T(M.SCNSceneSettingsT, {
    SHOW_ORBITS: tg.ON, ORBIT_HIDE_KM: 0, ORBIT_HIDE_RADII: 50,
    BODIES: [
      body({ NAIF_ID: 499, SHOW_ORBIT: tg.ON, ORBIT_HIDE_KM: 1200, ORBIT_HIDE_RADII: 20 }),
      body({ NAIF_ID: 301, ORBIT_HIDE_RADII: 0 }),
      body({ NAIF_ID: 399, SHOW_ORBIT: tg.ON, ORBIT_HIDE_RADII: 1e6 }),
    ],
  });
  const scene = T(M.SCNT, { SCENARIO_ID: 'scn-1397', SCENE_SETTINGS: settings });
  const visited = new Set();
  const populated = T(M.SCNT, { SCENE_SETTINGS: populate(scn, M, 'SCNSceneSettings', visited) });
  assert.deepEqual([...visited].sort(), ['SCNBodyDisplay', 'SCNSceneSettings'], 'every field of the scene settings populated');
  assert.ok(Number.isFinite(populated.SCENE_SETTINGS.ORBIT_HIDE_RADII), 'the populated settings carry ORBIT_HIDE_RADII');
  const back = wire([['scene', scene], ['populated', populated, true]]);
  for (const leg of ['cpp', 'go']) {
    const s = back.scene[leg].SCENE_SETTINGS;
    assert.deepEqual([s.ORBIT_HIDE_RADII, s.ORBIT_HIDE_KM, s.BODIES.map((b) => b.ORBIT_HIDE_RADII), s.BODIES[0].ORBIT_HIDE_KM],
      [50, 0, [20, 0, 1e6], 1200], `the radii after the ${leg} leg`);
  }
  const unstated = M.SCN.getRootAsSCN(new fb.ByteBuffer(new Uint8Array(encode(T(M.SCNT, { SCENE_SETTINGS: T(M.SCNSceneSettingsT, { BODIES: [body({ NAIF_ID: 10 })] }) }))))).SCENE_SETTINGS();
  assert.deepEqual([Number.isNaN(unstated.ORBIT_HIDE_RADII()), Number.isNaN(unstated.BODIES(0).ORBIT_HIDE_RADII()), Number.isNaN(unstated.ORBIT_HIDE_KM())],
    [true, true, true], 'unset reads NaN');
  // Controls: a copy that drops ORBIT_HIDE_RADII reads NaN and the comparison catches it.
  const cppControl = wire([['scene', scene]], { cppDrop: 'x.add_ORBIT_HIDE_RADII(s->ORBIT_HIDE_RADII());' });
  const cppDropped = cppControl.scene.cpp.SCENE_SETTINGS;
  assert.ok(Number.isNaN(cppDropped.ORBIT_HIDE_RADII) || Number.isNaN(cppDropped.BODIES[0].ORBIT_HIDE_RADII), 'a C++ copy without the slot reads NaN');
  const goControl = wire([['scene', scene]], { goDrop: 'SCNBodyDisplayAddORBIT_HIDE_RADII(b, s.ORBIT_HIDE_RADII())' });
  const goDropped = goControl.scene.go.SCENE_SETTINGS;
  assert.ok(Number.isNaN(goDropped.BODIES[0].ORBIT_HIDE_RADII) && goDropped.ORBIT_HIDE_RADII === 50, 'a Go copy without the body slot reads NaN');
  const goSceneControl = wire([['scene', scene]], { goDrop: 'SCNSceneSettingsAddORBIT_HIDE_RADII(b, s.ORBIT_HIDE_RADII())', suffix: 'scene' });
  assert.ok(Number.isNaN(goSceneControl.scene.go.SCENE_SETTINGS.ORBIT_HIDE_RADII), 'a Go copy without the scene slot reads NaN');

  // ---- c. fbjson.
  const definitions = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/SCN/main.fb.schema.json'), 'utf8')).definitions;
  for (const name of ['SCNSceneSettings', 'SCNBodyDisplay']) assert.ok(definitions[name]?.properties?.ORBIT_HIDE_RADII, `fbjson ${name} defines ORBIT_HIDE_RADII`);

  const text = fs.readFileSync(path.join(schemaRoot, 'SCN/main.fbs'), 'utf8');
  const version = text.match(/^\/\/ Version: (\S+)$/m)[1];
  console.log(`PASS: $SCN ${version} ORBIT_HIDE_RADII appended to SCNSceneSettings and SCNBodyDisplay, ORBIT_HIDE_KM kept, ${unchanged} other types unchanged; `
    + `byte-equal JS -> C++ -> Go -> JS: ${summary.join(', ')}; unset reads NaN; dropped ORBIT_HIDE_RADII caught in C++ and Go; fbjson defines it`);
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
