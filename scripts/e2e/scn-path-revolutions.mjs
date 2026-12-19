#!/usr/bin/env node
// One E2E for the orbit path window in revolutions on $SCN (DigitalArsenal/spacedatanetwork-stack#2982, for #2975; owner
// 2026-12-18: "this should have sliders, and be in terms of revolutions, not minutes"):
//   a. the IDL against the last release (origin/main): SCNDisplayStyle appends PATH_AHEAD_REV and PATH_BEHIND_REV
//      (double = nan) last, PATH_AHEAD_MIN and PATH_BEHIND_MIN are kept where they were, and every other type of the
//      $SCN family is unchanged;
//   b. JS -> C++ -> Go -> JS: a group of 2 revolutions each way, an object whose window is stated in minutes (the way
//      1.346.0 wrote it), a folder of 0.5 revolutions ahead only, and a fully populated display style are byte-equal after
//      every leg; copies that drop PATH_AHEAD_REV (C++) and PATH_BEHIND_REV (Go) are caught; unset reads NaN;
//   c. across releases: the 1.346.0 JS bindings read a 1.347.0 record's other fields unchanged and skip the new ones; a
//      record the 1.346.0 bindings wrote in minutes reads back in 1.347.0 with the same minutes and no revolutions;
//   d. fbjson defines both fields.
// The scenarios are synthetic.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-scn-path-rev-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}`;

const APPENDS = { TSCNDisplayStyle: ['PATH_AHEAD_REV:double=nan', 'PATH_BEHIND_REV:double=nan'] };
const KEPT = ['PATH_AHEAD_MIN:double=nan', 'PATH_BEHIND_MIN:double=nan'];
// JSON with NaN and 64-bit integers kept, so records from two generations of bindings compare by value.
const plain = (o) => JSON.parse(JSON.stringify(o, (k, v) => (typeof v === 'number' && Number.isNaN(v) ? 'NaN' : typeof v === 'bigint' ? `${v}n` : v)));

