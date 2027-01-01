#!/usr/bin/env node
// One E2E for 1.403.0 (stack #4695), for the station-keeping model of stack #4694: $MNV states how sure a predicted
// burn is (its start, its size, and whether it comes at all), and $MDE carries the compressed maneuver behaviour of
// each object, with the tail it gives the object's covariance ($CVR MIXTURE_COMPONENTS).
//
// lib/additive-wave.mjs says what it checks, against v1.402.0. Beside that, the figures of the cases agree with each
// other ("together") and FlatSQL finds a predicted burn by its probability. Every figure is made up for the test.
import assert from 'node:assert/strict';
import { recordCid } from '../../src/js/record-bytes.js';
import { checkWave, doubles, floats, members, near, openWave } from './lib/additive-wave.mjs';

const { isNaN: unset } = Number;
const wave = await openWave({
  added: {
    MNV: { MNV: doubles('EVENT_START_TIME_SIGMA', 'DELTA_VEL_SIGMA_U', 'DELTA_VEL_SIGMA_V', 'DELTA_VEL_SIGMA_W', 'OCCURRENCE_PROBABILITY') },
    MDE: {
      mdeManeuverRegime: members(0, 'UNSPECIFIED', 'PASSIVE', 'PERIODIC_CADENCE', 'DEADBAND_BOX', 'CONTINUOUS_LOW_THRUST', 'STOCHASTIC_ACTIVE'),
      MDEBehaviorOptions: ['FIT_EPOCH_MS:int64', 'PREDICT_FROM_MS:int64', 'PREDICT_TO_MS:int64'],
      MDEBehaviorModel: [
        'NORAD_CAT_ID:uint32', 'OBJECT_ID:string', 'FIT_EPOCH_MS:int64', 'HISTORY_START_MS:int64', 'HISTORY_STOP_MS:int64',
        'HISTORY_SETS:uint32', 'DETECTED_BURNS:uint32', 'REGIME:mdeManeuverRegime=UNSPECIFIED', ...floats('CONFIDENCE'),
        ...doubles('SMA_LOW_KM', 'SMA_HIGH_KM'), ...floats('SMA_RATE_KM_PER_DAY', 'LON_MIN_DEG', 'LON_MAX_DEG', 'LON_RATE_DEG_PER_DAY',
          'INCLINATION_MAX_DEG', 'ECCENTRICITY_MAX', 'PERIOD_DAYS', 'PERIOD_SIGMA_DAYS'),
        'PHASE_EPOCH_MS:int64', 'LAST_BURN_EPOCH_MS:int64', ...floats('HAZARD_SHAPE', 'HAZARD_RATE_PER_DAY',
          'MEAN_DV_U_M_S', 'MEAN_DV_V_M_S', 'MEAN_DV_W_M_S', 'SIGMA_DV_U_M_S', 'SIGMA_DV_V_M_S', 'SIGMA_DV_W_M_S', 'MEAN_DURATION_S'),
        'TYPICAL_CHARACTERIZATION:maneuverCharacterization=UNKNOWN', ...floats('MEAN_IN_TRACK_ACCEL_M_S2', 'SIGMA_IN_TRACK_ACCEL_M_S2',
          'IN_TRACK_SPECTRAL_DENSITY_M2_S3', 'OWN_ERROR_SCALE_R', 'OWN_ERROR_SCALE_I', 'OWN_ERROR_SCALE_C'),
        'TAIL_REALISM:CVR',
      ],
      MDEBehaviorReport: ['MODEL_ID:string', 'PROVENANCE:PVN', 'MODELS:[MDEBehaviorModel]'],
      MDE: ['BEHAVIOR_OPTIONS:MDEBehaviorOptions', 'BEHAVIOR_REPORT:MDEBehaviorReport'],
    },
  },
});
const { M, make, encode } = wave;
const at = (iso) => BigInt(Date.parse(iso));
const { mdeManeuverRegime: Regime, maneuverCharacterization: Kind } = M.MDE;

