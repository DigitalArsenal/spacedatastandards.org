#!/usr/bin/env node
// One E2E for the switch that keeps, with the scenario, whether a body's artificial satellites that the scenario does
// not hold are drawn (stack #2063; owner 2026-12-11: the application hides the satellites a scenario does not hold,
// and the eye on Solar System / Earth / Artificial satellites in the scenario's tree reverses it):
//   a. the IDL against v1.333.0: SCNBodyDisplay appends SHOW_ARTIFICIAL_SATELLITES:scnToggle = UNSET last; scnToggle
//      is unchanged; SCNReference carries the stack #2054 appends of the branch this one stacks on, and nothing else;
//      every other type of the $SCN family is unchanged; the wire guards pass;
//   b. a $SCN written by the v1.333.0 JS with fully populated scene settings reads the same under the new JS, every
//      body's switch UNSET, and a fully populated new $SCN reads its released fields under the v1.333.0 JS;
//   c. JS -> C++ -> Go -> JS: a $SCN that draws the Earth's whole catalog (ON), keeps the Moon's hidden (OFF) and
//      leaves Mars to the application (UNSET), and a $SCN with fully populated scene settings, are byte-equal after
//      every leg; copies that drop the switch are caught in C++ and Go; the generated reader and builder carry it, and
//      an unset switch reads UNSET;
//   d. flatc JSON <-> binary: the key is SHOW_ARTIFICIAL_SATELLITES and the value travels by name; lib/json and
//      lib/fbjson define it.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import * as fb from 'flatbuffers';
import { FlatcRunner } from 'flatc-wasm';
import { cppCopySource, goCopySource, kindOf, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-scn-artificial-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const BASELINE = 'v1.333.0';
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}${f.required ? ' (required)' : ''}`;

const FIELD = 'SHOW_ARTIFICIAL_SATELLITES';
const APPENDS = { TSCNBodyDisplay: [`${FIELD}:scnToggle=UNSET`] };
// Appended by the branch this one stacks on (stack #2054, scripts/e2e/flown-mission-records.mjs).
const STACKED = {
  TSCNReference: ['TRAJECTORY_CID:string=', 'MODEL_CID:string=', 'MILESTONES_CID:string=', 'MANEUVER_PLAN_CID:string=',
    'PROPAGATOR_CONFIG_CID:string=', 'PARENT_REFERENCE_ID:string=', 'BRANCH_EPOCH:string='],
};

const T = (cls, v) => Object.assign(new cls(), v);
// Plain objects: unpack() returns class instances, which deepStrictEqual compares by prototype.
const plain = (v) => (Array.isArray(v) ? v.map(plain) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, plain(x)])) : v);
// The fields a model knows of a plain value, nested tables included.
const restrict = (model, table, v) => {
  if (v === null) return null;
  const out = {};
  for (const f of model.tables.get(table).fields) {
    const kind = kindOf(model, f.elem);
    if (kind === 'union') { out[`${f.name}_type`] = v[`${f.name}_type`]; out[f.name] = v[f.name]; continue; }
    const x = v[f.name];
    out[f.name] = kind === 'table' && x !== null ? (f.vector ? x.map((e) => restrict(model, f.elem, e)) : restrict(model, f.elem, x)) : x;
  }
  return out;
};

try {
  // ---- a. The IDL, against the last release.
  const before = path.join(tmp, 'before');
  fs.mkdirSync(before);
  try { run('git', ['-C', root, 'rev-parse', '--verify', `${BASELINE}^{commit}`]); } catch { run('git', ['-C', root, 'fetch', '--no-tags', 'origin', 'tag', BASELINE]); }
  run('sh', ['-c', `git -C "${root}" archive ${BASELINE} schema lib/js/package.json lib/js/SCN | tar -x -C "${before}"`]);
  for (const guard of ['checkReservedEnumNames.mjs', 'checkRecordTypeOrdinals.mjs', 'checkSchemaCasing.js']) run(process.execPath, [path.join(root, 'scripts', guard)], root);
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
    const added = APPENDS[key] || STACKED[key];
    if (added) {
      assert.deepEqual(now.get(key).slice(0, signature.length), signature, `${key}: the released fields are untouched`);
      assert.deepEqual(now.get(key).slice(signature.length), added, `${key}: the addition, last`);
    } else {
      assert.deepEqual(now.get(key), signature, `${key} is unchanged`);
      unchanged += 1;
    }
  }
  assert.deepEqual([...now.keys()].filter((k) => !was.has(k)), [], 'no type is new');
  assert.deepEqual(now.get('EscnToggle'), ['byte', 'UNSET=0', 'OFF=1', 'ON=2'], 'the switch is the tri-state the table\'s other switches use');

  // ---- b. Existing buffers still decode, and new ones decode under the released JS.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const M = await import(pathToFileURL(path.join(root, 'lib/js/SCN/main.js')));
  const O = await import(pathToFileURL(path.join(before, 'lib/js/SCN/main.js')));
  const tg = M.scnToggle;
  const encodeWith = (Mod, o) => { const b = new fb.Builder(4096); Mod.SCN.finishSCNBuffer(b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
  const readWith = (Mod, bytes) => Mod.SCN.getRootAsSCN(new fb.ByteBuffer(new Uint8Array(bytes))).unpack();
  const encode = (o) => encodeWith(M, o);
  const decode = (f) => readWith(M, fs.readFileSync(f));
  const settingsOf = (model, Mod) => {
    const visited = new Set();
    const v = T(Mod.SCNT, { SCENARIO_ID: 'populated', SCENE_SETTINGS: populate(model, Mod, 'SCNSceneSettings', visited) });
    assert.deepEqual([...visited].sort(), ['SCNBodyDisplay', 'SCNSceneSettings'], 'every field of the scene settings populated');
    return v;
  };
  const oldBytes = encodeWith(O, settingsOf(old, O));
  const viaOld = plain(readWith(O, oldBytes));
  const viaNew = plain(readWith(M, oldBytes));
  assert.deepStrictEqual(restrict(old, 'SCN', viaNew), viaOld, `a ${BASELINE} $SCN reads the same under the new JS`);
  assert.ok(viaNew.SCENE_SETTINGS.BODIES.length > 0, 'the released buffer holds body displays');
  for (const b of viaNew.SCENE_SETTINGS.BODIES) assert.equal(b[FIELD], tg.UNSET, `a ${BASELINE} body display reads ${FIELD} UNSET`);
  const populated = settingsOf(scn, M);
  assert.ok(populated.SCENE_SETTINGS.BODIES.every((b) => b[FIELD] !== tg.UNSET), `the populated body displays state ${FIELD}`);
  const newBytes = encode(populated);
  assert.deepStrictEqual(plain(readWith(O, newBytes)), restrict(old, 'SCN', plain(readWith(M, newBytes))), `a new $SCN reads its released fields under the ${BASELINE} JS`);

  // ---- c. JS -> C++ -> Go -> JS.
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsscnartificial\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
  const summary = [];
  const code = 'SCN';
  const wire = (messages, { cppDrop = null, goDrop = null } = {}) => {
    const tag = cppDrop ? 'controlcpp' : goDrop ? 'controlgo' : 'wire';
    const dir = path.join(tmp, `${tag}-${code}`);
    fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(o));
    // The copies carry the scene settings: the rest of $SCN (its references hold a recursive geometry) is not written here.
    const copyTables = ['SCN', 'SCNSceneSettings', 'SCNBodyDisplay'];
    let cppSource = '#include <cmath>\n#include <ctime>\n#undef DOMAIN\n#undef TIME_UTC\n#undef BYTE_ORDER\n'
      + cppCopySource({ model: scn, root: code, include: `${code}/main_generated.h`, populated: copyTables });
    let goSource = goCopySource({ model: scn, root: code, pkg: code, populated: copyTables });
    if (cppDrop) { assert.ok(cppSource.includes(cppDrop), `the C++ control applies: ${cppDrop}`); cppSource = cppSource.replace(cppDrop, ''); }
    if (goDrop) { assert.ok(goSource.includes(goDrop), `the Go control applies: ${goDrop}`); goSource = goSource.replace(goDrop, ''); }
    run('tar', ['-xzf', path.join(root, `dist/${code}/${code}.cpp.tar.gz`), '-C', path.join(dir, 'cpp')]);
    fs.writeFileSync(path.join(dir, 'copy.cpp'), cppSource);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);
    const goDir = path.join(tmp, `${tag}${code}`);
    run('cp', ['-R', path.join(root, 'lib/go', code), goDir]);
    run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goSource);
    fs.mkdirSync(path.join(tmp, `run${tag}${code}`));
    fs.writeFileSync(path.join(tmp, `run${tag}${code}/main.go`), `package main\nimport (\n "os"\n p "sdsscnartificial/${tag}${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
    run('go', ['run', '-mod=mod', `./run${tag}${code}`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);
    const back = {};
    for (const [name, o] of messages) {
      const js = fs.readFileSync(file(name, 'js'));
      const first = decode(file(name, 'js'));
      back[name] = { js, cpp: decode(file(name, 'cpp')), go: decode(file(name, 'go')) };
      if (tag !== 'wire') continue;
      assert.deepStrictEqual(first, o, `${name}: JS changed a field`);
      for (const leg of ['cpp', 'go']) {
        assert.deepStrictEqual(back[name][leg], first, `${name}: ${leg} changed a field`);
        assert.equal(Buffer.compare(encode(back[name][leg]), js), 0, `${name}: the ${leg} leg re-encodes to the JS bytes`);
      }
      summary.push(`${name} ${js.length} B`);
    }
    return back;
  };

  const body = (v) => T(M.SCNBodyDisplayT, v);
  const scene = T(M.SCNT, {
    SCENARIO_ID: 'scn-2063',
    SCENE_SETTINGS: T(M.SCNSceneSettingsT, {
      BODIES: [
        body({ NAIF_ID: 399, SHOW: tg.ON, [FIELD]: tg.ON }),
        body({ NAIF_ID: 301, [FIELD]: tg.OFF }),
        body({ NAIF_ID: 499, SHOW_ORBIT: tg.ON }),
      ],
    }),
  });
  const back = wire([['scene', scene], ['populated', populated]]);
  for (const leg of ['cpp', 'go']) {
    assert.deepEqual(back.scene[leg].SCENE_SETTINGS.BODIES.map((b) => [b.NAIF_ID, b[FIELD]]), [[399, tg.ON], [301, tg.OFF], [499, tg.UNSET]],
      `the switches after the ${leg} leg`);
  }
  // The generated reader and builder.
  assert.equal(typeof M.SCNBodyDisplay.prototype[FIELD], 'function', `reader SCNBodyDisplay#${FIELD}()`);
  assert.equal(typeof M.SCNBodyDisplay.addShowArtificialSatellites, 'function', 'builder SCNBodyDisplay.addShowArtificialSatellites');
  const b = new fb.Builder(256);
  M.SCNBodyDisplay.startSCNBodyDisplay(b);
  M.SCNBodyDisplay.addNaifId(b, 399);
  M.SCNBodyDisplay.addShowArtificialSatellites(b, tg.ON);
  const earth = M.SCNBodyDisplay.endSCNBodyDisplay(b);
  M.SCNBodyDisplay.startSCNBodyDisplay(b);
  M.SCNBodyDisplay.addNaifId(b, 10);
  const sun = M.SCNBodyDisplay.endSCNBodyDisplay(b);
  const bodies = M.SCNSceneSettings.createBodiesVector(b, [earth, sun]);
  M.SCNSceneSettings.startSCNSceneSettings(b);
  M.SCNSceneSettings.addBodies(b, bodies);
  const settings = M.SCNSceneSettings.endSCNSceneSettings(b);
  M.SCN.startSCN(b);
  M.SCN.addSceneSettings(b, settings);
  M.SCN.finishSCNBuffer(b, M.SCN.endSCN(b));
  const built = M.SCN.getRootAsSCN(new fb.ByteBuffer(b.asUint8Array())).SCENE_SETTINGS();
  assert.deepEqual([built.BODIES(0)[FIELD](), built.BODIES(1)[FIELD]()], [tg.ON, tg.UNSET], 'built with the builder, read with the reader; unset reads UNSET');
  // Controls: a copy that drops the switch reads UNSET, and the comparison sees it.
  const cppControl = wire([['scene', scene]], { cppDrop: `x.add_${FIELD}(s->${FIELD}());` });
  assert.equal(cppControl.scene.cpp.SCENE_SETTINGS.BODIES[0][FIELD], tg.UNSET, 'a C++ copy without the switch reads UNSET');
  assert.notDeepStrictEqual(cppControl.scene.cpp, readWith(M, cppControl.scene.js), 'and the comparison catches it');
  const goControl = wire([['scene', scene]], { goDrop: `SCNBodyDisplayAdd${FIELD}(b, s.${FIELD}())` });
  assert.equal(goControl.scene.go.SCENE_SETTINGS.BODIES[1][FIELD], tg.UNSET, 'a Go copy without the switch reads UNSET');
  assert.notDeepStrictEqual(goControl.scene.go, readWith(M, goControl.scene.js), 'and the comparison catches it');

  // ---- d. flatc JSON <-> binary, and the JSON schemas.
  const flatc = await FlatcRunner.init();
  const files = {};
  const visit = (rel) => {
    if (files[rel]) return;
    files[rel] = fs.readFileSync(path.join(root, rel), 'utf8');
    for (const m of files[rel].matchAll(/^\s*include\s+"([^"]+)"\s*;/gm)) visit(path.posix.normalize(path.posix.join(path.posix.dirname(rel), m[1])));
  };
  visit('/schema/SCN/main.fbs');
  const schemaInput = { entry: '/schema/SCN/main.fbs', files };
  const bytes = back.scene.js;
  const sized = new Uint8Array(4 + bytes.length);
  new DataView(sized.buffer).setUint32(0, bytes.length, true);
  sized.set(bytes, 4);
  const text = flatc.generateJSON(schemaInput, { path: '/SCN.bin', data: sized }, { strictJson: true });
  // The object API writes a NaN double even where NaN is the default (NaN is never equal to it), and flatc prints it as
  // nan, which JSON.parse refuses: the key check reads those as null; the round trip below gives flatc its own text.
  const json = JSON.parse(text.replace(/:\s*[-+]?(nan|inf|infinity)\b/gi, ': null'));
  const shown = json.SCENE_SETTINGS.BODIES.map((x) => [x.NAIF_ID, x[FIELD] ?? null]);
  assert.deepEqual(shown, [[399, 'ON'], [301, 'OFF'], [499, null]], 'JSON: the IDL key, the value by name, UNSET left out as a default');
  assert.deepStrictEqual(readWith(M, flatc.generateBinary(schemaInput, text).subarray(4)), readWith(M, bytes), 'JSON -> binary keeps every switch');
  const fbjson = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/SCN/main.fb.schema.json'), 'utf8'));
  const jsonSchema = JSON.parse(fs.readFileSync(path.join(root, 'lib/json/SCN/main.schema.json'), 'utf8'));
  for (const [name, doc] of [['lib/fbjson', fbjson], ['lib/json', jsonSchema]]) {
    const defs = doc.definitions || doc.$defs || {};
    assert.ok(defs.SCNBodyDisplay?.properties?.[FIELD], `${name} SCNBodyDisplay defines ${FIELD}`);
  }

  const version = fs.readFileSync(path.join(schemaRoot, 'SCN/main.fbs'), 'utf8').match(/^\/\/ Version: (\S+)$/m)[1];
  console.log(`PASS: $SCN ${version} ${FIELD}:scnToggle = UNSET appended to SCNBodyDisplay; IDL against ${BASELINE}: `
    + `${unchanged} other types unchanged, SCNReference carries the stack #2054 appends only; released <-> new JS both ways `
    + `(${oldBytes.length}/${newBytes.length} B); byte-equal JS -> C++ -> Go -> JS: ${summary.join(', ')}; reader and builder carry it, unset reads UNSET; `
    + 'dropped switch caught in C++ and Go; flatc JSON key and enum names; lib/json and lib/fbjson define it');
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
