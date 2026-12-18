#!/usr/bin/env node
// One E2E for the hazard-notice links and the notice-fitted trajectory on $LAM (DigitalArsenal/spacedatanetwork-stack#2836):
//   a. the IDL against the last release (origin/main): LAM appends HAZARD_AREAS, BRANCHES and AZIMUTH_FIT last;
//      lamTrajectorySource appends HAZARD_NOTICES; the new types are exactly lamHazardArea, lamTrajectoryBranch,
//      lamAzimuthFit, lamHazardMatchBasis, lamNoticeState, lamBranchKind and lamAreaEstimateRole, plus $AVL's own types,
//      which equal the released $AVL; every other type of the $LAM family is unchanged;
//   b. JS -> C++ -> Go -> JS: the links a linker emits (a pad area, a downrange area on the ascent bearing, a cancelled
//      notice), the estimate a trajectory method emits (azimuth fit, branches, areas assigned to branches), and a $LAM
//      whose new tables are fully populated are byte-equal after every leg; copies that drop MATCH_BASIS (C++) and
//      BRANCH_KIND (Go) are caught; unset doubles read NaN; a link without its notice and a branch without its id are
//      refused;
//   c. fbjson names every new field.
// The link and estimate values are synthetic. Their shapes follow #2844's evidence (SLC-4E, downrange areas on a
// bearing of about 155 degrees); no notice here was published.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { allArms, closure, cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-lam-hazard-links-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}${f.required ? '!' : ''}`;
const kinds = (model) => {
  const out = new Map();
  for (const [n, x] of model.tables) out.set(`T${n}`, x.fields.map(fieldSig));
  for (const [n, e] of model.enums) out.set(`E${n}`, [e.base, ...e.members.map((m) => `${m.name}=${m.value}`)]);
  return out;
};

const APPENDS = {
  TLAM: ['HAZARD_AREAS:[lamHazardArea]=', 'BRANCHES:[lamTrajectoryBranch]=', 'AZIMUTH_FIT:lamAzimuthFit='],
  ElamTrajectorySource: ['HAZARD_NOTICES=5'],
};
const NEW = {
  ElamHazardMatchBasis: ['byte', 'UNSPECIFIED=0', 'SPACE_OPERATIONS_TYPE=1', 'SPACE_TERMS=2', 'NAME_IN_TEXT=3', 'WINDOW_OVERLAP=4',
    'BACKUP_DAY_OVERLAP=5', 'NEAR_PAD=6', 'ASCENT_BEARING=7'],
  ElamNoticeState: ['byte', 'UNSPECIFIED=0', 'CURRENT=1', 'SUPERSEDED=2', 'CANCELLED=3'],
  ElamBranchKind: ['byte', 'UNSPECIFIED=0', 'ASCENT_CORRIDOR=1', 'BOOSTER_RETURN=2', 'BOOSTER_DROP=3', 'FAIRING=4',
    'UPPER_STAGE_DISPOSAL=5', 'SHIP_REENTRY=6', 'ESTIMATED_ORBIT=7', 'OTHER=8'],
  ElamAreaEstimateRole: ['byte', 'UNUSED=0', 'FITTED=1', 'CHECKED=2'],
  TlamHazardArea: ['NOTICE:AVL=!', 'MATCH_BASIS:[lamHazardMatchBasis]=', 'MATCHED_TERMS:[string]=', 'CONFIDENCE:double=nan',
    'BEARING_FROM_PAD_DEG:double=nan', 'DISTANCE_FROM_PAD_M:double=nan', 'NOTICE_STATE:lamNoticeState=UNSPECIFIED',
    'BRANCH_KIND:lamBranchKind=UNSPECIFIED', 'BRANCH_ID:string=', 'ESTIMATE_ROLE:lamAreaEstimateRole=UNUSED'],
  TlamTrajectoryBranch: ['BRANCH_ID:string=!', 'KIND:lamBranchKind=UNSPECIFIED', 'NAME:string=', 'TIME_FROM_LAUNCH_S:[double]=',
    'LATITUDE_DEG:[double]=', 'LONGITUDE_DEG:[double]=', 'ALTITUDE_M:[double]=', 'TRAJECTORY_OEM:OEM='],
  TlamAzimuthFit: ['AZIMUTH_DEG:double=nan', 'AZIMUTH_UNCERTAINTY_DEG:double=nan', 'RMS_CROSS_TRACK_RESIDUAL_M:double=nan'],
};

