#!/usr/bin/env node
// E2E for a per-detection image measurement in $EOO: DigitalArsenal/spacedatanetwork-stack#3402, part of #3398.
// A dot in a frame is one $EOO with its pixel centroid, the frame it was measured in, its defocus diameter and flux, and the
// observer's state in double precision (SENX/SENY/SENZ stay float32 km). Values are wire-test values, not measurements.
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkAdditive } from './lib/additive-fields.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const base = { ID: 'det-1', OB_TIME: '2026-12-15T12:00:05.000000Z', SENSOR_ID: 'SOHO-LASCO-C3', SENX: 1.5e6, RA: 12.5 };
const keys = ['PIXEL_X', 'PIXEL_Y', 'PIXEL_UNC', 'SOURCE_IMAGE_ID', 'DEFOCUS_DIAMETER_PIXELS', 'FLUX', 'FLUX_UNITS', 'OBSERVER_CENTER_NAME', 'OBSERVER_REF_FRAME',
  'OBSERVER_X_M', 'OBSERVER_Y_M', 'OBSERVER_Z_M', 'OBSERVER_VX_M_PER_S', 'OBSERVER_VY_M_PER_S', 'OBSERVER_VZ_M_PER_S'];
const pick = (j) => Object.fromEntries(keys.map((k) => [k, j[k]]));
try {
  const r = await checkAdditive({
    root, prior: '387e27437f4', code: 'EOO',
    tables: { EOO: [
      'PIXEL_X:double=nan()', 'PIXEL_Y:double=nan()', 'PIXEL_UNC:double=nan()', 'SOURCE_IMAGE_ID:string=()', 'DEFOCUS_DIAMETER_PIXELS:double=nan()',
      'FLUX:double=nan()', 'FLUX_UNITS:string=()', 'OBSERVER_CENTER_NAME:string=()', 'OBSERVER_REF_FRAME:string=()',
      'OBSERVER_X_M:double=nan()', 'OBSERVER_Y_M:double=nan()', 'OBSERVER_Z_M:double=nan()',
      'OBSERVER_VX_M_PER_S:double=nan()', 'OBSERVER_VY_M_PER_S:double=nan()', 'OBSERVER_VZ_M_PER_S:double=nan()'] },
    enums: {},
    full: { ...base, PIXEL_X: 511.3125, PIXEL_Y: 498.875, PIXEL_UNC: 0.25, SOURCE_IMAGE_ID: '22345678', DEFOCUS_DIAMETER_PIXELS: 6.5, FLUX: 1234.5, FLUX_UNITS: 'DN',
      OBSERVER_CENTER_NAME: 'SUN', OBSERVER_REF_FRAME: 'HAE', OBSERVER_X_M: -1.4812345678125e9, OBSERVER_Y_M: 123456789.125, OBSERVER_Z_M: 9876543.5,
      OBSERVER_VX_M_PER_S: 123.5, OBSERVER_VY_M_PER_S: -29780.25, OBSERVER_VZ_M_PER_S: 0.75 },
    bare: base,
    newFields: pick,
    defaultsOf: pick,
    defaults: Object.fromEntries(keys.map((k) => [k, undefined])),
  });
  // The reason for the double fields: float32 km cannot hold the observer to 10 m at 1.5e6 km.
  const km = 1481234.5678125;
  assert.ok(Math.abs(Math.fround(km) - km) > 0.01, 'float32 km (SENX) cannot hold 1.48e6 km to 10 m; the double metres field does (checked above)');
  console.log(`PASS: $EOO appended to only (${r.appended} fields, last; SENX/SENY/SENZ kept); a detection with pixel centroid, source frame, defocus, flux and a double observer state round-trips JSON -> binary -> JSON; unset fields stay unset (IDL default NaN/empty); the v1.361.0 schema reads ${r.oldKeys} old fields unchanged; ${r.keys} JSON keys are IDL names`);
} catch (e) { console.error(e.stack || e); process.exitCode = 1; }