const FIT = at('2027-01-01T00:00:00Z'), WINDOW = { PREDICT_FROM_MS: FIT, PREDICT_TO_MS: at('2027-01-08T00:00:00Z') };
// The chance of a burn in that week, given none so far, from the Weibull law of the low satellite below.
const BURN = 0.7997896874142618;
const tail = (...parts) => make('MDE', 'CVR', {
  MIXTURE_COMPONENTS: parts.map(([WEIGHT, SCALE]) => make('MDE', 'CVRMixtureComponent', { WEIGHT, SCALE })), CALIBRATION: M.MDE.covarianceCalibration.Uncalibrated,
});
const model = (NORAD_CAT_ID, regime, fields) => make('MDE', 'MDEBehaviorModel', {
  NORAD_CAT_ID, REGIME: Regime[regime], FIT_EPOCH_MS: FIT, HISTORY_START_MS: at('2026-07-01T00:00:00Z'), HISTORY_STOP_MS: at('2026-12-31T18:00:00Z'), HISTORY_SETS: 400, CONFIDENCE: 0.9, ...fields,
});
const MODELS = [
  model(900001, 'PASSIVE', { OWN_ERROR_SCALE_R: 1, OWN_ERROR_SCALE_I: 1.4, OWN_ERROR_SCALE_C: 0.8 }),
  // A low orbit that decays from the top of its box to the bottom in 12 days, and is raised again.
  model(900002, 'DEADBAND_BOX', {
    DETECTED_BURNS: 15, SMA_LOW_KM: 6920.7, SMA_HIGH_KM: 6921.3, SMA_RATE_KM_PER_DAY: -0.05, ECCENTRICITY_MAX: 0.002, PERIOD_DAYS: 12, PERIOD_SIGMA_DAYS: 1.5,
    LAST_BURN_EPOCH_MS: at('2026-12-25T00:00:00Z'), HAZARD_SHAPE: 6, HAZARD_RATE_PER_DAY: 1 / 12.9,
    MEAN_DV_U_M_S: 0.002, MEAN_DV_V_M_S: 0.329, MEAN_DV_W_M_S: -0.001, SIGMA_DV_U_M_S: 0.01, SIGMA_DV_V_M_S: 0.03, SIGMA_DV_W_M_S: 0.02,
    MEAN_DURATION_S: 240, TYPICAL_CHARACTERIZATION: Kind.STATION_KEEPING, TAIL_REALISM: tail([1 - BURN, 1], [BURN, 128]),
  }),
  // A geosynchronous box across the antimeridian, drifting west, and its north-south burns every two weeks.
  model(900003, 'DEADBAND_BOX', { DETECTED_BURNS: 26, LON_MIN_DEG: 179.95, LON_MAX_DEG: -179.95, LON_RATE_DEG_PER_DAY: -0.007, INCLINATION_MAX_DEG: 0.05, ECCENTRICITY_MAX: 0.0003 }),
  model(900004, 'PERIODIC_CADENCE', { DETECTED_BURNS: 13, PERIOD_DAYS: 14, PERIOD_SIGMA_DAYS: 0.1, PHASE_EPOCH_MS: at('2026-07-04T06:00:00Z'), MEAN_DV_W_M_S: 1.9, TYPICAL_CHARACTERIZATION: Kind.OUT_OF_PLANE }),
  model(900005, 'CONTINUOUS_LOW_THRUST', { MEAN_IN_TRACK_ACCEL_M_S2: 2.5e-5, SIGMA_IN_TRACK_ACCEL_M_S2: 4e-6, IN_TRACK_SPECTRAL_DENSITY_M2_S3: 1.5e-9, TYPICAL_CHARACTERIZATION: Kind.ORBIT_RAISING }),
  model(0, 'STOCHASTIC_ACTIVE', { OBJECT_ID: '2026-900A', DETECTED_BURNS: 4, HAZARD_SHAPE: 1, HAZARD_RATE_PER_DAY: 0.025 }),
];
const REPORT = make('MDE', 'MDE', { BEHAVIOR_REPORT: make('MDE', 'MDEBehaviorReport', { MODEL_ID: 'station-keeping/example/1', PROVENANCE: make('MDE', 'PVN', { SOURCE_ID: 'example', PRODUCER: 'made up for the test' }), MODELS }) });

