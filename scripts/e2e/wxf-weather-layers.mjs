#!/usr/bin/env node
// Offline E2E for the $WXF weather-layer variables (stack #3216). Fixture: 4 x 4 patches of public forecasts for
// 2026-12-19 00Z +6 h, each on its producer's own regular latitude-longitude grid, decoded by ecCodes from the
// objects named in it - NOAA GFS 0.25 deg GUST, CAPE and APTMP at 2 m (stack #3264), NOAA GEFS control 0.5 deg SNOD,
// WEASD and SNOWC, ECMWF IFS open-data wave model 0.25 deg swh, mwd and mwp (CC BY 4.0) - and the CAMS European air
// quality forecast 0.1 deg cells over Milan valid 2026-12-19 00Z as the Open-Meteo Air Quality API serves them
// (CC BY 4.0). Each is written as a size-prefixed $WXF with its new standard variable, read back and checked value for
// value; the GRIB2 code (and, for a height above ground, the level) ecCodes decoded for each must be the one the IDL
// comment and the record name. Bundles the committed generated TypeScript.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import * as fb from 'flatbuffers';

const root = fileURLToPath(new URL('../../', import.meta.url));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'wxf-layers-'));
try {
  await build({ entryPoints: [path.join(root, 'lib/ts/WXF/main.ts')], bundle: true,
    platform: 'node', format: 'esm', outfile: path.join(tmp, 'bindings.mjs'), logLevel: 'silent' });
  const S = await import(pathToFileURL(path.join(tmp, 'bindings.mjs')));
  const fix = JSON.parse(fs.readFileSync(path.join(root, 'scripts/fixtures/wxf-weather-layers.json')));
  const names = ['WindGust10m', 'ConvectiveAvailablePotentialEnergy', 'SignificantWaveHeight', 'MeanWaveDirection',
    'MeanWavePeriod', 'SnowDepth', 'SnowCoverFraction', 'SnowWaterEquivalent', 'PM2p5MassConcentration',
    'PM10MassConcentration', 'OzoneSurfaceConcentration', 'NitrogenDioxideSurfaceConcentration', 'AirQualityIndex',
    'ApparentTemperature2m'];
  names.forEach((n, i) => assert.equal(S.wxfVariable[n], S.wxfVariable.WaterSurfaceElevation + 1 + i, n)); // append-only, in order

  // The GRIB2 (discipline, category, number) triplets each new value's IDL comment names.
  const idl = fs.readFileSync(path.join(root, 'schema/WXF/main.fbs'), 'utf8');
  const enumBody = idl.slice(idl.indexOf('enum wxfVariable'), idl.indexOf('}', idl.indexOf('enum wxfVariable')));
  const commentCodes = (name) => {
    const at = enumBody.search(new RegExp(`^\\s*${name},?\\s*$`, 'm'));
    assert.ok(at > 0, `${name} in the IDL`);
    const doc = enumBody.slice(0, at).split('\n').reverse().slice(1);
    const lines = doc.slice(0, doc.findIndex((l) => !l.trim().startsWith('///'))).reverse().map((l) => l.trim().slice(3)).join(' ');
    return [...lines.matchAll(/discipline (\d+),\s+category (\d+),\s+number (\d+)/g)].map((m) => m.slice(1).map(Number).join('/'));
  };

  const t0 = Date.UTC(2026, 11, 19, 0);
  const gfs = { MODEL_CLASS: S.wxfModelClass.NumericalGlobalDeterministic, MODEL_ID: 'GFS', MEMBER_KIND: S.wxfMemberKind.Deterministic, ORIGIN_ID: 'noaa-gfs-bdp-pds.s3.amazonaws.com', INIT_TIME_MS: BigInt(t0), LEAD_HOURS: 6, VALID_TIME_MS: BigInt(t0 + 6 * 3.6e6) };
  const gefs = { ...gfs, MODEL_CLASS: S.wxfModelClass.NumericalGlobalEnsemble, MODEL_ID: 'GEFS', MEMBER_KIND: S.wxfMemberKind.Control, ORIGIN_ID: 'noaa-gefs-pds.s3.amazonaws.com' };
  const ecmwf = { ...gfs, MODEL_ID: 'IFS wave model', ORIGIN_ID: 'ecmwf-forecasts.s3.eu-central-1.amazonaws.com', SOURCE_URL: fix.ecmwf_wave.source,
    LICENSE_CLASS: S.wxfLicenseClass.OpenAttribution, LICENSE_URL: fix.ecmwf_wave.license };
  const cams = { MODEL_CLASS: S.wxfModelClass.NumericalRegional, MODEL_ID: 'CAMS European air quality forecast', MEMBER_KIND: S.wxfMemberKind.Unspecified,
    TIME_BASIS: S.wxfTimeBasis.ValidTimeOnly, VALID_TIME_MS: BigInt(Date.parse(fix.cams.valid)), ORIGIN_ID: 'air-quality-api.open-meteo.com', DATASET_ID: 'cams_europe',
    SOURCE_URL: fix.cams.source, LICENSE_CLASS: S.wxfLicenseClass.OpenAttribution, LICENSE_URL: fix.cams.license, CITATION: fix.cams.citation };
  const surface = { LEVEL_KIND: S.wxfLevelKind.Surface, TEMPORAL_KIND: S.wxfTemporalKind.Instantaneous };
  const g = fix.gfs, e = fix.gefs, w = fix.ecmwf_wave, c = fix.cams;
  const ug = 'μg/m³';
  assert.deepEqual([c.hourly_units.pm2_5, c.hourly_units.pm10, c.hourly_units.ozone, c.hourly_units.nitrogen_dioxide], [ug, ug, ug, ug], 'CAMS concentrations in ug m-3');
  const cases = [
    { name: 'WindGust10m', grib: g.GUST, grid: g.GUST.grid, values: g.GUST.values, units: 'm s-1', vn: 'GUST', meta: { ...gfs, SOURCE_URL: g.source }, ok: (v) => v >= 0 && v < 120 },
    { name: 'ConvectiveAvailablePotentialEnergy', grib: g.CAPE, grid: g.CAPE.grid, values: g.CAPE.values, units: 'J kg-1', vn: 'CAPE surface', meta: { ...gfs, SOURCE_URL: g.source }, ok: (v) => v >= 0 && v < 10000 },
    { name: 'ApparentTemperature2m', grib: g.APTMP, grid: g.APTMP.grid, values: g.APTMP.values, units: 'K', vn: 'APTMP', meta: { ...gfs, SOURCE_URL: g.source },
      level: { LEVEL_KIND: S.wxfLevelKind.HeightAboveGround, LEVEL_VALUE: 2 }, ok: (v) => v > 150 && v < 350 },
    { name: 'SignificantWaveHeight', grib: w.swh, grid: w.grid, values: w.swh.values, units: 'm', vn: 'swh', meta: ecmwf, ok: (v) => v > 0 && v < 30 },
    { name: 'MeanWaveDirection', grib: w.mwd, grid: w.grid, values: w.mwd.values, units: 'degree', vn: 'mwd', meta: ecmwf, ok: (v) => v >= 0 && v <= 360 },
    { name: 'MeanWavePeriod', grib: w.mwp, grid: w.grid, values: w.mwp.values, units: 's', vn: 'mwp', meta: ecmwf, ok: (v) => v > 0 && v < 30 },
    { name: 'SnowDepth', grib: e.SNOD, grid: e.grid, values: e.SNOD.values, units: 'm', vn: 'SNOD', meta: { ...gefs, SOURCE_URL: e.source_a }, ok: (v) => v > 0 && v < 20 },
    { name: 'SnowCoverFraction', grib: e.SNOWC, grid: e.grid, values: e.SNOWC.values.map((p) => p / 100), units: '1', vn: 'SNOWC', meta: { ...gefs, SOURCE_URL: e.source_b }, temporal: { TEMPORAL_KIND: S.wxfTemporalKind.Averaged, ACCUMULATION_HOURS: 6 }, ok: (v) => v >= 0 && v <= 1 },
    { name: 'SnowWaterEquivalent', grib: e.WEASD, grid: e.grid, values: e.WEASD.values, units: 'kg m-2', vn: 'WEASD', meta: { ...gefs, SOURCE_URL: e.source_a }, ok: (v) => v > 0 && v < 20000 },
    { name: 'PM2p5MassConcentration', grid: c.grid, values: c.pm2_5, units: 'ug m-3', vn: 'pm2_5', meta: cams, ok: (v) => v >= 0 && v < 2000 },
    { name: 'PM10MassConcentration', grid: c.grid, values: c.pm10, units: 'ug m-3', vn: 'pm10', meta: cams, ok: (v) => v >= 0 && v < 5000 },
    { name: 'OzoneSurfaceConcentration', grid: c.grid, values: c.ozone, units: 'ug m-3', vn: 'ozone', meta: cams, ok: (v) => v >= 0 && v < 1000 },
    { name: 'NitrogenDioxideSurfaceConcentration', grid: c.grid, values: c.nitrogen_dioxide, units: 'ug m-3', vn: 'nitrogen_dioxide', meta: cams, ok: (v) => v >= 0 && v < 1000 },
    { name: 'AirQualityIndex', grid: c.grid, values: c.european_aqi, units: '1', vn: 'EAQI', meta: cams, ok: (v) => v >= 0 && v < 1000 },
    { name: 'AirQualityIndex', grid: c.grid, values: c.us_aqi, units: '1', vn: 'US AQI', meta: cams, ok: (v) => v >= 0 && v <= 500 },
  ];
  // The CAMS cells Open-Meteo answered with are the grid's own cells, row-major from the first row.
  c.cell_centres.forEach(([lat, lon], k) => {
    assert.ok(Math.abs(lat - (c.grid.LAT0 + Math.floor(k / 4) * c.grid.DLAT)) < 1e-4 && Math.abs(lon - (c.grid.LON0 + (k % 4) * c.grid.DLON)) < 1e-4, `CAMS cell ${k}`);
  });
  for (const k of cases) {
    if (k.grib) assert.ok(commentCodes(k.name).includes(`${k.grib.grib2.discipline}/${k.grib.grib2.category}/${k.grib.grib2.number}`), `${k.name}: decoded GRIB2 code is the one the IDL names`);
    // GRIB2 code table 4.5, 103: specified height level above ground, in metres.
    if (k.level) assert.deepEqual(k.grib.level, { typeOfFirstFixedSurface: 103, level: k.level.LEVEL_VALUE }, `${k.name}: decoded level is the record's`);
    const values = Float32Array.from(k.values);
    assert.equal(values.length, 16, `${k.name}: 16 cells`);
    assert.ok(values.every((v) => Number.isFinite(v) && k.ok(v)), `${k.name}: plausible values`);
    assert.ok(new Set(values).size > 1, `${k.name}: the patch varies`);
    const record = Object.assign(new S.WXFT(), {
      FIELD_ID: `layers:${k.name}:${k.vn}`, VARIABLE: S.wxfVariable[k.name], VARIABLE_NAME: k.vn, UNITS: k.units, ...surface, ...(k.level || {}), ...(k.temporal || {}), ...k.meta,
      GRID: Object.assign(new S.WXFGridT(), { LAT0: k.grid.LAT0, LON0: k.grid.LON0, DLAT: k.grid.DLAT, DLON: k.grid.DLON, NLAT: 4, NLON: 4 }),
      VALUES_ENCODING: S.wxfValuesEncoding.InlineFloat32, VALUES: Array.from(values),
      VALUE_MIN: Math.min(...values), VALUE_MAX: Math.max(...values),
    });
    const b = new fb.Builder(512);
    b.finishSizePrefixed(record.pack(b), '$WXF');
    const bytes = b.asUint8Array();
    assert.equal(new DataView(bytes.buffer, bytes.byteOffset).getUint32(0, true), bytes.length - 4, 'size prefix');
    const bb = new fb.ByteBuffer(bytes.slice(4));
    assert.ok(S.WXF.bufferHasIdentifier(bb), '$WXF identifier');
    const back = S.WXF.getRootAsWXF(bb);
    assert.equal(S.wxfVariable[back.VARIABLE()], k.name);
    assert.equal(back.VARIABLE_NAME(), k.vn);
    assert.equal(back.UNITS(), k.units);
    assert.equal(back.LEVEL_KIND(), k.level ? k.level.LEVEL_KIND : S.wxfLevelKind.Surface);
    assert.equal(back.LEVEL_VALUE(), k.level ? k.level.LEVEL_VALUE : 0);
    assert.equal(back.TEMPORAL_KIND(), k.temporal ? k.temporal.TEMPORAL_KIND : S.wxfTemporalKind.Instantaneous);
    assert.equal(back.TIME_BASIS(), k.meta.TIME_BASIS ?? S.wxfTimeBasis.Initialization);
    assert.equal(back.VALID_TIME_MS(), k.meta.VALID_TIME_MS);
    assert.deepEqual([back.GRID().LAT0(), back.GRID().LON0(), back.GRID().DLAT(), back.GRID().DLON(), back.GRID().NLAT(), back.GRID().NLON()],
      [k.grid.LAT0, k.grid.LON0, k.grid.DLAT, k.grid.DLON, 4, 4]);
    assert.deepEqual(Array.from(back.valuesArray()), Array.from(values));
    assert.equal(back.VALUE_MAX(), Math.max(...values));
  }
  console.log(`wxf-weather-layers: ${names.length} variables, ${cases.length} records of 16 GFS / GEFS / ECMWF wave / CAMS cells round trip; GRIB2 codes match the IDL`);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
