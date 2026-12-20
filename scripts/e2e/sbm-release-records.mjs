#!/usr/bin/env node
// E2E for the $SBM RELEASE event: DigitalArsenal/spacedatanetwork-stack#3403, part of #3398.
// A fragment leaving a parent spacecraft at an epoch is one $SBM with EVENT_TYPE RELEASE: the parent is the target, CENTER_NAME
// and DELTA_V_REF_FRAME say where and in what frame, each fragment carries Cr, its state covariance and its fit.
// Values are wire-test values for a notional release, not measurements.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkAdditive } from './lib/additive-fields.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const cov = Array.from({ length: 21 }, (_, i) => (i % 7 === 0 ? 1e-6 : 0));
const parent = { EVENT_TYPE: 'COLLISION', OBJECT_NAME: 'PARENT-A', NORAD_CAT_ID: 23726, EPOCH: '2026-12-15T00:00:00Z', REF_FRAME: 'HAE' };
const pick = (f) => ({ SOLAR_RAD_COEFF: f.SOLAR_RAD_COEFF, SOLAR_RAD_COEFF_UNC: f.SOLAR_RAD_COEFF_UNC, STATE_COVARIANCE: f.STATE_COVARIANCE, FIT_METHOD: f.FIT_METHOD, FIT_RMS: f.FIT_RMS, FIT_OBS_COUNT: f.FIT_OBS_COUNT });
const top = (j) => ({ CENTER_NAME: j.CENTER_NAME, DELTA_V_REF_FRAME: j.DELTA_V_REF_FRAME, EVENT_TYPE: j.EVENT_TYPE, F: j.FRAGMENTS.map(pick) });
try {
  const r = await checkAdditive({
    root, prior: '387e27437f4', code: 'SBM',
    tables: {
      SBM: ['CENTER_NAME:string=()', 'DELTA_V_REF_FRAME:string=()'],
      sbmFragment: ['SOLAR_RAD_COEFF:double=nan()', 'SOLAR_RAD_COEFF_UNC:double=nan()', 'STATE_COVARIANCE:[double]=()', 'FIT_METHOD:string=()', 'FIT_RMS:double=nan()', 'FIT_OBS_COUNT:uint32=()'],
    },
    enums: { sbmEventType: ['RELEASE'] },
    full: { ...parent, EVENT_TYPE: 'RELEASE', CENTER_NAME: 'SUN-EARTH L1', DELTA_V_REF_FRAME: 'RTN',
      FRAGMENTS: [{ AM_RATIO_M2_PER_KG: 0.4, DELTA_V_X_M_PER_S: 0.01, DELTA_V_Y_M_PER_S: -0.002, DELTA_V_Z_M_PER_S: 0, SOLAR_RAD_COEFF: 1.3, SOLAR_RAD_COEFF_UNC: 0.2,
        STATE_COVARIANCE: cov, FIT_METHOD: 'batch least squares', FIT_RMS: 1.5, FIT_OBS_COUNT: 42 }] },
    bare: { ...parent, FRAGMENTS: [{ AM_RATIO_M2_PER_KG: 0.4 }] },
    oldReads: { EVENT_TYPE: 3 },
    newFields: top,
    defaultsOf: top,
    defaults: { CENTER_NAME: undefined, DELTA_V_REF_FRAME: undefined, EVENT_TYPE: 'COLLISION',
      F: [{ SOLAR_RAD_COEFF: undefined, SOLAR_RAD_COEFF_UNC: undefined, STATE_COVARIANCE: undefined, FIT_METHOD: undefined, FIT_RMS: undefined, FIT_OBS_COUNT: undefined }] },
  });
  console.log(`PASS: $SBM appended to only (${r.appended} fields, RELEASE last in sbmEventType); a RELEASE with CENTER_NAME, DELTA_V_REF_FRAME and a fragment's Cr, covariance and fit round-trips JSON -> binary -> JSON; unset fields stay unset (IDL default NaN/empty); the v1.361.0 schema reads ${r.oldKeys} old fields unchanged; ${r.keys} JSON keys are IDL names`);
} catch (e) { console.error(e.stack || e); process.exitCode = 1; }
