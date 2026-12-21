#!/usr/bin/env node
// One E2E for the v1.367.0 additive backlog wave across 6 standards:
//   - $DTT (1.191.1 -> 1.191.2, #1549): dttTilingScheme.POLAR_STEREOGRAPHIC_BODY (6),
//     dttPayloadFormat.HEIGHTMAP_UINT16_TILE_RANGE (7), and DTT fields
//     PROJECTION_ORIGIN_LATITUDE_DEG, PROJECTION_CENTRAL_MERIDIAN_DEG,
//     GRID_ORIGIN_X_M, GRID_ORIGIN_Y_M, GRID_ROOT_SIZE_M;
//   - $LDM (1.0.2 -> 1.0.3): CUSTOMER, PAD, STATUS_REASON, SOURCE_URL,
//     SOURCE_TIMESTAMP, PREVIOUS_NET, PREVIOUS_STATUS, CANONICAL_ID;
//   - $SCN (1.136.18 -> 1.136.19, #2063): SCNBodyDisplay.SHOW_ARTIFICIAL_SATELLITES = UNSET;
//   - $PLG (1.0.19 -> 1.0.20, #2386): pluginCategory.DataProxy (22);
//   - $OEM (1.1.7 -> 1.1.8, #106): ephemerisDataBlock.COVARIANCE_PROVENANCE: PVN;
//   - $CQR (1.219.5 -> 1.219.6, #106): CQRObjectSource.COVARIANCE_PROVENANCE: PVN.
//
// Proves:
//   a. IDL & ordinal guards against v1.366.0: all 346 untouched standards byte-identical,
//      $REC frozen union (1..255) and wide (256..351) ordinals untouched, exact append-only
//      enum members and table fields, one-patch version bumps, UPPER_SNAKE_CASE fields,
//      no MIN/MAX or libc macro collisions, no enum/field shadows;
//   b. JS -> C++ -> Go -> JS byte-exact wire round trips for all 6 standards (including
//      Shackleton rim LOLA LDEM_875S_5M polar stereographic addressing check, operator-file
//      absent covariance provenance vs verified-producer PVN on $OEM and $CQR, unset defaults),
//      plus C++ and Go dropped-field controls for every standard;
//   c. flatc strict JSON <-> binary round trips verifying exact UPPER_SNAKE_CASE IDL keys;
//   d. cross-release compatibility against v1.366.0 JS bindings both ways;
//   e. lib/fbjson and lib/json completeness for every appended field and enum member.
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
const PRIOR = 'v1.366.0';
const TOUCHED = ['DTT', 'LDM', 'SCN', 'PLG', 'OEM', 'CQR'];
const LIBC_MACROS = new Set(['DOMAIN', 'TIME_UTC', 'BYTE_ORDER', 'MIN', 'MAX', 'BIG_ENDIAN', 'LITTLE_ENDIAN']);
const camel = (s) => s.toLowerCase().replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
const versionOf = (text) => text.match(/^\/\/ Version: (\S+)$/m)[1];
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}`;

const EXPECTED_APPENDED_FIELDS = {
  DTT: {
    DTT: [
      'PROJECTION_ORIGIN_LATITUDE_DEG:double=',
      'PROJECTION_CENTRAL_MERIDIAN_DEG:double=',
      'GRID_ORIGIN_X_M:double=',
      'GRID_ORIGIN_Y_M:double=',
      'GRID_ROOT_SIZE_M:double=',
    ],
  },
  LDM: {
    LDM: [
      'CUSTOMER:string=',
      'PAD:string=',
      'STATUS_REASON:string=',
      'SOURCE_URL:string=',
      'SOURCE_TIMESTAMP:string=',
      'PREVIOUS_NET:string=',
      'PREVIOUS_STATUS:string=',
      'CANONICAL_ID:string=',
    ],
  },
  SCN: {
    SCNBodyDisplay: [
      'SHOW_ARTIFICIAL_SATELLITES:scnToggle=UNSET',
    ],
  },
  PLG: {},
  OEM: {
    ephemerisDataBlock: [
      'COVARIANCE_PROVENANCE:PVN=',
    ],
  },
  CQR: {
    CQRObjectSource: [
      'COVARIANCE_PROVENANCE:PVN=',
    ],
    ephemerisDataBlock: [
      'COVARIANCE_PROVENANCE:PVN=',
    ],
  },
};

const EXPECTED_APPENDED_ENUMS = {
  DTT: {
    dttTilingScheme: ['POLAR_STEREOGRAPHIC_BODY=6'],
    dttPayloadFormat: ['HEIGHTMAP_UINT16_TILE_RANGE=7'],
  },
  LDM: {},
  SCN: {},
  PLG: {
    pluginCategory: ['DataProxy=22'],
  },
  OEM: {},
  CQR: {},
};

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-additive-wave-1367-'));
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
  // ---- a. IDL & ordinal guards against v1.366.0.
  run(process.execPath, [path.join(root, 'scripts/checkReservedEnumNames.mjs')], root);
  run(process.execPath, [path.join(root, 'scripts/checkRecordTypeOrdinals.mjs')], root);
  run(process.execPath, [path.join(root, 'scripts/check-epm-published-profile.mjs'), '--self'], root);

  const prior = path.join(tmp, 'prior');
  fs.mkdirSync(prior);
  const priorLibArgs = TOUCHED.map((c) => `lib/js/${c}`).join(' ');
  run('sh', ['-c', `git -C "${root}" archive ${PRIOR} schema ${priorLibArgs} | tar -x -C "${prior}"`]);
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

  const modelOf = {};
  const versions = [];
  for (const code of TOUCHED) {
    const nowText = fs.readFileSync(path.join(schemaRoot, code, 'main.fbs'), 'utf8');
    const wasText = fs.readFileSync(path.join(prior, 'schema', code, 'main.fbs'), 'utf8');
    const nowVer = versionOf(nowText);
    const wasVer = versionOf(wasText);
    const [wMaj, wMin, wPat] = wasVer.split('.').map(Number);
    assert.equal(nowVer, `${wMaj}.${wMin}.${wPat + 1}`, `$${code} version bumped by one patch (${wasVer} -> ${nowVer})`);
    versions.push(`$${code} ${wasVer}->${nowVer}`);

    const nowModel = parseIdl(schemaRoot, code);
    const wasModel = parseIdl(path.join(prior, 'schema'), code);
    modelOf[code] = nowModel;
    const nowKinds = kinds(nowModel);
    const wasKinds = kinds(wasModel);

    for (const [key, sig] of wasKinds) {
      assert.ok(nowKinds.has(key), `${code}: ${key} is kept`);
      const isTable = key.startsWith('T');
      const name = key.slice(1);
      const expectedAppend = isTable
        ? EXPECTED_APPENDED_FIELDS[code][name]
        : EXPECTED_APPENDED_ENUMS[code][name];
      if (expectedAppend) {
        assert.deepEqual(nowKinds.get(key).slice(0, sig.length), sig, `${code}.${name}: prior entries untouched`);
        assert.deepEqual(nowKinds.get(key).slice(sig.length), expectedAppend, `${code}.${name}: exact append-only delta`);
      } else {
        assert.deepEqual(nowKinds.get(key), sig, `${code}: ${key} is unchanged`);
      }
    }

    const newTables = [...nowModel.tables.keys()].filter((k) => !wasModel.tables.has(k)).sort();
    const newEnums = [...nowModel.enums.keys()].filter((k) => !wasModel.enums.has(k)).sort();
    assert.deepEqual(newTables, [], `${code}: no new reachable tables`);
    assert.deepEqual(newEnums, [], `${code}: no new reachable enums`);

    // Naming hygiene on every appended table field and enum member.
    for (const [tname, sigs] of Object.entries(EXPECTED_APPENDED_FIELDS[code])) {
      const table = nowModel.tables.get(tname);
      for (const f of table.fields.slice(-sigs.length)) {
        assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `${code}.${tname}.${f.name}: UPPER_SNAKE_CASE`);
        assert.equal(LIBC_MACROS.has(f.name), false, `${code}.${tname}.${f.name}: no libc macro collision`);
        if (nowModel.enums.has(f.elem)) {
          assert.notEqual(camel(f.name).toLowerCase(), f.elem.toLowerCase(), `${code}.${tname}.${f.name}: no enum/field shadow`);
        }
      }
    }
    for (const [ename, mems] of Object.entries(EXPECTED_APPENDED_ENUMS[code])) {
      const e = nowModel.enums.get(ename);
      for (const m of e.members.slice(-mems.length)) {
        assert.equal(LIBC_MACROS.has(m.name.toUpperCase()), false, `${code}.${ename}.${m.name}: no MIN/MAX/libc collision`);
      }
    }
  }

  // ---- b. JS -> C++ -> Go -> JS byte-exact wire round trips + dropped-field controls.
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const libOf = {};
  for (const code of TOUCHED) {
    libOf[code] = await import(pathToFileURL(path.join(root, `lib/js/${code}/main.js`)));
  }

  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsadditive1367\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');

  const encode = (o, code, L = libOf[code]) => {
    const b = new fb.Builder(4096);
    L[code][`finish${code}Buffer`](b, o.pack(b));
    return Buffer.from(b.asUint8Array());
  };
  const decode = (bytes, code, L = libOf[code]) => L[code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(bytes))).unpack();

  const wire = (messages, { code, populatedTables, cppDrop = null, goDrop = null }) => {
    const tag = cppDrop ? 'controlcpp' : goDrop ? 'controlgo' : 'wire';
    const dir = path.join(tmp, `${tag}-${code}`);
    fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(o, code));

    let cppSource = cppCopySource({ model: modelOf[code], root: code, include: `${code}/main_generated.h`, populated: populatedTables });
    let goSource = goCopySource({ model: modelOf[code], root: code, pkg: code, populated: populatedTables });
    if (cppDrop) {
      assert.ok(cppSource.includes(cppDrop), `C++ control matches ${cppDrop}`);
      cppSource = cppSource.replace(cppDrop, '');
    }
    if (goDrop) {
      assert.ok(goSource.includes(goDrop), `Go control matches ${goDrop}`);
      goSource = goSource.replace(goDrop, '');
    }

    run('tar', ['-xzf', path.join(root, `dist/${code}/${code}.cpp.tar.gz`), '-C', path.join(dir, 'cpp')]);
    fs.writeFileSync(path.join(dir, 'copy.cpp'), cppSource);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);

    const goDir = path.join(tmp, `${tag}${code}`);
    run('cp', ['-R', path.join(root, 'lib/go', code), goDir]);
    run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goSource);
    fs.mkdirSync(path.join(tmp, `run${tag}${code}`));
    fs.writeFileSync(
      path.join(tmp, `run${tag}${code}/main.go`),
      `package main\nimport (\n "os"\n p "sdsadditive1367/${tag}${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`,
    );
    run('go', ['run', '-mod=mod', `./run${tag}${code}`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);

    const back = {};
    for (const [name, o] of messages) {
      const js = fs.readFileSync(file(name, 'js'));
      const first = decode(js, code);
      assert.deepStrictEqual(first, o, `${code}/${name}: JS changed a field`);
      back[name] = { js, first, cpp: decode(fs.readFileSync(file(name, 'cpp')), code), go: decode(fs.readFileSync(file(name, 'go')), code) };
      if (!cppDrop && !goDrop) {
        for (const leg of ['cpp', 'go']) {
          assert.deepStrictEqual(back[name][leg], first, `${code}/${name}: ${leg} changed a field`);
          assert.equal(Buffer.compare(encode(back[name][leg], code), js), 0, `${code}/${name}: ${leg} re-encodes byte-identical to JS`);
        }
      }
    }
    return back;
  };

  // 1. $DTT (#1549): LOLA LDEM_875S_5M lunar south pole polar stereographic tile.
  const D = libOf.DTT;
  assert.equal(D.dttTilingScheme.POLAR_STEREOGRAPHIC_BODY, 6);
  assert.equal(D.dttPayloadFormat.HEIGHTMAP_UINT16_TILE_RANGE, 7);
  // Verify the schema's plane equations on LOLA LDEM_875S_5M (Shackleton rim: 89.78 S, 204.27 E).
  // Root square: 2^9 tiles of 64 cells * 5 m = 163840 m, edges on pixel centres (-81917.5, +81917.5).
  const R_MOON_M = 1737400;
  const GRID_ORIGIN_X_M = -81917.5;
  const GRID_ORIGIN_Y_M = 81917.5;
  const GRID_ROOT_SIZE_M = 163840;
  const phiRad = (-89.78 * Math.PI) / 180;
  const lamRad = (204.27 * Math.PI) / 180;
  const rho = 2 * R_MOON_M * Math.tan((Math.PI / 4) - (Math.abs(phiRad) / 2));
  const xM = rho * Math.sin(lamRad);
  const yM = -(-1) * rho * Math.cos(lamRad); // s = -1 for south pole (-90 deg)
  const tileSide9 = GRID_ROOT_SIZE_M / (2 ** 9);
  const tileX9 = Math.floor((xM - GRID_ORIGIN_X_M) / tileSide9);
  const tileY9 = Math.floor((GRID_ORIGIN_Y_M - yM) / tileSide9);
  assert.deepEqual([tileX9, tileY9], [247, 274], 'Shackleton rim lands in level-9 polar tile (247, 274)');

  const postsBytes = [0x00, 0x00, 0x00, 0x80, 0xff, 0x7f, 0xff, 0xff];
  const dttPolar = T(D.DTTT, {
    TILESET_ID: 'nasa-lola-ldem-875s-5m',
    TILING_SCHEME: D.dttTilingScheme.POLAR_STEREOGRAPHIC_BODY,
    LEVEL: 9,
    X: tileX9,
    Y: tileY9,
    ROW_ORIGIN_NORTH: true,
    WEST_DEG: 200.0,
    SOUTH_DEG: -89.82,
    EAST_DEG: 208.0,
    NORTH_DEG: -89.74,
    MIN_HEIGHT_M: -2100.5,
    MAX_HEIGHT_M: 1200.25,
    PAYLOAD_FORMAT: D.dttPayloadFormat.HEIGHTMAP_UINT16_TILE_RANGE,
    GRID_WIDTH: 2,
    GRID_HEIGHT: 2,
    VERTICAL_DATUM: D.dttVerticalDatum.REFERENCE_SPHERE,
    PAYLOAD: T(D.DTTPayloadRefT, { BYTES: postsBytes, SIZE_BYTES: BigInt(postsBytes.length), MEDIA_TYPE: 'application/octet-stream' }),
    PROVENANCE: T(D.DTTProvenanceT, {
      DATASET_ID: 'nasa-lola-gdr',
      DATASET_EPOCH: '2017-06-15T00:00:00.000Z',
      RETRIEVED_AT: '2026-12-02T03:01:34.000Z',
      LICENSE: 'Public domain (NASA)',
    }),
    CENTER_NAME: 'MOON',
    REFERENCE_RADII_M: [R_MOON_M],
    PROJECTION_ORIGIN_LATITUDE_DEG: -90,
    PROJECTION_CENTRAL_MERIDIAN_DEG: 0,
    GRID_ORIGIN_X_M,
    GRID_ORIGIN_Y_M,
    GRID_ROOT_SIZE_M,
  });
  const dttTables = ['DTT', 'DTTPayloadRef', 'DTTProvenance'];
  const dttBack = wire([['polar', dttPolar]], { code: 'DTT', populatedTables: dttTables });
  const dttCppDrop = wire([['polar', dttPolar]], { code: 'DTT', populatedTables: dttTables, cppDrop: 'x.add_GRID_ROOT_SIZE_M(s->GRID_ROOT_SIZE_M());' });
  assert.equal(dttCppDrop.polar.cpp.GRID_ROOT_SIZE_M, 0);
  assert.notDeepStrictEqual(dttCppDrop.polar.cpp, dttCppDrop.polar.first, 'C++ dropped DTT.GRID_ROOT_SIZE_M caught');
  const dttGoDrop = wire([['polar', dttPolar]], { code: 'DTT', populatedTables: dttTables, goDrop: 'DTTAddPROJECTION_ORIGIN_LATITUDE_DEG(b, s.PROJECTION_ORIGIN_LATITUDE_DEG())' });
  assert.equal(dttGoDrop.polar.go.PROJECTION_ORIGIN_LATITUDE_DEG, 0);
  assert.notDeepStrictEqual(dttGoDrop.polar.go, dttGoDrop.polar.first, 'Go dropped DTT.PROJECTION_ORIGIN_LATITUDE_DEG caught');

  // 2. $LDM (PR #91): launch stand-down & cross-publisher canonical id.
  const L = libOf.LDM;
  const ldmStandDown = T(L.LDMT, {
    AGENCY_NAME: 'SpaceX',
    NET: '2026-12-11T15:00:00Z',
    MISSION_NAME: 'NROL-53',
    LAUNCH_STATUS: 'Stand Down',
    ID: 'll2:9c1f2a3b',
    CUSTOMER: 'NRO',
    PAD: 'SLC-4E',
    STATUS_REASON: 'Upper-level winds exceeded launch commit criteria',
    SOURCE_URL: 'https://www.spacex.com/launches/nrol-53',
    SOURCE_TIMESTAMP: '2026-12-10T14:19:00Z',
    PREVIOUS_NET: '2026-12-10T15:00:00Z',
    PREVIOUS_STATUS: 'Go for Launch',
    CANONICAL_ID: 'spacex/falcon-9/nrol-53/slc-4e',
  });
  const ldmTables = ['LDM'];
  const ldmBack = wire([['standDown', ldmStandDown]], { code: 'LDM', populatedTables: ldmTables });
  const ldmCppDrop = wire([['standDown', ldmStandDown]], { code: 'LDM', populatedTables: ldmTables, cppDrop: 'if (s->CANONICAL_ID()) x.add_CANONICAL_ID(v_CANONICAL_ID);' });
  assert.equal(ldmCppDrop.standDown.cpp.CANONICAL_ID, null);
  assert.notDeepStrictEqual(ldmCppDrop.standDown.cpp, ldmCppDrop.standDown.first, 'C++ dropped LDM.CANONICAL_ID caught');
  const ldmGoDrop = wire([['standDown', ldmStandDown]], { code: 'LDM', populatedTables: ldmTables, goDrop: 'LDMAddSTATUS_REASON(b, v_STATUS_REASON)' });
  assert.equal(ldmGoDrop.standDown.go.STATUS_REASON, null);
  assert.notDeepStrictEqual(ldmGoDrop.standDown.go, ldmGoDrop.standDown.first, 'Go dropped LDM.STATUS_REASON caught');

  // 3. $SCN (#2063 / PR #94): SCNBodyDisplay.SHOW_ARTIFICIAL_SATELLITES.
  const S = libOf.SCN;
  const tg = S.scnToggle;
  const scnArtificial = T(S.SCNT, {
    SCENARIO_ID: 'scn-2063-artificial-satellites',
    SCENE_SETTINGS: T(S.SCNSceneSettingsT, {
      BODIES: [
        T(S.SCNBodyDisplayT, { NAIF_ID: 399, SHOW: tg.ON, SHOW_ARTIFICIAL_SATELLITES: tg.ON }),
        T(S.SCNBodyDisplayT, { NAIF_ID: 301, SHOW: tg.ON, SHOW_ARTIFICIAL_SATELLITES: tg.OFF }),
        T(S.SCNBodyDisplayT, { NAIF_ID: 499, SHOW: tg.ON }),
      ],
    }),
  });
  const scnTables = ['SCN', 'SCNSceneSettings', 'SCNBodyDisplay'];
  const scnBack = wire([['artificial', scnArtificial]], { code: 'SCN', populatedTables: scnTables });
  assert.deepEqual(
    scnBack.artificial.go.SCENE_SETTINGS.BODIES.map((b) => [b.NAIF_ID, b.SHOW_ARTIFICIAL_SATELLITES]),
    [[399, tg.ON], [301, tg.OFF], [499, tg.UNSET]],
    'SCNBodyDisplay.SHOW_ARTIFICIAL_SATELLITES ON/OFF/UNSET preserved',
  );
  const scnCppDrop = wire([['artificial', scnArtificial]], { code: 'SCN', populatedTables: scnTables, cppDrop: 'x.add_SHOW_ARTIFICIAL_SATELLITES(s->SHOW_ARTIFICIAL_SATELLITES());' });
  assert.equal(scnCppDrop.artificial.cpp.SCENE_SETTINGS.BODIES[0].SHOW_ARTIFICIAL_SATELLITES, tg.UNSET);
  assert.notDeepStrictEqual(scnCppDrop.artificial.cpp, scnCppDrop.artificial.first, 'C++ dropped SCNBodyDisplay.SHOW_ARTIFICIAL_SATELLITES caught');
  const scnGoDrop = wire([['artificial', scnArtificial]], { code: 'SCN', populatedTables: scnTables, goDrop: 'SCNBodyDisplayAddSHOW_ARTIFICIAL_SATELLITES(b, s.SHOW_ARTIFICIAL_SATELLITES())' });
  assert.equal(scnGoDrop.artificial.go.SCENE_SETTINGS.BODIES[1].SHOW_ARTIFICIAL_SATELLITES, tg.UNSET);
  assert.notDeepStrictEqual(scnGoDrop.artificial.go, scnGoDrop.artificial.first, 'Go dropped SCNBodyDisplay.SHOW_ARTIFICIAL_SATELLITES caught');

  // 4. $PLG (#2386): pluginCategory.DataProxy (ordinal 22).
  const P = libOf.PLG;
  assert.equal(P.pluginCategory.Unspecified, 21);
  assert.equal(P.pluginCategory.DataProxy, 22);
  const plgProxy = T(P.PLGT, {
    PLUGIN_ID: 'com.digitalarsenal.data-proxy.faa-notam',
    NAME: 'FAA NOTAM Proxy',
    VERSION: '0.1.0',
    PLUGIN_TYPE: P.pluginCategory.DataProxy,
    PRIMARY_CATEGORY: P.capabilityClass.DATA_SOURCES_AND_INGEST,
    CATEGORIES: [P.capabilityClass.DATA_SOURCES_AND_INGEST],
  });
  const plgTables = ['PLG'];
  const plgBack = wire([['proxy', plgProxy]], { code: 'PLG', populatedTables: plgTables });
  assert.equal(plgBack.proxy.go.PLUGIN_TYPE, P.pluginCategory.DataProxy);
  const plgCppDrop = wire([['proxy', plgProxy]], { code: 'PLG', populatedTables: plgTables, cppDrop: 'x.add_PLUGIN_TYPE(s->PLUGIN_TYPE());' });
  assert.equal(plgCppDrop.proxy.cpp.PLUGIN_TYPE, P.pluginCategory.Sensor);
  assert.notDeepStrictEqual(plgCppDrop.proxy.cpp, plgCppDrop.proxy.first, 'C++ dropped PLG.PLUGIN_TYPE caught');
  const plgGoDrop = wire([['proxy', plgProxy]], { code: 'PLG', populatedTables: plgTables, goDrop: 'PLGAddPLUGIN_TYPE(b, s.PLUGIN_TYPE())' });
  assert.equal(plgGoDrop.proxy.go.PLUGIN_TYPE, P.pluginCategory.Sensor);
  assert.notDeepStrictEqual(plgGoDrop.proxy.go, plgGoDrop.proxy.first, 'Go dropped PLG.PLUGIN_TYPE caught');

  // 5. $OEM (#106): ephemerisDataBlock.COVARIANCE_PROVENANCE: PVN (stated producer vs operator file).
  const O = libOf.OEM;
  const PRODUCER_STR = 'com.digitalarsenal.propagator.sdn-ap@0.4.0';
  const PRODUCER_SHA = 'a1b2c3d4e5f60718293a4b5c6d7e8f90a1b2c3d4e5f60718293a4b5c6d7e8f90';
  const makePvn = (Mod) => T(Mod.PVNT, {
    SOURCE_ID: 'sdn-ap-ephemeris',
    SOURCE_KIND: Mod.pvnSourceKind.Ephemeris,
    ORIGINATOR: 'DigitalArsenal',
    PROVIDER_ID: 'sdn.spaceaware.io',
    PRODUCER: PRODUCER_STR,
    LICENSE_CLASS: Mod.pvnLicenseClass.Reproducible,
    LICENSE_ID: 'Apache-2.0',
    PRODUCER_SHA256: PRODUCER_SHA,
  });
  const oemCovProv = T(O.OEMT, {
    CCSDS_OEM_VERS: 3.0,
    CREATION_DATE: '2026-12-21T11:00:00Z',
    ORIGINATOR: 'DIGITALARSENAL',
    EPHEMERIS_DATA_BLOCK: [
      T(O.ephemerisDataBlockT, {
        CENTER_NAME: 'EARTH',
        START_TIME: '2026-12-21T11:00:00Z',
        STOP_TIME: '2026-12-21T12:00:00Z',
        COVARIANCE_MATRIX_LINES: [
          T(O.covarianceMatrixLineT, {
            EPOCH: '2026-12-21T11:00:00Z',
            CX_X: 1.25e-2, CY_Y: 2.5e-2, CZ_Z: 1.75e-2,
            CX_DOT_X_DOT: 1.0e-7, CY_DOT_Y_DOT: 1.0e-7, CZ_DOT_Z_DOT: 1.0e-7,
          }),
        ],
        COVARIANCE_PROVENANCE: makePvn(O),
      }),
      T(O.ephemerisDataBlockT, {
        CENTER_NAME: 'EARTH',
        START_TIME: '2026-12-21T11:00:00Z',
        STOP_TIME: '2026-12-21T12:00:00Z',
        COVARIANCE_MATRIX_LINES: [
          T(O.covarianceMatrixLineT, { EPOCH: '2026-12-21T11:00:00Z', CX_X: 0.5, CY_Y: 0.5, CZ_Z: 0.5 }),
        ],
      }),
    ],
  });
  const oemTables = ['OEM', 'ephemerisDataBlock', 'covarianceMatrixLine', 'PVN', 'PVNSourceReceipt'];
  const oemBack = wire([['covProv', oemCovProv]], { code: 'OEM', populatedTables: oemTables });
  assert.equal(oemBack.covProv.go.EPHEMERIS_DATA_BLOCK[0].COVARIANCE_PROVENANCE.PRODUCER, PRODUCER_STR);
  assert.equal(oemBack.covProv.go.EPHEMERIS_DATA_BLOCK[0].COVARIANCE_PROVENANCE.PRODUCER_SHA256, PRODUCER_SHA);
  assert.equal(oemBack.covProv.go.EPHEMERIS_DATA_BLOCK[1].COVARIANCE_PROVENANCE, null, 'operator OEM block keeps absent COVARIANCE_PROVENANCE');
  const oemCppDrop = wire([['covProv', oemCovProv]], { code: 'OEM', populatedTables: oemTables, cppDrop: 'if (s->COVARIANCE_PROVENANCE()) x.add_COVARIANCE_PROVENANCE(v_COVARIANCE_PROVENANCE);' });
  assert.equal(oemCppDrop.covProv.cpp.EPHEMERIS_DATA_BLOCK[0].COVARIANCE_PROVENANCE, null);
  assert.notDeepStrictEqual(oemCppDrop.covProv.cpp, oemCppDrop.covProv.first, 'C++ dropped OEM ephemerisDataBlock.COVARIANCE_PROVENANCE caught');
  const oemGoDrop = wire([['covProv', oemCovProv]], { code: 'OEM', populatedTables: oemTables, goDrop: 'ephemerisDataBlockAddCOVARIANCE_PROVENANCE(b, v_COVARIANCE_PROVENANCE)' });
  assert.equal(oemGoDrop.covProv.go.EPHEMERIS_DATA_BLOCK[0].COVARIANCE_PROVENANCE, null);
  assert.notDeepStrictEqual(oemGoDrop.covProv.go, oemGoDrop.covProv.first, 'Go dropped OEM ephemerisDataBlock.COVARIANCE_PROVENANCE caught');

  // 6. $CQR (#106): CQRObjectSource.COVARIANCE_PROVENANCE: PVN alongside VERIFIED_COVARIANCE_PRODUCERS.
  const C = libOf.CQR;
  const cqrCovProv = T(C.CQRT, {
    CATALOG_REQUEST: T(C.CQRCatalogRequestT, {
      PRIMARIES: [
        T(C.CQRObjectSourceT, {
          OBJECT_ID: '2026-001A',
          OBJECT_NAME: 'AP-GATED-SAT',
          NORAD_CATALOG_ID: 61001,
          EPHEMERIS: T(C.OEMT, {
            CCSDS_OEM_VERS: 3.0,
            CREATION_DATE: '2026-12-21T11:00:00Z',
            ORIGINATOR: 'DIGITALARSENAL',
            EPHEMERIS_DATA_BLOCK: [
              T(C.ephemerisDataBlockT, {
                CENTER_NAME: 'EARTH',
                COVARIANCE_PROVENANCE: makePvn(C),
              }),
            ],
          }),
          COVARIANCE_PROVENANCE: makePvn(C),
        }),
        T(C.CQRObjectSourceT, {
          OBJECT_ID: '1998-067A',
          OBJECT_NAME: 'OPERATOR-FILE-SAT',
          NORAD_CATALOG_ID: 25544,
        }),
      ],
      CONTROLS: T(C.CQRScreeningControlsT, {
        START_EPOCH: T(C.TIMInstantT, { TIME_SYSTEM: C.timingStandard.UTC, EPOCH_FORMAT: C.timEpochRepresentation.ISO8601, ISO8601: '2026-12-21T11:00:00Z' }),
        VERIFIED_COVARIANCE_PRODUCERS: [
          T(C.CQRVerifiedCovarianceProducerT, {
            PRODUCER: PRODUCER_STR,
            PRODUCER_SHA256: PRODUCER_SHA,
            VERIFICATION_REFERENCE: 'stack#106-cov-realism-e2e',
          }),
        ],
      }),
      EVALUATION_FRAME: T(C.RFMCoordinateSystemT, {
        NAME: 'TEME',
        AXIS_TYPE: C.rfmAxisType.TRUE_EQUATOR_MEAN_EQUINOX_OF_DATE,
        ORIGIN: T(C.RFMOriginT, { KIND: C.rfmOriginKind.CELESTIAL_BODY, CELESTIAL_BODY_ID: 399 }),
      }),
    }),
  });
  const cqrTables = [
    'CQR', 'CQRCatalogRequest', 'CQRObjectSource', 'CQRScreeningControls',
    'CQRVerifiedCovarianceProducer', 'TIMInstant', 'RFMCoordinateSystem',
    'RFMOrigin', 'OEM', 'ephemerisDataBlock', 'PVN', 'PVNSourceReceipt',
  ];
  const cqrBack = wire([['covProv', cqrCovProv]], { code: 'CQR', populatedTables: cqrTables });
  assert.equal(cqrBack.covProv.go.CATALOG_REQUEST.PRIMARIES[0].COVARIANCE_PROVENANCE.PRODUCER, PRODUCER_STR);
  assert.equal(cqrBack.covProv.go.CATALOG_REQUEST.PRIMARIES[0].COVARIANCE_PROVENANCE.PRODUCER_SHA256, PRODUCER_SHA);
  assert.equal(cqrBack.covProv.go.CATALOG_REQUEST.PRIMARIES[0].EPHEMERIS.EPHEMERIS_DATA_BLOCK[0].COVARIANCE_PROVENANCE.PRODUCER_SHA256, PRODUCER_SHA);
  assert.equal(cqrBack.covProv.go.CATALOG_REQUEST.PRIMARIES[1].COVARIANCE_PROVENANCE, null, 'operator CQR source keeps absent COVARIANCE_PROVENANCE');
  const cqrCppDrop = wire([['covProv', cqrCovProv]], { code: 'CQR', populatedTables: cqrTables, cppDrop: 'if (s->COVARIANCE_PROVENANCE()) x.add_COVARIANCE_PROVENANCE(v_COVARIANCE_PROVENANCE);' });
  assert.equal(cqrCppDrop.covProv.cpp.CATALOG_REQUEST.PRIMARIES[0].COVARIANCE_PROVENANCE, null);
  assert.notDeepStrictEqual(cqrCppDrop.covProv.cpp, cqrCppDrop.covProv.first, 'C++ dropped CQRObjectSource.COVARIANCE_PROVENANCE caught');
  const cqrGoDrop = wire([['covProv', cqrCovProv]], { code: 'CQR', populatedTables: cqrTables, goDrop: 'CQRObjectSourceAddCOVARIANCE_PROVENANCE(b, v_COVARIANCE_PROVENANCE)' });
  assert.equal(cqrGoDrop.covProv.go.CATALOG_REQUEST.PRIMARIES[0].COVARIANCE_PROVENANCE, null);
  assert.notDeepStrictEqual(cqrGoDrop.covProv.go, cqrGoDrop.covProv.first, 'Go dropped CQRObjectSource.COVARIANCE_PROVENANCE caught');

  // ---- c. flatc strict JSON <-> binary round trips across all 6 standards.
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
    visit(`/schema/${code}/main.fbs`);
    return { entry: `/schema/${code}/main.fbs`, files };
  };
  const fixturesByCode = {
    DTT: dttBack.polar.js,
    LDM: ldmBack.standDown.js,
    SCN: scnBack.artificial.js,
    PLG: plgBack.proxy.js,
    OEM: oemBack.covProv.js,
    CQR: cqrBack.covProv.js,
  };
  let jsonKeysChecked = 0;
  for (const code of TOUCHED) {
    const schemaInput = buildSchemaInput(code);
    const buf = fixturesByCode[code];
    const sized = new Uint8Array(4 + buf.length);
    new DataView(sized.buffer).setUint32(0, buf.length, true);
    sized.set(buf, 4);
    const jsonText = flatc.generateJSON(schemaInput, { path: `/${code}.bin`, data: sized }, { strictJson: true });
    const known = new Set([...modelOf[code].tables.values()].flatMap((t) => t.fields.map((f) => f.name)));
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
    const parsedJson = JSON.parse(jsonText.replace(/:\s*[-+]?(nan|inf|infinity)\b/gi, ': null'));
    walk(parsedJson);
    if (code === 'PLG') assert.equal(parsedJson.PLUGIN_TYPE, 'DataProxy', 'PLG JSON serializes PLUGIN_TYPE as DataProxy');
    if (code === 'DTT') {
      assert.equal(parsedJson.TILING_SCHEME, 'POLAR_STEREOGRAPHIC_BODY');
      assert.equal(parsedJson.PAYLOAD_FORMAT, 'HEIGHTMAP_UINT16_TILE_RANGE');
    }
    const roundBin = flatc.generateBinary(schemaInput, jsonText).subarray(4);
    assert.deepStrictEqual(plain(decode(roundBin, code)), plain(decode(buf, code)), `${code} strict JSON -> binary round-trips`);
  }

  // ---- d. Cross-release compatibility against v1.366.0 JS bindings.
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
  for (const code of TOUCHED) {
    const OldMod = await import(pathToFileURL(path.join(prior, `lib/js/${code}/main.js`)));
    const buf = fixturesByCode[code];
    const oldRead = decode(buf, code, OldMod);
    const newRead = decode(buf, code);
    assertOldSubsetEqual(plain(oldRead), plain(newRead), `${PRIOR} bindings read new $${code} unchanged on prior fields`);

    const oldReEncoded = encode(oldRead, code, OldMod);
    const decodedByNew = decode(oldReEncoded, code);
    if (code === 'DTT') {
      assert.equal(decodedByNew.PROJECTION_ORIGIN_LATITUDE_DEG, 0);
      assert.equal(decodedByNew.GRID_ROOT_SIZE_M, 0);
    } else if (code === 'LDM') {
      assert.equal(decodedByNew.CUSTOMER, null);
      assert.equal(decodedByNew.CANONICAL_ID, null);
    } else if (code === 'SCN') {
      for (const b of decodedByNew.SCENE_SETTINGS.BODIES) {
        assert.equal(b.SHOW_ARTIFICIAL_SATELLITES, tg.UNSET);
      }
    } else if (code === 'OEM') {
      for (const blk of decodedByNew.EPHEMERIS_DATA_BLOCK) {
        assert.equal(blk.COVARIANCE_PROVENANCE, null);
      }
    } else if (code === 'CQR') {
      for (const src of decodedByNew.CATALOG_REQUEST.PRIMARIES) {
        assert.equal(src.COVARIANCE_PROVENANCE, null);
      }
    }
  }

  // ---- e. lib/fbjson and lib/json completeness.
  for (const code of TOUCHED) {
    const fbjson = JSON.parse(fs.readFileSync(path.join(root, `lib/fbjson/${code}/main.fb.schema.json`), 'utf8'));
    const jsonSchema = JSON.parse(fs.readFileSync(path.join(root, `lib/json/${code}/main.schema.json`), 'utf8'));
    assert.equal(fbjson['x-flatbuffer-root-type'], code, `${code}: fbjson root type`);
    for (const [label, doc] of [['fbjson', fbjson], ['json', jsonSchema]]) {
      const defs = doc.definitions || doc.$defs || {};
      for (const [tname, sigs] of Object.entries(EXPECTED_APPENDED_FIELDS[code])) {
        for (const sig of sigs) {
          const fname = sig.split(':')[0];
          assert.ok(defs[tname]?.properties?.[fname], `${label} ${code}.${tname}.${fname}`);
        }
      }
      for (const [ename, mems] of Object.entries(EXPECTED_APPENDED_ENUMS[code])) {
        const enumVals = defs[ename]?.enum || [];
        for (const mem of mems) {
          const mname = mem.split('=')[0];
          assert.ok(enumVals.includes(mname), `${label} ${code}.${ename} includes ${mname}`);
        }
      }
    }
  }

  console.log(
    `PASS: ${versions.join(', ')}; ${unchanged} other standards byte-identical to ${PRIOR}; `
    + '$DTT polar tile (Shackleton rim 247/274), $LDM stand-down/CANONICAL_ID, $SCN SHOW_ARTIFICIAL_SATELLITES, '
    + '$PLG DataProxy (22), $OEM & $CQR COVARIANCE_PROVENANCE (PVN.PRODUCER + PRODUCER_SHA256) byte-equal JS -> C++ -> Go -> JS; '
    + 'C++ & Go dropped-field controls caught for all 6 standards; '
    + `${jsonKeysChecked} strict JSON keys verified; cross-release compat with ${PRIOR}, lib/fbjson & lib/json verified.`,
  );
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
