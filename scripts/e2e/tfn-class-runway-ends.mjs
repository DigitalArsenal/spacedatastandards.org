#!/usr/bin/env node
// One E2E for a facility's class and a runway end's height and displaced threshold in $TFN (stack #1333: airports with
// their size class and runways, from an open aerodrome dataset, for the console and for landing prediction, #1311):
//   a. the IDL: TFNOperatingSurface keeps its 12 fields of 1.302.0 and appends THRESHOLD_ELEVATION_M:double and
//      DISPLACED_THRESHOLD_M:double, last; TFN keeps its 15 fields and appends FACILITY_CLASS_CODE:string and
//      SCHEDULED_SERVICE:bool = false, last; no NaN default; the other $TFN types are unchanged; the doc comments say
//      that an unpublished height reads NaN and that the class is the source's own token, never re-derived;
//   b. JS -> C++ -> Go -> JS, byte-equal after every leg: an aerodrome with two runway ends (one displaced), a facility
//      as 1.302.0 wrote it (no class, no service, the new heights absent), and every field of TFN populated; copies
//      that drop FACILITY_CLASS_CODE (C++) or DISPLACED_THRESHOLD_M (Go) are caught;
//   c. fbjson: TFNOperatingSurface and TFN end with the two fields each.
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
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-tfn-class-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}`;
const tableSig = (t) => t.fields.map(fieldSig).join(';');
const enumSig = (e) => `${e.base}|${e.members.map((m) => `${m.name}=${m.value}`).join(';')}`;

// 1.302.0 (34b95708d8): the two tables' fields (count, first 16 hex of the sha256 of their signature) and every other
// $TFN table (T) and enum (E): count and one digest over their signatures.
const SURFACE_1302 = [12, '66c27482d9a487e6'];
const FACILITY_1302 = [15, 'a356bc24334d9a34'];
const SURFACE_ADDED = ['THRESHOLD_ELEVATION_M:double=', 'DISPLACED_THRESHOLD_M:double='];
const FACILITY_ADDED = ['FACILITY_CLASS_CODE:string=', 'SCHEDULED_SERVICE:bool=false'];
const OTHERS = [4, '63aed3645c9e7477'];

try {
  // ---- a. The IDL.
  const tfn = parseIdl(schemaRoot, 'TFN');
  const surface = tfn.tables.get('TFNOperatingSurface').fields;
  const facility = tfn.tables.get('TFN').fields;
  assert.equal(sha(tableSig({ fields: surface.slice(0, SURFACE_1302[0]) })).slice(0, 16), SURFACE_1302[1], 'TFNOperatingSurface: the 1.302.0 fields are untouched');
  assert.deepEqual(surface.slice(SURFACE_1302[0]).map(fieldSig), SURFACE_ADDED, 'TFNOperatingSurface: the two additions, last');
  assert.equal(sha(tableSig({ fields: facility.slice(0, FACILITY_1302[0]) })).slice(0, 16), FACILITY_1302[1], 'TFN: the 1.302.0 fields are untouched');
  assert.deepEqual(facility.slice(FACILITY_1302[0]).map(fieldSig), FACILITY_ADDED, 'TFN: the two additions, last');
  for (const f of [...surface.slice(SURFACE_1302[0]), ...facility.slice(FACILITY_1302[0])]) assert.ok(!/nan/i.test(String(f.def ?? '')), `${f.name}: no NaN default`);
  const types = new Map();
  for (const [n, x] of tfn.tables) types.set(`T${n}`, sha(tableSig(x)));
  for (const [n, e] of tfn.enums) types.set(`E${n}`, sha(enumSig(e)));
  const others = [...types.keys()].filter((k) => !['TTFNOperatingSurface', 'TTFN'].includes(k)).sort();
  assert.deepEqual([others.length, sha(others.map((k) => `${k}:${types.get(k)}`).join('\n')).slice(0, 16)], OTHERS, 'the other $TFN types are unchanged');
  for (const [n, e] of tfn.enums) assert.ok(!e.members.some((m) => /^(MIN|MAX)$/i.test(m.name)), `${n}: no MIN/MAX member`);
  const lines = fs.readFileSync(path.join(schemaRoot, 'TFN/main.fbs'), 'utf8').split('\n');
  const docAbove = (re) => {
    const at = lines.findIndex((l) => re.test(l));
    assert.ok(at >= 0, `found ${re}`);
    const doc = [];
    for (let i = at - 1; i >= 0 && /^\s*\/\/\//.test(lines[i]); i--) doc.unshift(lines[i].replace(/^\s*\/\/\/\s?/, '').trim());
    return doc.join(' ');
  };
  assert.ok(docAbove(/^\s*THRESHOLD_ELEVATION_M:double;/).includes('NaN when unpublished'), 'THRESHOLD_ELEVATION_M: unpublished reads NaN');
  assert.ok(docAbove(/^\s*DISPLACED_THRESHOLD_M:double;/).includes('zero is a published threshold that is not displaced'), 'DISPLACED_THRESHOLD_M: zero is a claim');
  assert.ok(docAbove(/^\s*FACILITY_CLASS_CODE:string;/).includes('Never re-derived by the publisher'), 'FACILITY_CLASS_CODE: the source\'s own token');

  // ---- b. JS -> C++ -> Go -> JS.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const M = await import(pathToFileURL(path.join(root, 'lib/js/TFN/main.js')));
  const T = (cls, v) => Object.assign(new cls(), v);
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdstfnclass\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
  const summary = [];
  const code = 'TFN';
  const encode = (o) => { const b = new fb.Builder(4096); M.TFN.finishTFNBuffer(b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
  const decode = (f) => M.TFN.getRootAsTFN(new fb.ByteBuffer(new Uint8Array(fs.readFileSync(f)))).unpack();
  const wire = (messages, { cppDrop = null, goDrop = null } = {}) => {
    const tag = cppDrop ? 'controlcpp' : goDrop ? 'controlgo' : 'wire';
    const dir = path.join(tmp, `${tag}-${code}`); fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(o));
    const copyTables = [...new Set([code, ...closure(tfn, code, { arms: allArms })])];
    let cppSource = '#include <flatbuffers/flatbuffers.h>\n' + cppCopySource({ model: tfn, root: code, include: `${code}/main_generated.h`, populated: copyTables });
    let goSource = goCopySource({ model: tfn, root: code, pkg: code, populated: copyTables });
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
    fs.writeFileSync(path.join(tmp, `run${tag}${code}/main.go`), `package main\nimport (\n "os"\n p "sdstfnclass/${tag}${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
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

  // An aerodrome as the dataset states it: its class token, scheduled service, two runway ends, one displaced.
  const source = T(M.TFNProvenanceT, {
    DATASET_ID: 'e2e-aerodromes', DATASET_EPOCH: '2026-11-29T18:03:23.472Z', RETRIEVED_AT: '2026-11-29T18:03:23.472Z',
    LICENSE: 'public domain dedication', NATIVE_ID: '2212',
  });
  const end = (SURFACE_ID, DESIGNATOR, TRUE_BEARING_DEG, THRESHOLD_LATITUDE, THRESHOLD_LONGITUDE, THRESHOLD_ELEVATION_M, DISPLACED_THRESHOLD_M) => T(M.TFNOperatingSurfaceT, {
    SURFACE_ID, SURFACE_TYPE: M.tfnSurfaceKind.RUNWAY, DESIGNATOR, LENGTH_M: 3999.9, WIDTH_M: 60, DEPTH_M: NaN, SURFACE_MATERIAL: 'ASP',
    TRUE_BEARING_DEG, THRESHOLD_LATITUDE, THRESHOLD_LONGITUDE, LIGHTED: true, THRESHOLD_ELEVATION_M, DISPLACED_THRESHOLD_M,
  });
  const aerodrome = T(M.TFNT, {
    ID: 'e2e:2212', PLACE_ID: 'geonames:6290293', FACILITY_TYPE: M.tfnFacilityType.AERODROME, NAME: 'Frankfurt Main Airport',
    DESIGNATORS: [T(M.TFNDesignatorT, { SCHEME: 'ICAO', VALUE: 'EDDF' }), T(M.TFNDesignatorT, { SCHEME: 'IATA', VALUE: 'FRA' })],
    COUNTRY_CODE: 'DE', ELEVATION_M: 110.9, ELEVATION_PUBLISHED: true, MAGNETIC_VARIATION_DEG: NaN,
    OPERATING_SURFACES: [end('1-le', '07C', 69.6, 50.0326, 8.53463, 100.3, 0), end('1-he', '25C', 249.6, 50.04501, 8.58694, 108.2, 180.1)],
    MAXIMUM_DRAFT_M: NaN, ANCHORAGE_DEPTH_M: NaN, SOURCE: source, FACILITY_CLASS_CODE: 'large_airport', SCHEDULED_SERVICE: true,
  });
  // A facility as 1.302.0 wrote it: no class, no service, no end heights.
  const before = T(M.TFNT, { ID: 'e2e:1302', FACILITY_TYPE: M.tfnFacilityType.HELIPORT, OPERATING_SURFACES: [T(M.TFNOperatingSurfaceT, { SURFACE_ID: 'h1', SURFACE_TYPE: M.tfnSurfaceKind.HELIPAD })], SOURCE: source });
  const visited = new Set();
  const full = populate(tfn, M, 'TFN', visited);
  assert.ok(visited.has('TFNOperatingSurface'), 'the populated record carries an operating surface');
  // NaN never equals itself: the comparisons below run on the records with finite values and on the populated one.
  const finite = T(M.TFNT, { ...aerodrome, MAGNETIC_VARIATION_DEG: 0, MAXIMUM_DRAFT_M: 0, ANCHORAGE_DEPTH_M: 0, OPERATING_SURFACES: aerodrome.OPERATING_SURFACES.map((s) => T(M.TFNOperatingSurfaceT, { ...s, DEPTH_M: 0 })) });
  // The writer states an unpublished height as NaN, and it must survive every leg.
  const nanEnds = T(M.TFNT, { ...finite, ID: 'e2e:nan', OPERATING_SURFACES: [T(M.TFNOperatingSurfaceT, { ...finite.OPERATING_SURFACES[0], THRESHOLD_ELEVATION_M: NaN, DISPLACED_THRESHOLD_M: NaN })] });
  const back = wire([['aerodrome', finite], ['before', before], ['nan', nanEnds], ['populated', full, true]]);
  const [le, he] = back.aerodrome.go.OPERATING_SURFACES;
  assert.deepEqual([back.aerodrome.go.FACILITY_CLASS_CODE, back.aerodrome.go.SCHEDULED_SERVICE], ['large_airport', true], 'the class token and scheduled service ride through');
  assert.deepEqual([le.DESIGNATOR, le.THRESHOLD_ELEVATION_M, le.DISPLACED_THRESHOLD_M], ['07C', 100.3, 0], 'an end that is not displaced: zero, a published claim');
  assert.deepEqual([he.DESIGNATOR, he.THRESHOLD_ELEVATION_M, he.DISPLACED_THRESHOLD_M], ['25C', 108.2, 180.1], 'a displaced end: its height and its displacement');
  const old = back.before.go;
  assert.deepEqual([old.FACILITY_CLASS_CODE, old.SCHEDULED_SERVICE, old.OPERATING_SURFACES[0].THRESHOLD_ELEVATION_M, old.OPERATING_SURFACES[0].DISPLACED_THRESHOLD_M], [null, false, 0, 0], 'a 1.302.0 record reads no class, no service and absent heights');
  for (const leg of ['cpp', 'go']) {
    const s = back.nan[leg].OPERATING_SURFACES[0];
    assert.ok(Number.isNaN(s.THRESHOLD_ELEVATION_M) && Number.isNaN(s.DISPLACED_THRESHOLD_M), `${leg}: an unpublished height stays NaN`);
  }
  const raw = M.TFN.getRootAsTFN(new fb.ByteBuffer(new Uint8Array(encode(back.aerodrome.go))));
  assert.deepEqual([raw.FACILITY_CLASS_CODE(), raw.SCHEDULED_SERVICE(), raw.OPERATING_SURFACES(1).DISPLACED_THRESHOLD_M()], ['large_airport', true, 180.1], 'the new slots read by their accessors');
  // Controls: copies that drop a new slot read it absent and the comparison catches them.
  const cppLine = cppCopySource({ model: tfn, root: code, include: `${code}/main_generated.h`, populated: [...new Set([code, ...closure(tfn, code, { arms: allArms })])] }).split('\n').find((l) => l.includes('x.add_FACILITY_CLASS_CODE('));
  assert.ok(cppLine, 'the C++ copy writes TFN.FACILITY_CLASS_CODE');
  const cppControl = wire([['aerodrome', finite]], { cppDrop: cppLine });
  assert.equal(cppControl.aerodrome.cpp.FACILITY_CLASS_CODE, null, 'a C++ copy without FACILITY_CLASS_CODE reads none');
  assert.throws(() => assert.deepStrictEqual(cppControl.aerodrome.cpp, back.aerodrome.go), 'a C++ copy that drops FACILITY_CLASS_CODE must differ');
  const goLine = goCopySource({ model: tfn, root: code, pkg: code, populated: [...new Set([code, ...closure(tfn, code, { arms: allArms })])] }).split('\n').find((l) => l.includes('AddDISPLACED_THRESHOLD_M('));
  assert.ok(goLine, 'the Go copy writes TFNOperatingSurface.DISPLACED_THRESHOLD_M');
  const goControl = wire([['aerodrome', finite]], { goDrop: goLine });
  assert.equal(goControl.aerodrome.go.OPERATING_SURFACES[1].DISPLACED_THRESHOLD_M, 0, 'a Go copy without DISPLACED_THRESHOLD_M reads it absent');
  assert.throws(() => assert.deepStrictEqual(goControl.aerodrome.go, back.aerodrome.go), 'a Go copy that drops DISPLACED_THRESHOLD_M must differ');

  // ---- c. fbjson.
  const defs = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/TFN/main.fb.schema.json'), 'utf8')).definitions;
  assert.deepEqual(Object.keys(defs.TFNOperatingSurface.properties).slice(SURFACE_1302[0]), ['THRESHOLD_ELEVATION_M', 'DISPLACED_THRESHOLD_M'], 'fbjson: TFNOperatingSurface ends with the two fields');
  assert.deepEqual(Object.keys(defs.TFN.properties).slice(FACILITY_1302[0]), ['FACILITY_CLASS_CODE', 'SCHEDULED_SERVICE'], 'fbjson: TFN ends with the two fields');

  const version = fs.readFileSync(path.join(schemaRoot, 'TFN/main.fbs'), 'utf8').match(/^\/\/ Version: (\S+)$/m)[1];
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version.split('+')[0];
  console.log(`PASS: SDS ${pkg} $TFN ${version} class and runway ends: TFNOperatingSurface ${SURFACE_1302[0]} + 2 fields (THRESHOLD_ELEVATION_M, DISPLACED_THRESHOLD_M), `
    + `TFN ${FACILITY_1302[0]} + 2 fields (FACILITY_CLASS_CODE, SCHEDULED_SERVICE), ${OTHERS[0]} other types unchanged, no NaN defaults; `
    + `byte-equal JS -> C++ -> Go -> JS: ${summary.join(', ')}; NaN heights survive; a 1.302.0 record reads no class and absent heights; `
    + 'dropped FACILITY_CLASS_CODE caught in C++, dropped DISPLACED_THRESHOLD_M caught in Go; fbjson names the four fields');
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
