#!/usr/bin/env node
// E2E for REFERENCE_ASCENT on $LAM (#156): whose motion a projected ascent follows. Values are wire-test values.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkAdditive } from './lib/additive-fields.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const base = { MISSION_NAME: 'Example', VEHICLE_NAME: 'H3-30', TRAJECTORY_SOURCE: 'PROJECTED', TIME_FROM_LAUNCH_S: [0, 1], ALTITUDE_M: [5, 9] };
const pick = (j) => ({ REFERENCE_ASCENT: j.REFERENCE_ASCENT });
try {
  const r = await checkAdditive({
    root, prior: 'v1.377.0', code: 'LAM',
    newTypes: ['lamReferenceMatch', 'lamReferenceOrigin', 'lamReferenceAscent'],
    tables: { LAM: ['REFERENCE_ASCENT:lamReferenceAscent=()'] },
    enums: {},
    later: { // 1.390.0
      tables: { LAM: ['TRAJECTORY_CONFIDENCE:float=nan()', 'PLUME_OPTICAL_STATES:[PlumeOpticalState]=()', 'PLUME_VISIBILITY_GRID:[LaunchPlumeVisibilityCell]=()', 'VIEWING_RECOMMENDATIONS:[LaunchViewingRecommendation]=()'] },
      types: ['PlumeOpticalState', 'LaunchPlumeVisibilityCell', 'LaunchViewingRecommendation'],
    },
    full: { ...base, REFERENCE_ASCENT: { MATCH: 'OTHER_VEHICLE', ORIGIN: 'PRODUCER', VEHICLE_NAME: 'Falcon 9', MISSION_NAME: 'PAZ',
      SOURCE: 'TELEMETRY', CUTOFF_TIME_FROM_LAUNCH_S: 551.5, SCALED_AFTER_S: 0 } },
    bare: base,
    newFields: pick,
    defaultsOf: pick,
    defaults: { REFERENCE_ASCENT: undefined },
  });
  console.log(`PASS: $LAM appended to only (${r.appended} field, then those of 1.390.0); a projection with another vehicle's motion round-trips JSON -> binary -> JSON; without the table the field stays unset; the v1.377.0 schema reads ${r.oldKeys} old fields unchanged; ${r.keys} JSON keys are IDL names`);
} catch (e) { console.error(e.stack || e); process.exitCode = 1; }
