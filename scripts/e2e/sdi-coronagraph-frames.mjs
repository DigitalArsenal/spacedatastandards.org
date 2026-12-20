#!/usr/bin/env node
// E2E for a coronagraph frame in $SDI: DigitalArsenal/spacedatanetwork-stack#3401, part of #3398.
// A LASCO C2 or C3 frame is one $SDI naming its DETECTOR, FILTER and POLAR, the observer's double-precision state and frame, and
// the upstream IMAGE_URL a proxy points at (SDN stores no image bytes). Values are wire-test values, not measurements.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkAdditive } from './lib/additive-fields.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const base = { OBSERVATORY: 'SOHO', INSTRUMENT: 'LASCO', OBSERVED_AT: '2026-12-15T12:00:05Z', CTYPE1: 'HPLN-TAN', CRPIX1: 512.5, CDELT1: 11.9, PROVENANCE: { SOURCE_ID: 'lasco' } };
const keys = ['DETECTOR', 'FILTER', 'POLAR', 'OBSERVER_REF_FRAME', 'OBSERVER_X_M', 'OBSERVER_Y_M', 'OBSERVER_Z_M', 'OBSERVER_VX_M_PER_S', 'OBSERVER_VY_M_PER_S', 'OBSERVER_VZ_M_PER_S', 'IMAGE_URL', 'OBSERVER_CENTER_NAME'];
const pick = (j) => Object.fromEntries(keys.map((k) => [k, j[k]]));
try {
  const r = await checkAdditive({
    root, prior: '387e27437f4', code: 'SDI',
    tables: { SDI: [
      'DETECTOR:string=()', 'FILTER:string=()', 'POLAR:string=()', 'OBSERVER_REF_FRAME:string=()',
      'OBSERVER_X_M:double=nan()', 'OBSERVER_Y_M:double=nan()', 'OBSERVER_Z_M:double=nan()',
      'OBSERVER_VX_M_PER_S:double=nan()', 'OBSERVER_VY_M_PER_S:double=nan()', 'OBSERVER_VZ_M_PER_S:double=nan()', 'IMAGE_URL:string=()', 'OBSERVER_CENTER_NAME:string=()'] },
    enums: {},
    // 1.5e9 m with a 10 m step: needs double precision.
    full: { ...base, DETECTOR: 'C3', FILTER: 'Clear', POLAR: '+60 Deg', OBSERVER_REF_FRAME: 'HAE', OBSERVER_CENTER_NAME: 'SUN',
      OBSERVER_X_M: -1.4812345678e9, OBSERVER_Y_M: 123456789.125, OBSERVER_Z_M: 9876543.5, OBSERVER_VX_M_PER_S: 123.5, OBSERVER_VY_M_PER_S: -29780.25, OBSERVER_VZ_M_PER_S: 0.75,
      IMAGE_URL: 'https://sohowww.nascom.nasa.gov/data/example/c3.fts' },
    bare: base,
    newFields: pick,
    defaultsOf: pick,
    defaults: Object.fromEntries(keys.map((k) => [k, undefined])),
  });
  console.log(`PASS: $SDI appended to only (${r.appended} fields, last); a C3 frame with DETECTOR, FILTER, POLAR, a double observer state and IMAGE_URL round-trips JSON -> binary -> JSON; unset fields stay unset (IDL default NaN/empty); the v1.361.0 schema reads ${r.oldKeys} old fields unchanged; ${r.keys} JSON keys are IDL names`);
} catch (e) { console.error(e.stack || e); process.exitCode = 1; }
