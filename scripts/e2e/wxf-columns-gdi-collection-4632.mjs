#!/usr/bin/env node
// One E2E for 1.401.0 (stack #4632), for the data layers and the observed collection of the console (stack #4625):
// $WXF names the total ozone column and the carbon monoxide column, and $GDI the end of a collection and the source
// catalog's collection.
//
// lib/additive-wave.mjs says what it checks, against v1.400.0. Beside that, the figures of the cases agree with each
// other ("together") and FlatSQL finds the records by the new values. The Dobson unit is 2.6867e20 molecules per square
// meter; the collection id is that of NASA's MODIS/Aqua MYD04_L2 in the CMR form; every other figure is made up for the
// test. None is a reference.
import assert from 'node:assert/strict';
import { checkWave, members, near, openWave, strings } from './lib/additive-wave.mjs';

const wave = await openWave({
  added: {
    WXF: { wxfVariable: members(82, 'TotalColumnOzone', 'CarbonMonoxideColumnMassDensity') },
    GDI: { GDI: strings('IMAGE_END_TIME', 'COLLECTION_ID') },
  },
});
const { M, make } = wave;

const AVOGADRO = 6.02214076e23, DOBSON = 2.6867e20;
const column = (variable, name, UNITS, values) => make('WXF', 'WXF', {
  FIELD_ID: `wxf/example/column/${name}`, MODEL_CLASS: M.WXF.wxfModelClass.NumericalGlobalDeterministic, MEMBER_KIND: M.WXF.wxfMemberKind.Deterministic,
  VALID_TIME_MS: BigInt(Date.parse('2026-12-31T01:00:00Z')), VARIABLE: M.WXF.wxfVariable[variable], VARIABLE_NAME: name, UNITS,
  LEVEL_KIND: M.WXF.wxfLevelKind.EntireAtmosphere, TEMPORAL_KIND: M.WXF.wxfTemporalKind.Averaged, ACCUMULATION_HOURS: 1,
  GRID: make('WXF', 'WXFGrid', { LAT0: 25, LON0: -10, DLAT: 1, DLON: 60, NLAT: 1, NLON: 3 }),
  VALUES: values, VALUE_MIN: Math.min(...values), VALUE_MAX: Math.max(...values), TIME_BASIS: M.WXF.wxfTimeBasis.ValidTimeOnly,
});

const COLLECTION = 'C1443533683-LAADS';
const swath = (id, start, end) => make('GDI', 'GDI', { ID: id, ID_SENSOR: 'MODIS', IMAGE_TIME: start, IMAGE_END_TIME: end, COLLECTION_ID: COLLECTION });
const CASES = {
  WXF: {
    ozone: column('TotalColumnOzone', 'TO3', 'DU', [262.5, 300, 412.5]),
    carbonMonoxide: column('CarbonMonoxideColumnMassDensity', 'COCL', 'kg m-2', [6.1e-4, 1.02e-3, 2.4e-3]),
  },
  GDI: {
    first: swath('gdi/example/granule-1', '2026-12-31T10:00:00Z', '2026-12-31T10:05:00Z'),
    second: swath('gdi/example/granule-2', '2026-12-31T10:05:00Z', '2026-12-31T10:10:00Z'),
    photograph: make('GDI', 'GDI', { ID: 'gdi/example/photograph', IMAGE_TIME: '2026-12-31T10:00:00Z' }),
  },
};

const together = (read) => {
  // The columns: 300 DU of ozone are 6.4 g over a square meter, and air holds under a millionth of its 10 t in CO.
  near(read('WXF', 'ozone').VALUES[1] * DOBSON / AVOGADRO * 0.0479982, 6.424e-3, 1e-3, '300 DU of ozone in kg/m^2');
  for (const kg of read('WXF', 'carbonMonoxide').VALUES) assert.ok(kg > 1e-4 && kg / 1.03e4 < 1e-6, 'a carbon monoxide column in kg/m^2');
  // Granules of five minutes follow each other; a photograph has one time and states no end.
  const [first, second, photograph] = ['first', 'second', 'photograph'].map((name) => read('GDI', name));
  assert.equal(Date.parse(first.IMAGE_END_TIME) - Date.parse(first.IMAGE_TIME), 300_000);
  assert.equal(first.IMAGE_END_TIME, second.IMAGE_TIME);
  assert.deepEqual([photograph.IMAGE_END_TIME, photograph.COLLECTION_ID], [null, null]);
};

const sql = async (ingest) => {
  const [fields, images] = [await ingest('WXF'), await ingest('GDI')];
  assert.deepEqual(await fields(`SELECT VARIABLE_NAME FROM WXF WHERE VARIABLE = ${M.WXF.wxfVariable.TotalColumnOzone}`), [['TO3']]);
  assert.deepEqual(await images(`SELECT ID FROM GDI WHERE COLLECTION_ID = '${COLLECTION}' AND IMAGE_END_TIME > '2026-12-31T10:05:00Z'`), [['gdi/example/granule-2']]);
};

await checkWave(wave, {
  release: '1.401.0',
  prior: '1.400.0',
  cases: CASES,
  required: { WXF: { FIELD_ID: 'bare', GRID: make('WXF', 'WXFGrid') } },
  control: { code: 'GDI', name: 'first', field: 'COLLECTION_ID' },
  together,
  sql,
});