try {
  // ---- a. The IDL, against the last release.
  const before = path.join(tmp, 'before');
  fs.mkdirSync(before);
  run('sh', ['-c', `git -C "${root}" archive origin/main schema lib/js/SCN | tar -x -C "${before}"`]);
  const scn = parseIdl(schemaRoot, 'SCN');
  const kinds = (model) => {
    const out = new Map();
    for (const [n, x] of model.tables) out.set(`T${n}`, x.fields.map(fieldSig));
    for (const [n, e] of model.enums) out.set(`E${n}`, [e.base, ...e.members.map((m) => `${m.name}=${m.value}`)]);
    return out;
  };
  const now = kinds(scn);
  const was = kinds(parseIdl(path.join(before, 'schema'), 'SCN'));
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
  for (const key of Object.keys(APPENDS)) assert.ok(was.has(key), `${key} was released`);
  assert.deepEqual([...now.keys()].filter((k) => !was.has(k)), [], 'no type is new');
  for (const field of KEPT) assert.ok(now.get('TSCNDisplayStyle').includes(field), `SCNDisplayStyle keeps ${field}`);

  // ---- b. JS -> C++ -> Go -> JS.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const M = await import(pathToFileURL(path.join(root, 'lib/js/SCN/main.js')));
  const T = (cls, v) => Object.assign(new cls(), v);
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsscnpathrev\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
  const summary = [];
  const code = 'SCN';
  const encode = (o, L = M) => { const b = new fb.Builder(4096); L.SCN.finishSCNBuffer(b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
  const decode = (bytes, L = M) => L.SCN.getRootAsSCN(new fb.ByteBuffer(new Uint8Array(bytes))).unpack();
  const wire = (messages, { cppDrop = null, goDrop = null } = {}) => {
    const tag = cppDrop ? 'controlcpp' : goDrop ? 'controlgo' : 'wire';
    const dir = path.join(tmp, `${tag}-${code}`); fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(o));
    // The copies carry the references' display styles: the rest of $SCN (its references hold a recursive geometry) is
    // not written here.
    const copyTables = ['SCN', 'SCNReference', 'SCNDisplayStyle'];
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
    fs.writeFileSync(path.join(tmp, `run${tag}${code}/main.go`), `package main\nimport (\n "os"\n p "sdsscnpathrev/${tag}${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
    run('go', ['run', '-mod=mod', `./run${tag}${code}`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);
    const back = {};
    for (const [name, o] of messages) {
      const js = fs.readFileSync(file(name, 'js'));
      const first = decode(js);
      assert.deepStrictEqual(first, o, `${name}: JS changed a field`);
      back[name] = { js, cpp: decode(fs.readFileSync(file(name, 'cpp'))), go: decode(fs.readFileSync(file(name, 'go'))) };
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

  const K = M.scenarioReferenceKind, tg = M.scnToggle;
  const style = (v) => T(M.SCNDisplayStyleT, v);
  const reference = (id, kind, displayStyle) => T(M.SCNReferenceT, { REFERENCE_ID: id, NAME: id, REFERENCE_KIND: kind, DISPLAY_STYLE: displayStyle });
  // A group of Starlink and GEO members, 2 revolutions each way (each member with its own period); an object written
  // the 1.346.0 way, 90 minutes ahead and 45 behind; a folder half a revolution ahead and nothing behind.
  const scene = T(M.SCNT, { SCENARIO_ID: 'scn-2982', REFERENCES: [
    reference('group:starlink-geo', K.GROUP, style({ SHOW_PATH: tg.ON, PATH_AHEAD_REV: 2, PATH_BEHIND_REV: 2 })),
    reference('sat-25544', K.SATELLITE, style({ SHOW_PATH: tg.ON, PATH_AHEAD_MIN: 90, PATH_BEHIND_MIN: 45 })),
    reference('folder:geo', K.FOLDER, style({ SHOW_PATH: tg.ON, PATH_AHEAD_REV: 0.5 })),
  ] });
  const visited = new Set();
  const populated = T(M.SCNT, { REFERENCES: [reference('populated', K.GROUP, populate(scn, M, 'SCNDisplayStyle', visited))] });
  assert.deepEqual([...visited], ['SCNDisplayStyle'], 'every field of the display style populated');
  const p = populated.REFERENCES[0].DISPLAY_STYLE;
  assert.ok(Number.isFinite(p.PATH_AHEAD_REV) && Number.isFinite(p.PATH_BEHIND_REV) && p.PATH_AHEAD_REV !== p.PATH_BEHIND_REV, 'distinct revolutions populated');

  const back = wire([['scene', scene], ['populated', populated]]);
  const windows = (s) => s.REFERENCES.map(({ DISPLAY_STYLE: d }) => [d.PATH_AHEAD_REV, d.PATH_BEHIND_REV, d.PATH_AHEAD_MIN, d.PATH_BEHIND_MIN]);
  for (const leg of ['cpp', 'go']) {
    assert.deepEqual(plain(windows(back.scene[leg])), [[2, 2, 'NaN', 'NaN'], ['NaN', 'NaN', 90, 45], [0.5, 'NaN', 'NaN', 'NaN']],
      `the windows after the ${leg} leg`);
  }
  // Unset reads NaN.
  const unset = M.SCN.getRootAsSCN(new fb.ByteBuffer(new Uint8Array(encode(T(M.SCNT, { REFERENCES: [reference('bare', K.SATELLITE, style({}))] })))))
    .REFERENCES(0).DISPLAY_STYLE();
  assert.ok([unset.PATH_AHEAD_REV(), unset.PATH_BEHIND_REV(), unset.PATH_AHEAD_MIN(), unset.PATH_BEHIND_MIN()].every(Number.isNaN), 'unset reads NaN');
  // Controls: copies that drop a revolutions slot read NaN and the comparison catches them.
  const cppBack = wire([['scene', scene]], { cppDrop: 'x.add_PATH_AHEAD_REV(s->PATH_AHEAD_REV());' });
  assert.ok(Number.isNaN(cppBack.scene.cpp.REFERENCES[0].DISPLAY_STYLE.PATH_AHEAD_REV), 'a C++ copy without PATH_AHEAD_REV reads NaN');
  assert.notDeepStrictEqual(cppBack.scene.cpp, back.scene.cpp, 'and the comparison catches it');
  const goBack = wire([['scene', scene]], { goDrop: 'SCNDisplayStyleAddPATH_BEHIND_REV(b, s.PATH_BEHIND_REV())' });
  assert.ok(Number.isNaN(goBack.scene.go.REFERENCES[0].DISPLAY_STYLE.PATH_BEHIND_REV), 'a Go copy without PATH_BEHIND_REV reads NaN');
  assert.notDeepStrictEqual(goBack.scene.go, back.scene.go, 'and the comparison catches it');

  // ---- c. Across releases, with the 1.346.0 JS bindings.
  const Old = await import(pathToFileURL(path.join(before, 'lib/js/SCN/main.js')));
  assert.equal('PATH_AHEAD_REV' in new Old.SCNDisplayStyleT(), false, 'the released bindings predate PATH_AHEAD_REV');
  const withoutRevs = (o) => ({ ...o, REFERENCES: o.REFERENCES.map((r) => {
    const { PATH_AHEAD_REV, PATH_BEHIND_REV, ...d } = r.DISPLAY_STYLE;
    return { ...r, DISPLAY_STYLE: d };
  }) });
  for (const name of ['scene', 'populated']) {
    assert.deepEqual(plain(decode(back[name].js, Old)), plain(withoutRevs(decode(back[name].js))), `${name}: 1.346.0 reads every field it knows`);
  }
  // A scenario saved in minutes by 1.346.0 reads the same minutes in 1.347.0, with no revolutions.
  const oldScene = T(Old.SCNT, { SCENARIO_ID: 'scn-saved-in-minutes', REFERENCES: [T(Old.SCNReferenceT, { REFERENCE_ID: 'group:starlink',
    REFERENCE_KIND: K.GROUP, DISPLAY_STYLE: T(Old.SCNDisplayStyleT, { SHOW_PATH: tg.ON, PATH_AHEAD_MIN: 180, PATH_BEHIND_MIN: 90 }) })] });
  const fromOld = decode(encode(oldScene, Old)).REFERENCES[0].DISPLAY_STYLE;
  assert.deepEqual(plain([fromOld.PATH_AHEAD_MIN, fromOld.PATH_BEHIND_MIN, fromOld.PATH_AHEAD_REV, fromOld.PATH_BEHIND_REV]), [180, 90, 'NaN', 'NaN'],
    'a 1.346.0 record keeps its minutes and states no revolutions');

  // ---- d. fbjson.
  const definitions = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/SCN/main.fb.schema.json'), 'utf8')).definitions;
  for (const field of ['PATH_AHEAD_REV', 'PATH_BEHIND_REV']) assert.ok(definitions.SCNDisplayStyle?.properties?.[field], `fbjson SCNDisplayStyle defines ${field}`);

  const version = fs.readFileSync(path.join(schemaRoot, 'SCN/main.fbs'), 'utf8').match(/^\/\/ Version: (\S+)$/m)[1];
  console.log(`PASS: $SCN ${version} appends SCNDisplayStyle.PATH_AHEAD_REV and PATH_BEHIND_REV, keeps PATH_AHEAD_MIN and PATH_BEHIND_MIN, `
    + `${unchanged} other types unchanged; byte-equal JS -> C++ -> Go -> JS: ${summary.join(', ')}; unset reads NaN; `
    + 'dropped PATH_AHEAD_REV (C++) and PATH_BEHIND_REV (Go) caught; 1.346.0 bindings read 1.347.0 records, and a record they wrote in '
    + 'minutes reads the same minutes in 1.347.0; fbjson defines both fields');
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
