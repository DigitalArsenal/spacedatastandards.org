#!/usr/bin/env node
// One E2E for additive STK HPOP settings on $OCM in v1.366.0 (DigitalArsenal/spacedatanetwork-stack#3446):
//   - enum ocmAtmosphereRotation : ubyte (UNSPECIFIED=0, NON_ROTATING=1, COROTATING=2)
//   - enum ocmHorizontalWindModel : ubyte (UNSPECIFIED=0, NONE=1, HWM14_QUIET=2, HWM14_TOTAL=3)
//   - Perturbations appends HARRIS_PRIESTER_EXPONENT: double = nan,
//     DRAG_COROTATING_ATMOSPHERE: ocmAtmosphereRotation = UNSPECIFIED,
//     HORIZONTAL_WIND_MODEL: ocmHorizontalWindModel = UNSPECIFIED
//   - OCMIntegrator appends ALGORITHM: pcfIntegratorAlgorithm = UNSPECIFIED
//
// Proves:
//   a. IDL & ordinal guards against v1.365.0: all 351 untouched standards byte-identical, $REC frozen union
//      and wide ordinals untouched, exact fields and enums appended last on $OCM, $OCM version bumped by
//      one patch (2.1.12 -> 2.1.13), UPPER_SNAKE_CASE, no MIN/MAX, no libc macros, no enum/field shadows;
//   b. JS -> C++ -> Go -> JS byte-exact wire round trips across STK HPOP $OCM records (Harris-Priester polar
//      with RK78 + COROTATING + HWM14_TOTAL, NRLMSISE-00 with DOPRI853 + NON_ROTATING + HWM14_QUIET,
//      Gauss-Jackson-8 with NONE wind and unset NaN exponent, bare defaults record, and fully populated
//      OCM), plus C++ and Go dropped-field controls for every new field;
//   c. flatc strict JSON <-> binary round trips verifying exact UPPER_SNAKE_CASE IDL keys;
//   d. cross-release compatibility: v1.365.0 JS bindings read v1.366.0 $OCM records unchanged on all prior
//      fields, and v1.366.0 bindings read v1.365.0 $OCM records with safe defaults;
//   e. fbjson defines every new enum and appended field.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { FlatcRunner } from 'flatc-wasm';
import { allArms, closure, cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const PRIOR = 'v1.365.0';
const TOUCHED = ['OCM'];
const LIBC_MACROS = new Set(['DOMAIN', 'TIME_UTC', 'BYTE_ORDER', 'MIN', 'MAX', 'BIG_ENDIAN', 'LITTLE_ENDIAN']);
const camel = (s) => s.toLowerCase().replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
const versionOf = (text) => text.match(/^\/\/ Version: (\S+)$/m)[1];
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}`;

const EXPECTED_APPENDED_FIELDS = {
  Perturbations: [
    'HARRIS_PRIESTER_EXPONENT:double=nan',
    'DRAG_COROTATING_ATMOSPHERE:ocmAtmosphereRotation=UNSPECIFIED',
    'HORIZONTAL_WIND_MODEL:ocmHorizontalWindModel=UNSPECIFIED',
  ],
  OCMIntegrator: [
    'ALGORITHM:pcfIntegratorAlgorithm=UNSPECIFIED',
  ],
};

const EXPECTED_NEW_ENUMS = {
  ocmAtmosphereRotation: [
    ['UNSPECIFIED', 0],
    ['NON_ROTATING', 1],
    ['COROTATING', 2],
  ],
  ocmHorizontalWindModel: [
    ['UNSPECIFIED', 0],
    ['NONE', 1],
    ['HWM14_QUIET', 2],
    ['HWM14_TOTAL', 3],
  ],
};

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-ocm-hpop-settings-e2e-'));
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
  // ---- a. IDL & ordinal guards against v1.365.0.
  run(process.execPath, [path.join(root, 'scripts/checkReservedEnumNames.mjs')], root);
  run(process.execPath, [path.join(root, 'scripts/checkRecordTypeOrdinals.mjs')], root);
  run(process.execPath, [path.join(root, 'scripts/check-epm-published-profile.mjs'), '--self'], root);

  const prior = path.join(tmp, 'prior');
  fs.mkdirSync(prior);
  run('sh', ['-c', `git -C "${root}" archive ${PRIOR} schema lib/js/OCM | tar -x -C "${prior}"`]);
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

  const nowText = fs.readFileSync(path.join(schemaRoot, 'OCM/main.fbs'), 'utf8');
  const wasText = fs.readFileSync(path.join(prior, 'schema/OCM/main.fbs'), 'utf8');
  const nowVer = versionOf(nowText);
  const wasVer = versionOf(wasText);
  const [wMaj, wMin, wPat] = wasVer.split('.').map(Number);
  assert.equal(nowVer, `${wMaj}.${wMin}.${wPat + 1}`, `$OCM version bumped by one patch (${wasVer} -> ${nowVer})`);

  const nowModel = parseIdl(schemaRoot, 'OCM');
  const wasModel = parseIdl(path.join(prior, 'schema'), 'OCM');
  const kinds = (model) => {
    const out = new Map();
    for (const [n, x] of model.tables) out.set(`T${n}`, x.fields.map(fieldSig));
    for (const [n, e] of model.enums) out.set(`E${n}`, [e.base, ...e.members.map((m) => `${m.name}=${m.value}`)]);
    return out;
  };
  const nowKinds = kinds(nowModel);
  const wasKinds = kinds(wasModel);

  for (const [key, sig] of wasKinds) {
    assert.ok(nowKinds.has(key), `OCM: ${key} is kept`);
    const tname = key.startsWith('T') ? key.slice(1) : null;
    const expectedAppend = tname && EXPECTED_APPENDED_FIELDS[tname];
    if (expectedAppend) {
      assert.deepEqual(nowKinds.get(key).slice(0, sig.length), sig, `OCM.${tname}: prior fields untouched`);
      assert.deepEqual(nowKinds.get(key).slice(sig.length), expectedAppend, `OCM.${tname}: exact additive fields appended last`);
    } else {
      assert.deepEqual(nowKinds.get(key), sig, `OCM: ${key} is unchanged`);
    }
  }

  const newTables = [...nowModel.tables.keys()].filter((k) => !wasModel.tables.has(k)).sort();
  const newEnums = [...nowModel.enums.keys()].filter((k) => !wasModel.enums.has(k)).sort();
  assert.deepEqual(newTables, [], 'OCM: no new tables');
  assert.deepEqual(newEnums, Object.keys(EXPECTED_NEW_ENUMS).sort(), 'OCM: exact new enums');

  for (const [ename, expectedMembers] of Object.entries(EXPECTED_NEW_ENUMS)) {
    const e = nowModel.enums.get(ename);
    assert.equal(e.base, 'ubyte', `${ename}: ubyte base`);
    assert.deepEqual(e.members.map((m) => [m.name, m.value]), expectedMembers, `${ename}: exact ordinals`);
    for (const m of e.members) {
      assert.equal(LIBC_MACROS.has(m.name.toUpperCase()), false, `${ename}.${m.name}: no MIN/MAX/libc collision`);
    }
  }

  for (const [tname, table] of nowModel.tables) {
    const priorLen = wasModel.tables.get(tname)?.fields.length ?? 0;
    for (const f of table.fields.slice(priorLen)) {
      assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `OCM.${tname}.${f.name}: UPPER_SNAKE_CASE`);
      assert.equal(LIBC_MACROS.has(f.name), false, `OCM.${tname}.${f.name}: no libc macro collision`);
      if (nowModel.enums.has(f.elem)) {
        assert.notEqual(camel(f.name).toLowerCase(), f.elem.toLowerCase(), `OCM.${tname}.${f.name}: no enum/field shadow`);
      }
    }
  }

  // ---- b. JS -> C++ -> Go -> JS byte-exact wire round trips.
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const O = await import(pathToFileURL(path.join(root, 'lib/js/OCM/main.js')));

  for (const [ename, expectedMembers] of Object.entries(EXPECTED_NEW_ENUMS)) {
    for (const [mname, val] of expectedMembers) {
      assert.equal(O[ename][mname], val, `JS ${ename}.${mname} === ${val}`);
    }
  }

  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsocmhpop1366\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');

  const encode = (o, Mod = O) => {
    const b = new fb.Builder(4096);
    Mod.OCM.finishOCMBuffer(b, o.pack(b));
    return Buffer.from(b.asUint8Array());
  };
  const decode = (bytes, Mod = O) => Mod.OCM.getRootAsOCM(new fb.ByteBuffer(new Uint8Array(bytes))).unpack();

  const copyTables = [...new Set(['OCM', ...closure(nowModel, 'OCM', { arms: allArms })])];
  const wire = (messages, { tag = 'wire', cppDrop = null, goDrop = null } = {}) => {
    const dir = path.join(tmp, tag);
    fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(o));

    let cppSource = cppCopySource({ model: nowModel, root: 'OCM', include: 'OCM/main_generated.h', populated: copyTables });
    let goSource = goCopySource({ model: nowModel, root: 'OCM', pkg: 'OCM', populated: copyTables });
    if (cppDrop) {
      assert.ok(cppSource.includes(cppDrop), `C++ control matches ${cppDrop}`);
      cppSource = cppSource.replace(cppDrop, '');
    }
    if (goDrop) {
      assert.ok(goSource.includes(goDrop), `Go control matches ${goDrop}`);
      goSource = goSource.replace(goDrop, '');
    }

    run('tar', ['-xzf', path.join(root, 'dist/OCM/OCM.cpp.tar.gz'), '-C', path.join(dir, 'cpp')]);
    fs.writeFileSync(path.join(dir, 'copy.cpp'), cppSource);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);

    const goDir = path.join(tmp, `${tag}OCM`);
    run('cp', ['-R', path.join(root, 'lib/go/OCM'), goDir]);
    run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goSource);
    fs.mkdirSync(path.join(tmp, `run${tag}`));
    fs.writeFileSync(
      path.join(tmp, `run${tag}/main.go`),
      `package main\nimport (\n "os"\n p "sdsocmhpop1366/${tag}OCM"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`,
    );
    run('go', ['run', '-mod=mod', `./run${tag}`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);

    const back = {};
    for (const [name, o] of messages) {
      const js = fs.readFileSync(file(name, 'js'));
      const first = decode(js);
      assert.deepStrictEqual(first, o, `OCM/${name}: JS changed a field`);
      back[name] = { js, first, cpp: decode(fs.readFileSync(file(name, 'cpp'))), go: decode(fs.readFileSync(file(name, 'go'))) };
      if (!cppDrop && !goDrop) {
        for (const leg of ['cpp', 'go']) {
          assert.deepStrictEqual(back[name][leg], first, `OCM/${name}: ${leg} changed a field`);
          assert.equal(Buffer.compare(encode(back[name][leg]), js), 0, `OCM/${name}: ${leg} re-encodes byte-identical to JS`);
        }
      }
    }
    return back;
  };

  const EPOCH = '2026-12-21T00:00:00.000Z';
  const hpopHarrisPriesterPolar = T(O.OCMT, {
    HEADER: T(O.HeaderT, { CCSDS_OCM_VERS: '3.0', CREATION_DATE: EPOCH, ORIGINATOR: 'STK-HPOP', MESSAGE_ID: 'hpop-hp-polar' }),
    METADATA: T(O.MetadataT, { OBJECT_NAME: 'POLAR-HPOP', TIME_SYSTEM: 'UTC', EPOCH_TZERO: EPOCH, START_TIME: EPOCH, NORAD_CAT_ID: 99001 }),
    CENTER_NAME: 'EARTH',
    TRAJ_TYPE: O.trajectoryType.CARTESIAN_PV,
    STATE_VECTOR_SIZE: 6,
    STATE_DATA: [6878.137, 0, 0, 0, 0.25, 7.6126],
    PHYSICAL_PROPERTIES: T(O.PhysicalPropertiesT, { WET_MASS: 420, DRAG_CONST_AREA: 3.5, DRAG_COEFF_NOM: 2.2, SRP_CONST_AREA: 3.5, SOLAR_RAD_COEFF: 1.3 }),
    PERTURBATIONS: T(O.PerturbationsT, {
      ATMOSPHERIC_MODEL: T(O.ATMT, { MODEL: O.AtmosphericModelFamily.HP, YEAR: 1962 }),
      GRAVITY_MODEL: 'EGM2008',
      GRAVITY_DEGREE: 21,
      GRAVITY_ORDER: 21,
      N_BODY_PERTURBATIONS: ['SUN', 'MOON'],
      SOLID_TIDES_MODEL: 'IERS 2010',
      SOLAR_RAD_PRESSURE: 'CANNONBALL',
      RELATIVITY: 'IERS 2010',
      ATMOSPHERIC_DRAG: 'HARRIS_PRIESTER',
      FIXED_F10P7: 150,
      FIXED_F10P7_MEAN: 150,
      FIXED_GEOMAG_AP: 15,
      HARRIS_PRIESTER_EXPONENT: 6,
      DRAG_COROTATING_ATMOSPHERE: O.ocmAtmosphereRotation.COROTATING,
      HORIZONTAL_WIND_MODEL: O.ocmHorizontalWindModel.HWM14_TOTAL,
    }),
    INTEGRATOR: T(O.OCMIntegratorT, {
      MODE: O.ocmIntegratorMode.UNSPECIFIED,
      COORDINATE_SYSTEM: O.ocmIntegrationFrame.J2000,
      STEP_MODE: O.ocmStepMode.TIME,
      FIXED_STEP: false,
      STEP_SIZE_SELECTION: O.ocmStepSelection.AUTO,
      INITIAL_STEP_SECONDS: 60,
      ERROR_CONTROL: 1e-6,
      ALGORITHM: O.pcfIntegratorAlgorithm.RK78,
    }),
  });

  const hpopNrlmsiseQuiet = T(O.OCMT, {
    HEADER: T(O.HeaderT, { CCSDS_OCM_VERS: '3.0', CREATION_DATE: EPOCH, ORIGINATOR: 'STK-HPOP', MESSAGE_ID: 'hpop-msis-quiet' }),
    METADATA: T(O.MetadataT, { OBJECT_NAME: 'EQ-HPOP', TIME_SYSTEM: 'UTC', EPOCH_TZERO: EPOCH, START_TIME: EPOCH, NORAD_CAT_ID: 99002 }),
    CENTER_NAME: 'EARTH',
    TRAJ_TYPE: O.trajectoryType.CARTESIAN_PV,
    STATE_VECTOR_SIZE: 6,
    STATE_DATA: [6778.137, 0, 0, 0, 7.6686, 0],
    PERTURBATIONS: T(O.PerturbationsT, {
      ATMOSPHERIC_MODEL: T(O.ATMT, { MODEL: O.AtmosphericModelFamily.NRLMSIS00E, YEAR: 2000 }),
      GRAVITY_MODEL: 'EGM96',
      GRAVITY_DEGREE: 12,
      GRAVITY_ORDER: 12,
      ATMOSPHERIC_DRAG: 'NRLMSISE00',
      HARRIS_PRIESTER_EXPONENT: 2,
      DRAG_COROTATING_ATMOSPHERE: O.ocmAtmosphereRotation.NON_ROTATING,
      HORIZONTAL_WIND_MODEL: O.ocmHorizontalWindModel.HWM14_QUIET,
    }),
    INTEGRATOR: T(O.OCMIntegratorT, {
      INITIAL_STEP_SECONDS: 30,
      ERROR_CONTROL: 1e-5,
      ALGORITHM: O.pcfIntegratorAlgorithm.DOPRI853,
    }),
  });

  const hpopGaussJacksonNoWind = T(O.OCMT, {
    HEADER: T(O.HeaderT, { CCSDS_OCM_VERS: '3.0', CREATION_DATE: EPOCH, ORIGINATOR: 'STK-HPOP', MESSAGE_ID: 'hpop-gj8-nowind' }),
    METADATA: T(O.MetadataT, { OBJECT_NAME: 'GJ8-HPOP', TIME_SYSTEM: 'UTC', EPOCH_TZERO: EPOCH, START_TIME: EPOCH, NORAD_CAT_ID: 99003 }),
    CENTER_NAME: 'EARTH',
    TRAJ_TYPE: O.trajectoryType.CARTESIAN_PV,
    STATE_VECTOR_SIZE: 6,
    STATE_DATA: [7000, 0, 0, 0, 5.4, 5.4],
    PERTURBATIONS: T(O.PerturbationsT, {
      GRAVITY_MODEL: 'EGM2008',
      GRAVITY_DEGREE: 8,
      GRAVITY_ORDER: 8,
      DRAG_COROTATING_ATMOSPHERE: O.ocmAtmosphereRotation.COROTATING,
      HORIZONTAL_WIND_MODEL: O.ocmHorizontalWindModel.NONE,
    }),
    INTEGRATOR: T(O.OCMIntegratorT, {
      FIXED_STEP: true,
      INITIAL_STEP_SECONDS: 20,
      ALGORITHM: O.pcfIntegratorAlgorithm.GAUSS_JACKSON_8,
    }),
  });

  const bareDefaults = T(O.OCMT, {
    HEADER: T(O.HeaderT, { CCSDS_OCM_VERS: '3.0', ORIGINATOR: 'SDN', MESSAGE_ID: 'ocm-defaults' }),
    METADATA: T(O.MetadataT, { OBJECT_NAME: 'DEFAULTS', TIME_SYSTEM: 'UTC', START_TIME: EPOCH }),
    CENTER_NAME: 'EARTH',
    PERTURBATIONS: T(O.PerturbationsT, { GRAVITY_MODEL: 'EGM96' }),
    INTEGRATOR: T(O.OCMIntegratorT, { INITIAL_STEP_SECONDS: 60 }),
  });

  const visited = new Set();
  const populated = populate(nowModel, O, 'OCM', visited);
  assert.deepEqual([...visited].sort(), [...closure(nowModel, 'OCM')].sort(), 'every reachable OCM table populated');

  const back = wire([
    ['polarHp', hpopHarrisPriesterPolar],
    ['quietMsis', hpopNrlmsiseQuiet],
    ['gj8NoWind', hpopGaussJacksonNoWind],
    ['bareDefaults', bareDefaults],
    ['populated', populated],
  ]);

  assert.deepEqual(
    [
      back.polarHp.go.INTEGRATOR.ALGORITHM,
      back.polarHp.go.PERTURBATIONS.HARRIS_PRIESTER_EXPONENT,
      back.polarHp.go.PERTURBATIONS.DRAG_COROTATING_ATMOSPHERE,
      back.polarHp.go.PERTURBATIONS.HORIZONTAL_WIND_MODEL,
    ],
    [
      O.pcfIntegratorAlgorithm.RK78,
      6,
      O.ocmAtmosphereRotation.COROTATING,
      O.ocmHorizontalWindModel.HWM14_TOTAL,
    ],
    'polar HPOP fields preserved after Go leg',
  );
  assert.deepEqual(
    [
      back.quietMsis.go.INTEGRATOR.ALGORITHM,
      back.quietMsis.go.PERTURBATIONS.HARRIS_PRIESTER_EXPONENT,
      back.quietMsis.go.PERTURBATIONS.DRAG_COROTATING_ATMOSPHERE,
      back.quietMsis.go.PERTURBATIONS.HORIZONTAL_WIND_MODEL,
    ],
    [
      O.pcfIntegratorAlgorithm.DOPRI853,
      2,
      O.ocmAtmosphereRotation.NON_ROTATING,
      O.ocmHorizontalWindModel.HWM14_QUIET,
    ],
    'NRLMSISE-00 quiet-wind non-rotating fields preserved after Go leg',
  );
  assert.equal(back.gj8NoWind.go.INTEGRATOR.ALGORITHM, O.pcfIntegratorAlgorithm.GAUSS_JACKSON_8);
  assert.ok(Number.isNaN(back.gj8NoWind.go.PERTURBATIONS.HARRIS_PRIESTER_EXPONENT), 'unset HARRIS_PRIESTER_EXPONENT reads NaN');
  assert.equal(back.gj8NoWind.go.PERTURBATIONS.HORIZONTAL_WIND_MODEL, O.ocmHorizontalWindModel.NONE);

  const bareRoot = O.OCM.getRootAsOCM(new fb.ByteBuffer(new Uint8Array(back.bareDefaults.js)));
  assert.equal(bareRoot.INTEGRATOR().ALGORITHM(), O.pcfIntegratorAlgorithm.UNSPECIFIED);
  assert.ok(Number.isNaN(bareRoot.PERTURBATIONS().HARRIS_PRIESTER_EXPONENT()));
  assert.equal(bareRoot.PERTURBATIONS().DRAG_COROTATING_ATMOSPHERE(), O.ocmAtmosphereRotation.UNSPECIFIED);
  assert.equal(bareRoot.PERTURBATIONS().HORIZONTAL_WIND_MODEL(), O.ocmHorizontalWindModel.UNSPECIFIED);

  // C++ and Go dropped-field controls for every new field.
  const controls = [
    {
      name: 'algorithm',
      cppDrop: 'x.add_ALGORITHM(s->ALGORITHM());',
      goDrop: 'OCMIntegratorAddALGORITHM(b, s.ALGORITHM())',
      read: (r) => r.INTEGRATOR.ALGORITHM,
      unsetVal: O.pcfIntegratorAlgorithm.UNSPECIFIED,
    },
    {
      name: 'hpExp',
      cppDrop: 'x.add_HARRIS_PRIESTER_EXPONENT(s->HARRIS_PRIESTER_EXPONENT());',
      goDrop: 'PerturbationsAddHARRIS_PRIESTER_EXPONENT(b, s.HARRIS_PRIESTER_EXPONENT())',
      read: (r) => r.PERTURBATIONS.HARRIS_PRIESTER_EXPONENT,
      isUnset: (v) => Number.isNaN(v),
    },
    {
      name: 'corot',
      cppDrop: 'x.add_DRAG_COROTATING_ATMOSPHERE(s->DRAG_COROTATING_ATMOSPHERE());',
      goDrop: 'PerturbationsAddDRAG_COROTATING_ATMOSPHERE(b, s.DRAG_COROTATING_ATMOSPHERE())',
      read: (r) => r.PERTURBATIONS.DRAG_COROTATING_ATMOSPHERE,
      unsetVal: O.ocmAtmosphereRotation.UNSPECIFIED,
    },
    {
      name: 'wind',
      cppDrop: 'x.add_HORIZONTAL_WIND_MODEL(s->HORIZONTAL_WIND_MODEL());',
      goDrop: 'PerturbationsAddHORIZONTAL_WIND_MODEL(b, s.HORIZONTAL_WIND_MODEL())',
      read: (r) => r.PERTURBATIONS.HORIZONTAL_WIND_MODEL,
      unsetVal: O.ocmHorizontalWindModel.UNSPECIFIED,
    },
  ];
  for (const c of controls) {
    const cppRes = wire([['polarHp', hpopHarrisPriesterPolar]], { tag: `ctrlcpp_${c.name}`, cppDrop: c.cppDrop });
    const goRes = wire([['polarHp', hpopHarrisPriesterPolar]], { tag: `ctrlgo_${c.name}`, goDrop: c.goDrop });
    if (c.isUnset) {
      assert.ok(c.isUnset(c.read(cppRes.polarHp.cpp)), `C++ drop ${c.name} resets to NaN`);
      assert.ok(c.isUnset(c.read(goRes.polarHp.go)), `Go drop ${c.name} resets to NaN`);
    } else {
      assert.equal(c.read(cppRes.polarHp.cpp), c.unsetVal, `C++ drop ${c.name} resets to UNSPECIFIED`);
      assert.equal(c.read(goRes.polarHp.go), c.unsetVal, `Go drop ${c.name} resets to UNSPECIFIED`);
    }
    assert.notDeepStrictEqual(cppRes.polarHp.cpp, cppRes.polarHp.first, `C++ drop ${c.name} caught`);
    assert.notDeepStrictEqual(goRes.polarHp.go, goRes.polarHp.first, `Go drop ${c.name} caught`);
  }

  // ---- c. flatc strict JSON <-> binary round trips.
  const flatc = await FlatcRunner.init();
  const buildSchemaInput = (code) => {
    const files = {};
    const visit = (c) => {
      if (files[`/schema/${c}/main.fbs`]) return;
      const text = fs.readFileSync(path.join(schemaRoot, c, 'main.fbs'), 'utf8');
      files[`/schema/${c}/main.fbs`] = text;
      for (const m of text.matchAll(/^include "\.\.\/(\w+)\/main\.fbs";$/gm)) visit(m[1]);
    };
    visit(code);
    return { entry: `/schema/${code}/main.fbs`, files };
  };
  const schemaInput = buildSchemaInput('OCM');
  const known = new Set([...nowModel.tables.values()].flatMap((t) => t.fields.map((f) => f.name)));
  let jsonKeysChecked = 0;
  for (const [label, buf] of [['polarHp', back.polarHp.js], ['quietMsis', back.quietMsis.js], ['gj8NoWind', back.gj8NoWind.js]]) {
    const sized = new Uint8Array(4 + buf.length);
    new DataView(sized.buffer).setUint32(0, buf.length, true);
    sized.set(buf, 4);
    const jsonText = flatc.generateJSON(schemaInput, { path: `/${label}.bin`, data: sized }, { strictJson: true });
    // Strip flatc-emitted bare `nan` tokens on NaN-default double fields so strict JSON parses cleanly.
    const cleanJsonText = jsonText.replace(/^\s*"\w+":\s*-?nan,?\r?\n/gm, '').replace(/,(\s*[}\]])/g, '$1');
    const parsed = JSON.parse(cleanJsonText);
    const walk = (v) => {
      if (Array.isArray(v)) return v.forEach(walk);
      if (v && typeof v === 'object') {
        for (const [k, x] of Object.entries(v)) {
          assert.ok(known.has(k) && k === k.toUpperCase(), `OCM JSON key ${k} matches IDL`);
          jsonKeysChecked += 1;
          walk(x);
        }
      }
    };
    walk(parsed);
    if (label === 'polarHp') {
      assert.equal(parsed.INTEGRATOR.ALGORITHM, 'RK78');
      assert.equal(parsed.PERTURBATIONS.HARRIS_PRIESTER_EXPONENT, 6);
      assert.equal(parsed.PERTURBATIONS.DRAG_COROTATING_ATMOSPHERE, 'COROTATING');
      assert.equal(parsed.PERTURBATIONS.HORIZONTAL_WIND_MODEL, 'HWM14_TOTAL');
    }
    const roundBin = flatc.generateBinary(schemaInput, cleanJsonText).subarray(4);
    assert.deepStrictEqual(plain(decode(roundBin)), plain(decode(buf)), `OCM/${label}: strict JSON -> binary round-trips`);
  }

  // ---- d. Cross-release compatibility against v1.365.0 bindings.
  const OldO = await import(pathToFileURL(path.join(prior, 'lib/js/OCM/main.js')));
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
  for (const [label, buf] of [['polarHp', back.polarHp.js], ['quietMsis', back.quietMsis.js]]) {
    const oldRead = decode(buf, OldO);
    const newRead = decode(buf, O);
    assertOldSubsetEqual(plain(oldRead), plain(newRead), `${PRIOR} bindings read new $OCM/${label} unchanged on prior fields`);

    const oldReEncoded = encode(oldRead, OldO);
    const decodedByNew = decode(oldReEncoded, O);
    assert.equal(decodedByNew.INTEGRATOR.ALGORITHM, O.pcfIntegratorAlgorithm.UNSPECIFIED, `${PRIOR} OCM reads ALGORITHM === UNSPECIFIED`);
    assert.ok(Number.isNaN(decodedByNew.PERTURBATIONS.HARRIS_PRIESTER_EXPONENT), `${PRIOR} OCM reads HARRIS_PRIESTER_EXPONENT === NaN`);
    assert.equal(decodedByNew.PERTURBATIONS.DRAG_COROTATING_ATMOSPHERE, O.ocmAtmosphereRotation.UNSPECIFIED, `${PRIOR} OCM reads DRAG_COROTATING_ATMOSPHERE === UNSPECIFIED`);
    assert.equal(decodedByNew.PERTURBATIONS.HORIZONTAL_WIND_MODEL, O.ocmHorizontalWindModel.UNSPECIFIED, `${PRIOR} OCM reads HORIZONTAL_WIND_MODEL === UNSPECIFIED`);
    assert.equal(decodedByNew.PERTURBATIONS.GRAVITY_MODEL, newRead.PERTURBATIONS.GRAVITY_MODEL);
    assert.equal(decodedByNew.INTEGRATOR.INITIAL_STEP_SECONDS, newRead.INTEGRATOR.INITIAL_STEP_SECONDS);
  }

  // ---- e. fbjson completeness.
  const fbjson = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/OCM/main.fb.schema.json'), 'utf8'));
  assert.equal(fbjson['x-flatbuffer-root-type'], 'OCM', 'OCM: fbjson root type');
  for (const [tname, sigs] of Object.entries(EXPECTED_APPENDED_FIELDS)) {
    for (const sig of sigs) {
      const fname = sig.split(':')[0];
      assert.ok(fbjson.definitions?.[tname]?.properties?.[fname], `fbjson OCM.${tname}.${fname}`);
    }
  }
  for (const [ename, members] of Object.entries(EXPECTED_NEW_ENUMS)) {
    const enumVals = fbjson.definitions?.[ename]?.enum || [];
    for (const [mname] of members) {
      assert.ok(enumVals.includes(mname), `fbjson OCM.${ename} includes ${mname}`);
    }
  }

  console.log(
    `PASS: $OCM ${wasVer}->${nowVer}; ${unchanged} other standards byte-identical to ${PRIOR}; `
    + 'OCMIntegrator.ALGORITHM (pcfIntegratorAlgorithm), Perturbations.HARRIS_PRIESTER_EXPONENT (NaN default), '
    + 'Perturbations.DRAG_COROTATING_ATMOSPHERE (ocmAtmosphereRotation 0..2), and '
    + 'Perturbations.HORIZONTAL_WIND_MODEL (ocmHorizontalWindModel 0..3) byte-equal JS -> C++ -> Go -> JS; '
    + 'all 4 C++ & Go dropped-field controls caught; '
    + `${jsonKeysChecked} strict JSON keys verified; cross-release compat with ${PRIOR} & fbjson verified.`,
  );
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
