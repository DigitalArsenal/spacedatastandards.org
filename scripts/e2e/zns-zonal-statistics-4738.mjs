#!/usr/bin/env node
// One E2E for 1.404.0 (stack #4738): $ZNS, the statistics of a data layer inside a boundary (stack #4634), and the time
// at which the producer made a data file in $GDI (stack #4668).
//
// lib/additive-wave.mjs says what it checks, against v1.403.0. Beside that, every figure of a case is computed again from
// its bins by the rules that the schema states ("together"), and FlatSQL gives a layer's mean over time. The layer names
// are NASA's; every figure is made up for the test.
import assert from 'node:assert/strict';
import { checkWave, doubles, near, openWave } from './lib/additive-wave.mjs';

const { isNaN: unset } = Number;
const wave = await openWave({
  added: {
    ZNS: {
      ZNSBin: [...doubles('MIN_VALUE', 'MAX_VALUE'), 'MIN_INCLUSIVE:bool=true', 'MAX_INCLUSIVE:bool=false', 'CLASS_NAME:string', 'COLOR_RGBA:uint32', ...doubles('AREA_M2'), 'PIXEL_COUNT:uint64'],
      ZNSPercentile: doubles('PERCENT', 'LOWER', 'UPPER'),
      ZNS: [
        'ID:string required', 'PROVIDER_ID:string', 'LAYER_ID:string required', 'LAYER_TITLE:string', 'DATA_TIME:string', 'UNITS:string', 'COLOR_TABLE_ID:string',
        'BOUNDARY_ID:string required', 'BOUNDARY_NAME:string', 'TILING_SCHEME:dttTilingScheme', 'LEVEL:uint32', ...doubles('PIXEL_SIZE_M'), 'TILES_READ:uint32', 'TILES_MISSING:uint32',
        ...doubles('AREA_BOUNDARY_M2', 'AREA_VALUE_M2', 'AREA_CLASS_M2', 'AREA_NO_DATA_M2', 'AREA_UNMATCHED_M2', 'AREA_NOT_READ_M2'), 'NO_DATA_MAY_HOLD_VALUES:bool=false',
        ...doubles('AREA_OPEN_BELOW_M2', 'AREA_OPEN_ABOVE_M2', 'MEAN_LOWER', 'MEAN_UPPER', 'MEDIAN_LOWER', 'MEDIAN_UPPER', 'LOWEST_MIN_VALUE', 'LOWEST_MAX_VALUE', 'HIGHEST_MIN_VALUE', 'HIGHEST_MAX_VALUE'),
        'PERCENTILES:[ZNSPercentile]', 'BINS:[ZNSBin]', 'HAS_FILTER:bool=false', ...doubles('FILTER_MIN_VALUE', 'FILTER_MAX_VALUE'), 'FILTER_MIN_INCLUSIVE:bool=true', 'FILTER_MAX_INCLUSIVE:bool=false', 'FILTER_CLASSES:[string]',
        ...doubles('AREA_FILTER_MATCH_M2', 'AREA_FILTER_PARTIAL_M2'), 'MODULE_ID:string required', 'MODULE_VERSION:string required', 'COMPUTED_AT:string',
      ],
    },
    GDI: { GDI: ['PRODUCTION_TIME:string'] },
    REC: { RecordTypeExtended: ['ZNS=366'] },
  },
  // A record of $REC carries the standard as its own bytes, so the union of them all stays unset.
  hidden: { REC: { Record: ['value'] } },
});
const { M, make, each, encode, decode } = wave;

