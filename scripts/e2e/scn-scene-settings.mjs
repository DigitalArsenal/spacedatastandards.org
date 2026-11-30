#!/usr/bin/env node
// One E2E for a scenario's display settings in $SCN (stack #1380, #1386; owner 2026-11-30: "fix those two limits"):
// the solar system's and the globe's settings a scenario keeps travel with its saved file and its link.
//   a. the IDL against the last release (origin/main): SCN appends SCENE_SETTINGS last, SCNSceneSettings and
//      SCNBodyDisplay are new with their fields in order, and every other type of the $SCN family is unchanged;
//   b. JS -> C++ -> Go -> JS: a $SCN with the settings of a scenario (the Earth's lat/lon grid at a fixed detail, the
//      Milky Way off, orbits and names, Mars hidden, the Moon's terrain off, the Earth's axes, planes and grid look,
//      references shown and hidden) and a $SCN whose scene settings are fully populated are byte-equal after every leg; copies that drop
//      SCNBodyDisplay.SHOW are caught in C++ and Go;
//   c. fbjson: SCN names SCENE_SETTINGS and defines the two new tables.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-scn-scene-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}`;

const T3 = 'scnToggle=UNSET';
const NEW_TABLES = {
  SCNBodyDisplay: ['NAIF_ID:int=', `SHOW:${T3}`, `SHOW_ORBIT:${T3}`, `SHOW_LABEL:${T3}`, 'ORBIT_HIDE_KM:double=nan', `INERTIAL_FRAME:${T3}`,
    `TERRAIN:${T3}`, `WATER:${T3}`, `LIGHTING:${T3}`, 'GRID_SYSTEM:string=', `GRID_LABELS:${T3}`, 'GRID_OPACITY:double=nan',
    'GRID_LABEL_OPACITY:double=nan', 'GRID_COLOR:string=', 'GRID_LABEL_COLOR:string=', 'GRID_COORDINATES:string=', `SHOW_AXES:${T3}`,
    'AXES_FRAME:string=', 'AXES_LENGTH_RADII:double=nan', `AXES_ARROWS:${T3}`, 'AXES_THICKNESS:double=nan', 'PLANE_FRAME:string=',
    `PLANE_XY:${T3}`, `PLANE_XZ:${T3}`, `PLANE_YZ:${T3}`, 'PLANE_STYLE:string=', 'PLANE_OPACITY:double=nan', 'PLANE_SIZE_RADII:double=nan'],
  SCNSceneSettings: [`SHOW_BODIES:${T3}`, `SHOW_ASTEROIDS:${T3}`, `SHOW_MORE_ASTEROIDS:${T3}`, 'ASTEROID_H_MAX:double=nan',
    'ASTEROID_FAMILIES:[string]=', `SHOW_ORBITS:${T3}`, `SHOW_LABELS:${T3}`, 'ORBIT_HIDE_KM:double=nan', 'GRID_TYPE:string=',
    'GRID_RESOLUTION:double=nan', `GRID_SELECTABLE:${T3}`, `MILKY_WAY:${T3}`, 'REFERENCES_SHOWN:[string]=', 'REFERENCES_HIDDEN:[string]=',
    'CUTAWAY_LONGITUDE_DEG:double=nan', 'BODIES:[SCNBodyDisplay]='],
};
const APPENDS = { TSCN: ['SCENE_SETTINGS:SCNSceneSettings='] };

