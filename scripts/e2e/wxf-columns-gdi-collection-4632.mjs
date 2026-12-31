#!/usr/bin/env node
// One E2E for 1.401.0 (stack #4632), for the data layers and the observed collection of the console (stack #4625):
// $WXF names the total ozone column and the carbon monoxide column, and $GDI the end of a collection, the source
// catalog's collection and the color tables that say what a pixel's exact color stands for (stack #4630).
//
// lib/additive-wave.mjs says what it checks, against v1.400.0. Beside that, the figures of the cases agree with each
// other ("together") and FlatSQL finds the records by the new values. The Dobson unit is 2.6867e20 molecules per square
// meter; the collection id is that of NASA's MODIS/Aqua MYD04_L2 in the CMR form; the colors are rows of three color
// tables that NASA GIBS publishes (GHRSST_Sea_Surface_Temperature, MODIS_NDSI_Snow_Cover, MODIS_IGBP_Land_Cover_Type);
// every other figure is made up for the test. None is a reference.
import assert from 'node:assert/strict';
import { checkWave, doubles, members, near, openWave, strings } from './lib/additive-wave.mjs';

const wave = await openWave({
  added: {
    WXF: { wxfVariable: members(82, 'TotalColumnOzone', 'CarbonMonoxideColumnMassDensity') },
    GDI: {
      GDIColorEntry: [
        'COLOR_RGBA:uint32', 'NO_DATA:bool=false', ...doubles('MIN_VALUE', 'MAX_VALUE'),
        'MIN_INCLUSIVE:bool=true', 'MAX_INCLUSIVE:bool=false', 'CLASS_NAME:string',
      ],
      GDIColorMap: [...strings('TITLE', 'UNITS'), 'ENTRIES:[GDIColorEntry]'],
      GDI: [...strings('IMAGE_END_TIME', 'COLLECTION_ID'), 'COLOR_MAPS:[GDIColorMap]'],
    },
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
const color = (COLOR_RGBA, fields) => make('GDI', 'GDIColorEntry', { COLOR_RGBA, ...fields });
const table = (TITLE, UNITS, ENTRIES) => make('GDI', 'GDIColorMap', { TITLE, UNITS, ENTRIES });
const COLOR_MAPS = [
  table('No Data', null, [color(0x00000000, { NO_DATA: true, CLASS_NAME: 'No Data' })]),
  table('Sea Surface Temperature', '°C', [
    color(0x2b001aff, { MAX_VALUE: 0 }),
    color(0x2d001cff, { MIN_VALUE: 0, MAX_VALUE: 0.15 }),
    color(0x30001fff, { MIN_VALUE: 0.15, MAX_VALUE: 0.3 }),
    color(0x6b0200ff, { MIN_VALUE: 32 }),
  ]),
  table('Normalized Difference Snow Index', null, [
    color(0x00ff0000, { MIN_VALUE: 0, MAX_VALUE: 0, MAX_INCLUSIVE: true }),
    color(0xf0f080ff, { MIN_VALUE: 1, MAX_VALUE: 1, MAX_INCLUSIVE: true }),
  ]),
  table('Classifications', null, [color(0x218a21ff, { MIN_VALUE: 1, MAX_VALUE: 1, MAX_INCLUSIVE: true, CLASS_NAME: 'Evergreen Needleleaf Forests' })]),
  table('Example', 'm', [color(0x112233ff, { MIN_VALUE: 1, MAX_VALUE: 2, MIN_INCLUSIVE: false, MAX_INCLUSIVE: true })]),
];
const CASES = {
  WXF: {
    ozone: column('TotalColumnOzone', 'TO3', 'DU', [262.5, 300, 412.5]),
    carbonMonoxide: column('CarbonMonoxideColumnMassDensity', 'COCL', 'kg m-2', [6.1e-4, 1.02e-3, 2.4e-3]),
  },
  GDI: {
    first: swath('gdi/example/granule-1', '2026-12-31T10:00:00Z', '2026-12-31T10:05:00Z'),
    second: swath('gdi/example/granule-2', '2026-12-31T10:05:00Z', '2026-12-31T10:10:00Z'),
    colors: make('GDI', 'GDI', { ID: 'gdi/example/colors', COLOR_MAPS }),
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
  assert.deepEqual([photograph.IMAGE_END_TIME, photograph.COLLECTION_ID, photograph.COLOR_MAPS], [null, null, []]);
  // A value has one color: 0.15 degrees is the start of its interval and not the end of the one before.
  const [none, temperature, snow, land, example] = read('GDI', 'colors').COLOR_MAPS;
  // One unset bound is open, two are no value at all.
  const { isNaN: unset } = Number;
  const colorsOf = (map, value) => map.ENTRIES.filter((e) => !(unset(e.MIN_VALUE) && unset(e.MAX_VALUE))
    && (unset(e.MIN_VALUE) || (e.MIN_INCLUSIVE ? value >= e.MIN_VALUE : value > e.MIN_VALUE))
    && (unset(e.MAX_VALUE) || (e.MAX_INCLUSIVE ? value <= e.MAX_VALUE : value < e.MAX_VALUE))).map((e) => e.COLOR_RGBA);
  assert.deepEqual([-1.8, 0, 0.15, 40].map((c) => colorsOf(temperature, c)), [[0x2b001aff], [0x2d001cff], [0x30001fff], [0x6b0200ff]]);
  assert.deepEqual([colorsOf(snow, 1), colorsOf(snow, 1.5), colorsOf(land, 1)], [[0xf0f080ff], [], [0x218a21ff]]);
  assert.deepEqual([colorsOf(example, 1), colorsOf(example, 2)], [[], [0x112233ff]]);
  assert.deepEqual([colorsOf(none, 0), none.ENTRIES[0].NO_DATA], [[], true]);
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