const KEYS = ['MIN_VALUE', 'MAX_VALUE', 'COLOR_RGBA', 'AREA_M2', 'PIXEL_COUNT'];
const bins = (...rows) => each('ZNS', 'ZNSBin', KEYS, rows);
const klass = (CLASS_NAME, COLOR_RGBA, AREA_M2, PIXEL_COUNT) => make('ZNS', 'ZNSBin', { CLASS_NAME, COLOR_RGBA, AREA_M2, PIXEL_COUNT, MIN_INCLUSIVE: false });
const percentiles = (...rows) => each('ZNS', 'ZNSPercentile', ['PERCENT', 'LOWER', 'UPPER'], rows);
const required = { ID: 'zns/bare', LAYER_ID: 'layer', BOUNDARY_ID: 'boundary', MODULE_ID: 'module', MODULE_VERSION: '0.1.0' };
const temperature = (day, fields) => make('ZNS', 'ZNS', {
  ...required, ID: `zns/sst/gulf/${day}/3`, PROVIDER_ID: 'nasa-gibs', LAYER_ID: 'GHRSST_L4_MUR_Sea_Surface_Temperature', LAYER_TITLE: 'Sea Surface Temperature (L4, MUR)', DATA_TIME: `${day}T00:00:00Z`,
  UNITS: '°C', COLOR_TABLE_ID: 'GHRSST_Sea_Surface_Temperature', BOUNDARY_ID: 'region/gulf', BOUNDARY_NAME: 'Gulf', TILING_SCHEME: M.ZNS.dttTilingScheme.WEB_MERCATOR, LEVEL: 3,
  PIXEL_SIZE_M: 17_600, TILES_READ: 2, COMPUTED_AT: '2027-01-02T03:00:00Z', AREA_UNMATCHED_M2: 0, AREA_OPEN_BELOW_M2: 0, ...fields,
});
const CASES = {
  ZNS: {
    closed: temperature('2026-12-30', {
      TILES_MISSING: 1, AREA_BOUNDARY_M2: 1.2e12, AREA_VALUE_M2: 1e12, AREA_CLASS_M2: 1e11, AREA_NO_DATA_M2: 5e10, AREA_UNMATCHED_M2: 1e9, AREA_NOT_READ_M2: 4.9e10, AREA_OPEN_ABOVE_M2: 0,
      MEAN_LOWER: 20.45, MEAN_UPPER: 20.95, MEDIAN_LOWER: 20.5, MEDIAN_UPPER: 21, LOWEST_MIN_VALUE: 20, LOWEST_MAX_VALUE: 20.5, HIGHEST_MIN_VALUE: 21, HIGHEST_MAX_VALUE: 21.5,
      PERCENTILES: percentiles([5, 20, 20.5], [50, 20.5, 21], [95, 21, 21.5]),
      BINS: [...bins([20, 20.5, 0xf0c000ff, 3e11, 1000n], [20.5, 21, 0xf08000ff, 5e11, 1700n], [21, 21.5, 0xf04000ff, 2e11, 690n]), klass('Land', 0x808080ff, 1e11, 350n)],
      HAS_FILTER: true, FILTER_MIN_VALUE: 20.75, FILTER_CLASSES: ['Land'], AREA_FILTER_MATCH_M2: 3e11, AREA_FILTER_PARTIAL_M2: 5e11,
    }),
    // The warmest interval has no end: no mean, and no upper bound where it is reached.
    open: temperature('2026-12-31', {
      AREA_BOUNDARY_M2: 1.2e12, AREA_VALUE_M2: 1.2e12, AREA_CLASS_M2: 0, AREA_NO_DATA_M2: 0, AREA_NOT_READ_M2: 0, AREA_OPEN_ABOVE_M2: 3e11, NO_DATA_MAY_HOLD_VALUES: true,
      MEDIAN_LOWER: 31.5, MEDIAN_UPPER: 32, LOWEST_MIN_VALUE: 31.5, LOWEST_MAX_VALUE: 32, HIGHEST_MIN_VALUE: 32,
      PERCENTILES: percentiles([5, 31.5, 32], [50, 31.5, 32], [95, 32, NaN]),
      BINS: [...bins([31.5, 32, 0x700000ff, 9e11, 3000n]), make('ZNS', 'ZNSBin', { MIN_VALUE: 32, COLOR_RGBA: 0x6b0200ff, AREA_M2: 3e11, PIXEL_COUNT: 1040n })],
      HAS_FILTER: true, FILTER_MAX_VALUE: 32, FILTER_MIN_INCLUSIVE: false, FILTER_MAX_INCLUSIVE: true, AREA_FILTER_MATCH_M2: 9e11, AREA_FILTER_PARTIAL_M2: 3e11,
    }),
    // A layer without a date. Classes alone are asked for: no value matches, not even in part.
    classes: make('ZNS', 'ZNS', {
      ...required, ID: 'zns/surface/gulf', LAYER_ID: 'Anthropogenic_Biomes_of_the_World_2001-2006', AREA_VALUE_M2: 1e10, MEAN_LOWER: 1, MEAN_UPPER: 2, MEDIAN_LOWER: 1, MEDIAN_UPPER: 2,
      BINS: [...bins([1, 2, 0x10203040, 1e10, 9n]), klass('Water', 0x0000ffff, 3e10, 20n), klass('Forest', 0x00ff00ff, 2e10, 15n)], HAS_FILTER: true, FILTER_CLASSES: ['Forest'], AREA_FILTER_MATCH_M2: 2e10, AREA_FILTER_PARTIAL_M2: 0,
    }),
    // A grid of true values: both bounds are the value. No color table, and no filter.
    numbers: make('ZNS', 'ZNS', {
      ...required, ID: 'zns/ozone/gulf/2026-12-30T12:00Z', LAYER_ID: 'TO3', DATA_TIME: '2026-12-30T12:00:00Z', UNITS: 'Dobsons', AREA_BOUNDARY_M2: 4e10, AREA_VALUE_M2: 4e10, MEAN_LOWER: 297.5, MEAN_UPPER: 297.5, MEDIAN_LOWER: 290, MEDIAN_UPPER: 290,
      BINS: bins([290, 290, 0, 2e10, 1n], [300, 300, 0, 1e10, 1n], [310, 310, 0, 1e10, 1n]).map((b) => Object.assign(b, { MAX_INCLUSIVE: true })),
    }),
  },
  GDI: { made: make('GDI', 'GDI', { ID: 'gdi/example/granule-1', IMAGE_TIME: '2026-12-31T10:00:00Z', IMAGE_END_TIME: '2026-12-31T10:05:00Z', PRODUCTION_TIME: '2026-12-31T12:41:09Z' }) },
};
CASES.REC = { one: make('REC', 'REC', { RECORDS: [make('REC', 'Record', { standard: 'ZNS', EXTENDED_TYPE: M.REC.RecordTypeExtended.ZNS, EXTENDED_VALUE: [...encode('ZNS', CASES.ZNS.closed)] }), make('REC', 'Record', { standard: 'GDI', EXTENDED_VALUE: [...encode('GDI', CASES.GDI.made)] })] }) };

