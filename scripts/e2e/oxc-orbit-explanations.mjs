#!/usr/bin/env node
// $OXC, orbit explanation comparison (stack #3600). In JavaScript and in C++ on the same bytes:
//   a. each arm (covariance, comparison, draw request, draw score, draw margin) comes back whole;
//   b. every number of a new table is NaN until it is given;
//   c. enum values are the frozen ones;
//   d. a $REC wide record carries it as type 352.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as flatbuffers from 'flatbuffers';
import * as OXC from '../../lib/js/OXC/main.js';
import * as REC from '../../lib/js/REC/main.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-oxc-'));
const make = (T, fields) => Object.assign(new T(), fields);
const pack = (record) => {
  const b = new flatbuffers.Builder(1024);
  OXC.OXC.finishOXCBuffer(b, record.pack(b));
  return b.asUint8Array().slice();
};
const read = (bytes) => OXC.OXC.getRootAsOXC(new flatbuffers.ByteBuffer(bytes)).unpack();

try {
  // b. nothing given
  for (const T of ['OXCParametersT', 'OXCArcScoreT', 'OXCExplanationScoreT', 'OXCCandidateT', 'OXCSearchT', 'OXCErrorModelT', 'OXCStartFitT', 'OXCStormT', 'OXCSpaceWeatherT', 'OXCEarlierArcT', 'OXCComparisonT', 'OXCDrawT', 'OXCDrawTermT', 'OXCDrawScoreT', 'OXCDrawMarginT']) {
    const schema = fs.readFileSync(path.join(root, 'schema/OXC/main.fbs'), 'utf8').match(new RegExp(`table ${T.slice(0, -1)} \\{[\\s\\S]*?\\n\\}`))[0];
    const numbers = [...schema.matchAll(/^ {2}(\w+): double = nan;/gm)].map((m) => m[1]);
    assert.ok(numbers.length > 0, T);
    assert.doesNotMatch(schema, /: double;/, `${T}: every double says NaN until given`);
    for (const field of numbers) assert.ok(Number.isNaN(new OXC[T]()[field]), `new ${T}().${field}`);
  }

  // c. the values on the wire
  assert.deepEqual(['OTHER', 'PASSIVE', 'DENSITY_ERROR', 'DENSITY_RAMP', 'DRAG_AREA_RAMP', 'IMPULSIVE', 'SUSTAINED_THRUST', 'DENSITY_PULSE'].map((n) => OXC.oxcMechanism[n]), [0, 1, 2, 3, 4, 5, 6, 7]);
  assert.deepEqual(['UNSPECIFIED', 'GRID', 'COARSE_TO_FINE'].map((n) => OXC.oxcSearchKind[n]), [0, 1, 2]);
  assert.deepEqual(['UNSPECIFIED', 'NOT_REFINED', 'CONVERGED', 'ROUND_LIMIT'].map((n) => OXC.oxcSearchStop[n]), [0, 1, 2, 3]);
  assert.deepEqual(['UNSPECIFIED', 'INDEPENDENT', 'CONSIDER_PARAMETERS'].map((n) => OXC.oxcErrorModelKind[n]), [0, 1, 2]);
  assert.deepEqual(['UNSPECIFIED', 'RESOLVED_WITHIN_MODEL_SET', 'AMBIGUOUS', 'NO_SUPPORTED_HYPOTHESIS', 'POOR_START_SET', 'BURN_OR_STORM_DRAG', 'BURN_SPACE_WEATHER_UNKNOWN', 'BURN_ERRORS_TOO_SMALL'].map((n) => OXC.oxcOutcome[n]), [0, 1, 2, 3, 4, 5, 6, 7]);
  assert.deepEqual(['UNSPECIFIED', 'NO_STORM', 'STORM', 'UNKNOWN'].map((n) => OXC.oxcStormState[n]), [0, 1, 2, 3]);
  assert.deepEqual(['UNSPECIFIED', 'NEEDS_START_SET', 'NEEDS_PROPAGATION', 'COMPARED'].map((n) => OXC.oxcRunStatus[n]), [0, 1, 2, 3]);

  // a. the arms
  const arc = (chi2) => make(OXC.OXCArcScoreT, { EPOCH_COUNT: 7, VALUE_COUNT: 42, CHI2: chi2, UPPER_TAIL: 0.25, RMS_POSITION_KM: 5e-5, RMS_VELOCITY_KM_S: 5e-8, PREDICTION_SHA256: 'ab'.repeat(32) });
  const comparison = make(OXC.OXCT, { COMPARISON_ID: 'c-1', COMPARISON: make(OXC.OXCComparisonT, {
    RUN_STATUS: OXC.oxcRunStatus.COMPARED, OUTCOME: OXC.oxcOutcome.RESOLVED_WITHIN_MODEL_SET, SELECTED_ID: 'impulsive', FIT_MARGIN_BIC: 61424.5, MIN_BIC_MARGIN: 6,
    MINIMUM_FIT_TAIL: 0.001, MODEL_SIGMA_POSITION_KM: 0, MODEL_SIGMA_VELOCITY_KM_S: 0, NORAD_CAT_ID: 25544, DECISION_TIME: '2026-10-22T00:00:00Z',
    REFERENCE_FRAME: make(OXC.RFMT, { NAME: 'TEME' }), FIT_RANKING: ['impulsive', 'passive'], HOLDOUT_RANKING: ['impulsive', 'passive'],
    SCORES: [make(OXC.OXCExplanationScoreT, { EXPLANATION_ID: 'impulsive', MECHANISM: OXC.oxcMechanism.IMPULSIVE, CAUSE_CLASS: OXC.oxcCauseClass.MANEUVER_EFFECT, PARAMETER_COUNT: 2,
      BIC: 47.5, CANDIDATE_COUNT: 12, CANDIDATE_INDEX: 5, PARAMETERS: make(OXC.OXCParametersT, { DELTA_V_M_S: 0.01, THRUST_AXIS: OXC.oxcAxis.IN_TRACK, EVENT_TIME: '2026-10-20T00:50:00Z' }),
      FIT: arc(40), HOLDOUT: arc(38), NON_CLAIMS: ['does not establish who changed the velocity or why'], ROUND_COUNT: 3, SEARCH_STOP: OXC.oxcSearchStop.CONVERGED })],
    SEARCH: make(OXC.OXCSearchT, { KIND: OXC.oxcSearchKind.COARSE_TO_FINE, ROUND_LIMIT: 8, VALUES_PER_QUANTITY: 5, SHRINK: 0.5, STOP_CHI2: 0.1, DENSITY_PULSE_MULTIPLIER_LIMIT: 9 }),
    ERROR_MODEL: make(OXC.OXCErrorModelT, { KIND: OXC.oxcErrorModelKind.CONSIDER_PARAMETERS, SIGMA_MEAN_MOTION: 1.5e-6, SIGMA_ARGUMENT_OF_LATITUDE: 1e-3, SIGMA_ECCENTRICITY_VECTOR: 2e-6, SIGMA_ORBIT_PLANE: 1e-4, SIGMA_DRAG: 0.004, REST_COVARIANCE_LTM: [4e-6, 0, 9e-6] }),
    FLY_NEXT: ['impulsive/12'], NOT_COMPARED: ['density_pulse'],
    START_FIT: make(OXC.OXCStartFitT, { STATE_COUNT: 14, PARAMETER_COUNT: 8, CONVERGED: true, RMS_IN_TRACK_KM: 0.5, STATED_IN_TRACK_KM: 0.6, CHI2: 30, UPPER_TAIL: 0.6 }),
    SPACE_WEATHER: make(OXC.OXCSpaceWeatherT, { STATE: OXC.oxcStormState.STORM, WINDOW_START: '2026-10-17T00:00:00Z', WINDOW_STOP: '2026-10-26T00:00:00Z', LEAD_H: 72, STORM_KP: 4.67, UNKNOWN_DAYS: ['2026-10-25'],
      STORMS: [make(OXC.OXCStormT, { DATE: '2026-10-20', KP: 5.33, INTERVAL_START: '2026-10-20T03:00:00Z', DAILY_AP: 21, G_SCALE: 1 })], STATEMENT: 'The storm of 2026-10-20 reached Kp 5+ (G1).' }),
    EARLIER_ARC: make(OXC.OXCEarlierArcT, { START: '2026-10-14T00:00:00Z', STOP: '2026-10-19T21:00:00Z', START_FIT_TAIL: 0.4, FIT_TAIL: 0.2, HOLDOUT_TAIL: 1e-5, PASSED: false, STATEMENT: 'The unchanged orbit missed.' }),
    CANDIDATES: [make(OXC.OXCCandidateT, { CANDIDATE_ID: 'impulsive/5', EXPLANATION_ID: 'impulsive', FIT_CHI2: 40, ROUND: 2 }), make(OXC.OXCCandidateT, { CANDIDATE_ID: 'passive/0', EXPLANATION_ID: 'passive', REFUSAL: 'decayed' })],
    INPUTS: [make(OXC.XRCArtifactT, { PORT_ID: 'observations', STANDARD: 'OEM', SHA256: 'cd'.repeat(32) })] }) });
  const arms = {
    comparison,
    covariance: make(OXC.OXCT, { ARC_COVARIANCE: make(OXC.OXCArcCovarianceT, { FIT_LTM: [1, 0.5, 2], HOLDOUT_LTM: [3] }) }),
    request: make(OXC.OXCT, { DRAW_REQUEST: make(OXC.OXCDrawRequestT, { ARC_ID: 'pass-1', SAMPLE_IDS: ['ra'], OBSERVED: [359.95], PERIODS: [360], DRAWS: [make(OXC.OXCDrawT, { WEIGHT: 1, PREDICTION: [0.02], COVARIANCE_LTM: [0.0025] })] }) }),
    score: make(OXC.OXCT, { DRAW_SCORE: make(OXC.OXCDrawScoreT, { ARC_ID: 'pass-1', LOG_SCORE: 4.25, PRIOR_EFFECTIVE_SAMPLE_SIZE: 1, POSTERIOR_EFFECTIVE_SAMPLE_SIZE: 1, SAMPLE_IDS: ['ra'], PERIODS: [360],
      TERMS: [make(OXC.OXCDrawTermT, { WEIGHT: 1, POSTERIOR_CONTRIBUTION: 1, MAHALANOBIS_SQ: 1.96, LOG_DETERMINANT: -6, LOG_LIKELIHOOD: 1.1, RESIDUALS: [-0.07] })] }) }),
    margin: make(OXC.OXCT, { DRAW_MARGIN: make(OXC.OXCDrawMarginT, { ARC_ID: 'pass-1', LOG_SCORE_MARGIN: 1.85, STANDARD_ERROR: 0.19, DRAW_COUNT: 12 }) }),
  };
  for (const [name, record] of Object.entries(arms)) {
    const bytes = pack(record);
    assert.ok(OXC.OXC.bufferHasIdentifier(new flatbuffers.ByteBuffer(bytes)));
    assert.deepEqual(pack(read(bytes)), bytes, `${name}: read and written again, the same bytes`);
    fs.writeFileSync(path.join(tmp, name), bytes);
  }
  const back = read(pack(comparison)).COMPARISON;
  assert.equal(back.SCORES[0].PARAMETERS.DELTA_V_M_S, 0.01);
  assert.ok(Number.isNaN(back.SCORES[0].PARAMETERS.DENSITY_MULTIPLIER), 'a parameter of another mechanism is not given');
  assert.ok(Number.isNaN(back.CANDIDATES[1].FIT_CHI2), 'a refused candidate has no chi-square');

  fs.writeFileSync(path.join(tmp, 'read.cpp'), `#include <cmath>
#include <cstdio>
#include <fstream>
#include <iterator>
#include <vector>
#include "OXC/main_generated.h"
#define CHECK(ok) if (!(ok)) { std::fprintf(stderr, "FAIL C++ %s\\n", #ok); return 1; }
static std::vector<char> load(const char* p) { std::ifstream f(p, std::ios::binary); return {std::istreambuf_iterator<char>(f), {}}; }
static const OXC* open(const std::vector<char>& b) { flatbuffers::Verifier v(reinterpret_cast<const uint8_t*>(b.data()), b.size()); return VerifyOXCBuffer(v) ? GetOXC(b.data()) : nullptr; }
int main() {
  const auto a = load("comparison"), b = load("covariance"), c = load("request"), d = load("score"), e = load("margin");
  CHECK(open(a) && open(b) && open(c) && open(d) && open(e));
  const auto* s = open(a)->COMPARISON()->SCORES()->Get(0);
  CHECK(open(a)->COMPARISON()->OUTCOME() == oxcOutcome_RESOLVED_WITHIN_MODEL_SET);
  CHECK(open(a)->COMPARISON()->FIT_MARGIN_BIC() == 61424.5);
  CHECK(s->PARAMETERS()->DELTA_V_M_S() == 0.01 && std::isnan(s->PARAMETERS()->ACCELERATION_M_S2()));
  CHECK(s->FIT()->CHI2() == 40 && s->HOLDOUT()->CHI2() == 38 && s->PARAMETER_COUNT() == 2);
  CHECK(open(b)->ARC_COVARIANCE()->FIT_LTM()->Get(1) == 0.5);
  CHECK(open(c)->DRAW_REQUEST()->DRAWS()->Get(0)->PREDICTION()->Get(0) == 0.02);
  CHECK(open(d)->DRAW_SCORE()->TERMS()->Get(0)->RESIDUALS()->Get(0) == -0.07);
  CHECK(open(e)->DRAW_MARGIN()->STANDARD_ERROR() == 0.19 && open(e)->COMPARISON() == nullptr);
  return 0;
}
`);
  const include = process.env.FLATBUFFERS_INCLUDE;
  assert.ok(include, 'set FLATBUFFERS_INCLUDE to the FlatBuffers C++ include directory');
  execFileSync(process.env.CXX || 'c++', ['-std=c++17', '-I', path.join(root, 'lib/cpp'), '-I', include, 'read.cpp', '-o', 'read'], { cwd: tmp, stdio: 'inherit' });
  execFileSync(path.join(tmp, 'read'), { cwd: tmp, stdio: 'inherit' });

  // d. the wide record
  assert.equal(REC.RecordTypeExtended.OXC, 352);
  const bytes = pack(comparison);
  const b = new flatbuffers.Builder(1024);
  REC.REC.finishRECBuffer(b, make(REC.RECT, { RECORDS: [make(REC.RecordT, { standard: 'OXC', EXTENDED_TYPE: REC.RecordTypeExtended.OXC, EXTENDED_VALUE: [...bytes] })] }).pack(b));
  const record = REC.REC.getRootAsREC(new flatbuffers.ByteBuffer(b.asUint8Array().slice())).unpack().RECORDS[0];
  assert.equal(record.EXTENDED_TYPE, 352);
  assert.deepEqual(Uint8Array.from(record.EXTENDED_VALUE), bytes);
  console.log('PASS $OXC: five arms, NaN until given, JavaScript and C++ on the same bytes, $REC type 352');
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
