#!/usr/bin/env node
// One E2E for 1.399.0 (stack #4556): what a daily SDN-AP catalog needs to travel as $MOR with its $DPM. Append-only
// fields on $CVR (a Gaussian mixture), $DPM (an asset's weather rows and density corrections) and $MOR (atmosphere,
// weather source, density correction, seed epoch, density sensitivity, covariance scale range).
//
// lib/additive-wave.mjs says what it checks, against v1.398.0. Beside that, the include graph has no cycle and $EPM is
// the released file, byte for byte. The $MOR <-> $OCM conversion of the new fields is checked in mor-record.mjs (g). The
// records are fixtures: every figure is made up.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { checkWave, doubles, members, near, openWave, strings } from './lib/additive-wave.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const PRIOR = '1.398.0';

const ADDED = {
  CVR: {
    CVRMixtureComponent: ['WEIGHT:double', 'SCALE:double'],
    CVR: ['MIXTURE_COMPONENTS:[CVRMixtureComponent]'],
  },
  DPM: {
    DPMDensityCorrection: ['ID:uint16', 'KIND:pcfDensityCorrection=NONE', 'CID:string', 'NODE_TIMES_MS:[int64]', 'NODE_LOG_DENSITY_SCALE_DIMENSIONLESS:[double]'],
    DPMAsset: ['SPACE_WEATHER:[SPW]', ...strings('SW_DATA_SOURCE', 'SW_DATA_EPOCH', 'SW_INTERP_METHOD'), 'DENSITY_CORRECTIONS:[DPMDensityCorrection]'],
  },
  MOR: {
    morAtmosphereModel: members(0, 'THEORY', 'JXX_1970', 'NRLMSIS00E_2000', 'DTM2020', 'JB2008'),
    morWeatherSource: members(0, 'UNSPECIFIED', 'CONSTANT', 'RECORDS', 'THEORY_FLUX_MODEL', 'NONE'),
    MOR: [
      'ATMOSPHERE_MODEL:morAtmosphereModel=THEORY',
      'WEATHER_SOURCE:morWeatherSource=UNSPECIFIED',
      'DENSITY_CORRECTION_ID:uint16=0',
      'SEED_EPOCH_UNIX_US:int64=-9223372036854775807',
      ...doubles('DENSITY_SENSITIVITY_KM_PER_DAY2', 'COV_SCALE_MIN', 'COV_SCALE_MAX'),
    ],
  },
};

// ---- The include graph: $DPM now reaches $SPW and $PCF, and nothing reaches itself.
const includes = new Map(fs.readdirSync(path.join(root, 'schema')).filter((c) => fs.existsSync(path.join(root, 'schema', c, 'main.fbs')))
  .map((c) => [c, [...fs.readFileSync(path.join(root, 'schema', c, 'main.fbs'), 'utf8').matchAll(/^include "\.\.\/(\w+)\/main\.fbs";$/gm)].map((m) => m[1])]));
const done = new Set();
const visit = (c, above) => {
  assert.ok(!above.includes(c), `include cycle: ${[...above, c].join(' -> ')}`);
  if (done.has(c)) return;
  for (const i of includes.get(c)) visit(i, [...above, c]);
  done.add(c);
};
for (const c of includes.keys()) visit(c, []);
assert.deepEqual([includes.get('DPM'), includes.get('MOR'), includes.get('CVR')], [['CVR', 'PVN', 'SPW', 'PCF'], ['MET', 'CVR', 'MPE'], []], 'what the three include');

// $MOR's two struct fields are released ones, covered by mor-record.mjs
const wave = await openWave({ added: ADDED, hidden: { MOR: { MOR: ['WINDOWS', 'COV_PROPAGATION'] } } });
const { M, make, each } = wave;
const EPOCH = BigInt(Date.UTC(2026, 11, 27, 18)) * 1000n, DAY_US = 86400000000n;
const NOT_STATED = -9223372036854775807n;
const mixture = (code, rows) => each(code, 'CVRMixtureComponent', ['WEIGHT', 'SCALE'], rows);
const realism = (code) => make(code, 'CVR', { RULE: M.CVR.covarianceRule.ScaledFit, MODEL_ID: 'example-heavy-tail', REGIME: 'LEO below 600 km', SCALE_FACTOR: 2.5, MIXTURE_COMPONENTS: mixture(code, [[0.9, 0.7], [0.1, 3.7]]) });
const elements = { NORAD_CAT_ID: 90001, ORIGINATOR: 'EXAMPLE', EPOCH_UNIX_US: EPOCH, MEAN_MOTION: 15.2, ECCENTRICITY: 0.001, INCLINATION: 53, MEAN_ELEMENT_THEORY: M.MOR.meanElementSource.AP, BTERM: 0.02 };
const { morAtmosphereModel: Atmosphere, morWeatherSource: Weather } = M.MOR;