const CASES = {
  MNV: {
    predicted: make('MNV', 'MNV', {
      ID: 'mnv/900002/predicted/1', SAT_NO: 900002, STATUS: M.MNV.maneuverStatus.PREDICTED, CHARACTERIZATION: Kind.STATION_KEEPING,
      EVENT_START_TIME: '2027-01-06T00:00:00Z', EVENT_END_TIME: '2027-01-06T00:04:00Z', TOTAL_BURN_TIME: 240, EVENT_START_TIME_SIGMA: 129600,
      DELTA_VEL_U: 2e-6, DELTA_VEL_V: 3.29e-4, DELTA_VEL_W: -1e-6, DELTA_VEL_SIGMA_U: 1e-5, DELTA_VEL_SIGMA_V: 3e-5, DELTA_VEL_SIGMA_W: 2e-5,
      OCCURRENCE_PROBABILITY: BURN, ALGORITHM: 'station-keeping/example/1', SOURCED_DATA: [await recordCid(encode('MDE', REPORT))],
    }),
    // A chance and a spread of zero are statements, and are not the same as none stated.
    ruledOut: make('MNV', 'MNV', { ID: 'mnv/900002/predicted/2', SAT_NO: 900002, STATUS: M.MNV.maneuverStatus.PREDICTED, OCCURRENCE_PROBABILITY: 0, DELTA_VEL_SIGMA_V: 0 }),
    detected: make('MNV', 'MNV', { ID: 'mnv/900002/detected/1', SAT_NO: 900002, STATUS: M.MNV.maneuverStatus.DETECTED, EVENT_START_TIME: '2026-12-25T00:00:00Z' }),
  },
  MDE: {
    request: make('MDE', 'MDE', { BEHAVIOR_OPTIONS: make('MDE', 'MDEBehaviorOptions', { FIT_EPOCH_MS: FIT, ...WINDOW }) }),
    report: REPORT,
  },
};

