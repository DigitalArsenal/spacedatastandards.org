#!/usr/bin/env node
// One E2E for per-polygon placement of a linked hazard notice on $LAM (DigitalArsenal/spacedatanetwork-stack#2885):
//   a. the IDL against the last release (origin/main): lamHazardArea appends POLYGONS:[lamHazardPolygon] last; the one
//      new type is lamHazardPolygon; every other type of the $LAM family is unchanged;
//   b. JS -> C++ -> Go -> JS: a two-polygon notice whose downrange polygon was fitted and whose pad polygon was not, a
//      notice whose second polygon is split at the antimeridian, a record written the 1.345.0 way (no POLYGONS), and a
//      $LAM whose new table is fully populated are byte-equal after every leg; copies that drop POLYGONS (C++) and a
//      polygon's ESTIMATE_ROLE (Go) are caught; unset reads index 0, NaN, UNSPECIFIED and UNUSED;
//   c. across releases: the 1.345.0 bindings read a 1.346.0 record's notice-level fields unchanged and skip POLYGONS;
//      a record the 1.345.0 bindings wrote reads back in 1.346.0 with no POLYGONS;
//   d. fbjson names every new field.
// The values are synthetic. Their shapes follow #2885's evidence (USCG Starlink notices from SLC-40: a pad polygon tens
// of km out and a downrange polygon about 620 km out in one notice); no notice here was published.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { allArms, closure, cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-lam-hazard-polygons-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}${f.required ? '!' : ''}`;
const kinds = (model) => {
  const out = new Map();
  for (const [n, x] of model.tables) out.set(`T${n}`, x.fields.map(fieldSig));
  for (const [n, e] of model.enums) out.set(`E${n}`, [e.base, ...e.members.map((m) => `${m.name}=${m.value}`)]);
  return out;
};

const APPENDS = { TlamHazardArea: ['POLYGONS:[lamHazardPolygon]='] };
const NEW = {
  TlamHazardPolygon: ['POLYGON_INDEX:uint32=', 'BEARING_FROM_PAD_DEG:double=nan', 'DISTANCE_FROM_PAD_M:double=nan',
    'BRANCH_KIND:lamBranchKind=UNSPECIFIED', 'BRANCH_ID:string=', 'ESTIMATE_ROLE:lamAreaEstimateRole=UNUSED'],
};
// JSON with NaN kept, so records from two generations of bindings compare by value.
const plain = (o) => JSON.parse(JSON.stringify(o, (k, v) => (typeof v === 'number' && Number.isNaN(v) ? 'NaN' : v)));