const REQUIRED = { DPM: { DATASET_ID: 'example-daily-catalog', UPDATE_ID: 'u-1', PROVIDER_PEER_ID: 'example-peer', PUBLISH_TIMESTAMP: '2026-12-30T09:00:00Z' } };

const CASES = {
  CVR: {
    heavyTail: realism('CVR'),
    gaussian: make('CVR', 'CVR', { MODEL_ID: 'example-gaussian', SCALE_FACTOR: 1.2 }), // as before 1.399.0
  },
  DPM: {
    daily: make('DPM', 'DPM', {
      ...REQUIRED.DPM,
      ASSETS: [
        make('DPM', 'DPMAsset', {
          CID: 'bafy-example-mor',
          SCHEMA_NAME: 'MOR.fbs',
          COV_REALISM_MODELS: [make('DPM', 'DPMRealismModel', { ID: 1, REALISM: realism('DPM') })],
          SPACE_WEATHER: each('DPM', 'SPW', ['DATE', 'F107_OBS', 'F107_OBS_CENTER81', 'AP_AVG', 'F107_DATA_TYPE'],
            Array.from({ length: 10 }, (_, k) => [new Date(Date.UTC(2026, 11, 26 + k)).toISOString().slice(0, 10), 170.5 + k, 165.25, 5 + k, k < 4 ? M.DPM.F107DataType.OBS : M.DPM.F107DataType.PRD])),
          SW_DATA_SOURCE: 'example index service',
          SW_DATA_EPOCH: '2026-12-30T06:00:00',
          SW_INTERP_METHOD: 'NONE',
          DENSITY_CORRECTIONS: [1, 2].map((ID) => make('DPM', 'DPMDensityCorrection', {
            ID,
            KIND: M.DPM.pcfDensityCorrection.DCA_COMMON_MODE,
            CID: `bafy-example-dcl-${ID}`,
            NODE_TIMES_MS: [0, 3, 6].map((d) => EPOCH / 1000n + BigInt(d) * DAY_US / 1000n),
            NODE_LOG_DENSITY_SCALE_DIMENSIONLESS: [0.12 * ID, -0.05, 0],
          })),
        }),
        make('DPM', 'DPMAsset', { CID: 'bafy-example-before' }), // as before 1.399.0
      ],
    }),
  },
  MOR: {
    daily: make('MOR', 'MOR', {
      ...elements,
      COV_REALISM_ID: 1,
      ATMOSPHERE_MODEL: Atmosphere.NRLMSIS00E_2000,
      WEATHER_SOURCE: Weather.RECORDS,
      DENSITY_CORRECTION_ID: 2,
      SEED_EPOCH_UNIX_US: EPOCH + 5n * DAY_US / 2n,
      DENSITY_SENSITIVITY_KM_PER_DAY2: 1.75,
      COV_SCALE_MIN: 0.8,
      COV_SCALE_MAX: 1.6,
    }),
    ownMixture: make('MOR', 'MOR', { ...elements, NORAD_CAT_ID: 90002, COV_REALISM: realism('MOR'), DENSITY_SENSITIVITY_KM_PER_DAY2: 0 }), // no drag, stated
    theory: make('MOR', 'MOR', { ...elements, NORAD_CAT_ID: 90003 }), // as before 1.399.0
  },
};