try {
  // ---- a. The IDL, against the last release.
  const before = path.join(tmp, 'before');
  fs.mkdirSync(before);
  run('sh', ['-c', `git -C "${root}" archive origin/main schema | tar -x -C "${before}"`]);
  const lam = parseIdl(schemaRoot, 'LAM');
  const now = kinds(lam);
  const was = kinds(parseIdl(path.join(before, 'schema'), 'LAM'));
  const avlReleased = kinds(parseIdl(path.join(before, 'schema'), 'AVL'));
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
  const added = [...now.keys()].filter((k) => !was.has(k));
  assert.deepEqual(added.filter((k) => !avlReleased.has(k)).sort(), Object.keys(NEW).sort(), 'the new types');
  for (const [key, signature] of Object.entries(NEW)) assert.deepEqual(now.get(key), signature, `${key}`);
  const avlTypes = added.filter((k) => avlReleased.has(k));
  assert.deepEqual(avlTypes.sort(), [...avlReleased.keys()].sort(), 'all of $AVL comes in');
  for (const key of avlTypes) assert.deepEqual(now.get(key), avlReleased.get(key), `${key} equals the released $AVL`);

  // ---- b. JS -> C++ -> Go -> JS.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const M = await import(pathToFileURL(path.join(root, 'lib/js/LAM/main.js')));
  const T = (cls, v) => Object.assign(new cls(), v);
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdslamhazard\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
  const code = 'LAM';
  const copyTables = [...new Set(['LAM', 'lamHazardArea', 'AVL', 'AVLProvenance', 'lamTrajectoryBranch', 'lamAzimuthFit', ...closure(lam, 'OEM', { arms: allArms })])];
  const summary = [];
  const encode = (o) => { const b = new fb.Builder(4096); M.LAM.finishLAMBuffer(b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
  const decode = (f) => M.LAM.getRootAsLAM(new fb.ByteBuffer(new Uint8Array(fs.readFileSync(f)))).unpack();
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
    fs.writeFileSync(path.join(tmp, `run${tag}${code}/main.go`), `package main\nimport (\n "os"\n p "sdslamhazard/${tag}${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
    run('go', ['run', '-mod=mod', `./run${tag}${code}`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);
    const back = {};
    for (const [name, o] of messages) {
      const js = fs.readFileSync(file(name, 'js'));
      const first = decode(file(name, 'js'));
      assert.deepStrictEqual(first, o, `${name}: JS changed a field`);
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

  const B = M.lamHazardMatchBasis, K = M.lamBranchKind, S = M.lamNoticeState, R = M.lamAreaEstimateRole;
  // A notice volume as a notice proxy serves it: one outer ring, counter-clockwise.
  const notice = (id, notamId, type, ring, text, extra = {}) => T(M.AVLT, {
    ID: id, NAME: notamId, VOLUME_TYPE: M.avlVolumeType.SPACE_OPERATIONS, FLOOR_DATUM: M.avlVerticalDatum.SURFACE, FLOOR_VALUE: NaN,
    CEILING_DATUM: M.avlVerticalDatum.UNLIMITED, CEILING_VALUE: NaN,
    EFFECTIVE_FROM: '2026-12-20T04:00:00.000Z', EFFECTIVE_TO: '2026-12-20T08:00:00.000Z',
    VERTEX_LONGITUDE_DEG: ring.map((p) => p[1]), VERTEX_LATITUDE_DEG: ring.map((p) => p[0]),
    RING_OFFSETS: [0, ring.length], RING_POLYGON_INDEXES: [0], RING_ROLES: [M.avlRingRole.OUTER], POLYGON_COUNT: 1,
    SOURCE: T(M.AVLProvenanceT, { DATASET_ID: 'example-notices', DATASET_EPOCH: '2026-12-18T11:16:00.000Z',
      RETRIEVED_AT: '2026-12-18T11:16:00.000Z', LICENSE: 'synthetic', NATIVE_ID: notamId }),
    NOTAM_ID: notamId, NOTAM_TYPE: type, FIR: 'KZLA', RAW_TEXT: text, ...extra,
  });
  const pad = T(M.lamHazardAreaT, {
    NOTICE: notice('example:pad', '6/0001', M.avlNotamType.NEW, [[34.55, -120.70], [34.55, -120.50], [34.70, -120.50], [34.70, -120.70]],
      'SPACE OPERATIONS AREA. FALCON 9 R-8 LAUNCH FROM VANDENBERG SFB SLC-4E.'),
    MATCH_BASIS: [B.SPACE_OPERATIONS_TYPE, B.SPACE_TERMS, B.NAME_IN_TEXT, B.WINDOW_OVERLAP, B.NEAR_PAD],
    MATCHED_TERMS: ['SPACE OPERATIONS', 'LAUNCH', 'FALCON 9', 'R-8'],
    CONFIDENCE: 0.97, BEARING_FROM_PAD_DEG: 180.4, DISTANCE_FROM_PAD_M: 4200, NOTICE_STATE: S.CURRENT, BRANCH_KIND: K.ASCENT_CORRIDOR,
  });
  const downrange = T(M.lamHazardAreaT, {
    NOTICE: notice('example:downrange', '6/0002', M.avlNotamType.NEW, [[30.10, -118.40], [29.60, -117.90], [30.40, -117.30], [30.90, -117.80]],
      'ROCKET LAUNCH HAZARD AREA, DEBRIS. FALCON 9 R-8.'),
    MATCH_BASIS: [B.SPACE_TERMS, B.NAME_IN_TEXT, B.WINDOW_OVERLAP, B.ASCENT_BEARING],
    MATCHED_TERMS: ['ROCKET', 'LAUNCH', 'DEBRIS', 'FALCON 9', 'R-8'],
    CONFIDENCE: 0.91, BEARING_FROM_PAD_DEG: 155.1, DISTANCE_FROM_PAD_M: 545000, NOTICE_STATE: S.CURRENT, BRANCH_KIND: K.ASCENT_CORRIDOR,
  });
  const cancelled = T(M.lamHazardAreaT, {
    NOTICE: notice('example:cancelled', '6/0003', M.avlNotamType.NEW, [[30.0, -118.3], [29.5, -117.8], [30.3, -117.2]], 'ROCKET LAUNCH. R-8.'),
    MATCH_BASIS: [B.SPACE_TERMS, B.NAME_IN_TEXT, B.BACKUP_DAY_OVERLAP],
    MATCHED_TERMS: ['ROCKET', 'LAUNCH', 'R-8'],
    CONFIDENCE: 0.4, BEARING_FROM_PAD_DEG: 155.6, DISTANCE_FROM_PAD_M: 551000, NOTICE_STATE: S.CANCELLED,
  });
  const links = T(M.LAMT, { MESSAGE_ID: 'example-links-r8', MISSION_NAME: 'USSF-491', VEHICLE_NAME: 'Falcon 9',
    LAUNCH_EPOCH: '2026-12-20T05:00:00.000Z', HAZARD_AREAS: [pad, downrange, cancelled] });

  const fitted = (a) => T(M.lamHazardAreaT, { ...a, ESTIMATE_ROLE: R.FITTED });
  const disposal = T(M.lamHazardAreaT, {
    NOTICE: notice('example:disposal', 'HYDROPAC 0004/26', M.avlNotamType.NEW, [[-20.0, -150.0], [-21.0, -149.0], [-20.0, -148.0]],
      'ROCKET OPERATIONS, SPACE DEBRIS.', { VOLUME_TYPE: M.avlVolumeType.NAVIGATION_WARNING, FIR: '' }),
    MATCH_BASIS: [B.SPACE_TERMS, B.WINDOW_OVERLAP], MATCHED_TERMS: ['ROCKET', 'SPACE DEBRIS'], CONFIDENCE: 0.62,
    BEARING_FROM_PAD_DEG: 196.3, DISTANCE_FROM_PAD_M: 6.9e6, NOTICE_STATE: S.CURRENT,
    BRANCH_KIND: K.UPPER_STAGE_DISPOSAL, BRANCH_ID: 'disposal', ESTIMATE_ROLE: R.CHECKED,
  });
  const estimate = T(M.LAMT, { ...links, MESSAGE_ID: 'example-estimate-r8',
    TRAJECTORY_SOURCE: M.lamTrajectorySource.HAZARD_NOTICES,
    TIME_FROM_LAUNCH_S: [0, 150, 510], LATITUDE_DEG: [34.632, 33.1, 25.0], LONGITUDE_DEG: [-120.611, -119.7, -115.5], ALTITUDE_M: [0, 80000, 210000],
    HAZARD_AREAS: [fitted(pad), fitted(downrange), cancelled, disposal],
    BRANCHES: [
      T(M.lamTrajectoryBranchT, { BRANCH_ID: 'booster', KIND: K.BOOSTER_RETURN, NAME: 'Booster landing, LZ-4',
        TIME_FROM_LAUNCH_S: [150, 480], LATITUDE_DEG: [33.1, 34.63], LONGITUDE_DEG: [-119.7, -120.61], ALTITUDE_M: [80000, 0] }),
      T(M.lamTrajectoryBranchT, { BRANCH_ID: 'disposal', KIND: K.UPPER_STAGE_DISPOSAL,
        TIME_FROM_LAUNCH_S: [3600, 4200], LATITUDE_DEG: [-15, -20.5], LONGITUDE_DEG: [-152, -149], ALTITUDE_M: [120000, 0] }),
      T(M.lamTrajectoryBranchT, { BRANCH_ID: 'other', KIND: K.OTHER, NAME: 'Payload adapter' }),
    ],
    AZIMUTH_FIT: T(M.lamAzimuthFitT, { AZIMUTH_DEG: 155.0, AZIMUTH_UNCERTAINTY_DEG: 0.4, RMS_CROSS_TRACK_RESIDUAL_M: 6100 }),
  });

  const visited = new Set();
  const populated = T(M.LAMT, {
    TRAJECTORY_SOURCE: M.lamTrajectorySource.HAZARD_NOTICES,
    HAZARD_AREAS: [populate(lam, M, 'lamHazardArea', visited), populate(lam, M, 'lamHazardArea', visited)],
    BRANCHES: [populate(lam, M, 'lamTrajectoryBranch', visited)],
    AZIMUTH_FIT: populate(lam, M, 'lamAzimuthFit', visited),
  });
  for (const t of ['lamHazardArea', 'AVL', 'AVLProvenance', 'lamTrajectoryBranch', 'lamAzimuthFit', 'OEM']) assert.ok(visited.has(t), `${t} populated`);
  for (const t of visited) assert.ok(copyTables.includes(t), `${t} is copied`);

  const back = wire([['links', links], ['estimate', estimate], ['populated', populated]]);
  for (const leg of ['cpp', 'go']) {
    const e = back.estimate[leg];
    assert.equal(e.TRAJECTORY_SOURCE, M.lamTrajectorySource.HAZARD_NOTICES, `${leg}: the basis`);
    assert.deepEqual([e.AZIMUTH_FIT.AZIMUTH_DEG, e.AZIMUTH_FIT.AZIMUTH_UNCERTAINTY_DEG, e.AZIMUTH_FIT.RMS_CROSS_TRACK_RESIDUAL_M], [155, 0.4, 6100], `${leg}: the fit`);
    assert.deepEqual(e.HAZARD_AREAS.map((a) => [a.NOTICE.NOTAM_ID, a.NOTICE_STATE, a.BRANCH_KIND, a.BRANCH_ID, a.ESTIMATE_ROLE]), [
      ['6/0001', S.CURRENT, K.ASCENT_CORRIDOR, null, R.FITTED], ['6/0002', S.CURRENT, K.ASCENT_CORRIDOR, null, R.FITTED],
      ['6/0003', S.CANCELLED, K.UNSPECIFIED, null, R.UNUSED], ['HYDROPAC 0004/26', S.CURRENT, K.UPPER_STAGE_DISPOSAL, 'disposal', R.CHECKED],
    ], `${leg}: the areas`);
    assert.deepEqual(e.HAZARD_AREAS[1].MATCH_BASIS, [B.SPACE_TERMS, B.NAME_IN_TEXT, B.WINDOW_OVERLAP, B.ASCENT_BEARING], `${leg}: the basis of a link`);
    assert.deepEqual(e.BRANCHES.map((b) => [b.BRANCH_ID, b.KIND, b.NAME, b.ALTITUDE_M.length]),
      [['booster', K.BOOSTER_RETURN, 'Booster landing, LZ-4', 2], ['disposal', K.UPPER_STAGE_DISPOSAL, null, 2], ['other', K.OTHER, 'Payload adapter', 0]], `${leg}: the branches`);
    assert.deepEqual(back.links[leg].HAZARD_AREAS[0].NOTICE.VERTEX_LATITUDE_DEG, [34.55, 34.55, 34.7, 34.7], `${leg}: the notice geometry`);
  }
  // Unset reads NaN, UNSPECIFIED and UNUSED.
  const bare = M.LAM.getRootAsLAM(new fb.ByteBuffer(new Uint8Array(encode(T(M.LAMT, {
    HAZARD_AREAS: [T(M.lamHazardAreaT, { NOTICE: notice('example:bare', '6/0005', M.avlNotamType.NEW, [[0, 0], [0, 1], [1, 0]], '') })],
    AZIMUTH_FIT: new M.lamAzimuthFitT(),
  })))));
  const area = bare.HAZARD_AREAS(0), fit = bare.AZIMUTH_FIT();
  assert.ok([area.CONFIDENCE(), area.BEARING_FROM_PAD_DEG(), area.DISTANCE_FROM_PAD_M(), fit.AZIMUTH_DEG(), fit.AZIMUTH_UNCERTAINTY_DEG(),
    fit.RMS_CROSS_TRACK_RESIDUAL_M()].every(Number.isNaN), 'unset doubles read NaN');
  assert.deepEqual([area.NOTICE_STATE(), area.BRANCH_KIND(), area.ESTIMATE_ROLE(), area.matchBasisLength(), bare.TRAJECTORY_SOURCE()],
    [S.UNSPECIFIED, K.UNSPECIFIED, R.UNUSED, 0, M.lamTrajectorySource.UNSPECIFIED], 'unset enums');
  // Required: a link names its notice; a branch has its id.
  assert.throws(() => encode(T(M.LAMT, { HAZARD_AREAS: [T(M.lamHazardAreaT, { CONFIDENCE: 0.5 })] })), /must be set/, 'a link without its notice');
  assert.throws(() => encode(T(M.LAMT, { BRANCHES: [T(M.lamTrajectoryBranchT, { KIND: K.FAIRING })] })), /must be set/, 'a branch without its id');
  // Controls: copies that drop a new field are caught.
  const cppBack = wire([['estimate', estimate]], { cppDrop: '  if (s->MATCH_BASIS()) x.add_MATCH_BASIS(v_MATCH_BASIS);' });
  assert.deepEqual(cppBack.estimate.cpp.HAZARD_AREAS[1].MATCH_BASIS, [], 'a C++ copy without MATCH_BASIS loses the basis');
  assert.notDeepStrictEqual(cppBack.estimate.cpp, back.estimate.cpp, 'and the comparison catches it');
  const goBack = wire([['estimate', estimate]], { goDrop: '  lamHazardAreaAddBRANCH_KIND(b, s.BRANCH_KIND())' });
  assert.equal(goBack.estimate.go.HAZARD_AREAS[3].BRANCH_KIND, K.UNSPECIFIED, 'a Go copy without BRANCH_KIND loses the assignment');
  assert.notDeepStrictEqual(goBack.estimate.go, back.estimate.go, 'and the comparison catches it');

  // ---- c. fbjson.
  const definitions = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/LAM/main.fb.schema.json'), 'utf8')).definitions;
  for (const [key, signature] of Object.entries({ ...NEW, TLAM: APPENDS.TLAM })) {
    if (!key.startsWith('T')) continue;
    const name = key.slice(1);
    for (const field of signature.map((s) => s.split(':')[0])) assert.ok(definitions[name]?.properties?.[field], `fbjson ${name} defines ${field}`);
  }

  const version = fs.readFileSync(path.join(schemaRoot, 'LAM/main.fbs'), 'utf8').match(/^\/\/ Version: (\S+)$/m)[1];
  console.log(`PASS: $LAM ${version} appends HAZARD_AREAS, BRANCHES, AZIMUTH_FIT and HAZARD_NOTICES; ${Object.keys(NEW).length} new types, `
    + `$AVL's ${avlTypes.length} types as released, ${unchanged} other types unchanged; byte-equal JS -> C++ -> Go -> JS: ${summary.join(', ')}; `
    + 'unset reads NaN; required notice and branch id enforced; dropped MATCH_BASIS (C++) and BRANCH_KIND (Go) caught; fbjson defines every new field');
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
