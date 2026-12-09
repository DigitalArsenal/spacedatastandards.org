#!/usr/bin/env node
// One E2E for #1890 (part of epic #1889): Solar Synoptic Feature ($SSF, 314),
// Body Feature ($BFT, 313), and additive $SRO / $SWS fields.
//   a. IDL, wide ordinals (BFT=313, SSF=314), FlatSQL leading scalar/string/enum run,
//      no reserved MIN/MAX, no libc macro collisions, no enum/field shadow, fbjson root types.
//   b. JS -> C++ -> Go -> JS byte-exact wire round-trip for $SSF, $BFT, and $SRO.
//   c. $SWS additive swsQuantity enum members (SwpcSunspotNumber, FlareProb*24h, ProtonProbS1_24h).
//   d. Flatc JSON <-> binary round-trip verifying IDL-exact UPPER_SNAKE_CASE keys.
//   e. $REC wide-record dispatch (EXTENDED_TYPE = 313 for BFT, 314 for SSF).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { FlatcRunner } from 'flatc-wasm';
import { closure, cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-solar-atlas-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, {
  cwd,
  encoding: 'utf8',
  stdio: ['ignore', 'pipe', 'pipe'],
  maxBuffer: 256 * 1024 * 1024,
});
const CXX = process.env.CXX || 'c++';
const camel = (s) => s.toLowerCase().replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
const LIBC_MACROS = new Set(['DOMAIN', 'TIME_UTC', 'BYTE_ORDER', 'MIN', 'MAX', 'BIG_ENDIAN', 'LITTLE_ENDIAN']);

const diffPath = (a, b, at = '') => {
  if (Object.is(a, b)) return null;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) {
    return `${at || '.'}: ${String(a)} != ${String(b)}`;
  }
  if (a.constructor?.name !== b.constructor?.name) {
    return `${at || '.'}: ${a.constructor?.name} != ${b.constructor?.name}`;
  }
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const d = diffPath(a[k], b[k], `${at}.${k}`);
    if (d) return d;
  }
  return null;
};