try {
  // ---- a. The IDL, against the last release.
  const before = path.join(tmp, 'before');
  fs.mkdirSync(before);
  run('sh', ['-c', `git -C "${root}" archive origin/main schema | tar -x -C "${before}"`]);
  const scn = parseIdl(schemaRoot, 'SCN');
  const old = parseIdl(path.join(before, 'schema'), 'SCN');
  for (const [name, fields] of Object.entries(NEW_TABLES)) {
    assert.ok(!old.tables.has(name), `${name} is new`);
    assert.deepEqual(scn.tables.get(name).fields.map(fieldSig), fields, `${name}: its fields, in order`);
  }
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
  assert.deepEqual([...now.keys()].filter((k) => !was.has(k)).sort(), Object.keys(NEW_TABLES).map((n) => `T${n}`).sort(), 'only the two tables are new');

  // ---- b. JS -> C++ -> Go -> JS.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const M = await import(pathToFileURL(path.join(root, 'lib/js/SCN/main.js')));
  const T = (cls, v) => Object.assign(new cls(), v);
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsscnscene\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
  const summary = [];
  const code = 'SCN';
  const encode = (o) => { const b = new fb.Builder(4096); M.SCN.finishSCNBuffer(b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
  const decode = (f) => M.SCN.getRootAsSCN(new fb.ByteBuffer(new Uint8Array(fs.readFileSync(f)))).unpack();
  const wire = (messages, { cppDrop = null, goDrop = null } = {}) => {
    const tag = cppDrop ? 'controlcpp' : goDrop ? 'controlgo' : 'wire';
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
    fs.writeFileSync(path.join(tmp, `run${tag}${code}/main.go`), `package main\nimport (\n "os"\n p "sdsscnscene/${tag}${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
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

  const tg = M.scnToggle;
  const body = (v) => T(M.SCNBodyDisplayT, v);
  const settings = T(M.SCNSceneSettingsT, {
    SHOW_BODIES: tg.ON, SHOW_ASTEROIDS: tg.OFF, SHOW_MORE_ASTEROIDS: tg.OFF, ASTEROID_H_MAX: 16, ASTEROID_FAMILIES: ['neo', 'main'],
    SHOW_ORBITS: tg.ON, SHOW_LABELS: tg.ON, ORBIT_HIDE_KM: 0, GRID_TYPE: 'latlon', GRID_RESOLUTION: 10, GRID_SELECTABLE: tg.OFF, MILKY_WAY: tg.OFF,
    REFERENCES_SHOWN: ['terminator', 'lagrangeSunEarth'], REFERENCES_HIDDEN: ['vanAllenCutaway'], CUTAWAY_LONGITUDE_DEG: 45,
    BODIES: [
      body({ NAIF_ID: 499, SHOW: tg.OFF, SHOW_ORBIT: tg.ON, SHOW_LABEL: tg.OFF, ORBIT_HIDE_KM: 1200, INERTIAL_FRAME: tg.ON, GRID_SYSTEM: 'off' }),
      body({ NAIF_ID: 301, TERRAIN: tg.OFF, LIGHTING: tg.OFF }),
      body({ NAIF_ID: 399, TERRAIN: tg.ON, WATER: tg.OFF, GRID_LABELS: tg.ON, GRID_OPACITY: 0.6, GRID_LABEL_OPACITY: 0.8, GRID_COLOR: '#ff00aa',
        GRID_LABEL_COLOR: '#00ff44', GRID_COORDINATES: 'dms', SHOW_AXES: tg.ON, AXES_FRAME: 'equatorial', AXES_LENGTH_RADII: 2.5,
        AXES_ARROWS: tg.ON, AXES_THICKNESS: 1.5, PLANE_FRAME: 'ecliptic', PLANE_XY: tg.ON, PLANE_XZ: tg.OFF, PLANE_YZ: tg.OFF, PLANE_STYLE: 'grid',
        PLANE_OPACITY: 0.4, PLANE_SIZE_RADII: 8 }),
    ],
  });
  const scene = T(M.SCNT, { SCENARIO_ID: 'scn-1386', SCENE_SETTINGS: settings });
  const visited = new Set();
  const populated = T(M.SCNT, { SCENE_SETTINGS: populate(scn, M, 'SCNSceneSettings', visited) });
  assert.deepEqual([...visited].sort(), ['SCNBodyDisplay', 'SCNSceneSettings'], 'every field of the scene settings populated');
  const back = wire([['scene', scene], ['populated', populated, true]]);
  const s = back.scene.go.SCENE_SETTINGS;
  assert.deepEqual([s.GRID_TYPE, s.GRID_RESOLUTION, s.MILKY_WAY, s.BODIES[0].NAIF_ID, s.BODIES[0].SHOW, s.BODIES[2].PLANE_SIZE_RADII],
    ['latlon', 10, tg.OFF, 499, tg.OFF, 8], 'the settings after the Go leg');
  assert.equal(back.scene.cpp.SCENE_SETTINGS.BODIES[1].TERRAIN, tg.OFF, "the Moon's terrain after the C++ leg");
  const unstated = M.SCN.getRootAsSCN(new fb.ByteBuffer(new Uint8Array(encode(T(M.SCNT, { SCENE_SETTINGS: T(M.SCNSceneSettingsT, { BODIES: [body({ NAIF_ID: 10 })] }) }))))).SCENE_SETTINGS();
  assert.deepEqual([unstated.MILKY_WAY(), Number.isNaN(unstated.GRID_RESOLUTION()), unstated.GRID_TYPE(), unstated.BODIES(0).SHOW(), Number.isNaN(unstated.BODIES(0).ORBIT_HIDE_KM())],
    [tg.UNSET, true, null, tg.UNSET, true], 'the defaults: UNSET, NaN, null');
  // Controls: a copy that drops SCNBodyDisplay.SHOW reads UNSET and the comparison catches it.
  const cppControl = wire([['scene', scene]], { cppDrop: 'x.add_SHOW(s->SHOW());' });
  assert.equal(cppControl.scene.cpp.SCENE_SETTINGS.BODIES[0].SHOW, tg.UNSET, 'a C++ copy without the slot reads UNSET');
  const goControl = wire([['scene', scene]], { goDrop: 'SCNBodyDisplayAddSHOW(b, s.SHOW())' });
  assert.equal(goControl.scene.go.SCENE_SETTINGS.BODIES[0].SHOW, tg.UNSET, 'a Go copy without the slot reads UNSET');

  // ---- c. fbjson.
  const definitions = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/SCN/main.fb.schema.json'), 'utf8')).definitions;
  for (const name of Object.keys(NEW_TABLES)) assert.ok(definitions[name], `fbjson defines ${name}`);
  assert.ok(Object.keys(definitions.SCN.properties).includes('SCENE_SETTINGS'), 'fbjson SCN names SCENE_SETTINGS');

  const text = fs.readFileSync(path.join(schemaRoot, 'SCN/main.fbs'), 'utf8');
  const version = text.match(/^\/\/ Version: (\S+)$/m)[1];
  console.log(`PASS: $SCN ${version} SCENE_SETTINGS: 2 new tables, SCN + 1, ${unchanged} other types unchanged; byte-equal JS -> C++ -> Go -> JS: `
    + `${summary.join(', ')}; the defaults read back; dropped SHOW caught in C++ and Go; fbjson defines the two tables`);
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