// ---- What the records mean together.
const together = (read) => {
  const [asset, before] = read('DPM', 'daily').ASSETS, daily = read('MOR', 'daily'), theory = read('MOR', 'theory');
  // the record names its rows, correction and realism model; the asset states each once
  assert.ok(daily.WEATHER_SOURCE === Weather.RECORDS && asset.SPACE_WEATHER.length === 10);
  asset.SPACE_WEATHER.forEach((r, i) => assert.equal(Date.parse(r.DATE), Date.parse(asset.SPACE_WEATHER[0].DATE) + i * 86400000, 'one row per day, no gap'));
  assert.ok(BigInt(Date.parse(asset.SPACE_WEATHER[0].DATE)) * 1000n <= daily.EPOCH_UNIX_US - DAY_US, 'the rows open the day before the arc');
  const correction = asset.DENSITY_CORRECTIONS.find((c) => c.ID === daily.DENSITY_CORRECTION_ID);
  assert.deepEqual([correction.CID, correction.NODE_TIMES_MS.length, correction.NODE_LOG_DENSITY_SCALE_DIMENSIONLESS], ['bafy-example-dcl-2', 3, [0.24, -0.05, 0]]);
  const { REALISM } = asset.COV_REALISM_MODELS.find((m) => m.ID === daily.COV_REALISM_ID);
  near(REALISM.MIXTURE_COMPONENTS.reduce((s, c) => s + c.WEIGHT, 0), 1, 1e-12, 'the weights sum to 1');
  near(REALISM.MIXTURE_COMPONENTS.reduce((s, c) => s + c.WEIGHT * c.SCALE, 0), 1, 1e-12, 'this mixture keeps the covariance');
  // Pc over a plane, circular P1 and P2, small radius R: Pc(v) = R**2 / (2 v) exp(-d**2 / (2 v)), v the summed variance
  const pc = (v, d, R = 0.01) => (R * R) / (2 * v) * Math.exp(-(d * d) / (2 * v));
  const components = REALISM.MIXTURE_COMPONENTS, one = [{ WEIGHT: 1, SCALE: 1 }], P1 = 0.04, P2 = 0.02;
  const mixed = (a, b, d) => a.reduce((s, x) => s + b.reduce((t, y) => t + x.WEIGHT * y.WEIGHT * pc(x.SCALE * P1 + y.SCALE * P2, d), 0), 0);
  near(mixed(one, one, 1), pc(P1 + P2, 1), 1e-15, 'no mixture is one Gaussian');
  assert.ok(mixed(components, components, 1.5) > 10 * pc(P1 + P2, 1.5), 'SCALE on the variances: a heavier tail, and a larger Pc far out');
  assert.equal(read('CVR', 'gaussian').MIXTURE_COMPONENTS.length, 0);
  assert.equal(read('MOR', 'ownMixture').COV_REALISM.MIXTURE_COMPONENTS.length, 2, 'a record that carries its own realism carries its mixture');
  assert.equal(daily.SEED_EPOCH_UNIX_US - daily.EPOCH_UNIX_US, 216000000000n, 'the seed is 2.5 days after the set opens (stack #2884)');
  // a stated 0 is not the unstated NaN, and a record of before states the theory's own
  assert.ok(read('MOR', 'ownMixture').DENSITY_SENSITIVITY_KM_PER_DAY2 === 0 && Number.isNaN(theory.DENSITY_SENSITIVITY_KM_PER_DAY2));
  assert.deepEqual([theory.ATMOSPHERE_MODEL, theory.WEATHER_SOURCE, theory.DENSITY_CORRECTION_ID, theory.SEED_EPOCH_UNIX_US], [Atmosphere.THEORY, Weather.UNSPECIFIED, 0, NOT_STATED]);
  assert.ok(before.SPACE_WEATHER.length === 0 && before.DENSITY_CORRECTIONS.length === 0 && before.SW_DATA_SOURCE === null);
};

// ---- FlatSQL: the new fields are columns.
const sql = async (ingest) => {
  const sets = await ingest('MOR');
  assert.deepEqual(await sets(`SELECT NORAD_CAT_ID, DENSITY_CORRECTION_ID FROM MOR WHERE ATMOSPHERE_MODEL = ${Atmosphere.NRLMSIS00E_2000} AND WEATHER_SOURCE = ${Weather.RECORDS}`).then((r) => r.map((x) => x.map(Number))), [[90001, 2]]);
  assert.deepEqual(await sets('SELECT NORAD_CAT_ID FROM MOR WHERE DENSITY_SENSITIVITY_KM_PER_DAY2 >= 0 ORDER BY NORAD_CAT_ID').then((r) => r.map((x) => x.map(Number))), [[90001], [90002]], 'NaN is not a value');
};

// ---- $EPM is signed over its own schema: this release leaves the file as it was.
const epm = 'schema/EPM/main.fbs';
assert.ok(fs.readFileSync(path.join(root, epm)).equals(execFileSync('git', ['-C', root, 'show', `v${PRIOR}:${epm}`])), '$EPM is not touched');

await checkWave(wave, {
  release: '1.399.0',
  prior: PRIOR,
  cases: CASES,
  required: REQUIRED,
  control: { code: 'MOR', name: 'daily', field: 'DENSITY_SENSITIVITY_KM_PER_DAY2' },
  together,
  sql,
});