try {
  // ---- a. Ordinals, IDL hygiene & FlatSQL leading-run verification.
  const ordinalsDoc = JSON.parse(fs.readFileSync(path.join(schemaRoot, 'REC/RECORDTYPE_ORDINALS.json'), 'utf8'));
  assert.equal(ordinalsDoc.union_capacity, 255);
  assert.equal(ordinalsDoc.member_count, 255);
  assert.equal(ordinalsDoc.frozen_through, 255);
  assert.equal(ordinalsDoc.extended_ordinals.BFT, 313, 'BFT must hold wide ordinal 313');
  assert.equal(ordinalsDoc.extended_ordinals.SSF, 314, 'SSF must hold wide ordinal 314');
  assert.equal(ordinalsDoc.ordinals.BFT, undefined, 'BFT must not enter frozen union RecordType');
  assert.equal(ordinalsDoc.ordinals.SSF, undefined, 'SSF must not enter frozen union RecordType');

  const checkNewSchema = (code, minLeading, requiredLeading) => {
    const rawIdl = fs.readFileSync(path.join(schemaRoot, `${code}/main.fbs`), 'utf8');
    assert.match(rawIdl, new RegExp(`file_identifier "\\$${code}";`));
    assert.match(rawIdl, new RegExp(`root_type ${code};`));
    assert.ok(!/=\s*[-+]?nan\b/i.test(rawIdl), `${code}: no = nan default`);

    const model = parseIdl(schemaRoot, code);
    assert.equal(model.root, code);
    assert.equal(model.unsupported.size, 0, `${code}: no unsupported struct fields`);
    for (const [enumName, e] of model.enums) {
      assert.ok(
        !e.members.some((m) => m.name.toUpperCase() === 'MIN' || m.name.toUpperCase() === 'MAX'),
        `${code}.${enumName}: no reserved MIN/MAX member`,
      );
    }
    for (const [tableName, t] of model.tables) {
      for (const f of t.fields) {
        assert.ok(!LIBC_MACROS.has(f.name), `${code}.${tableName}.${f.name}: no libc macro collision`);
        if (model.enums.has(f.elem)) {
          assert.notEqual(camel(f.name).toLowerCase(), f.elem.toLowerCase(), `${code}.${tableName}.${f.name}: enum shadow`);
        }
      }
    }

    const rootFields = model.tables.get(code).fields;
    const isNested = (f) => f.vector || model.tables.has(f.elem);
    const firstNestedIdx = rootFields.findIndex(isNested);
    assert.ok(firstNestedIdx >= minLeading, `${code}: expected >=${minLeading} leading scalar/string/enum fields, got ${firstNestedIdx}`);
    const trailingScalars = rootFields.slice(firstNestedIdx).filter((f) => !isNested(f)).map((f) => f.name);
    assert.deepEqual(trailingScalars, [], `${code}: no scalar/string/enum field after first nested field: ${trailingScalars.join(', ')}`);
    const leadingNames = new Set(rootFields.slice(0, firstNestedIdx).map((f) => f.name));
    for (const col of requiredLeading) {
      assert.ok(leadingNames.has(col), `${code}: leading FlatSQL run must include ${col}`);
    }

    const fbjson = JSON.parse(fs.readFileSync(path.join(root, `lib/fbjson/${code}/main.fb.schema.json`), 'utf8'));
    assert.equal(fbjson['x-flatbuffer-root-type'], code);
    return { rawIdl, model };
  };

  const ssfMeta = checkNewSchema('SSF', 25, [
    'FEATURE_ID', 'DISPLAY_NAME', 'CATEGORY_LABEL', 'FEATURE_KIND', 'POLARITY_KIND',
    'COORDINATE_SYSTEM', 'GEOMETRY_KIND', 'TIER', 'OBSERVED_AT', 'CARRINGTON_ROTATION',
    'REGION_NUMBER', 'IS_POLAR', 'CENTROID_LON_DEG', 'CENTROID_LAT_DEG', 'AREA_MSH',
    'MEAN_BR_GAUSS', 'MAX_BR_GAUSS', 'SOURCE_SURFACE_RSUN',
  ]);
  const bftMeta = checkNewSchema('BFT', 25, [
    'FEATURE_ID', 'NAIF_ID', 'BODY_NAME', 'NAME', 'CATEGORY_LABEL', 'FEATURE_CLASS',
    'TIER', 'COORDINATE_SYSTEM', 'GEOMETRY_KIND', 'TEMPORAL_MODE', 'LATITUDE_DEG',
    'LONGITUDE_DEG', 'DIAMETER_KM', 'AREA_KM2', 'INNER_RADIUS_KM', 'OUTER_RADIUS_KM',
    'DRIFT_RATE_DEG_DAY', 'PAIRED_IMAGERY_ID',
  ]);
  const sroModel = parseIdl(schemaRoot, 'SRO');

  // ---- b. JS -> C++ -> Go -> JS wire round-trip for $SSF, $BFT, $SRO.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const [SSF, BFT, SRO, SWS, REC] = await Promise.all([
    import(pathToFileURL(path.join(root, 'lib/js/SSF/main.js'))),
    import(pathToFileURL(path.join(root, 'lib/js/BFT/main.js'))),
    import(pathToFileURL(path.join(root, 'lib/js/SRO/main.js'))),
    import(pathToFileURL(path.join(root, 'lib/js/SWS/main.js'))),
    import(pathToFileURL(path.join(root, 'lib/js/REC/main.js'))),
  ]);
  const T = (cls, v) => Object.assign(new cls(), v);

  const mkPvn = (Mod, sourceId, originator, licenseId, lineage) => T(Mod.PVNT, {
    SOURCE_ID: sourceId,
    SOURCE_KIND: Mod.pvnSourceKind.Observation,
    ORIGINATOR: originator,
    PROVIDER_ID: 'solar-synoptic',
    PRODUCER: 'solar-atlas-schemas.mjs',
    LICENSE_CLASS: Mod.pvnLicenseClass.Reproducible,
    LICENSE_ID: licenseId,
    LINEAGE: lineage,
  });

  const ssfStated = T(SSF.SSFT, {
    FEATURE_ID: 'CH09-',
    DISPLAY_NAME: 'CH09-',
    CATEGORY_LABEL: 'CORONAL HOLES',
    FEATURE_KIND: SSF.ssfFeatureType.CORONAL_HOLE,
    POLARITY_KIND: SSF.ssfPolarity.NEGATIVE,
    COORDINATE_SYSTEM: SSF.ssfCoordinateFrame.CARRINGTON,
    GEOMETRY_KIND: SSF.ssfGeometryType.POLYGON,
    TIER: SSF.ssfImportanceTier.MAJOR,
    OBSERVED_AT: '2026-12-09T12:14:00Z',
    VALID_FROM: '2026-12-09T12:14:00Z',
    VALID_UNTIL: '2026-12-09T18:14:00Z',
    CARRINGTON_ROTATION: 2318,
    HAS_CARRINGTON_ROTATION: true,
    REGION_NUMBER: 0,
    HAS_REGION_NUMBER: false,
    IS_POLAR: false,
    CENTROID_LON_DEG: 194.5,
    CENTROID_LAT_DEG: -24.2,
    HAS_CENTROID: true,
    BOUNDING_RADIUS_DEG: 16.8,
    AREA_MSH: 48200.0,
    HAS_AREA_MSH: true,
    MEAN_BR_GAUSS: -14.7,
    MAX_BR_GAUSS: 42.3,
    HAS_MAGNETIC_STATS: true,
    SOURCE_SURFACE_RSUN: 2.5,
    HAS_SOURCE_SURFACE_RSUN: true,
    CHIRALITY: '',
    DESCRIPTION: 'Negative-polarity southern coronal hole verified against GONG synoptic Br and GOES-19 SUVI thematic map.',
    SOURCE_CID: 'f01551220' + 'a'.repeat(64),
    SOURCE_DIGEST: 'a'.repeat(64),
    RETRIEVED_AT: '2026-12-09T12:55:00Z',
    LONGITUDES_DEG: [182.0, 206.0, 209.5, 190.0, 182.0],
    LATITUDES_DEG: [-12.0, -18.5, -34.0, -36.5, -12.0],
    ALTITUDE_RSUN: [1.0, 1.0, 1.0, 1.0, 1.0],
    RING_OFFSETS: [0],
    PROVENANCE: mkPvn(SSF, 'gong-suvi-hek', 'NSO GONG / NOAA GOES-19 SUVI', 'public-domain-us-government-work', 'PFSS Br polarity + SUVI L2 boundary'),
  });

  const bftStated = T(BFT.BFTT, {
    FEATURE_ID: 'iau:301:tycho',
    NAIF_ID: 301,
    BODY_NAME: 'Moon',
    NAME: 'Tycho',
    CATEGORY_LABEL: 'MAJOR CRATERS',
    FEATURE_CLASS: BFT.bftFeatureClass.CRATER,
    TIER: BFT.bftImportanceTier.MAJOR,
    COORDINATE_SYSTEM: BFT.bftCoordinateFrame.MOON_ME,
    GEOMETRY_KIND: BFT.bftGeometryType.CIRCLE,
    TEMPORAL_MODE: BFT.bftTemporalMode.STATIC,
    LATITUDE_DEG: -43.31,
    LONGITUDE_DEG: 348.64,
    ALTITUDE_M: 0.0,
    HAS_ALTITUDE_M: false,
    DIAMETER_KM: 85.29,
    HAS_DIAMETER_KM: true,
    AREA_KM2: 5713.0,
    HAS_AREA_KM2: true,
    INNER_RADIUS_KM: 0.0,
    OUTER_RADIUS_KM: 0.0,
    HAS_ANNULUS_RADII_KM: false,
    DRIFT_RATE_DEG_DAY: 0.0,
    HAS_DRIFT_RATE: false,
    EPOCH: '2026-12-09T00:00:00Z',
    VALID_FROM: '',
    VALID_UNTIL: '',
    DEFAULT_COLOR_HEX: '#d6e4ff',
    PAIRED_IMAGERY_ID: 'lro-wac',
    IAU_DESCRIPTOR: 'Crater',
    DESCRIPTION: 'Prominent young Copernican ray crater in the southern lunar highlands (IAU/USGS Gazetteer of Planetary Nomenclature).',
    SOURCE_CID: 'f01551220' + 'b'.repeat(64),
    SOURCE_DIGEST: 'b'.repeat(64),
    RETRIEVED_AT: '2026-12-09T12:00:00Z',
    ALIASES: ['Tycho Crater'],
    LONGITUDES_DEG: [],
    LATITUDES_DEG: [],
    ALTITUDES_M: [],
    RING_OFFSETS: [],
    PROVENANCE: mkPvn(BFT, 'iau-usgs-gpn', 'IAU / USGS Astrogeology', 'public-domain-us-government-work', 'IAU Gazetteer of Planetary Nomenclature'),
  });

  const sroStated = T(SRO.SROT, {
    REGION_NUMBER: 4587,
    REGION_AUTHORITY: 'NOAA/SWPC',
    ISSUED_AT: '2026-12-09T00:30:00Z',
    OBSERVED_DATE: '2026-12-09',
    POSITION_EPOCH: '2026-12-09T00:00:00Z',
    REGION_KIND: SRO.sroRegionKind.SUNSPOT_GROUP,
    LOCATION_TOKEN: 'S03W19',
    HG_LATITUDE_DEG: -3.0,
    HG_LONGITUDE_DEG: 19.0,
    CARRINGTON_LONGITUDE_DEG: 110.0,
    AREA_MSH: 330.0,
    LONGITUDINAL_EXTENT_DEG: 7.0,
    SPOT_COUNT: 19,
    HAS_SPOT_COUNT: true,
    MCINTOSH_CLASS: 'Dki',
    MAGNETIC_CLASS: 'Beta',
    PROVENANCE: mkPvn(SRO, 'noaa-swpc', 'NOAA SWPC', 'public-domain-us-government-work', 'solar_regions.json'),
    SOURCE_CID: 'f01551220' + 'c'.repeat(64),
    SOURCE_DIGEST: 'c'.repeat(64),
    RETRIEVED_AT: '2026-12-09T13:47:00Z',
    REGION_STATUS: SRO.sroRegionLifecycle.ACTIVE,
    FIRST_SEEN_AT: '2026-12-02T06:03:17Z',
    BOUNDARY_LON_DEG: [106.5, 113.5, 113.5, 106.5, 106.5],
    BOUNDARY_LAT_DEG: [-5.0, -5.0, -1.0, -1.0, -5.0],
    C_FLARE_PROB_PCT: 65.0,
    M_FLARE_PROB_PCT: 15.0,
    X_FLARE_PROB_PCT: 1.0,
    PROTON_PROB_PCT: 1.0,
  });

  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'FlatBuffers C++ headers present');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdssolar\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');

  const wireRoundtrip = (code, Mod, model, statedObj) => {
    const encode = (o) => {
      const b = new fb.Builder(4096);
      Mod[code][`finish${code}Buffer`](b, o.pack(b));
      return Buffer.from(b.asUint8Array());
    };
    const decode = (f) => Mod[code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(fs.readFileSync(f)))).unpack();

    const visited = new Set();
    const populated = populate(model, Mod, code, visited);
    assert.deepEqual([...visited].sort(), closure(model, code).sort(), `${code}: every reachable table populated`);

    const dir = path.join(tmp, `wire-${code}`);
    fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
    const messages = [['populated', populated], ['stated', statedObj]];
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(o));
    const jsBytes = fs.readFileSync(file('stated', 'js'));
    assert.ok(Mod[code].bufferHasIdentifier(new fb.ByteBuffer(jsBytes)), `$${code} file identifier present`);

    const copyTables = closure(model, code);
    fs.writeFileSync(
      path.join(dir, 'copy.cpp'),
      '#include <cmath>\n#include <ctime>\n#undef DOMAIN\n#undef TIME_UTC\n#undef BYTE_ORDER\n'
        + cppCopySource({ model, root: code, include: `${code}/main_generated.h`, populated: copyTables }),
    );
    run('tar', ['-xzf', path.join(root, `dist/${code}/${code}.cpp.tar.gz`), '-C', path.join(dir, 'cpp')]);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);

    const goDir = path.join(tmp, `go${code}`);
    run('cp', ['-R', path.join(root, `lib/go/${code}`), goDir]);
    run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goCopySource({ model, root: code, pkg: code, populated: copyTables }));
    fs.mkdirSync(path.join(tmp, `run${code}`));
    fs.writeFileSync(
      path.join(tmp, `run${code}/main.go`),
      `package main\nimport (\n "os"\n p "sdssolar/go${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`,
    );
    run('go', ['run', '-mod=mod', `./run${code}`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);

    for (const [name, o] of messages) {
      const bytes = fs.readFileSync(file(name, 'js'));
      const dJs = diffPath(decode(file(name, 'js')), o);
      assert.ok(dJs === null, `${code} ${name}: JS round-trip mismatch: ${dJs}`);
      for (const leg of ['cpp', 'go']) {
        const dLeg = diffPath(decode(file(name, leg)), o);
        assert.ok(dLeg === null, `${code} ${name}: ${leg} round-trip mismatch: ${dLeg}`);
        assert.equal(Buffer.compare(encode(decode(file(name, leg))), bytes), 0, `${code} ${name}: ${leg} re-encodes byte-identical to JS`);
      }
    }
    return jsBytes;
  };

  const ssfBytes = wireRoundtrip('SSF', SSF, ssfMeta.model, ssfStated);
  const bftBytes = wireRoundtrip('BFT', BFT, bftMeta.model, bftStated);
  wireRoundtrip('SRO', SRO, sroModel, sroStated);

  // ---- c. $SWS additive swsQuantity enum members round-trip.
  const expectedSwsQuantities = [
    'SwpcSunspotNumber', 'FlareProbC24h', 'FlareProbM24h', 'FlareProbX24h',
    'FlareProbMPlus24h', 'ProtonProbS1_24h',
  ];
  for (const qName of expectedSwsQuantities) {
    assert.equal(typeof SWS.swsQuantity[qName], 'number', `SWS.swsQuantity.${qName} must exist`);
    const rec = T(SWS.SWST, {
      SERIES_ID: `test:${qName}`,
      QUANTITY: SWS.swsQuantity[qName],
      QUANTITY_NAME: qName,
      UNITS: qName === 'SwpcSunspotNumber' ? '1' : '%',
      PLATFORM: 'CCMC_MAGPY',
      EPOCHS_MS: [1796817600000n],
      VALUES: [15.0],
      PROVENANCE: mkPvn(SWS, 'ccmc-flare-scoreboard', 'NASA CCMC', 'public-domain-us-government-work', 'HAPI 3.0'),
    });
    const b = new fb.Builder(1024);
    SWS.SWS.finishSWSBuffer(b, rec.pack(b));
    const back = SWS.SWS.getRootAsSWS(new fb.ByteBuffer(b.asUint8Array())).unpack();
    assert.equal(back.QUANTITY, SWS.swsQuantity[qName], `SWS ${qName} round-trip`);
    assert.deepEqual(back.VALUES, [15.0]);
  }

  // ---- d. Flatc JSON <-> binary round-trip for $SSF and $BFT.
  const flatc = await FlatcRunner.init();
  const pvnIdl = fs.readFileSync(path.join(schemaRoot, 'PVN/main.fbs'), 'utf8');
  for (const [code, Mod, rawIdl, bytes, stated] of [
    ['SSF', SSF, ssfMeta.rawIdl, ssfBytes, ssfStated],
    ['BFT', BFT, bftMeta.rawIdl, bftBytes, bftStated],
  ]) {
    const schemaInput = {
      entry: `/schema/${code}/main.fbs`,
      files: {
        [`/schema/${code}/main.fbs`]: rawIdl,
        '/schema/PVN/main.fbs': pvnIdl,
      },
    };
    const sized = new Uint8Array(4 + bytes.length);
    new DataView(sized.buffer).setUint32(0, bytes.length, true);
    sized.set(bytes, 4);
    const jsonText = flatc.generateJSON(schemaInput, { path: `/${code}.bin`, data: sized }, { strictJson: true });
    const parsed = JSON.parse(jsonText);
    for (const key of Object.keys(parsed)) {
      assert.equal(key, key.toUpperCase(), `${code} JSON key ${key} must be UPPER_SNAKE_CASE`);
    }
    const backSized = flatc.generateBinary(schemaInput, jsonText);
    const backBare = backSized.subarray(4);
    assert.ok(Mod[code].bufferHasIdentifier(new fb.ByteBuffer(backBare)), `${code} binary from JSON has $${code}`);
    const dJson = diffPath(Mod[code][`getRootAs${code}`](new fb.ByteBuffer(backBare)).unpack(), stated);
    assert.ok(dJson === null, `${code} JSON <-> binary round-trip mismatch: ${dJson}`);
  }

  // ---- e. $REC wide-record dispatch (BFT=313, SSF=314).
  const recBuilder = new fb.Builder(16384);
  const recObj = T(REC.RECT, {
    version: 'solar-atlas-e2e',
    RECORDS: [
      T(REC.RecordT, {
        value_type: REC.RecordType.NONE,
        standard: 'BFT',
        EXTENDED_TYPE: REC.RecordTypeExtended.BFT,
        EXTENDED_VALUE: [...bftBytes],
      }),
      T(REC.RecordT, {
        value_type: REC.RecordType.NONE,
        standard: 'SSF',
        EXTENDED_TYPE: REC.RecordTypeExtended.SSF,
        EXTENDED_VALUE: [...ssfBytes],
      }),
    ],
  });
  REC.REC.finishRECBuffer(recBuilder, recObj.pack(recBuilder));
  const recBytes = recBuilder.asUint8Array();
  assert.ok(REC.REC.bufferHasIdentifier(new fb.ByteBuffer(recBytes)), '$REC identifier present');
  const recBack = REC.REC.getRootAsREC(new fb.ByteBuffer(recBytes)).unpack();
  assert.equal(recBack.RECORDS.length, 2);
  assert.equal(recBack.RECORDS[0].standard, 'BFT');
  assert.equal(recBack.RECORDS[0].EXTENDED_TYPE, 313);
  assert.equal(recBack.RECORDS[1].standard, 'SSF');
  assert.equal(recBack.RECORDS[1].EXTENDED_TYPE, 314);
  assert.equal(diffPath(BFT.BFT.getRootAsBFT(new fb.ByteBuffer(new Uint8Array(recBack.RECORDS[0].EXTENDED_VALUE))).unpack(), bftStated), null);
  assert.equal(diffPath(SSF.SSF.getRootAsSSF(new fb.ByteBuffer(new Uint8Array(recBack.RECORDS[1].EXTENDED_VALUE))).unpack(), ssfStated), null);

  console.log('PASS: $BFT (313), $SSF (314), $SRO additive, $SWS additive — IDL/FlatSQL leading-run, JS<->C++<->Go wire parity, Flatc JSON<->binary, and $REC wide dispatch verified.');
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