try {
  // ---- a. The IDL, against the last release.
  const before = path.join(tmp, 'before');
  fs.mkdirSync(before);
  run('sh', ['-c', `git -C "${root}" archive origin/main schema lib/js/LAM | tar -x -C "${before}"`]);
  const lam = parseIdl(schemaRoot, 'LAM');
  const now = kinds(lam);
  const was = kinds(parseIdl(path.join(before, 'schema'), 'LAM'));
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
  assert.deepEqual([...now.keys()].filter((k) => !was.has(k)).sort(), Object.keys(NEW).sort(), 'the new types');
  for (const [key, signature] of Object.entries(NEW)) assert.deepEqual(now.get(key), signature, `${key}`);

  // ---- b. JS -> C++ -> Go -> JS.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const M = await import(pathToFileURL(path.join(root, 'lib/js/LAM/main.js')));
  const T = (cls, v) => Object.assign(new cls(), v);
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdslampolygons\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
  const code = 'LAM';
  const copyTables = [...new Set(['LAM', 'lamHazardArea', 'lamHazardPolygon', 'AVL', 'AVLProvenance', 'lamTrajectoryBranch', 'lamAzimuthFit',
    ...closure(lam, 'OEM', { arms: allArms })])];
  const summary = [];
  const encode = (o, L = M) => { const b = new fb.Builder(4096); L.LAM.finishLAMBuffer(b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
  const decode = (bytes, L = M) => L.LAM.getRootAsLAM(new fb.ByteBuffer(new Uint8Array(bytes))).unpack();
  const wire = (messages, { cppDrop = null, goDrop = null } = {}) => {
    const tag = cppDrop ? 'controlcpp' : goDrop ? 'controlgo' : 'wire';
    const dir = path.join(tmp, `${tag}-${code}`); fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(o));
    let cppSource = cppCopySource({ model: lam, root: code, include: `${code}/main_generated.h`, populated: copyTables });
    let goSource = goCopySource({ model: lam, root: code, pkg: code, populated: copyTables });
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
    fs.writeFileSync(path.join(tmp, `run${tag}${code}/main.go`), `package main\nimport (\n "os"\n p "sdslampolygons/${tag}${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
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

  const B = M.lamHazardMatchBasis, K = M.lamBranchKind, S = M.lamNoticeState, R = M.lamAreaEstimateRole;
  // A notice volume with several polygons: rings as [[lat, lon], ...], one entry of polygonOf per ring.
  const notice = (id, name, rings, polygonOf, text) => {
    const offsets = [0];
    for (const r of rings) offsets.push(offsets.at(-1) + r.length);
    return T(M.AVLT, {
      ID: id, NAME: name, VOLUME_TYPE: M.avlVolumeType.NAVIGATION_WARNING, FLOOR_DATUM: M.avlVerticalDatum.SURFACE, FLOOR_VALUE: NaN,
      CEILING_DATUM: M.avlVerticalDatum.UNLIMITED, CEILING_VALUE: NaN,
      EFFECTIVE_FROM: '2026-12-20T09:00:00.000Z', EFFECTIVE_TO: '2026-12-20T13:00:00.000Z',
      VERTEX_LONGITUDE_DEG: rings.flat().map((p) => p[1]), VERTEX_LATITUDE_DEG: rings.flat().map((p) => p[0]),
      RING_OFFSETS: offsets, RING_POLYGON_INDEXES: polygonOf, RING_ROLES: rings.map(() => M.avlRingRole.OUTER),
      POLYGON_COUNT: Math.max(...polygonOf) + 1,
      SOURCE: T(M.AVLProvenanceT, { DATASET_ID: 'example-notices', DATASET_EPOCH: '2026-12-18T18:00:00.000Z',
        RETRIEVED_AT: '2026-12-18T18:00:00.000Z', LICENSE: 'synthetic', NATIVE_ID: id }),
      RAW_TEXT: text,
    });
  };
  const polygon = (v) => T(M.lamHazardPolygonT, v);
  // Pad polygon (index 1) about 25 km from SLC-40; downrange droneship polygon (index 0) about 620 km out.
  const starlink = T(M.lamHazardAreaT, {
    NOTICE: notice('example:starlink', 'Launch Hazard Area - example',
      [[[32.3, -76.4], [32.3, -75.6], [32.9, -75.6], [32.9, -76.4]], [[28.4, -80.4], [28.4, -80.2], [28.7, -80.2], [28.7, -80.4]]],
      [0, 1], 'LAUNCH HAZARD AREA. FALCON 9 STARLINK. BOOSTER RECOVERY.'),
    MATCH_BASIS: [B.SPACE_TERMS, B.NAME_IN_TEXT, B.WINDOW_OVERLAP, B.NEAR_PAD, B.ASCENT_BEARING],
    MATCHED_TERMS: ['LAUNCH', 'FALCON 9', 'STARLINK'], CONFIDENCE: 0.95, NOTICE_STATE: S.CURRENT,
    POLYGONS: [
      polygon({ POLYGON_INDEX: 0, BEARING_FROM_PAD_DEG: 44.6, DISTANCE_FROM_PAD_M: 620000, BRANCH_KIND: K.BOOSTER_RETURN,
        BRANCH_ID: 'booster', ESTIMATE_ROLE: R.FITTED }),
      polygon({ POLYGON_INDEX: 1, BEARING_FROM_PAD_DEG: 96.2, DISTANCE_FROM_PAD_M: 25000, BRANCH_KIND: K.ASCENT_CORRIDOR }),
    ],
  });
  // A disposal notice whose second polygon crosses the antimeridian: two outer rings, one polygon.
  const disposal = T(M.lamHazardAreaT, {
    NOTICE: notice('example:disposal', 'HYDROPAC example',
      [[[-40, -150], [-41, -149], [-40, -148]], [[-45, 179], [-46, 179.5], [-45, 180]], [[-45, -180], [-46, -179.5], [-45, -179]]],
      [0, 1, 1], 'ROCKET OPERATIONS, SPACE DEBRIS.'),
    MATCH_BASIS: [B.SPACE_TERMS, B.WINDOW_OVERLAP], MATCHED_TERMS: ['ROCKET', 'SPACE DEBRIS'], CONFIDENCE: 0.6, NOTICE_STATE: S.CURRENT,
    POLYGONS: [
      polygon({ POLYGON_INDEX: 0, BEARING_FROM_PAD_DEG: 160.1, DISTANCE_FROM_PAD_M: 9.6e6, BRANCH_KIND: K.UPPER_STAGE_DISPOSAL,
        BRANCH_ID: 'disposal', ESTIMATE_ROLE: R.CHECKED }),
      polygon({ POLYGON_INDEX: 1, BEARING_FROM_PAD_DEG: 170.4, DISTANCE_FROM_PAD_M: 1.13e7 }),
    ],
  });
  const estimate = T(M.LAMT, { MESSAGE_ID: 'example-estimate-starlink', MISSION_NAME: 'Starlink example', VEHICLE_NAME: 'Falcon 9',
    LAUNCH_EPOCH: '2026-12-20T10:00:00.000Z', TRAJECTORY_SOURCE: M.lamTrajectorySource.HAZARD_NOTICES,
    TIME_FROM_LAUNCH_S: [0, 160, 520], LATITUDE_DEG: [28.562, 29.6, 32.6], LONGITUDE_DEG: [-80.577, -79.4, -76.0], ALTITUDE_M: [0, 75000, 200000],
    HAZARD_AREAS: [starlink, disposal],
    BRANCHES: [
      T(M.lamTrajectoryBranchT, { BRANCH_ID: 'booster', KIND: K.BOOSTER_RETURN, NAME: 'Booster landing, droneship',
        TIME_FROM_LAUNCH_S: [160, 520], LATITUDE_DEG: [29.6, 32.6], LONGITUDE_DEG: [-79.4, -76.0], ALTITUDE_M: [75000, 0] }),
      T(M.lamTrajectoryBranchT, { BRANCH_ID: 'disposal', KIND: K.UPPER_STAGE_DISPOSAL }),
    ],
    AZIMUTH_FIT: T(M.lamAzimuthFitT, { AZIMUTH_DEG: 44.9, AZIMUTH_UNCERTAINTY_DEG: 0.6, RMS_CROSS_TRACK_RESIDUAL_M: 7400 }),
  });
  // Written the 1.345.0 way: the whole notice placed by the notice-level fields, no POLYGONS.
  const legacy = T(M.LAMT, { MESSAGE_ID: 'example-links-1.345.0', HAZARD_AREAS: [T(M.lamHazardAreaT, {
    NOTICE: notice('example:legacy', 'example', [[[28.4, -80.4], [28.4, -80.2], [28.7, -80.2]]], [0], 'LAUNCH.'),
    MATCH_BASIS: [B.SPACE_TERMS, B.NEAR_PAD], MATCHED_TERMS: ['LAUNCH'], CONFIDENCE: 0.8, BEARING_FROM_PAD_DEG: 96.2, DISTANCE_FROM_PAD_M: 25000,
    NOTICE_STATE: S.CURRENT, BRANCH_KIND: K.ASCENT_CORRIDOR, ESTIMATE_ROLE: R.FITTED })] });

  // A conforming writer's POLYGONS: one entry per polygon, ascending, every index inside POLYGON_COUNT.
  for (const a of estimate.HAZARD_AREAS) {
    assert.deepEqual(a.POLYGONS.map((p) => p.POLYGON_INDEX), [...Array(a.NOTICE.POLYGON_COUNT).keys()], `${a.NOTICE.ID}: one entry per polygon`);
  }

  const visited = new Set();
  const populated = T(M.LAMT, { HAZARD_AREAS: [populate(lam, M, 'lamHazardArea', visited), populate(lam, M, 'lamHazardArea', visited)] });
  for (const t of ['lamHazardArea', 'lamHazardPolygon', 'AVL', 'AVLProvenance']) assert.ok(visited.has(t), `${t} populated`);
  for (const t of visited) assert.ok(copyTables.includes(t), `${t} is copied`);
  assert.ok(populated.HAZARD_AREAS[0].POLYGONS.length > 0, 'the populated area has polygons');

  const back = wire([['estimate', estimate], ['legacy', legacy], ['populated', populated]]);
  const placement = (a) => a.POLYGONS.map((p) => [p.POLYGON_INDEX, p.BEARING_FROM_PAD_DEG, p.DISTANCE_FROM_PAD_M, p.BRANCH_KIND, p.BRANCH_ID, p.ESTIMATE_ROLE]);
  for (const leg of ['cpp', 'go']) {
    const e = back.estimate[leg];
    assert.deepEqual(placement(e.HAZARD_AREAS[0]), [[0, 44.6, 620000, K.BOOSTER_RETURN, 'booster', R.FITTED],
      [1, 96.2, 25000, K.ASCENT_CORRIDOR, null, R.UNUSED]], `${leg}: the downrange polygon fitted, the pad polygon unused`);
    assert.deepEqual(placement(e.HAZARD_AREAS[1]), [[0, 160.1, 9.6e6, K.UPPER_STAGE_DISPOSAL, 'disposal', R.CHECKED],
      [1, 170.4, 1.13e7, K.UNSPECIFIED, null, R.UNUSED]], `${leg}: the split polygon is one entry`);
    const a = e.HAZARD_AREAS[0];
    assert.ok(Number.isNaN(a.BEARING_FROM_PAD_DEG) && Number.isNaN(a.DISTANCE_FROM_PAD_M), `${leg}: notice-level bearing and distance unset`);
    assert.deepEqual([a.BRANCH_KIND, a.BRANCH_ID, a.ESTIMATE_ROLE], [K.UNSPECIFIED, null, R.UNUSED], `${leg}: notice-level placement unset`);
    const l = back.legacy[leg].HAZARD_AREAS[0];
    assert.deepEqual([l.POLYGONS.length, l.BEARING_FROM_PAD_DEG, l.DISTANCE_FROM_PAD_M, l.BRANCH_KIND, l.ESTIMATE_ROLE],
      [0, 96.2, 25000, K.ASCENT_CORRIDOR, R.FITTED], `${leg}: a 1.345.0 record keeps its notice-level placement`);
  }
  // Unset reads index 0, NaN, UNSPECIFIED and UNUSED; an area without POLYGONS reads none.
  const bareLam = M.LAM.getRootAsLAM(new fb.ByteBuffer(new Uint8Array(encode(T(M.LAMT, { HAZARD_AREAS: [
    T(M.lamHazardAreaT, { NOTICE: notice('example:bare', '', [[[0, 0], [0, 1], [1, 0]]], [0], ''), POLYGONS: [new M.lamHazardPolygonT()] }),
    T(M.lamHazardAreaT, { NOTICE: notice('example:none', '', [[[0, 0], [0, 1], [1, 0]]], [0], '') }),
  ] })))));
  const bare = (i) => bareLam.HAZARD_AREAS(i);
  const p0 = bare(0).POLYGONS(0);
  assert.deepEqual([bare(0).polygonsLength(), bare(1).polygonsLength(), p0.POLYGON_INDEX(), p0.BRANCH_KIND(), p0.BRANCH_ID(), p0.ESTIMATE_ROLE()],
    [1, 0, 0, K.UNSPECIFIED, null, R.UNUSED], 'unset polygon fields');
  assert.ok(Number.isNaN(p0.BEARING_FROM_PAD_DEG()) && Number.isNaN(p0.DISTANCE_FROM_PAD_M()), 'unset doubles read NaN');
  // Controls: copies that drop the new vector or a polygon's role are caught.
  const cppBack = wire([['estimate', estimate]], { cppDrop: '  if (s->POLYGONS()) x.add_POLYGONS(v_POLYGONS);' });
  assert.deepEqual(cppBack.estimate.cpp.HAZARD_AREAS[0].POLYGONS, [], 'a C++ copy without POLYGONS loses the placement');
  assert.notDeepStrictEqual(cppBack.estimate.cpp, back.estimate.cpp, 'and the comparison catches it');
  const goBack = wire([['estimate', estimate]], { goDrop: '  lamHazardPolygonAddESTIMATE_ROLE(b, s.ESTIMATE_ROLE())' });
  assert.equal(goBack.estimate.go.HAZARD_AREAS[0].POLYGONS[0].ESTIMATE_ROLE, R.UNUSED, 'a Go copy without ESTIMATE_ROLE loses the fit');
  assert.notDeepStrictEqual(goBack.estimate.go, back.estimate.go, 'and the comparison catches it');

  // ---- c. Across releases, with the 1.345.0 JS bindings.
  const Old = await import(pathToFileURL(path.join(before, 'lib/js/LAM/main.js')));
  assert.equal(Old.lamHazardPolygonT, undefined, 'the released bindings predate lamHazardPolygon');
  const withoutPolygons = (o) => ({ ...o, HAZARD_AREAS: o.HAZARD_AREAS.map(({ POLYGONS, ...rest }) => rest) });
  for (const name of ['estimate', 'legacy']) {
    const oldRead = decode(back[name].js, Old);
    assert.deepEqual(plain(oldRead), plain(withoutPolygons(decode(back[name].js))), `${name}: 1.345.0 reads every field it knows`);
  }
  const oldLegacy = decode(back.legacy.js, Old);
  const oldBytes = encode(oldLegacy, Old);
  const oldArea = M.LAM.getRootAsLAM(new fb.ByteBuffer(new Uint8Array(oldBytes))).HAZARD_AREAS(0);
  assert.deepEqual([oldArea.polygonsLength(), oldArea.bb.__offset(oldArea.bb_pos, 24)], [0, 0], 'a 1.345.0 writer leaves POLYGONS absent');
  assert.deepStrictEqual(decode(oldBytes), legacy, 'and 1.346.0 reads its record whole');

  // ---- d. fbjson.
  const definitions = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/LAM/main.fb.schema.json'), 'utf8')).definitions;
  for (const [key, signature] of Object.entries({ ...NEW, ...APPENDS })) {
    const name = key.slice(1);
    for (const field of signature.map((s) => s.split(':')[0])) assert.ok(definitions[name]?.properties?.[field], `fbjson ${name} defines ${field}`);
  }

  const version = fs.readFileSync(path.join(schemaRoot, 'LAM/main.fbs'), 'utf8').match(/^\/\/ Version: (\S+)$/m)[1];
  console.log(`PASS: $LAM ${version} appends lamHazardArea.POLYGONS:[lamHazardPolygon]; ${unchanged} other types unchanged; `
    + `byte-equal JS -> C++ -> Go -> JS: ${summary.join(', ')}; downrange polygon FITTED and pad polygon UNUSED in one notice; `
    + 'an antimeridian-split polygon is one entry; unset reads index 0, NaN, UNSPECIFIED, UNUSED; dropped POLYGONS (C++) and ESTIMATE_ROLE (Go) caught; '
    + '1.345.0 bindings read 1.346.0 records and write records 1.346.0 reads; fbjson defines every new field');
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
