#!/usr/bin/env node
// One E2E for the v1.369.0 strictly append-only $OCM & $MNV extensions (#3512, #1339):
//   - $OCM (2.1.13 -> 2.1.14, #3512):
//       OCMRadarInputs appends WAVELENGTH_M, AZIMUTH_BEAMWIDTH_DEG, ELEVATION_BEAMWIDTH_DEG (double = nan).
//       OCMInspectionGeometry appends TARGET_MEAN_RADIUS_KM, LOOK_ANGLE_MIN_DEG, LOOK_ANGLE_MAX_DEG,
//         LOOK_ANGLE_AT_MEAN_RADIUS_MIN_DEG, LOOK_ANGLE_AT_MEAN_RADIUS_MAX_DEG (double = nan).
//   - $MNV (0.0.4 -> 0.0.5, #1339):
//       MNV appends EXECUTION_SIGMA_MAGNITUDE_FIXED, EXECUTION_SIGMA_MAGNITUDE_PROPORTIONAL,
//         EXECUTION_SIGMA_POINTING_FIXED, EXECUTION_SIGMA_POINTING_PROPORTIONAL (double = nan).
//
// Proves:
//   a. IDL & ordinal guards against v1.368.0: all 350 untouched standards byte-identical,
//      $REC frozen union (1..255) and wide (256..351) ordinals untouched, exact append-only
//      deltas, one-patch version bumps, UPPER_SNAKE_CASE, no libc/MIN/MAX collisions;
//   b. JS -> C++ -> Go -> JS byte-exact wire round trips for both populated and bare-default
//      $OCM and $MNV records, plus C++ and Go dropped-field controls;
//   c. flatc strict JSON <-> binary round trips verifying exact UPPER_SNAKE_CASE IDL keys;
//   d. cross-release compatibility against v1.368.0 JS bindings both ways (old reads new
//      unchanged on prior fields; new reads old with all 12 new fields defaulting to NaN);
//   e. lib/fbjson and lib/json completeness for all 12 new fields.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { FlatcRunner } from 'flatc-wasm';
import { cppCopySource, goCopySource, parseIdl } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const PRIOR = 'v1.368.0';
const TOUCHED = ['OCM', 'MNV'];
const LIBC_MACROS = new Set(['DOMAIN', 'TIME_UTC', 'BYTE_ORDER', 'MIN', 'MAX', 'BIG_ENDIAN', 'LITTLE_ENDIAN']);
const versionOf = (text) => text.match(/^\/\/ Version: (\S+)$/m)[1];
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}`;

const EXPECTED_APPENDED_FIELDS = {
  OCM: {
    OCMRadarInputs: [
      'WAVELENGTH_M:double=nan',
      'AZIMUTH_BEAMWIDTH_DEG:double=nan',
      'ELEVATION_BEAMWIDTH_DEG:double=nan',
    ],
    OCMInspectionGeometry: [
      'TARGET_MEAN_RADIUS_KM:double=nan',
      'LOOK_ANGLE_MIN_DEG:double=nan',
      'LOOK_ANGLE_MAX_DEG:double=nan',
      'LOOK_ANGLE_AT_MEAN_RADIUS_MIN_DEG:double=nan',
      'LOOK_ANGLE_AT_MEAN_RADIUS_MAX_DEG:double=nan',
    ],
  },
  MNV: {
    MNV: [
      'EXECUTION_SIGMA_MAGNITUDE_FIXED:double=nan',
      'EXECUTION_SIGMA_MAGNITUDE_PROPORTIONAL:double=nan',
      'EXECUTION_SIGMA_POINTING_FIXED:double=nan',
      'EXECUTION_SIGMA_POINTING_PROPORTIONAL:double=nan',
    ],
  },
};

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-ocm-sar-mnv-gates-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, {
  cwd,
  encoding: 'utf8',
  stdio: ['ignore', 'pipe', 'pipe'],
  maxBuffer: 256 * 1024 * 1024,
});
const CXX = process.env.CXX || 'c++';
const T = (C, o) => Object.assign(new C(), o);
const plain = (o) => JSON.parse(JSON.stringify(o, (_k, v) => (typeof v === 'number' && Number.isNaN(v) ? 'NaN' : typeof v === 'bigint' ? `${v}n` : v)));

try {
  // ---- a. IDL & ordinal guards against v1.368.0.
  run(process.execPath, [path.join(root, 'scripts/checkReservedEnumNames.mjs')], root);
  run(process.execPath, [path.join(root, 'scripts/checkRecordTypeOrdinals.mjs')], root);
  run(process.execPath, [path.join(root, 'scripts/check-epm-published-profile.mjs'), '--self'], root);

  const prior = path.join(tmp, 'prior');
  fs.mkdirSync(prior);
  run('sh', ['-c', `git -C "${root}" archive ${PRIOR} schema lib/js/OCM lib/js/MNV | tar -x -C "${prior}"`]);
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));

  const dirs = fs.readdirSync(schemaRoot).filter((d) => fs.existsSync(path.join(schemaRoot, d, 'main.fbs'))).sort();
  const priorDirs = fs.readdirSync(path.join(prior, 'schema')).filter((d) => fs.existsSync(path.join(prior, 'schema', d, 'main.fbs'))).sort();
  assert.deepEqual(dirs, priorDirs, 'no standard added or removed');

  let unchanged = 0;
  for (const dir of dirs) {
    if (TOUCHED.includes(dir)) continue;
    assert.equal(
      fs.readFileSync(path.join(schemaRoot, dir, 'main.fbs'), 'utf8'),
      fs.readFileSync(path.join(prior, 'schema', dir, 'main.fbs'), 'utf8'),
      `$${dir} is byte-identical to ${PRIOR}`,
    );
    unchanged += 1;
  }

  const kinds = (model) => {
    const out = new Map();
    for (const [n, x] of model.tables) out.set(`T${n}`, x.fields.map(fieldSig));
    for (const [n, e] of model.enums) out.set(`E${n}`, [e.base, ...e.members.map((m) => `${m.name}=${m.value}`)]);
    return out;
  };

  const models = {};
  const versions = {};
  for (const code of TOUCHED) {
    const nowText = fs.readFileSync(path.join(schemaRoot, `${code}/main.fbs`), 'utf8');
    const wasText = fs.readFileSync(path.join(prior, `schema/${code}/main.fbs`), 'utf8');
    const nowVer = versionOf(nowText);
    const wasVer = versionOf(wasText);
    const [wMaj, wMin, wPat] = wasVer.split('.').map(Number);
    assert.equal(nowVer, `${wMaj}.${wMin}.${wPat + 1}`, `$${code} version bumped by one patch (${wasVer} -> ${nowVer})`);
    versions[code] = `${wasVer}->${nowVer}`;

    const nowModel = parseIdl(schemaRoot, code);
    const wasModel = parseIdl(path.join(prior, 'schema'), code);
    models[code] = nowModel;
    const nowKinds = kinds(nowModel);
    const wasKinds = kinds(wasModel);

    for (const [key, sig] of wasKinds) {
      assert.ok(nowKinds.has(key), `${code}: ${key} is kept`);
      const isTable = key.startsWith('T');
      const name = key.slice(1);
      const expectedAppend = isTable ? EXPECTED_APPENDED_FIELDS[code][name] : null;
      if (expectedAppend) {
        assert.deepEqual(nowKinds.get(key).slice(0, sig.length), sig, `${code}.${name}: prior entries untouched`);
        assert.deepEqual(nowKinds.get(key).slice(sig.length), expectedAppend, `${code}.${name}: exact append-only delta`);
        for (const f of nowModel.tables.get(name).fields.slice(sig.length)) {
          assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `${code}.${name}.${f.name}: UPPER_SNAKE_CASE`);
          assert.equal(LIBC_MACROS.has(f.name), false, `${code}.${name}.${f.name}: no libc macro collision`);
        }
      } else {
        assert.deepEqual(nowKinds.get(key), sig, `${code}: ${key} is unchanged`);
      }
    }
    assert.deepEqual([...nowModel.tables.keys()].filter((k) => !wasModel.tables.has(k)), [], `${code}: no new reachable tables`);
    assert.deepEqual([...nowModel.enums.keys()].filter((k) => !wasModel.enums.has(k)), [], `${code}: no new reachable enums`);
  }

  // ---- b. JS -> C++ -> Go -> JS byte-exact wire round trips + dropped-field controls.
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const O = await import(pathToFileURL(path.join(root, 'lib/js/OCM/main.js')));
  const M = await import(pathToFileURL(path.join(root, 'lib/js/MNV/main.js')));

  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'C++ flatbuffers headers present');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsocmsarmnv1369\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');

  const codecFor = (code, Mod) => ({
    encode: (o) => {
      const b = new fb.Builder(4096);
      Mod[code][`finish${code}Buffer`](b, o.pack(b));
      return Buffer.from(b.asUint8Array());
    },
    decode: (bytes) => Mod[code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(bytes))).unpack(),
  });

  const ocmCodec = codecFor('OCM', O);
  const mnvCodec = codecFor('MNV', M);

  const wire = (code, codec, messages, { populatedTables, tag = 'wire', cppDrop = null, goDrop = null }) => {
    const dir = path.join(tmp, `${tag}-${code}`);
    fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), codec.encode(o));

    let cppSource = cppCopySource({ model: models[code], root: code, include: `${code}/main_generated.h`, populated: populatedTables });
    let goSource = goCopySource({ model: models[code], root: code, pkg: code, populated: populatedTables });
    if (cppDrop) {
      assert.ok(cppSource.includes(cppDrop), `${code} C++ control matches ${cppDrop}`);
      cppSource = cppSource.replace(cppDrop, '');
    }
    if (goDrop) {
      assert.ok(goSource.includes(goDrop), `${code} Go control matches ${goDrop}`);
      goSource = goSource.replace(goDrop, '');
    }

    run('tar', ['-xzf', path.join(root, `dist/${code}/${code}.cpp.tar.gz`), '-C', path.join(dir, 'cpp')]);
    fs.writeFileSync(path.join(dir, 'copy.cpp'), cppSource);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);

    const goDir = path.join(tmp, `${tag}${code}`);
    run('cp', ['-R', path.join(root, `lib/go/${code}`), goDir]);
    run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goSource);
    fs.mkdirSync(path.join(tmp, `run${tag}${code}`));
    fs.writeFileSync(
      path.join(tmp, `run${tag}${code}/main.go`),
      `package main\nimport (\n "os"\n p "sdsocmsarmnv1369/${tag}${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`,
    );
    run('go', ['run', '-mod=mod', `./run${tag}${code}`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);

    const back = {};
    for (const [name, o] of messages) {
      const js = fs.readFileSync(file(name, 'js'));
      const first = codec.decode(js);
      assert.deepStrictEqual(first, o, `${code}/${name}: JS changed a field`);
      back[name] = { js, first, cpp: codec.decode(fs.readFileSync(file(name, 'cpp'))), go: codec.decode(fs.readFileSync(file(name, 'go'))) };
      if (!cppDrop && !goDrop) {
        for (const leg of ['cpp', 'go']) {
          assert.deepStrictEqual(back[name][leg], first, `${code}/${name}: ${leg} changed a field`);
          assert.equal(Buffer.compare(codec.encode(back[name][leg]), js), 0, `${code}/${name}: ${leg} re-encodes byte-identical to JS`);
        }
      }
    }
    return back;
  };

  // --- $OCM fixtures (ICEYE-X36-like X-band SAR derived inspection geometry + defaults)
  const EPOCH = '2026-12-21T00:00:00.000Z';
  const freqGhz = 9.65;
  const antLenM = 3.2;
  const antHeightM = 0.4;
  const incMinDeg = 15.0;
  const incMaxDeg = 35.0;
  const fullWavelengthM = 299792458.0 / (freqGhz * 1e9);
  const fullAzBeamDeg = (0.886 * fullWavelengthM / antLenM) * (180 / Math.PI);
  const fullElBeamDeg = (0.886 * fullWavelengthM / antHeightM) * (180 / Math.PI);
  const meanRadiusKm = 6948.137;
  const RE = 6378.137;
  const fullLookMeanMinDeg = Math.asin((RE / meanRadiusKm) * Math.sin(incMinDeg * Math.PI / 180)) * (180 / Math.PI);
  const fullLookMeanMaxDeg = Math.asin((RE / meanRadiusKm) * Math.sin(incMaxDeg * Math.PI / 180)) * (180 / Math.PI);
  // 10-significant-digit decimals round-trip exactly through flatc strict JSON (which prints %.12g).
  const round10 = (v) => Number(v.toPrecision(10));
  const wavelengthM = round10(fullWavelengthM);
  const azBeamDeg = round10(fullAzBeamDeg);
  const elBeamDeg = round10(fullElBeamDeg);
  const lookMeanMinDeg = round10(fullLookMeanMinDeg);
  const lookMeanMaxDeg = round10(fullLookMeanMaxDeg);
  const lookMinDeg = round10(lookMeanMinDeg - 0.12);
  const lookMaxDeg = round10(lookMeanMaxDeg + 0.15);

  const ocmPopulated = T(O.OCMT, {
    HEADER: T(O.HeaderT, { CCSDS_OCM_VERS: '3.0', CREATION_DATE: EPOCH, ORIGINATOR: 'analysis/rpo-history', MESSAGE_ID: 'ocm-sar-insp-1' }),
    METADATA: T(O.MetadataT, { OBJECT_NAME: 'COSMOS-2612', TIME_SYSTEM: 'UTC', START_TIME: EPOCH, NORAD_CAT_ID: 61001 }),
    CENTER_NAME: 'ICEYE-X36',
    STATE_STEP_SIZE: 60,
    RPO_INSPECTION: T(O.OCMInspectionGeometryT, {
      PHASE_ANGLE_DEG: [42.5, 43.1],
      TARGET_SUNLIT: [1.0, 1.0],
      CHASER_SUNLIT: [1.0, 1.0],
      LINE_OF_SIGHT: [true, true],
      TARGET_LIT_FROM_CHASER: [1.0, 1.0],
      SUN_FROM_LINE_OF_SIGHT_DEG: [137.5, 136.9],
      RANGE_KM: [12.4, 12.1],
      CHASER_OFF_NADIR_DEG: [21.3, 22.0],
      CHASER_CLOCK_DEG: [90.1, 89.8],
      IN_SAR_RIGHT: [true, true],
      IN_SAR_LEFT: [false, false],
      RADAR: T(O.OCMRadarInputsT, {
        SOURCE: 'ICEYE SAR Product Guide',
        FREQUENCY_GHZ: freqGhz,
        ANTENNA_LENGTH_M: antLenM,
        ANTENNA_HEIGHT_M: antHeightM,
        INCIDENCE_MIN_DEG: incMinDeg,
        INCIDENCE_MAX_DEG: incMaxDeg,
        WAVELENGTH_M: wavelengthM,
        AZIMUTH_BEAMWIDTH_DEG: azBeamDeg,
        ELEVATION_BEAMWIDTH_DEG: elBeamDeg,
      }),
      TARGET_MEAN_RADIUS_KM: meanRadiusKm,
      LOOK_ANGLE_MIN_DEG: lookMinDeg,
      LOOK_ANGLE_MAX_DEG: lookMaxDeg,
      LOOK_ANGLE_AT_MEAN_RADIUS_MIN_DEG: lookMeanMinDeg,
      LOOK_ANGLE_AT_MEAN_RADIUS_MAX_DEG: lookMeanMaxDeg,
    }),
  });

  const ocmFullPrecision = T(O.OCMT, {
    HEADER: T(O.HeaderT, { CCSDS_OCM_VERS: '3.0', CREATION_DATE: EPOCH, ORIGINATOR: 'analysis/rpo-history', MESSAGE_ID: 'ocm-sar-insp-fp64' }),
    METADATA: T(O.MetadataT, { OBJECT_NAME: 'COSMOS-2612', TIME_SYSTEM: 'UTC', START_TIME: EPOCH, NORAD_CAT_ID: 61001 }),
    CENTER_NAME: 'ICEYE-X36',
    RPO_INSPECTION: T(O.OCMInspectionGeometryT, {
      RADAR: T(O.OCMRadarInputsT, {
        SOURCE: 'ICEYE SAR Product Guide',
        FREQUENCY_GHZ: freqGhz,
        ANTENNA_LENGTH_M: antLenM,
        ANTENNA_HEIGHT_M: antHeightM,
        INCIDENCE_MIN_DEG: incMinDeg,
        INCIDENCE_MAX_DEG: incMaxDeg,
        WAVELENGTH_M: fullWavelengthM,
        AZIMUTH_BEAMWIDTH_DEG: fullAzBeamDeg,
        ELEVATION_BEAMWIDTH_DEG: fullElBeamDeg,
      }),
      TARGET_MEAN_RADIUS_KM: meanRadiusKm,
      LOOK_ANGLE_MIN_DEG: fullLookMeanMinDeg - 0.12,
      LOOK_ANGLE_MAX_DEG: fullLookMeanMaxDeg + 0.15,
      LOOK_ANGLE_AT_MEAN_RADIUS_MIN_DEG: fullLookMeanMinDeg,
      LOOK_ANGLE_AT_MEAN_RADIUS_MAX_DEG: fullLookMeanMaxDeg,
    }),
  });

  const ocmDefaults = T(O.OCMT, {
    HEADER: T(O.HeaderT, { CCSDS_OCM_VERS: '3.0', ORIGINATOR: 'SDN', MESSAGE_ID: 'ocm-sar-defaults' }),
    METADATA: T(O.MetadataT, { OBJECT_NAME: 'DEFAULTS', TIME_SYSTEM: 'UTC', START_TIME: EPOCH }),
    CENTER_NAME: 'TARGET',
    RPO_INSPECTION: T(O.OCMInspectionGeometryT, {
      RANGE_KM: [10.0],
      RADAR: T(O.OCMRadarInputsT, { SOURCE: 'inputs-only', FREQUENCY_GHZ: freqGhz }),
    }),
  });

  const ocmTables = ['OCM', 'Header', 'Metadata', 'OCMInspectionGeometry', 'OCMRadarInputs'];
  const ocmBack = wire('OCM', ocmCodec, [['sarPopulated', ocmPopulated], ['sarFullPrecision', ocmFullPrecision], ['sarDefaults', ocmDefaults]], { populatedTables: ocmTables });

  const fpInsp = ocmBack.sarFullPrecision.go.RPO_INSPECTION;
  assert.equal(fpInsp.RADAR.WAVELENGTH_M, fullWavelengthM);
  assert.equal(fpInsp.RADAR.AZIMUTH_BEAMWIDTH_DEG, fullAzBeamDeg);
  assert.equal(fpInsp.RADAR.ELEVATION_BEAMWIDTH_DEG, fullElBeamDeg);
  assert.equal(fpInsp.LOOK_ANGLE_AT_MEAN_RADIUS_MIN_DEG, fullLookMeanMinDeg);
  assert.equal(fpInsp.LOOK_ANGLE_AT_MEAN_RADIUS_MAX_DEG, fullLookMeanMaxDeg);

  const goInsp = ocmBack.sarPopulated.go.RPO_INSPECTION;
  assert.equal(goInsp.RADAR.WAVELENGTH_M, wavelengthM);
  assert.equal(goInsp.RADAR.AZIMUTH_BEAMWIDTH_DEG, azBeamDeg);
  assert.equal(goInsp.RADAR.ELEVATION_BEAMWIDTH_DEG, elBeamDeg);
  assert.equal(goInsp.TARGET_MEAN_RADIUS_KM, meanRadiusKm);
  assert.equal(goInsp.LOOK_ANGLE_MIN_DEG, lookMinDeg);
  assert.equal(goInsp.LOOK_ANGLE_MAX_DEG, lookMaxDeg);
  assert.equal(goInsp.LOOK_ANGLE_AT_MEAN_RADIUS_MIN_DEG, lookMeanMinDeg);
  assert.equal(goInsp.LOOK_ANGLE_AT_MEAN_RADIUS_MAX_DEG, lookMeanMaxDeg);

  const defInsp = ocmBack.sarDefaults.go.RPO_INSPECTION;
  for (const k of ['WAVELENGTH_M', 'AZIMUTH_BEAMWIDTH_DEG', 'ELEVATION_BEAMWIDTH_DEG']) {
    assert.ok(Number.isNaN(defInsp.RADAR[k]), `default OCMRadarInputs.${k} is NaN`);
  }
  for (const k of ['TARGET_MEAN_RADIUS_KM', 'LOOK_ANGLE_MIN_DEG', 'LOOK_ANGLE_MAX_DEG', 'LOOK_ANGLE_AT_MEAN_RADIUS_MIN_DEG', 'LOOK_ANGLE_AT_MEAN_RADIUS_MAX_DEG']) {
    assert.ok(Number.isNaN(defInsp[k]), `default OCMInspectionGeometry.${k} is NaN`);
  }

  // OCM C++ & Go dropped-field controls
  const ocmCppDropRadar = wire('OCM', ocmCodec, [['sarPopulated', ocmPopulated]], {
    populatedTables: ocmTables,
    tag: 'ctrlcpp1',
    cppDrop: 'x.add_WAVELENGTH_M(s->WAVELENGTH_M());',
  });
  assert.ok(Number.isNaN(ocmCppDropRadar.sarPopulated.cpp.RPO_INSPECTION.RADAR.WAVELENGTH_M), 'C++ dropped WAVELENGTH_M caught');

  const ocmGoDropGeom = wire('OCM', ocmCodec, [['sarPopulated', ocmPopulated]], {
    populatedTables: ocmTables,
    tag: 'ctrlgo1',
    goDrop: 'OCMInspectionGeometryAddLOOK_ANGLE_AT_MEAN_RADIUS_MAX_DEG(b, s.LOOK_ANGLE_AT_MEAN_RADIUS_MAX_DEG())',
  });
  assert.ok(Number.isNaN(ocmGoDropGeom.sarPopulated.go.RPO_INSPECTION.LOOK_ANGLE_AT_MEAN_RADIUS_MAX_DEG), 'Go dropped LOOK_ANGLE_AT_MEAN_RADIUS_MAX_DEG caught');

  // --- $MNV fixtures (Gates' four 1-sigma burn execution error terms + defaults)
  const mnvGates = T(M.MNVT, {
    ID: 'mnv-gates-1',
    SAT_NO: 25544,
    ORIG_OBJECT_ID: '1998-067A',
    ON_ORBIT: 'ISS',
    STATUS: M.maneuverStatus.PLANNED,
    CHARACTERIZATION: M.maneuverCharacterization.ORBIT_RAISING,
    EVENT_START_TIME: EPOCH,
    EVENT_END_TIME: '2026-12-21T00:01:00.000Z',
    TOTAL_BURN_TIME: 60.0,
    DELTA_VEL: 0.0015,
    DELTA_VEL_U: 0.0,
    DELTA_VEL_V: 0.0015,
    DELTA_VEL_W: 0.0,
    EXECUTION_SIGMA_MAGNITUDE_FIXED: 1e-5,
    EXECUTION_SIGMA_MAGNITUDE_PROPORTIONAL: 0.01,
    EXECUTION_SIGMA_POINTING_FIXED: 5e-6,
    EXECUTION_SIGMA_POINTING_PROPORTIONAL: 0.005,
  });

  const mnvDefaults = T(M.MNVT, {
    ID: 'mnv-defaults-1',
    SAT_NO: 25544,
    STATUS: M.maneuverStatus.DETECTED,
    EVENT_START_TIME: EPOCH,
    DELTA_VEL: 0.002,
  });

  const mnvTables = ['MNV'];
  const mnvBack = wire('MNV', mnvCodec, [['gates', mnvGates], ['defaults', mnvDefaults]], { populatedTables: mnvTables });
  assert.equal(mnvBack.gates.go.EXECUTION_SIGMA_MAGNITUDE_FIXED, 1e-5);
  assert.equal(mnvBack.gates.go.EXECUTION_SIGMA_MAGNITUDE_PROPORTIONAL, 0.01);
  assert.equal(mnvBack.gates.go.EXECUTION_SIGMA_POINTING_FIXED, 5e-6);
  assert.equal(mnvBack.gates.go.EXECUTION_SIGMA_POINTING_PROPORTIONAL, 0.005);
  for (const k of ['EXECUTION_SIGMA_MAGNITUDE_FIXED', 'EXECUTION_SIGMA_MAGNITUDE_PROPORTIONAL', 'EXECUTION_SIGMA_POINTING_FIXED', 'EXECUTION_SIGMA_POINTING_PROPORTIONAL']) {
    assert.ok(Number.isNaN(mnvBack.defaults.go[k]), `default MNV.${k} is NaN`);
  }

  // MNV C++ & Go dropped-field controls
  const mnvCppDrop = wire('MNV', mnvCodec, [['gates', mnvGates]], {
    populatedTables: mnvTables,
    tag: 'ctrlcpp2',
    cppDrop: 'x.add_EXECUTION_SIGMA_MAGNITUDE_FIXED(s->EXECUTION_SIGMA_MAGNITUDE_FIXED());',
  });
  assert.ok(Number.isNaN(mnvCppDrop.gates.cpp.EXECUTION_SIGMA_MAGNITUDE_FIXED), 'C++ dropped EXECUTION_SIGMA_MAGNITUDE_FIXED caught');

  const mnvGoDrop = wire('MNV', mnvCodec, [['gates', mnvGates]], {
    populatedTables: mnvTables,
    tag: 'ctrlgo2',
    goDrop: 'MNVAddEXECUTION_SIGMA_POINTING_PROPORTIONAL(b, s.EXECUTION_SIGMA_POINTING_PROPORTIONAL())',
  });
  assert.ok(Number.isNaN(mnvGoDrop.gates.go.EXECUTION_SIGMA_POINTING_PROPORTIONAL), 'Go dropped EXECUTION_SIGMA_POINTING_PROPORTIONAL caught');

  // ---- c. flatc strict JSON <-> binary round trips.
  const flatc = await FlatcRunner.init();
  const buildSchemaInput = (code) => {
    const files = {};
    const visit = (rel) => {
      if (files[rel]) return;
      const text = fs.readFileSync(path.join(root, rel.slice(1)), 'utf8');
      files[rel] = text;
      for (const m of text.matchAll(/^\s*include\s+"([^"]+)"\s*;/gm)) {
        visit(path.posix.normalize(path.posix.join(path.posix.dirname(rel), m[1])));
      }
    };
    const entry = `/schema/${code}/main.fbs`;
    visit(entry);
    return { entry, files };
  };

  let jsonKeysChecked = 0;
  const checkStrictJson = (code, codec, buf, verifyParsed) => {
    const schemaInput = buildSchemaInput(code);
    const sized = new Uint8Array(4 + buf.length);
    new DataView(sized.buffer).setUint32(0, buf.length, true);
    sized.set(buf, 4);
    const jsonText = flatc.generateJSON(schemaInput, { path: `/${code}.bin`, data: sized }, { strictJson: true });
    const parsedJson = JSON.parse(jsonText.replace(/:\s*[-+]?(nan|inf|infinity)\b/gi, ': null'));
    verifyParsed(parsedJson);
    const known = new Set([...models[code].tables.values()].flatMap((t) => t.fields.map((f) => f.name)));
    const walk = (v) => {
      if (Array.isArray(v)) return v.forEach(walk);
      if (v && typeof v === 'object') {
        for (const [k, x] of Object.entries(v)) {
          assert.ok(known.has(k) && k === k.toUpperCase(), `${code} JSON key ${k} matches IDL`);
          jsonKeysChecked += 1;
          walk(x);
        }
      }
    };
    walk(parsedJson);
    const roundBin = flatc.generateBinary(schemaInput, jsonText).subarray(4);
    assert.deepStrictEqual(plain(codec.decode(roundBin)), plain(codec.decode(buf)), `${code} strict JSON -> binary round-trips`);
  };

  checkStrictJson('OCM', ocmCodec, ocmBack.sarPopulated.js, (j) => {
    assert.ok(Math.abs(j.RPO_INSPECTION.RADAR.WAVELENGTH_M - wavelengthM) < 1e-12);
    assert.ok(Math.abs(j.RPO_INSPECTION.RADAR.AZIMUTH_BEAMWIDTH_DEG - azBeamDeg) < 1e-12);
    assert.ok(Math.abs(j.RPO_INSPECTION.RADAR.ELEVATION_BEAMWIDTH_DEG - elBeamDeg) < 1e-12);
    assert.equal(j.RPO_INSPECTION.TARGET_MEAN_RADIUS_KM, meanRadiusKm);
    assert.ok(Math.abs(j.RPO_INSPECTION.LOOK_ANGLE_MIN_DEG - lookMinDeg) < 1e-12);
    assert.ok(Math.abs(j.RPO_INSPECTION.LOOK_ANGLE_MAX_DEG - lookMaxDeg) < 1e-12);
    assert.ok(Math.abs(j.RPO_INSPECTION.LOOK_ANGLE_AT_MEAN_RADIUS_MIN_DEG - lookMeanMinDeg) < 1e-12);
    assert.ok(Math.abs(j.RPO_INSPECTION.LOOK_ANGLE_AT_MEAN_RADIUS_MAX_DEG - lookMeanMaxDeg) < 1e-12);
  });

  checkStrictJson('MNV', mnvCodec, mnvBack.gates.js, (j) => {
    assert.equal(j.EXECUTION_SIGMA_MAGNITUDE_FIXED, 1e-5);
    assert.equal(j.EXECUTION_SIGMA_MAGNITUDE_PROPORTIONAL, 0.01);
    assert.equal(j.EXECUTION_SIGMA_POINTING_FIXED, 5e-6);
    assert.equal(j.EXECUTION_SIGMA_POINTING_PROPORTIONAL, 0.005);
  });

  // ---- d. Cross-release compatibility against v1.368.0 JS bindings.
  const assertOldSubsetEqual = (oldVal, newVal, label) => {
    if (Array.isArray(oldVal)) {
      assert.equal(oldVal.length, newVal.length, `${label}.length`);
      oldVal.forEach((v, i) => assertOldSubsetEqual(v, newVal[i], `${label}[${i}]`));
      return;
    }
    if (oldVal && typeof oldVal === 'object') {
      for (const k of Object.keys(oldVal)) assertOldSubsetEqual(oldVal[k], newVal[k], `${label}.${k}`);
      return;
    }
    assert.deepStrictEqual(oldVal, newVal, label);
  };

  const OldO = await import(pathToFileURL(path.join(prior, 'lib/js/OCM/main.js')));
  const oldOcmCodec = codecFor('OCM', OldO);
  const oldOcmRead = oldOcmCodec.decode(ocmBack.sarPopulated.js);
  assertOldSubsetEqual(plain(oldOcmRead), plain(ocmCodec.decode(ocmBack.sarPopulated.js)), `${PRIOR} reads new $OCM unchanged on prior fields`);
  const newReadsOldOcm = ocmCodec.decode(oldOcmCodec.encode(oldOcmRead));
  for (const k of ['WAVELENGTH_M', 'AZIMUTH_BEAMWIDTH_DEG', 'ELEVATION_BEAMWIDTH_DEG']) {
    assert.ok(Number.isNaN(newReadsOldOcm.RPO_INSPECTION.RADAR[k]), `new $OCM reads ${PRIOR} OCMRadarInputs.${k} as NaN`);
  }
  for (const k of ['TARGET_MEAN_RADIUS_KM', 'LOOK_ANGLE_MIN_DEG', 'LOOK_ANGLE_MAX_DEG', 'LOOK_ANGLE_AT_MEAN_RADIUS_MIN_DEG', 'LOOK_ANGLE_AT_MEAN_RADIUS_MAX_DEG']) {
    assert.ok(Number.isNaN(newReadsOldOcm.RPO_INSPECTION[k]), `new $OCM reads ${PRIOR} OCMInspectionGeometry.${k} as NaN`);
  }

  const OldM = await import(pathToFileURL(path.join(prior, 'lib/js/MNV/main.js')));
  const oldMnvCodec = codecFor('MNV', OldM);
  const oldMnvRead = oldMnvCodec.decode(mnvBack.gates.js);
  assertOldSubsetEqual(plain(oldMnvRead), plain(mnvCodec.decode(mnvBack.gates.js)), `${PRIOR} reads new $MNV unchanged on prior fields`);
  const newReadsOldMnv = mnvCodec.decode(oldMnvCodec.encode(oldMnvRead));
  for (const k of ['EXECUTION_SIGMA_MAGNITUDE_FIXED', 'EXECUTION_SIGMA_MAGNITUDE_PROPORTIONAL', 'EXECUTION_SIGMA_POINTING_FIXED', 'EXECUTION_SIGMA_POINTING_PROPORTIONAL']) {
    assert.ok(Number.isNaN(newReadsOldMnv[k]), `new $MNV reads ${PRIOR} MNV.${k} as NaN`);
  }

  // ---- e. lib/fbjson and lib/json completeness.
  for (const [code, checks] of [
    ['OCM', [
      ['OCMRadarInputs', ['WAVELENGTH_M', 'AZIMUTH_BEAMWIDTH_DEG', 'ELEVATION_BEAMWIDTH_DEG']],
      ['OCMInspectionGeometry', ['TARGET_MEAN_RADIUS_KM', 'LOOK_ANGLE_MIN_DEG', 'LOOK_ANGLE_MAX_DEG', 'LOOK_ANGLE_AT_MEAN_RADIUS_MIN_DEG', 'LOOK_ANGLE_AT_MEAN_RADIUS_MAX_DEG']],
    ]],
    ['MNV', [
      ['MNV', ['EXECUTION_SIGMA_MAGNITUDE_FIXED', 'EXECUTION_SIGMA_MAGNITUDE_PROPORTIONAL', 'EXECUTION_SIGMA_POINTING_FIXED', 'EXECUTION_SIGMA_POINTING_PROPORTIONAL']],
    ]],
  ]) {
    const fbjson = JSON.parse(fs.readFileSync(path.join(root, `lib/fbjson/${code}/main.fb.schema.json`), 'utf8'));
    const jsonSchema = JSON.parse(fs.readFileSync(path.join(root, `lib/json/${code}/main.schema.json`), 'utf8'));
    assert.equal(fbjson['x-flatbuffer-root-type'], code);
    for (const [label, doc] of [['fbjson', fbjson], ['json', jsonSchema]]) {
      const defs = doc.definitions || doc.$defs || {};
      for (const [table, fields] of checks) {
        for (const f of fields) {
          assert.ok(defs[table]?.properties?.[f], `${label} ${code}.${table}.${f}`);
        }
      }
    }
  }

  console.log(
    `PASS: $OCM ${versions.OCM}, $MNV ${versions.MNV}; ${unchanged} other standards byte-identical to ${PRIOR}; `
    + 'all 12 additive double=nan fields (OCMRadarInputs x3, OCMInspectionGeometry x5, MNV x4) byte-equal JS -> C++ -> Go -> JS; '
    + `C++ & Go dropped-field controls caught; ${jsonKeysChecked} strict JSON keys verified; `
    + `cross-release compat with ${PRIOR}, lib/fbjson & lib/json verified.`,
  );
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
