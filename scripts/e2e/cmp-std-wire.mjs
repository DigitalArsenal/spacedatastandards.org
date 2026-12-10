#!/usr/bin/env node
// Offline E2E for $CMP (wide ordinal 327) and $STD (wide ordinal 328) wire round-trips,
// $REC wide-ordinal encapsulation, and exact enum/field fidelity.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import * as fb from 'flatbuffers';

const root = fileURLToPath(new URL('../../', import.meta.url));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cmp-std-wire-'));

try {
  await Promise.all([
    build({
      entryPoints: [path.join(root, 'lib/ts/CMP/main.ts')],
      bundle: true, platform: 'node', format: 'esm',
      outfile: path.join(tmp, 'cmp.mjs'), logLevel: 'silent',
    }),
    build({
      entryPoints: [path.join(root, 'lib/ts/STD/main.ts')],
      bundle: true, platform: 'node', format: 'esm',
      outfile: path.join(tmp, 'std.mjs'), logLevel: 'silent',
    }),
    build({
      entryPoints: [path.join(root, 'lib/ts/REC/main.ts')],
      bundle: true, platform: 'node', format: 'esm',
      outfile: path.join(tmp, 'rec.mjs'), logLevel: 'silent',
    }),
  ]);

  const C = await import(pathToFileURL(path.join(tmp, 'cmp.mjs')));
  const S = await import(pathToFileURL(path.join(tmp, 'std.mjs')));
  const R = await import(pathToFileURL(path.join(tmp, 'rec.mjs')));

  assert.equal(R.RecordTypeExtended.CMP, 327, 'CMP wide ordinal must be 327');
  assert.equal(R.RecordTypeExtended.STD, 328, 'STD wide ordinal must be 328');

  // 1. $CMP Campaign / Monte Carlo / Sensitivity / Controller Bench round-trip
  const cmpObj = Object.assign(new C.CMPT(), {
    CAMPAIGN_ID: 'cmp-cislunar-l1-mc-32',
    ENVELOPE_KIND: C.cmpEnvelopeKind.RESULT,
    CAMPAIGN_KIND: C.cmpCampaignKind.MONTE_CARLO,
    STATUS: C.cmpSolveStatus.COMPLETED,
    SCENARIO_DIGEST_SHA256: 'a'.repeat(64),
    MASTER_SEED: 20261210n,
    SAMPLE_COUNT: 32,
    COMPLETED_COUNT: 32,
    SUCCESS_COUNT: 32,
    SUCCESS_RATE: 1.0,
    BEST_CANDIDATE_ID: 'lqr-hcw-v1',
    RESULT_DIGEST_SHA256: 'b'.repeat(64),
    PARAMETERS: [
      Object.assign(new C.CMPParameterSpecT(), {
        NAME: 'dv_err_m_s', UNITS: 'm/s', DISTRIBUTION: C.cmpDistributionKind.GAUSSIAN,
        NOMINAL: 0.0, SIGMA_OR_HALF_WIDTH: 0.05, MIN_VALUE: -0.25, MAX_VALUE: 0.25,
      }),
    ],
    CANDIDATES: [
      Object.assign(new C.CMPControllerCandidateT(), {
        CANDIDATE_ID: 'lqr-hcw-v1', MODULE_ID: 'analysis/rpo-control', LAW_NAME: 'HCW_LQR',
        SCORE: 98.5, SETTLING_TIME_S: 412.0, OVERSHOOT_DEG: 0.12, DELTA_V_M_S: 1.24, ENERGY_WH: 14.5,
        VIOLATIONS: 0, PASSED: true, GAINS: [1.0, 2.0, 3.0],
      }),
    ],
    SAMPLES: [
      Object.assign(new C.CMPSampleResultT(), {
        SAMPLE_INDEX: 0, SEED: 20261210n, CANDIDATE_ID: 'lqr-hcw-v1',
        CONVERGED: true, VIOLATIONS: 0, PRIMARY_METRIC: 0.0011, SECONDARY_METRIC: 1.24,
        CORRECTION_DV_M_S: 0.08, PARAMETER_VALUES: [0.012], METRIC_VALUES: [0.0011, 1.24],
      }),
    ],
    SUMMARIES: [
      Object.assign(new C.CMPPercentileSummaryT(), {
        METRIC_NAME: 'miss_distance_m', UNITS: 'm', MEAN: 0.0005, STD_DEV: 0.0002,
        MIN_VALUE: 0.0001, P05: 0.0002, P50: 0.0005, P95: 0.0009, P99: 0.00105, MAX_VALUE: 0.0011,
      }),
    ],
    SENSITIVITIES: [
      Object.assign(new C.CMPSensitivityIndexT(), {
        PARAMETER_NAME: 'dv_err_m_s', METRIC_NAME: 'miss_distance_m',
        MORRIS_MU_STAR: 0.84, MORRIS_SIGMA: 0.11, SOBOL_FIRST_ORDER: 0.72, SOBOL_TOTAL_ORDER: 0.81, RANK: 1,
      }),
    ],
  });
  const cmpBuilder = new fb.Builder(512);
  cmpBuilder.finish(cmpObj.pack(cmpBuilder), '$CMP');
  const cmpBytes = cmpBuilder.asUint8Array();
  const cmpBb = new fb.ByteBuffer(cmpBytes);
  assert.ok(C.CMP.bufferHasIdentifier(cmpBb), '$CMP identifier');
  const cmpBack = C.CMP.getRootAsCMP(cmpBb).unpack();
  assert.equal(cmpBack.CAMPAIGN_ID, 'cmp-cislunar-l1-mc-32');
  assert.equal(cmpBack.MASTER_SEED, 20261210n);
  assert.equal(cmpBack.SUCCESS_RATE, 1.0);
  assert.equal(cmpBack.SUMMARIES[0].P95, 0.0009);
  assert.equal(cmpBack.SENSITIVITIES[0].SOBOL_TOTAL_ORDER, 0.81);

  // 2. $STD Study Record & Typed Scientific Review Evidence Receipt round-trip
  const stdObj = Object.assign(new S.STDT(), {
    STUDY_ID: 'std-leo-drag-2026',
    ENVELOPE_KIND: S.stdEnvelopeKind.STUDY_RECORD,
    AUDIT_STATUS: S.stdAuditStatus.VERIFIED,
    TITLE: 'LEO Drag Barometer Verification',
    QUESTION: 'Does storm-time LEO decay scale monotonically with F10.7 and Kp?',
    PLAN_SUMMARY: 'Evaluate 400 km circular orbit under quiet vs G4 storm.',
    CREATED_UTC: '2026-12-10T06:00:00Z',
    DECIMAL_PLACES: 4,
    QUERY_KIND: S.stdQueryKind.EXTREMUM,
    EXTREMUM_KIND: S.stdExtremumKind.MAXIMUM,
    STUDY_DIGEST_SHA256: 'c'.repeat(64),
    EXPECTED_DIGEST_SHA256: 'c'.repeat(64),
    ARTIFACTS: [
      Object.assign(new S.STDArtifactRefT(), {
        ARTIFACT_ID: 'art-1', SCHEMA_CODE: 'SWS', ROLE: 'input',
        CONTENT_SHA256: 'd'.repeat(64), BYTE_LENGTH: 4096n, EPOCH_START_S: 0, EPOCH_END_S: 86400,
      }),
    ],
    CLAIMS: [
      Object.assign(new S.STDClaimT(), {
        CLAIM_ID: 'claim-1', STATEMENT: 'G4 storm decay exceeds quiet by 2.71x',
        METRIC_NAME: 'decay_m_day', MEASURED_VALUE: 96.75, TOLERANCE: 0.5, UNITS: 'm/day',
        FRAME: 'ECI_J2000', EPOCH_S: 43200, EVIDENCE_DIGEST_SHA256: 'e'.repeat(64),
        IS_FORECAST: false, DATA_AVAILABLE_UTC: '2026-12-10T05:00:00Z', VERIFIED: true,
      }),
    ],
    NON_CLAIMS: ['Does not model active attitude-coupled aerodynamic lift maneuvers.'],
    SERIES: [
      Object.assign(new S.STDSeriesT(), {
        SERIES_ID: 'decay_400km', TABLE_NAME: 'drag_barometer', UNITS: 'm/day',
        FRAME: 'ECI_J2000', SOURCE_DIGEST_SHA256: 'd'.repeat(64),
        EPOCHS_S: [0, 43200, 86400], VALUES: [35.70, 96.75, 48.10],
      }),
    ],
    RECEIPTS: [
      Object.assign(new S.STDEvidenceReceiptT(), {
        RECEIPT_ID: 'rcpt-1', QUERY_KIND: S.stdQueryKind.EXTREMUM,
        EXTREMUM_KIND: S.stdExtremumKind.MAXIMUM, TABLE_NAME: 'drag_barometer',
        SERIES_NAME: 'decay_400km', UNITS: 'm/day', FRAME: 'ECI_J2000',
        MATCHED_EPOCH_S: 43200, VALUE: 96.75, DECIMAL_PLACES: 4, FORMATTED_VALUE: '96.7500',
        SOURCE_DIGEST_SHA256: 'd'.repeat(64), RECEIPT_DIGEST_SHA256: 'e'.repeat(64),
      }),
    ],
  });
  const stdBuilder = new fb.Builder(512);
  stdBuilder.finish(stdObj.pack(stdBuilder), '$STD');
  const stdBytes = stdBuilder.asUint8Array();
  const stdBb = new fb.ByteBuffer(stdBytes);
  assert.ok(S.STD.bufferHasIdentifier(stdBb), '$STD identifier');
  const stdBack = S.STD.getRootAsSTD(stdBb).unpack();
  assert.equal(stdBack.STUDY_ID, 'std-leo-drag-2026');
  assert.equal(stdBack.AUDIT_STATUS, S.stdAuditStatus.VERIFIED);
  assert.equal(stdBack.CLAIMS[0].MEASURED_VALUE, 96.75);
  assert.equal(stdBack.RECEIPTS[0].FORMATTED_VALUE, '96.7500');

  // 3. $REC wide-ordinal encapsulation for both CMP=327 and STD=328
  const recObj = Object.assign(new R.RECT(), {
    version: '1.330.0',
    RECORDS: [
      Object.assign(new R.RecordT(), {
        standard: 'CMP', EXTENDED_TYPE: R.RecordTypeExtended.CMP, EXTENDED_VALUE: Array.from(cmpBytes),
      }),
      Object.assign(new R.RecordT(), {
        standard: 'STD', EXTENDED_TYPE: R.RecordTypeExtended.STD, EXTENDED_VALUE: Array.from(stdBytes),
      }),
    ],
  });
  const recBuilder = new fb.Builder(2048);
  recBuilder.finish(recObj.pack(recBuilder), '$REC');
  const recBb = new fb.ByteBuffer(recBuilder.asUint8Array());
  assert.ok(R.REC.bufferHasIdentifier(recBb), '$REC identifier');
  const recBack = R.REC.getRootAsREC(recBb).unpack();
  assert.equal(recBack.RECORDS.length, 2);
  assert.equal(recBack.RECORDS[0].EXTENDED_TYPE, 327);
  assert.equal(recBack.RECORDS[1].EXTENDED_TYPE, 328);
  assert.deepEqual(Uint8Array.from(recBack.RECORDS[0].EXTENDED_VALUE), cmpBytes);
  assert.deepEqual(Uint8Array.from(recBack.RECORDS[1].EXTENDED_VALUE), stdBytes);

  console.log('PASS cmp-std-wire: $CMP (327) and $STD (328) round-trip and $REC wide-ordinal framing verified.');
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