const DAY_MS = 86400e3;
const together = async (read, wire) => {
  const { predicted, ruledOut, detected } = Object.fromEntries(Object.keys(CASES.MNV).map((n) => [n, read('MNV', n)]));
  const { BEHAVIOR_OPTIONS: options, BEHAVIOR_REPORT: none } = read('MDE', 'request');
  const report = read('MDE', 'report');
  assert.ok(none === null && report.BEHAVIOR_OPTIONS === null && report.DETECT_REPORT === null, 'one message carries one arm');
  const { MODEL_ID, PROVENANCE, MODELS: models } = report.BEHAVIOR_REPORT;
  const [passive, low, geo, periodic, thrusting, random] = models;
  assert.equal(PROVENANCE.SOURCE_ID, 'example');
  for (const m of models) assert.ok(m.HISTORY_START_MS < m.HISTORY_STOP_MS && m.HISTORY_STOP_MS <= m.FIT_EPOCH_MS && m.FIT_EPOCH_MS === options.FIT_EPOCH_MS, 'nothing later than the fit epoch is used');

  // The predicted burn is the model's: its record, its kind, its time and its size, in km/s where the model has m/s.
  assert.deepEqual([predicted.ALGORITHM, predicted.SOURCED_DATA], [MODEL_ID, [await recordCid(wire.MDE.report)]]);
  assert.deepEqual([predicted.SAT_NO, predicted.CHARACTERIZATION, predicted.TOTAL_BURN_TIME], [low.NORAD_CAT_ID, low.TYPICAL_CHARACTERIZATION, low.MEAN_DURATION_S]);
  assert.equal(Date.parse(predicted.EVENT_START_TIME) - Number(low.LAST_BURN_EPOCH_MS), low.PERIOD_DAYS * DAY_MS);
  assert.equal(predicted.EVENT_START_TIME_SIGMA, low.PERIOD_SIGMA_DAYS * 86400);
  for (const axis of ['U', 'V', 'W']) {
    near(predicted[`DELTA_VEL_${axis}`] * 1e3, low[`MEAN_DV_${axis}_M_S`], 1e-6, `delta-v along ${axis}`);
    near(predicted[`DELTA_VEL_SIGMA_${axis}`] * 1e3, low[`SIGMA_DV_${axis}_M_S`], 1e-6, `its 1-sigma along ${axis}`);
  }
  // The box, the decay and the burn are one orbit: the decay crosses the box in a period, and the burn lifts it back.
  const height = low.SMA_HIGH_KM - low.SMA_LOW_KM, sma = (low.SMA_HIGH_KM + low.SMA_LOW_KM) / 2;
  near(-height / low.SMA_RATE_KM_PER_DAY, low.PERIOD_DAYS, 1e-6, 'days from the top of the box to the bottom');
  near(low.MEAN_DV_V_M_S, Math.sqrt(3.986004418e14 / (sma * 1e3)) * height / (2 * sma), 1e-3, 'speed that lifts the orbit by the box');
  // The probability is that of the renewal law, and it weighs the tail of the covariance.
  const survival = (ms) => Math.exp(-((low.HAZARD_RATE_PER_DAY * Number(ms - low.LAST_BURN_EPOCH_MS) / DAY_MS) ** low.HAZARD_SHAPE));
  near(predicted.OCCURRENCE_PROBABILITY, 1 - survival(options.PREDICT_TO_MS) / survival(options.PREDICT_FROM_MS), 1e-6, 'chance of a burn in the window');
  const mixture = low.TAIL_REALISM.MIXTURE_COMPONENTS;
  assert.deepEqual(mixture.map((c) => c.SCALE), [1, 128]);
  assert.equal(mixture[1].WEIGHT, predicted.OCCURRENCE_PROBABILITY);
  assert.ok(Math.abs(mixture.reduce((sum, c) => sum + c.WEIGHT, 0) - 1) <= 1e-9 && mixture.every((c) => c.WEIGHT > 0 && c.SCALE > 0), 'weights sum to 1');

  // What does not apply to a regime is not stated, and 1 and 0 are statements.
  assert.ok(passive.TAIL_REALISM === null && unset(passive.HAZARD_RATE_PER_DAY) && passive.DETECTED_BURNS === 0 && passive.LAST_BURN_EPOCH_MS === 0n, 'a passive object has no burns and no tail');
  assert.ok(passive.OWN_ERROR_SCALE_R === 1 && unset(low.OWN_ERROR_SCALE_R), 'nominal is stated, and is not the default');
  near((geo.LON_MAX_DEG - geo.LON_MIN_DEG + 360) % 360, 0.1, 1e-3, 'width of a box across the antimeridian');
  assert.ok(geo.LON_RATE_DEG_PER_DAY < 0 && unset(geo.SMA_LOW_KM) && unset(low.LON_RATE_DEG_PER_DAY), 'west is negative');
  assert.ok(periodic.PHASE_EPOCH_MS > 0n && unset(periodic.HAZARD_SHAPE) && thrusting.MEAN_IN_TRACK_ACCEL_M_S2 > 0 && unset(thrusting.PERIOD_DAYS));
  assert.deepEqual([random.NORAD_CAT_ID, random.OBJECT_ID, random.HAZARD_SHAPE], [0, '2026-900A', 1]);
  assert.deepEqual([ruledOut.OCCURRENCE_PROBABILITY, ruledOut.DELTA_VEL_SIGMA_V], [0, 0]);
  assert.ok(unset(ruledOut.DELTA_VEL_SIGMA_U) && unset(detected.OCCURRENCE_PROBABILITY) && unset(detected.EVENT_START_TIME_SIGMA));
};

const sql = async (ingest) => {
  const burns = await ingest('MNV');
  assert.deepEqual(await burns('SELECT ID FROM MNV WHERE OCCURRENCE_PROBABILITY > 0.5 AND EVENT_START_TIME_SIGMA < 172800'), [['mnv/900002/predicted/1']]);
  assert.deepEqual(await burns('SELECT ID FROM MNV WHERE OCCURRENCE_PROBABILITY = 0'), [['mnv/900002/predicted/2']]);
  await ingest('MDE');
};

await checkWave(wave, {
  release: '1.403.0',
  prior: '1.402.0',
  cases: CASES,
  control: { code: 'MNV', name: 'predicted', field: 'OCCURRENCE_PROBABILITY' },
  together,
  sql,
});