const sum = (rows, of) => rows.reduce((total, row) => total + of(row), 0);
const together = (read) => {
  assert.deepEqual(['closed', 'classes'].map((name) => read('ZNS', name).DATA_TIME), ['2026-12-30T00:00:00Z', null], 'no date is absent, never an empty text');
  for (const name of ['closed', 'open', 'classes', 'numbers']) {
    const r = read('ZNS', name), values = r.BINS.filter((b) => b.CLASS_NAME === null), classes = r.BINS.filter((b) => b.CLASS_NAME !== null);
    const area = sum(values, (b) => b.AREA_M2), openAt = (key) => sum(values.filter((b) => unset(b[key])), (b) => b.AREA_M2);
    near(r.AREA_VALUE_M2, area, 1e-12, `${name}: the bins hold the area with a value`);
    const parts = ['VALUE', 'CLASS', 'NO_DATA', 'UNMATCHED', 'NOT_READ'].map((k) => r[`AREA_${k}_M2`]);
    if (!parts.some(unset)) near(sum(parts, (x) => x), r.AREA_BOUNDARY_M2, 1e-12, `${name}: the five areas add up to the boundary`);
    if (!unset(r.AREA_CLASS_M2)) assert.equal(sum(classes, (b) => b.AREA_M2), r.AREA_CLASS_M2, `${name}: classes`);
    for (const b of classes) assert.ok(unset(b.MIN_VALUE) && unset(b.MAX_VALUE), `${name}: a class has no number`);
    if (!unset(r.AREA_OPEN_ABOVE_M2)) assert.deepEqual([r.AREA_OPEN_BELOW_M2, r.AREA_OPEN_ABOVE_M2], [openAt('MIN_VALUE'), openAt('MAX_VALUE')], `${name}: open ends`);

    // The mean is stated only where every interval has both its ends.
    const closed = !openAt('MIN_VALUE') && !openAt('MAX_VALUE');
    for (const [key, end] of [['MEAN_LOWER', 'MIN_VALUE'], ['MEAN_UPPER', 'MAX_VALUE']]) {
      if (closed) near(r[key], sum(values, (b) => b[end] * b.AREA_M2) / area, 1e-12, `${name}: ${key}`); else assert.ok(unset(r[key]), `${name}: no ${key}`);
    }
    // A percentile: the smallest bound at or below which that share of the area lies.
    const percentile = (percent, end, open) => {
      let at = 0;
      const order = values.map((b) => ({ v: unset(b[end]) ? open : b[end], a: b.AREA_M2 })).sort((a, b) => a.v - b.v);
      const v = order.find((b) => (at += b.a) >= (percent / 100) * area).v;
      return Number.isFinite(v) ? v : NaN;
    };
    const pair = (percent) => [percentile(percent, 'MIN_VALUE', -Infinity), percentile(percent, 'MAX_VALUE', Infinity)];
    for (const p of r.PERCENTILES) assert.deepEqual([p.LOWER, p.UPPER], pair(p.PERCENT), `${name}: percentile ${p.PERCENT}`);
    assert.deepEqual([r.MEDIAN_LOWER, r.MEDIAN_UPPER], pair(50), `${name}: median`);

    if (!r.HAS_FILTER) { assert.ok(unset(r.AREA_FILTER_MATCH_M2) && unset(r.FILTER_MIN_VALUE)); continue; }
    const [low, high] = [unset(r.FILTER_MIN_VALUE) ? -Infinity : r.FILTER_MIN_VALUE, unset(r.FILTER_MAX_VALUE) ? Infinity : r.FILTER_MAX_VALUE];
    const ends = (b) => [unset(b.MIN_VALUE) ? -Infinity : b.MIN_VALUE, unset(b.MAX_VALUE) ? Infinity : b.MAX_VALUE];
    const numbers = unset(r.FILTER_MIN_VALUE) && unset(r.FILTER_MAX_VALUE) && r.FILTER_CLASSES.length ? [] : values;
    const whole = [...numbers.filter((b) => ends(b)[0] >= low && ends(b)[1] <= high), ...classes.filter((b) => r.FILTER_CLASSES.includes(b.CLASS_NAME))];
    const touched = numbers.filter((b) => !whole.includes(b) && ends(b)[1] > low && (r.FILTER_MAX_INCLUSIVE ? ends(b)[0] <= high : ends(b)[0] < high));
    assert.deepEqual([r.AREA_FILTER_MATCH_M2, r.AREA_FILTER_PARTIAL_M2], [whole, touched].map((rows) => sum(rows, (b) => b.AREA_M2)), `${name}: filter`);
  }
  const { IMAGE_END_TIME, PRODUCTION_TIME } = read('GDI', 'made');
  assert.ok(Date.parse(PRODUCTION_TIME) > Date.parse(IMAGE_END_TIME), 'a file is made after what it holds was seen');
  const { RECORDS: [carried, file, ...more] } = read('REC', 'one');
  assert.deepEqual([carried.standard, carried.EXTENDED_TYPE, more.length, decode('ZNS', carried.EXTENDED_VALUE).ID, decode('GDI', file.EXTENDED_VALUE).ID], ['ZNS', 366, 0, CASES.ZNS.closed.ID, CASES.GDI.made.ID], '$REC carries $ZNS, and $GDI by its own bytes');
};

const sql = async (ingest) => {
  const [zones, images] = [await ingest('ZNS'), await ingest('GDI')];
  const series = "SELECT DATA_TIME, MEAN_LOWER, MEDIAN_UPPER FROM ZNS WHERE LAYER_ID = 'GHRSST_L4_MUR_Sea_Surface_Temperature' AND BOUNDARY_ID = 'region/gulf' ORDER BY DATA_TIME";
  const [first, second, ...rest] = await zones(series);
  assert.deepEqual([first, second.slice(0, 1), second[2], rest], [['2026-12-30T00:00:00Z', 20.45, 21], ['2026-12-31T00:00:00Z'], 32, []]);
  assert.deepEqual(await images("SELECT ID FROM GDI WHERE PRODUCTION_TIME > '2026-12-31T12:00:00Z'"), [['gdi/example/granule-1']]);
};

await checkWave(wave, {
  release: '1.404.0',
  prior: '1.403.0',
  cases: CASES,
  required: { ZNS: required },
  control: { code: 'ZNS', name: 'closed', field: 'AREA_NOT_READ_M2' },
  together,
  sql,
});
