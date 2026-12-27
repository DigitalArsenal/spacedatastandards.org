#!/usr/bin/env node
// One E2E for a surface's mounting and size in $OPP (stack #1307: a satellite built from parts, kept as its $OPP):
//   a. the IDL: OPPSurface keeps its 16 fields of 1.301.0 and appends MOUNT_FACE:oppMountFace = UNSPECIFIED and
//      DIMENSIONS:OPPDimensions, last, with no NaN default; oppSurfaceKind keeps UNSPECIFIED = 0 .. OTHER = 14 and
//      appends ANTENNA_WHIP = 15, RADAR_ANTENNA = 16, KINETIC_PROJECTILE = 17, BEAM_EMITTER = 18 and (1.304.0)
//      RETURN_CAPSULE = 19; the new enum
//      oppMountFace is UNSPECIFIED, RAM, WAKE, ZENITH, NADIR, ORBIT_NORMAL, ANTI_NORMAL; the 11 other $OPP types are
//      unchanged; no MIN or MAX member; the doc comments state the body axes;
//   b. JS -> C++ -> Go -> JS, byte-equal after every leg: a built satellite (a truss bus in DIMENSIONS, a wing with its
//      span, a rack of twelve rods on the nadir face, a beam emitter, a return capsule), a surface as 1.301.0 wrote it (MOUNT_FACE reads
//      UNSPECIFIED and DIMENSIONS null), and every field of OPP populated; copies that drop MOUNT_FACE (C++) or
//      DIMENSIONS (Go) are caught;
//   c. fbjson: OPPSurface ends with the two fields and lists the appended kinds and the faces.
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
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-opp-mounting-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}`;
const tableSig = (t) => t.fields.map(fieldSig).join(';');
const enumSig = (e) => `${e.base}|${e.members.map((m) => `${m.name}=${m.value}`).join(';')}`;

// 1.301.0 (edfdbc05d7): OPPSurface's 16 fields (first 16 hex of the sha256 of their signature), oppSurfaceKind, and
// every other $OPP table (T) and enum (E): count and one digest over their signatures.
const SURFACE_1301 = [16, '8a1f60fbe4640414'];
const ADDED = ['MOUNT_FACE:oppMountFace=UNSPECIFIED', 'DIMENSIONS:OPPDimensions='];
const KINDS_1301 = 'UNSPECIFIED=0;BUS_BODY=1;SOLAR_ARRAY=2;ANTENNA_DISH=3;ANTENNA_PANEL=4;RADIATOR=5;THERMAL_BLANKET=6;OPTICAL_APERTURE=7;BOOM=8;TRUSS=9;TANK=10;NOZZLE=11;SHIELD=12;DOCKING_INTERFACE=13;OTHER=14';
const KINDS_ADDED = 'ANTENNA_WHIP=15;RADAR_ANTENNA=16;KINETIC_PROJECTILE=17;BEAM_EMITTER=18;RETURN_CAPSULE=19';
const FACES = 'byte|UNSPECIFIED=0;RAM=1;WAKE=2;ZENITH=3;NADIR=4;ORBIT_NORMAL=5;ANTI_NORMAL=6';
const OTHERS = [11, '0a909fa720f2a945'];

try {
  // ---- a. The IDL.
  const opp = parseIdl(schemaRoot, 'OPP');
  const surface = opp.tables.get('OPPSurface').fields;
  assert.equal(sha(tableSig({ fields: surface.slice(0, SURFACE_1301[0]) })).slice(0, 16), SURFACE_1301[1], 'OPPSurface: the 1.301.0 fields are untouched');
  assert.deepEqual(surface.slice(SURFACE_1301[0]).map(fieldSig), ADDED, 'OPPSurface: the two additions, last');
  for (const f of surface.slice(SURFACE_1301[0])) assert.ok(!/nan/i.test(String(f.def ?? '')), `${f.name}: no NaN default`);
  assert.equal(enumSig(opp.enums.get('oppSurfaceKind')), `byte|${KINDS_1301};${KINDS_ADDED}`, 'oppSurfaceKind: five kinds appended');
  assert.equal(enumSig(opp.enums.get('oppMountFace')), FACES, 'oppMountFace: the six faces');
  const types = new Map();
  // Later appends to the OPP table, last: MANUFACTURER_ORGANIZATION_ID (1.353.0, spacedatastandards.org#123).
  const LATER = ['MANUFACTURER_ORGANIZATION_ID', 'OBSERVED_CONFIGS'];
  const LATER_TYPES = ['EoppElementDeployState', 'TObservedElementState', 'TObservedConfigSnapshot']; // of OBSERVED_CONFIGS
  assert.deepEqual(opp.tables.get('OPP').fields.slice(-LATER.length).map((f) => f.name), LATER, 'OPP: the later appends, last');
  for (const [n, x] of opp.tables) types.set(`T${n}`, sha(tableSig(n === 'OPP' ? { ...x, fields: x.fields.slice(0, -LATER.length) } : x)));
  for (const [n, e] of opp.enums) types.set(`E${n}`, sha(enumSig(e)));
  for (const t of LATER_TYPES) assert.ok(types.has(t), `${t}: declared`);
  const others = [...types.keys()].filter((k) => !['TOPPSurface', 'EoppSurfaceKind', 'EoppMountFace', ...LATER_TYPES].includes(k)).sort();
  assert.deepEqual([others.length, sha(others.map((k) => `${k}:${types.get(k)}`).join('\n')).slice(0, 16)], OTHERS, 'the other $OPP types are unchanged');
  for (const [n, e] of opp.enums) assert.ok(!e.members.some((m) => /^(MIN|MAX)$/i.test(m.name)), `${n}: no MIN/MAX member`);
  const lines = fs.readFileSync(path.join(schemaRoot, 'OPP/main.fbs'), 'utf8').split('\n');
  const docAbove = (re) => {
    const at = lines.findIndex((l) => re.test(l));
    assert.ok(at >= 0, `found ${re}`);
    const doc = [];
    for (let i = at - 1; i >= 0 && /^\s*\/\/\//.test(lines[i]); i--) doc.unshift(lines[i].replace(/^\s*\/\/\/\s?/, '').trim());
    return doc.join(' ');
  };
  assert.ok(docAbove(/^enum oppMountFace/).includes('+X toward RAM, +Y toward ORBIT_NORMAL and +Z toward ZENITH'), 'oppMountFace: the body axes');
  assert.ok(docAbove(/^\s*DIMENSIONS:OPPDimensions;/).includes('Extents of one surface (one of COUNT)'), 'DIMENSIONS: one surface of COUNT');

  // ---- b. JS -> C++ -> Go -> JS.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const M = await import(pathToFileURL(path.join(root, 'lib/js/OPP/main.js')));
  const T = (cls, v) => Object.assign(new cls(), v);
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsoppmounting\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
  const summary = [];
  const code = 'OPP';
  const encode = (o) => { const b = new fb.Builder(4096); M.OPP.finishOPPBuffer(b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
  const decode = (f) => M.OPP.getRootAsOPP(new fb.ByteBuffer(new Uint8Array(fs.readFileSync(f)))).unpack();
  const wire = (messages, { cppDrop = null, goDrop = null } = {}) => {
    const tag = cppDrop ? 'controlcpp' : goDrop ? 'controlgo' : 'wire';
    const dir = path.join(tmp, `${tag}-${code}`); fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(o));
    const copyTables = [...new Set([code, ...closure(opp, code, { arms: allArms })])];
    let cppSource = '#include <flatbuffers/flatbuffers.h>\n' + cppCopySource({ model: opp, root: code, include: `${code}/main_generated.h`, populated: copyTables });
    let goSource = goCopySource({ model: opp, root: code, pkg: code, populated: copyTables });
    if (cppDrop) { assert.ok(cppSource.includes(cppDrop), 'the C++ control applies'); cppSource = cppSource.replace(cppDrop, ''); }
    // The Go control keeps the child it built and only does not add it (Go refuses a variable left unused).
    if (goDrop) { assert.ok(goSource.includes(goDrop), 'the Go control applies'); goSource = goSource.replace(goDrop, goDrop.replace(/^.*\(b, (\w+)\).*$/, '_ = $1')); }
    run('tar', ['-xzf', path.join(root, `dist/${code}/${code}.cpp.tar.gz`), '-C', path.join(dir, 'cpp')]);
    fs.writeFileSync(path.join(dir, 'copy.cpp'), cppSource);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);
    const goDir = path.join(tmp, `${tag}${code}`);
    run('cp', ['-R', path.join(root, 'lib/go', code), goDir]); run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goSource);
    fs.mkdirSync(path.join(tmp, `run${tag}${code}`));
    fs.writeFileSync(path.join(tmp, `run${tag}${code}/main.go`), `package main\nimport (\n "os"\n p "sdsoppmounting/${tag}${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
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

  // A satellite built from parts, every value stated by its builder.
  const user = T(M.OPPProvenanceT, { SOURCE: 'user', METHOD: M.oppDeterminationMethod.USER_DEFINED });
  const m = (VALUE) => T(M.OPPQuantityT, { VALUE, UNITS: 'm', PROVENANCE: user });
  const size = (fields) => T(M.OPPDimensionsT, Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, m(v)])));
  const surface1301 = (ID, KIND, COUNT) => T(M.OPPSurfaceT, { ID, KIND, COUNT, PROVENANCE: user });
  const built = T(M.OPPT, {
    ID: 'e2e-build/rod-carrier', ENTITY_ID: 'e2e-group-rods', OBJECT_NAME: 'KINETIC ROD CARRIER (CONCEPT)',
    DIMENSIONS: size({ BODY_X: 9, BODY_Y: 1.6, BODY_Z: 1.6 }),
    SURFACES: [
      T(M.OPPSurfaceT, { ID: 'bus', KIND: M.oppSurfaceKind.TRUSS, COUNT: 1, PROVENANCE: user, DIMENSIONS: size({ BODY_X: 9, BODY_Y: 1.6, BODY_Z: 1.6 }) }),
      T(M.OPPSurfaceT, { ID: 'wing-left', KIND: M.oppSurfaceKind.SOLAR_ARRAY, COUNT: 1, PROVENANCE: user, MOUNT_FACE: M.oppMountFace.ORBIT_NORMAL, DIMENSIONS: size({ BODY_X: 1.6, SPAN_DEPLOYED: 6 }) }),
      T(M.OPPSurfaceT, { ID: 'rods', KIND: M.oppSurfaceKind.KINETIC_PROJECTILE, COUNT: 12, MATERIAL: 'tungsten', PROVENANCE: user, MOUNT_FACE: M.oppMountFace.NADIR, DIMENSIONS: size({ BODY_X: 6.1, DIAMETER: 0.3 }) }),
      T(M.OPPSurfaceT, { ID: 'emitter', KIND: M.oppSurfaceKind.BEAM_EMITTER, COUNT: 1, PROVENANCE: user, MOUNT_FACE: M.oppMountFace.NADIR, DIMENSIONS: size({ BODY_Z: 3.4, DIAMETER: 2.2 }) }),
      T(M.OPPSurfaceT, { ID: 'capsule', KIND: M.oppSurfaceKind.RETURN_CAPSULE, COUNT: 1, PROVENANCE: user, MOUNT_FACE: M.oppMountFace.NADIR, DIMENSIONS: size({ BODY_Z: 1.6, DIAMETER: 2.4 }) }),
    ],
  });
  // A surface as 1.301.0 wrote it: no face, no size.
  const before = T(M.OPPT, { ID: 'e2e-1301', SURFACES: [surface1301('wing', M.oppSurfaceKind.SOLAR_ARRAY, 2)] });
  const visited = new Set();
  const full = populate(opp, M, 'OPP', visited);
  assert.ok(visited.has('OPPSurface') && visited.has('OPPDimensions'), 'the populated record carries a surface with its DIMENSIONS');
  const back = wire([['built', built], ['before', before], ['populated', full, true]]);
  const [bus, wing, rods, emitter, capsule] = back.built.go.SURFACES;
  assert.deepEqual([bus.KIND, bus.MOUNT_FACE, bus.DIMENSIONS.BODY_X.VALUE], [M.oppSurfaceKind.TRUSS, M.oppMountFace.UNSPECIFIED, 9], 'the bus: a truss, no face, 9 m long');
  assert.deepEqual([wing.MOUNT_FACE, wing.DIMENSIONS.SPAN_DEPLOYED.VALUE, wing.DIMENSIONS.BODY_X.VALUE], [M.oppMountFace.ORBIT_NORMAL, 6, 1.6], 'the wing: its face, span and chord');
  assert.deepEqual([rods.KIND, rods.COUNT, rods.MOUNT_FACE, rods.DIMENSIONS.BODY_X.VALUE, rods.DIMENSIONS.DIAMETER.VALUE, rods.MATERIAL], [M.oppSurfaceKind.KINETIC_PROJECTILE, 12, M.oppMountFace.NADIR, 6.1, 0.3, 'tungsten'], 'the rods: twelve on the nadir face, 6.1 m by 0.3 m');
  assert.deepEqual([emitter.KIND, emitter.DIMENSIONS.DIAMETER.VALUE], [M.oppSurfaceKind.BEAM_EMITTER, 2.2], 'the emitter');
  assert.deepEqual([capsule.KIND, capsule.MOUNT_FACE, capsule.DIMENSIONS.BODY_Z.VALUE, capsule.DIMENSIONS.DIAMETER.VALUE], [M.oppSurfaceKind.RETURN_CAPSULE, M.oppMountFace.NADIR, 1.6, 2.4], 'the return capsule');
  const old = back.before.go.SURFACES[0];
  assert.deepEqual([old.MOUNT_FACE, old.DIMENSIONS, old.COUNT], [M.oppMountFace.UNSPECIFIED, null, 2], 'a 1.301.0 surface reads no face and no size');
  const raw = M.OPP.getRootAsOPP(new fb.ByteBuffer(new Uint8Array(encode(back.built.go)))).SURFACES(2);
  assert.deepEqual([raw.MOUNT_FACE(), raw.DIMENSIONS().DIAMETER().VALUE()], [M.oppMountFace.NADIR, 0.3], 'the new slots read by their accessors');
  // Controls: copies that drop a new slot read it absent and the comparison catches them.
  const cppControl = wire([['built', built]], { cppDrop: 'x.add_MOUNT_FACE(s->MOUNT_FACE());' });
  assert.equal(cppControl.built.cpp.SURFACES[2].MOUNT_FACE, M.oppMountFace.UNSPECIFIED, 'a C++ copy without MOUNT_FACE reads UNSPECIFIED');
  assert.throws(() => assert.deepStrictEqual(cppControl.built.cpp, back.built.go), 'a C++ copy that drops MOUNT_FACE must differ');
  const goControl = wire([['built', built]], { goDrop: goCopySourceLine(opp) });
  assert.equal(goControl.built.go.SURFACES[2].DIMENSIONS, null, 'a Go copy without DIMENSIONS reads none');
  assert.throws(() => assert.deepStrictEqual(goControl.built.go, back.built.go), 'a Go copy that drops DIMENSIONS must differ');

  // ---- c. fbjson.
  const defs = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/OPP/main.fb.schema.json'), 'utf8')).definitions;
  assert.deepEqual(Object.keys(defs.OPPSurface.properties).slice(SURFACE_1301[0]), ['MOUNT_FACE', 'DIMENSIONS'], 'fbjson: OPPSurface ends with the two fields');
  assert.deepEqual(defs.oppSurfaceKind.enum.slice(-5), ['ANTENNA_WHIP', 'RADAR_ANTENNA', 'KINETIC_PROJECTILE', 'BEAM_EMITTER', 'RETURN_CAPSULE'], 'fbjson: the appended kinds');
  assert.deepEqual(defs.oppMountFace.enum, ['UNSPECIFIED', 'RAM', 'WAKE', 'ZENITH', 'NADIR', 'ORBIT_NORMAL', 'ANTI_NORMAL'], 'fbjson: the faces');

  const version = fs.readFileSync(path.join(schemaRoot, 'OPP/main.fbs'), 'utf8').match(/^\/\/ Version: (\S+)$/m)[1];
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version.split('+')[0];
  console.log(`PASS: SDS ${pkg} $OPP ${version} surface mounting: OPPSurface ${SURFACE_1301[0]} + 2 fields (MOUNT_FACE, DIMENSIONS), `
    + `oppSurfaceKind + 5 kinds, oppMountFace 6 faces, ${OTHERS[0]} other types unchanged, no NaN defaults; `
    + `byte-equal JS -> C++ -> Go -> JS: ${summary.join(', ')}; a 1.301.0 surface reads no face and no size; `
    + 'dropped MOUNT_FACE caught in C++, dropped DIMENSIONS caught in Go; fbjson names both fields, the kinds and the faces');
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}

// The line of the generated Go copy program that writes OPPSurface.DIMENSIONS (the control drops it).
function goCopySourceLine(model) {
  const source = goCopySource({ model, root: 'OPP', pkg: 'OPP', populated: [...new Set(['OPP', ...closure(model, 'OPP', { arms: allArms })])] });
  const line = source.split('\n').find((l) => l.includes('OPPSurfaceAddDIMENSIONS('));
  assert.ok(line, 'the Go copy writes OPPSurface.DIMENSIONS');
  return line.trim();
}
