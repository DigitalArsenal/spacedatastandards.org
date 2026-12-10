#!/usr/bin/env node
// One E2E for Track C Stage 1 (DigitalArsenal/spacedatanetwork-stack#1935):
//   a. Additive-only extension of $WXF (`wxfVariable` 50..56 and `wxfLevelKind` 9..10).
//   b. Canonical $WXA (Weather Alert / Advisory, wide ordinal 329): IDL rules,
//      file_identifier "$WXA", root_type WXA, no reserved MIN/MAX members,
//      no libc macro collisions, no enum/field shadows, fbjson root types.
//   c. JS -> C++ -> Go -> JS byte-exact wire round trips of every reachable table
//      and concrete weather/alert payloads for both $WXA and $WXF, plus NaN/-1
//      absence defaults on minimal $WXA records.
//   d. flatc JSON <-> binary round trip with IDL-exact UPPER_SNAKE_CASE keys.
//   e. $REC wide-record dispatch (WXA = 329) and union dispatch (WXF).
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
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-wxf-wxa-e2e-'));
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
  if (typeof a === 'number' && typeof b === 'number' && Number.isNaN(a) && Number.isNaN(b)) return null;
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
  // ---- a. IDL rules, append-only ordinals, and wide-record registration.
  const ordinalsDoc = JSON.parse(fs.readFileSync(path.join(schemaRoot, 'REC/RECORDTYPE_ORDINALS.json'), 'utf8'));
  const wideWxa = ordinalsDoc.extended_ordinals.WXA;
  assert.equal(wideWxa, 329, 'WXA must hold wide ordinal 329');
  assert.equal(ordinalsDoc.ordinals.WXA, undefined, 'WXA must not enter the frozen union RecordType');
  assert.ok(Number.isInteger(ordinalsDoc.ordinals.WXF) && ordinalsDoc.ordinals.WXF >= 1, 'WXF remains in union RecordType');

  for (const code of ['WXA', 'WXF']) {
    const rawIdl = fs.readFileSync(path.join(schemaRoot, `${code}/main.fbs`), 'utf8');
    assert.match(rawIdl, new RegExp(`file_identifier "\\$${code}";`));
    assert.match(rawIdl, new RegExp(`root_type ${code};`));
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
        assert.equal(f.name, f.name.toUpperCase(), `${code}.${tableName}.${f.name}: UPPER_SNAKE_CASE required`);
        if (model.enums.has(f.elem)) {
          assert.notEqual(camel(f.name).toLowerCase(), f.elem.toLowerCase(), `${code}.${tableName}.${f.name}: enum shadow`);
        }
      }
    }
    const fbjson = JSON.parse(fs.readFileSync(path.join(root, `lib/fbjson/${code}/main.fb.schema.json`), 'utf8'));
    assert.equal(fbjson['x-flatbuffer-root-type'], code);
  }

  // ---- b. Import generated JS bindings and verify exact ordinals.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const [WXA, WXF, REC] = await Promise.all([
    import(pathToFileURL(path.join(root, 'lib/js/WXA/main.js'))),
    import(pathToFileURL(path.join(root, 'lib/js/WXF/main.js'))),
    import(pathToFileURL(path.join(root, 'lib/js/REC/main.js'))),
  ]);
  const T = (cls, v) => Object.assign(new cls(), v);

  // Additive-only $WXF enum ordinal checks (and exact prefix check vs origin/main).
  const baseWxf = run('git', ['-C', root, 'show', 'origin/main:schema/WXF/main.fbs']);
  const parseEnumMembers = (idl, enumName) => {
    const m = idl.match(new RegExp(`enum\\s+${enumName}\\s*:\\s*\\w+\\s*\\{([^}]*)\\}`, 's'));
    assert.ok(m, `enum ${enumName} found`);
    return m[1].replace(/\/\/[^\n]*/g, '').split(',').map((s) => s.trim()).filter(Boolean).map((s) => s.split('=')[0].trim());
  };
  const curWxfIdl = fs.readFileSync(path.join(schemaRoot, 'WXF/main.fbs'), 'utf8');
  for (const [enumName, expectedAdded] of [
    ['wxfVariable', ['RadialVelocity', 'AzimuthalShear', 'SpectrumWidth', 'CloudBaseHeight', 'CloudCeilingHeight', 'FloodDepth', 'WaterSurfaceElevation']],
    ['wxfLevelKind', ['HeightAboveMeanSeaLevel', 'RadarElevationAngle']],
  ]) {
    const before = parseEnumMembers(baseWxf, enumName);
    const after = parseEnumMembers(curWxfIdl, enumName);
    assert.deepEqual(after.slice(0, before.length), before, `WXF.${enumName}: prefix must match origin/main byte-for-byte`);
    assert.deepEqual(after.slice(before.length), expectedAdded, `WXF.${enumName}: exact appended members`);
  }

  assert.equal(WXF.wxfVariable.Unspecified, 0);
  assert.equal(WXF.wxfVariable.RadarReflectivity, 44);
  assert.equal(WXF.wxfVariable.StormRelativeHelicity, 48);
  assert.equal(WXF.wxfVariable.DRegionAbsorptionMHz, 49);
  assert.equal(WXF.wxfVariable.RadialVelocity, 50);
  assert.equal(WXF.wxfVariable.AzimuthalShear, 51);
  assert.equal(WXF.wxfVariable.SpectrumWidth, 52);
  assert.equal(WXF.wxfVariable.CloudBaseHeight, 53);
  assert.equal(WXF.wxfVariable.CloudCeilingHeight, 54);
  assert.equal(WXF.wxfVariable.FloodDepth, 55);
  assert.equal(WXF.wxfVariable.WaterSurfaceElevation, 56);

  assert.equal(WXF.wxfLevelKind.Surface, 0);
  assert.equal(WXF.wxfLevelKind.CloudTop, 8);
  assert.equal(WXF.wxfLevelKind.HeightAboveMeanSeaLevel, 9);
  assert.equal(WXF.wxfLevelKind.RadarElevationAngle, 10);

  // $WXA enum checks.
  assert.equal(WXA.wxaHazardKind.Tornado, 0);
  assert.equal(WXA.wxaHazardKind.FlashFlood, 2);
  assert.equal(WXA.wxaHazardKind.Other, 9);
  assert.equal(WXA.wxaSeverity.Extreme, 0);
  assert.equal(WXA.wxaSeverity.Unknown, 4);
  assert.equal(WXA.wxaUrgency.Immediate, 0);
  assert.equal(WXA.wxaCertainty.Observed, 0);
  assert.equal(WXA.wxaStatus.Actual, 0);
  assert.equal(WXA.wxaMessageType.Alert, 0);
  assert.equal(REC.RecordTypeExtended.WXA, 329);

  // Minimal $WXA default verification (NaN floats and EF_SCALE_EST = -1).
  {
    const b = new fb.Builder(256);
    WXA.WXA.finishWXABuffer(b, T(WXA.WXAT, { ALERT_ID: 'urn:oid:2.49.0.1.840.0.minimal' }).pack(b));
    const back = WXA.WXA.getRootAsWXA(new fb.ByteBuffer(b.asUint8Array())).unpack();
    assert.equal(back.ALERT_ID, 'urn:oid:2.49.0.1.840.0.minimal');
    assert.equal(back.HAZARD_KIND, WXA.wxaHazardKind.Other);
    assert.equal(back.SEVERITY, WXA.wxaSeverity.Unknown);
    assert.equal(back.URGENCY, WXA.wxaUrgency.Unknown);
    assert.equal(back.CERTAINTY, WXA.wxaCertainty.Unknown);
    assert.equal(back.STATUS, WXA.wxaStatus.Actual);
    assert.equal(back.MESSAGE_TYPE, WXA.wxaMessageType.Alert);
    assert.equal(back.EF_SCALE_EST, -1);
    assert.ok(Number.isNaN(back.MAX_REFLECTIVITY_DBZ), 'MAX_REFLECTIVITY_DBZ defaults to NaN');
    assert.ok(Number.isNaN(back.ROTATION_SHEAR_S1), 'ROTATION_SHEAR_S1 defaults to NaN');
    assert.ok(Number.isNaN(back.CLOUD_BASE_M), 'CLOUD_BASE_M defaults to NaN');
    assert.ok(Number.isNaN(back.FLOOD_DEPTH_MAX_M), 'FLOOD_DEPTH_MAX_M defaults to NaN');
  }

  // ---- c. Concrete payloads + schema-populated payloads for JS -> C++ -> Go -> JS wire parity.
  const wxaModel = parseIdl(schemaRoot, 'WXA');
  const wxfModel = parseIdl(schemaRoot, 'WXF');

  const wxaVisited = new Set();
  const wxaPopulated = populate(wxaModel, WXA, 'WXA', wxaVisited);
  assert.deepEqual([...wxaVisited].sort(), closure(wxaModel, 'WXA').sort());

  const wxfVisited = new Set();
  const wxfPopulated = populate(wxfModel, WXF, 'WXF', wxfVisited);
  assert.deepEqual([...wxfVisited].sort(), closure(wxfModel, 'WXF').sort());

  const tornadoAlert = T(WXA.WXAT, {
    ALERT_ID: 'urn:oid:2.49.0.1.840.0.tuscaloosa-2011-04-27',
    SENDER_ID: 'w-nws.webmaster@noaa.gov',
    SENDER_NAME: 'NWS Birmingham AL',
    EVENT: 'Tornado Warning',
    HAZARD_KIND: WXA.wxaHazardKind.Tornado,
    SEVERITY: WXA.wxaSeverity.Extreme,
    URGENCY: WXA.wxaUrgency.Immediate,
    CERTAINTY: WXA.wxaCertainty.Observed,
    STATUS: WXA.wxaStatus.Actual,
    MESSAGE_TYPE: WXA.wxaMessageType.Alert,
    HEADLINE: 'Tornado Emergency for Tuscaloosa and Birmingham Metro',
    DESCRIPTION: 'Large and extremely dangerous tornado observed moving northeast at 45 mph.',
    INSTRUCTION: 'Take cover now in an interior room on the lowest floor.',
    AREA_DESC: 'Tuscaloosa, AL; Jefferson, AL',
    SENT_TIME_MS: 1303942200000n,
    EFFECTIVE_TIME_MS: 1303942200000n,
    ONSET_TIME_MS: 1303942200000n,
    EXPIRES_TIME_MS: 1303945800000n,
    RETRIEVED_AT: 1303942215000n,
    CENTROID_LAT_DEG: 33.2098,
    CENTROID_LON_DEG: -87.5692,
    CENTROID_ALT_M: 68.0,
    RECOMMENDED_CAMERA_ALT_M: 18500.0,
    MAX_REFLECTIVITY_DBZ: 68.5,
    ROTATION_SHEAR_S1: 0.03125,
    TORNADO_DAMAGE_THREAT: 'CATASTROPHIC',
    EF_SCALE_EST: 4,
    CLOUD_BASE_M: 650.0,
    FLOOD_DEPTH_MAX_M: 0.0,
    WXF_TILESET_CID: 'bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi',
    FLOOD_MESH_CID: '',
    ORIGIN_ID: 'api.weather.gov',
    SOURCE_URL: 'https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.tuscaloosa-2011-04-27',
    LICENSE_URL: 'https://www.weather.gov/disclaimer',
    CITATION: 'NOAA National Weather Service (Public Domain)',
    PRODUCER_PEER_ID: '12D3KooWWeatherIngest00000000000000000000000000000001',
    POLYGON_LON_DEG: [-87.72, -87.41, -87.38, -87.69, -87.72],
    POLYGON_LAT_DEG: [33.12, 33.12, 33.31, 33.31, 33.12],
    SAME_CODES: ['001125', '001073'],
    UGC_CODES: ['ALC125', 'ALC073'],
  });

  const floodAlert = T(WXA.WXAT, {
    ALERT_ID: 'urn:oid:2.49.0.1.840.0.eastridge-2025-08-12',
    SENDER_ID: 'w-nws.webmaster@noaa.gov',
    SENDER_NAME: 'NWS Morristown TN',
    EVENT: 'Flash Flood Warning',
    HAZARD_KIND: WXA.wxaHazardKind.FlashFlood,
    SEVERITY: WXA.wxaSeverity.Severe,
    URGENCY: WXA.wxaUrgency.Immediate,
    CERTAINTY: WXA.wxaCertainty.Observed,
    STATUS: WXA.wxaStatus.Actual,
    MESSAGE_TYPE: WXA.wxaMessageType.Alert,
    HEADLINE: 'Flash Flood Emergency for East Ridge and South Chickamauga Creek',
    DESCRIPTION: 'Life-threatening flash flooding ongoing across East Ridge, TN.',
    INSTRUCTION: 'Move to higher ground immediately.',
    AREA_DESC: 'Hamilton, TN',
    SENT_TIME_MS: 1755028800000n,
    EFFECTIVE_TIME_MS: 1755028800000n,
    ONSET_TIME_MS: 1755028800000n,
    EXPIRES_TIME_MS: 1755039600000n,
    RETRIEVED_AT: 1755028812000n,
    CENTROID_LAT_DEG: 34.9945,
    CENTROID_LON_DEG: -85.2527,
    CENTROID_ALT_M: 212.0,
    RECOMMENDED_CAMERA_ALT_M: 4200.0,
    MAX_REFLECTIVITY_DBZ: 58.0,
    ROTATION_SHEAR_S1: 0.0,
    TORNADO_DAMAGE_THREAT: '',
    EF_SCALE_EST: -1,
    CLOUD_BASE_M: 450.0,
    FLOOD_DEPTH_MAX_M: 2.75,
    WXF_TILESET_CID: 'bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi',
    FLOOD_MESH_CID: 'bafybeihkoviema7g3gxyt6la7vd5ho32ictqbilu3wnlo3rs7ewhnp7lly',
    ORIGIN_ID: 'api.weather.gov',
    SOURCE_URL: 'https://api.weather.gov/alerts/urn:oid:2.49.0.1.840.0.eastridge-2025-08-12',
    LICENSE_URL: 'https://www.weather.gov/disclaimer',
    CITATION: 'NOAA National Weather Service (Public Domain)',
    PRODUCER_PEER_ID: '12D3KooWWeatherIngest00000000000000000000000000000001',
    POLYGON_LON_DEG: [-85.31, -85.20, -85.20, -85.31, -85.31],
    POLYGON_LAT_DEG: [34.97, 34.97, 35.03, 35.03, 34.97],
    SAME_CODES: ['047065'],
    UGC_CODES: ['TNC065'],
  });

  const makeGrid = (lat0, lon0) => T(WXF.WXFGridT, {
    KIND: WXF.wxfGridKind.RegularLatLon,
    LAT0: lat0,
    LON0: lon0,
    DLAT: 0.01,
    DLON: 0.01,
    NLAT: 2,
    NLON: 2,
    PERIODIC_LON: false,
  });

  const wxfCases = [
    ['nexrad-radial-velocity', T(WXF.WXFT, {
      FIELD_ID: 'nexrad-kbmx-20110427-vr-0p5deg',
      MODEL_CLASS: WXF.wxfModelClass.Analysis,
      MODEL_ID: 'NEXRAD-L2-KBMX',
      VALID_TIME_MS: 1303942200000n,
      MEMBER_KIND: WXF.wxfMemberKind.Deterministic,
      VARIABLE: WXF.wxfVariable.RadialVelocity,
      VARIABLE_NAME: 'VEL',
      UNITS: 'm s-1',
      LEVEL_KIND: WXF.wxfLevelKind.RadarElevationAngle,
      LEVEL_VALUE: 0.5,
      TEMPORAL_KIND: WXF.wxfTemporalKind.Instantaneous,
      GRID: makeGrid(33.15, -87.60),
      TILE_COUNT: 1,
      VALUES_ENCODING: WXF.wxfValuesEncoding.InlineFloat32,
      VALUES: [-42.5, -18.25, 24.75, 51.0],
      VALUE_MIN: -42.5,
      VALUE_MAX: 51.0,
      ORIGIN_ID: 'unidata-nexrad-level2',
      RETRIEVED_AT: 1303942260000n,
      LICENSE_CLASS: WXF.wxfLicenseClass.OpenAttribution,
      TIME_BASIS: WXF.wxfTimeBasis.ValidTimeOnly,
      SENSOR_ID: 'WSR-88D/KBMX',
      PLATFORM_LONGITUDE_DEG: -86.7697,
      PLATFORM_LATITUDE_DEG: 33.1722,
      PLATFORM_HEIGHT_M: 196.6,
    })],
    ['mrms-azshear-msl', T(WXF.WXFT, {
      FIELD_ID: 'mrms-azshear-3000m-msl',
      MODEL_CLASS: WXF.wxfModelClass.Analysis,
      MODEL_ID: 'NOAA-MRMS',
      VALID_TIME_MS: 1303942200000n,
      MEMBER_KIND: WXF.wxfMemberKind.Deterministic,
      VARIABLE: WXF.wxfVariable.AzimuthalShear,
      VARIABLE_NAME: 'AzShear_0-2kmAGL',
      UNITS: 's-1',
      LEVEL_KIND: WXF.wxfLevelKind.HeightAboveMeanSeaLevel,
      LEVEL_VALUE: 3000.0,
      TEMPORAL_KIND: WXF.wxfTemporalKind.Instantaneous,
      GRID: makeGrid(33.15, -87.60),
      TILE_COUNT: 1,
      VALUES_ENCODING: WXF.wxfValuesEncoding.InlineFloat32,
      VALUES: [0.0078125, 0.015625, 0.0234375, 0.03125],
      VALUE_MIN: 0.0078125,
      VALUE_MAX: 0.03125,
      ORIGIN_ID: 'mrms.ncep.noaa.gov',
      RETRIEVED_AT: 1303942260000n,
      LICENSE_CLASS: WXF.wxfLicenseClass.OpenAttribution,
      TIME_BASIS: WXF.wxfTimeBasis.ValidTimeOnly,
      PLATFORM_LONGITUDE_DEG: -86.7697,
      PLATFORM_LATITUDE_DEG: 33.1722,
      PLATFORM_HEIGHT_M: 196.6,
    })],
    ['nexrad-spectrum-width', T(WXF.WXFT, {
      FIELD_ID: 'nexrad-kbmx-sw-1p5deg',
      MODEL_CLASS: WXF.wxfModelClass.Analysis,
      MODEL_ID: 'NEXRAD-L2-KBMX',
      VALID_TIME_MS: 1303942200000n,
      MEMBER_KIND: WXF.wxfMemberKind.Deterministic,
      VARIABLE: WXF.wxfVariable.SpectrumWidth,
      VARIABLE_NAME: 'SW',
      UNITS: 'm s-1',
      LEVEL_KIND: WXF.wxfLevelKind.RadarElevationAngle,
      LEVEL_VALUE: 1.5,
      TEMPORAL_KIND: WXF.wxfTemporalKind.Instantaneous,
      GRID: makeGrid(33.15, -87.60),
      TILE_COUNT: 1,
      VALUES_ENCODING: WXF.wxfValuesEncoding.InlineFloat32,
      VALUES: [2.5, 4.0, 6.25, 9.5],
      VALUE_MIN: 2.5,
      VALUE_MAX: 9.5,
      ORIGIN_ID: 'unidata-nexrad-level2',
      RETRIEVED_AT: 1303942260000n,
      LICENSE_CLASS: WXF.wxfLicenseClass.OpenAttribution,
      TIME_BASIS: WXF.wxfTimeBasis.ValidTimeOnly,
      PLATFORM_LONGITUDE_DEG: -86.7697,
      PLATFORM_LATITUDE_DEG: 33.1722,
      PLATFORM_HEIGHT_M: 196.6,
    })],
    ['metar-cloud-base', T(WXF.WXFT, {
      FIELD_ID: 'metar-cloud-base-ktcl',
      MODEL_CLASS: WXF.wxfModelClass.Analysis,
      MODEL_ID: 'NOAA-METAR',
      VALID_TIME_MS: 1303942200000n,
      MEMBER_KIND: WXF.wxfMemberKind.Deterministic,
      VARIABLE: WXF.wxfVariable.CloudBaseHeight,
      VARIABLE_NAME: 'CLOUD_BASE',
      UNITS: 'm',
      LEVEL_KIND: WXF.wxfLevelKind.HeightAboveGround,
      LEVEL_VALUE: 0.0,
      TEMPORAL_KIND: WXF.wxfTemporalKind.Instantaneous,
      GRID: makeGrid(33.22, -87.61),
      TILE_COUNT: 1,
      VALUES_ENCODING: WXF.wxfValuesEncoding.InlineFloat32,
      VALUES: [600.0, 650.0, 700.0, 750.0],
      VALUE_MIN: 600.0,
      VALUE_MAX: 750.0,
      ORIGIN_ID: 'aviationweather.gov',
      RETRIEVED_AT: 1303942260000n,
      LICENSE_CLASS: WXF.wxfLicenseClass.OpenAttribution,
      TIME_BASIS: WXF.wxfTimeBasis.ValidTimeOnly,
      PLATFORM_LONGITUDE_DEG: -87.6114,
      PLATFORM_LATITUDE_DEG: 33.2206,
      PLATFORM_HEIGHT_M: 52.0,
    })],
    ['metar-cloud-ceiling', T(WXF.WXFT, {
      FIELD_ID: 'metar-cloud-ceiling-ktcl',
      MODEL_CLASS: WXF.wxfModelClass.Analysis,
      MODEL_ID: 'NOAA-METAR',
      VALID_TIME_MS: 1303942200000n,
      MEMBER_KIND: WXF.wxfMemberKind.Deterministic,
      VARIABLE: WXF.wxfVariable.CloudCeilingHeight,
      VARIABLE_NAME: 'CEILING_AGL',
      UNITS: 'm',
      LEVEL_KIND: WXF.wxfLevelKind.HeightAboveGround,
      LEVEL_VALUE: 0.0,
      TEMPORAL_KIND: WXF.wxfTemporalKind.Instantaneous,
      GRID: makeGrid(33.22, -87.61),
      TILE_COUNT: 1,
      VALUES_ENCODING: WXF.wxfValuesEncoding.InlineFloat32,
      VALUES: [900.0, 950.0, 1000.0, 1050.0],
      VALUE_MIN: 900.0,
      VALUE_MAX: 1050.0,
      ORIGIN_ID: 'aviationweather.gov',
      RETRIEVED_AT: 1303942260000n,
      LICENSE_CLASS: WXF.wxfLicenseClass.OpenAttribution,
      TIME_BASIS: WXF.wxfTimeBasis.ValidTimeOnly,
      PLATFORM_LONGITUDE_DEG: -87.6114,
      PLATFORM_LATITUDE_DEG: 33.2206,
      PLATFORM_HEIGHT_M: 52.0,
    })],
    ['flood-depth', T(WXF.WXFT, {
      FIELD_ID: 'eastridge-flood-depth-20250812',
      MODEL_CLASS: WXF.wxfModelClass.NumericalRegional,
      MODEL_ID: 'SDN-FLOOD-SOLVER',
      VALID_TIME_MS: 1755028800000n,
      MEMBER_KIND: WXF.wxfMemberKind.Deterministic,
      VARIABLE: WXF.wxfVariable.FloodDepth,
      VARIABLE_NAME: 'INUNDATION_DEPTH',
      UNITS: 'm',
      LEVEL_KIND: WXF.wxfLevelKind.Surface,
      LEVEL_VALUE: 0.0,
      TEMPORAL_KIND: WXF.wxfTemporalKind.Instantaneous,
      GRID: makeGrid(34.99, -85.26),
      TILE_COUNT: 1,
      VALUES_ENCODING: WXF.wxfValuesEncoding.InlineFloat32,
      VALUES: [0.0, 0.5, 1.75, 2.75],
      VALUE_MIN: 0.0,
      VALUE_MAX: 2.75,
      ORIGIN_ID: 'sdn.spaceaware.io',
      RETRIEVED_AT: 1755028860000n,
      LICENSE_CLASS: WXF.wxfLicenseClass.OpenAttribution,
      TIME_BASIS: WXF.wxfTimeBasis.ValidTimeOnly,
      PLATFORM_LONGITUDE_DEG: -85.2527,
      PLATFORM_LATITUDE_DEG: 34.9945,
      PLATFORM_HEIGHT_M: 212.0,
    })],
    ['water-surface-elevation', T(WXF.WXFT, {
      FIELD_ID: 'eastridge-wse-20250812',
      MODEL_CLASS: WXF.wxfModelClass.NumericalRegional,
      MODEL_ID: 'SDN-FLOOD-SOLVER',
      VALID_TIME_MS: 1755028800000n,
      MEMBER_KIND: WXF.wxfMemberKind.Deterministic,
      VARIABLE: WXF.wxfVariable.WaterSurfaceElevation,
      VARIABLE_NAME: 'WSE_MSL',
      UNITS: 'm',
      LEVEL_KIND: WXF.wxfLevelKind.HeightAboveMeanSeaLevel,
      LEVEL_VALUE: 214.75,
      TEMPORAL_KIND: WXF.wxfTemporalKind.Instantaneous,
      GRID: makeGrid(34.99, -85.26),
      TILE_COUNT: 1,
      VALUES_ENCODING: WXF.wxfValuesEncoding.InlineFloat32,
      VALUES: [212.0, 212.5, 213.75, 214.75],
      VALUE_MIN: 212.0,
      VALUE_MAX: 214.75,
      ORIGIN_ID: 'sdn.spaceaware.io',
      RETRIEVED_AT: 1755028860000n,
      LICENSE_CLASS: WXF.wxfLicenseClass.OpenAttribution,
      TIME_BASIS: WXF.wxfTimeBasis.ValidTimeOnly,
      PLATFORM_LONGITUDE_DEG: -85.2527,
      PLATFORM_LATITUDE_DEG: 34.9945,
      PLATFORM_HEIGHT_M: 212.0,
    })],
  ];

  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'FlatBuffers C++ headers present');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdswx\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');

  async function verifyWireAndJson(code, model, mod, messages) {
    const encode = (o) => {
      const b = new fb.Builder(4096);
      mod[code][`finish${code}Buffer`](b, o.pack(b));
      return Buffer.from(b.asUint8Array());
    };
    const decode = (f) => mod[code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(fs.readFileSync(f)))).unpack();

    const dir = path.join(tmp, `wire-${code}`);
    fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
    for (const [name, o] of messages) {
      const buf = encode(o);
      assert.ok(mod[code].bufferHasIdentifier(new fb.ByteBuffer(buf)), `$${code} ${name} file identifier present`);
      fs.writeFileSync(file(name, 'js'), buf);
    }

    const copyTables = closure(model, code, { arms: allArms });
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
    const runDir = path.join(tmp, `run${code}`);
    fs.mkdirSync(runDir);
    fs.writeFileSync(
      path.join(runDir, 'main.go'),
      `package main\nimport (\n "os"\n p "sdswx/go${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`,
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
    return { encode, firstBytes: fs.readFileSync(file(messages[0][0], 'js')) };
  }

  const wxaMessages = [['tornado', tornadoAlert], ['flood', floodAlert], ['populated', wxaPopulated]];
  const wxfMessages = [...wxfCases, ['populated', wxfPopulated]];

  const { firstBytes: tornadoBytes } = await verifyWireAndJson('WXA', wxaModel, WXA, wxaMessages);
  const { firstBytes: nexradBytes } = await verifyWireAndJson('WXF', wxfModel, WXF, wxfMessages);

  // ---- d. flatc JSON <-> binary round trip with strict UPPER_SNAKE_CASE keys.
  const flatc = await FlatcRunner.init();
  const keys = (v) => (v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => (Array.isArray(v) ? keys(x) : [k, ...keys(x)])) : []);
  for (const [code, mod, obj, bytes] of [
    ['WXA', WXA, tornadoAlert, tornadoBytes],
    ['WXF', WXF, wxfCases[0][1], nexradBytes],
  ]) {
    const schemaInput = {
      entry: `/schema/${code}/main.fbs`,
      files: { [`/schema/${code}/main.fbs`]: fs.readFileSync(path.join(schemaRoot, code, 'main.fbs'), 'utf8') },
    };
    const sized = new Uint8Array(4 + bytes.length);
    new DataView(sized.buffer).setUint32(0, bytes.length, true);
    sized.set(bytes, 4);
    const jsonText = flatc.generateJSON(schemaInput, { path: `/${code}.bin`, data: sized }, { strictJson: true });
    for (const key of keys(JSON.parse(jsonText))) {
      assert.equal(key, key.toUpperCase(), `${code} JSON key ${key} must be UPPER_SNAKE_CASE`);
    }
    const backBare = flatc.generateBinary(schemaInput, jsonText).subarray(4);
    assert.ok(mod[code].bufferHasIdentifier(new fb.ByteBuffer(backBare)), `${code} binary from JSON has $${code} identifier`);
    const dJson = diffPath(mod[code][`getRootAs${code}`](new fb.ByteBuffer(backBare)).unpack(), obj);
    assert.ok(dJson === null, `${code} JSON <-> binary round-trip mismatch: ${dJson}`);
  }

  // ---- e. $REC encapsulation: WXA via wide ordinal 329, WXF via union RecordType.
  const recBuilder = new fb.Builder(8192);
  const recObj = T(REC.RECT, {
    version: 'wxf-wxa-e2e',
    RECORDS: [
      T(REC.RecordT, {
        value_type: REC.RecordType.NONE,
        standard: 'WXA',
        EXTENDED_TYPE: REC.RecordTypeExtended.WXA,
        EXTENDED_VALUE: [...tornadoBytes],
      }),
      T(REC.RecordT, {
        value_type: REC.RecordType.WXF,
        value: wxfCases[0][1],
        standard: 'WXF',
      }),
    ],
  });
  REC.REC.finishRECBuffer(recBuilder, recObj.pack(recBuilder));
  const recBytes = recBuilder.asUint8Array();
  assert.ok(REC.REC.bufferHasIdentifier(new fb.ByteBuffer(recBytes)), '$REC identifier present');
  const recBack = REC.REC.getRootAsREC(new fb.ByteBuffer(recBytes)).unpack();
  assert.equal(recBack.RECORDS.length, 2);
  assert.equal(recBack.RECORDS[0].value_type, REC.RecordType.NONE);
  assert.equal(recBack.RECORDS[0].standard, 'WXA');
  assert.equal(recBack.RECORDS[0].EXTENDED_TYPE, 329);
  const innerWxa = new fb.ByteBuffer(new Uint8Array(recBack.RECORDS[0].EXTENDED_VALUE));
  assert.ok(WXA.WXA.bufferHasIdentifier(innerWxa));
  assert.equal(diffPath(WXA.WXA.getRootAsWXA(innerWxa).unpack(), tornadoAlert), null, '$REC WXA wide dispatch mismatch');
  assert.equal(recBack.RECORDS[1].value_type, REC.RecordType.WXF);
  assert.equal(recBack.RECORDS[1].standard, 'WXF');
  assert.equal(diffPath(recBack.RECORDS[1].value, wxfCases[0][1]), null, '$REC WXF union dispatch mismatch');

  console.log('PASS wxf-wxa-weather: $WXF (+7 variables, +2 levels) & $WXA (wide ordinal 329) IDL rules, JS<->C++<->Go wire parity, flatc JSON<->binary, and $REC framing verified.');
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
