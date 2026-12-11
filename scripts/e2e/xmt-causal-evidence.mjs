#!/usr/bin/env node
// #2040: synthetic wire fixtures, not orbit accuracy or causal validation.
// Canonical size-prefixed XMT recipes/reports -> JS -> C++ -> Go -> JS.
// The original XMT slots stay fixed; all new receipts, lineage, multiple lead
// spans, unmeasured defaults and refusal evidence survive every binding.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import * as fb from 'flatbuffers';
import * as M from '../../lib/js/XMT/main.js';
import * as O from '../../lib/js/OMM/main.js';
import * as P from '../../lib/js/PCF/main.js';
import { closure, cppCopySource, goCopySource, parseIdl } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-xmt-causal-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const T = (cls, values) => Object.assign(new cls(), values);
const encodeRecord = (mod, code, value) => {
  const b = new fb.Builder(4096);
  mod[code][`finishSizePrefixed${code}Buffer`](b, value.pack(b));
  return Buffer.from(b.asUint8Array());
};
const encode = value => encodeRecord(M, 'XMT', value);
const read = bytes => {
  assert.equal(bytes.readUInt32LE(0), bytes.length - 4, 'size prefix');
  assert.equal(bytes.subarray(8, 12).toString(), '$XMT', 'identifier');
  return M.XMT.getSizePrefixedRootAsXMT(new fb.ByteBuffer(bytes));
};
const cid = bytes => {
  const raw = Buffer.concat([Buffer.from([1, 0x55, 0x12, 0x20]), crypto.createHash('sha256').update(bytes).digest()]);
  let bits = 0, value = 0, result = 'b';
  for (const byte of raw) {
    value = (value << 8) | byte; bits += 8;
    while (bits >= 5) { bits -= 5; result += 'abcdefghijklmnopqrstuvwxyz234567'[(value >>> bits) & 31]; }
  }
  if (bits) result += 'abcdefghijklmnopqrstuvwxyz234567'[(value << (5 - bits)) & 31];
  return result;
};
const first = BigInt(Date.parse('2026-11-01T00:00:00Z'));
const hour = 3600000n;
const asOf = first + 72n * hour;
const receipt = (bytes, at = first - 2n * hour) => T(M.XMTAvailableContentT, { CID: cid(bytes), AVAILABLE_AT_MS: at });
const ref = (bytes, kind = M.xmtRecordKind.Omm) => T(M.XMTRecordRefT, { KIND: kind, SHA256: sha(bytes), CID: cid(bytes) });
const iso = ms => new Date(Number(ms)).toISOString();
const omm = (label, epoch, theory) => encodeRecord(O, 'OMM', T(O.OMMT, {
  OBJECT_NAME: label, OBJECT_ID: '2026-001A', NORAD_CAT_ID: 90001,
  EPOCH: iso(epoch), MEAN_ELEMENT_THEORY: { sgp4: O.meanElementSource.SGP4, sgp4xp: O.meanElementSource.SGP4XP, ap: O.meanElementSource.AP }[theory],
}));

try {
  const source = fs.readFileSync(path.join(root, 'schema/XMT/main.fbs'), 'utf8').replace(/\/\/[^\n]*/g, '');
  const before = JSON.parse(fs.readFileSync(path.join(root, 'scripts/e2e/fixtures/xmt-12482-wire.json'), 'utf8'));
  const tables = new Map([...source.matchAll(/\btable\s+(\w+)\s*\{([^}]*)\}/g)].map(m => [m[1], m[2].split(';').map(s => s.trim().replace(/\s+/g, '')).filter(Boolean)]));
  const appends = {
    XMTMeasuredError: ['OBJECT_KEY:string', 'P95_3D_KM:double=nan', 'LEAD_START_HOURS:double=nan', 'LEAD_END_HOURS:double=nan'],
    XMTSelectionPolicy: ['CAUSAL:XMTCausalPolicy'], XMTIntegratedObject: ['RECOMMENDATIONS:[XMTCausalRecommendation]'],
    XMTIntegrateReport: ['RECIPE_CID:string', 'CAUSAL_REJECTIONS:[XMTReasonCount]'],
    XMT: ['CAUSAL_RULE:XMTCausalRule', 'CAUSAL_FREEZE:XMTCausalFreeze'],
  };
  for (const [name, frozen] of Object.entries(before.tables)) {
    const fields = tables.get(name);
    assert.equal(sha(fields.slice(0, frozen.fields).join(';')), frozen.sha256, `${name}: original field slots/types/defaults`);
    assert.deepEqual(fields.slice(frozen.fields), appends[name] ?? [], `${name}: only reviewed appends`);
  }
  const enums = new Map([...source.matchAll(/\benum\s+(\w+)\s*:\s*(\w+)\s*\{([^}]*)\}/g)].map(m => [m[1], { type: m[2], members: m[3].replace(/\s+/g, '').split(',').filter(Boolean) }]));
  for (const [name, frozen] of Object.entries(before.enums)) assert.deepEqual(enums.get(name), frozen, `${name}: original ordinal contract`);
  const newTables = ['XMTAvailableContent', 'XMTCausalProduct', 'XMTCausalScore', 'XMTCausalPolicy', 'XMTCausalRecommendation',
    'XMTCausalSourceClass', 'XMTCausalRegime', 'XMTCausalRuleLead', 'XMTCausalRuleCell', 'XMTCausalRule', 'XMTCausalTuningCandidate', 'XMTCausalFreeze'];
  assert.deepEqual([...tables.keys()].filter(name => !before.tables[name]).sort(), [...newTables].sort());
  assert.deepEqual([...enums.keys()].filter(name => !before.enums[name]).sort(), ['xmtAccuracyOutcome', 'xmtAssessmentCategory', 'xmtRecommendationBasis', 'xmtReferenceCategory']);
  console.log('PASS: all 31 original XMT tables and 10 enums preserve their field/ordinal contract; only reviewed appends');

  const theories = ['sgp4', 'sgp4xp', 'ap'];
  const profiles = theories.map((theory, i) => receipt(encodeRecord(P, 'PCF', T(P.PCFT, { CONFIGURATION_ID: `fixture-profile-${theory}`, PROFILE: 'synthetic-wire-fixture', THEORY: [P.pcfTheory.SGP4, P.pcfTheory.SGP4XP, P.pcfTheory.AP][i] }))));
  const producer = Buffer.from('synthetic producer artifact');
  const evaluator = theories.map(theory => Buffer.from(`synthetic ${theory} evaluator artifact`));
  const contexts = (origin, current = false) => theories.map((theory, i) => {
    const record = omm(`${current ? 'current' : 'historical'}-${theory}`, origin, theory);
    const input = omm(`input-${theory}`, origin - hour, theory);
    const resolved = encodeRecord(P, 'PCF', T(P.PCFT, { CONFIGURATION_ID: `fixture-run-${origin}-${theory}`, OUTPUT: T(P.PCFOutputT, { START_TIME: iso(origin), STOP_TIME: iso(origin + 24n * hour) }) }));
    return T(M.XMTCausalProductT, { OBJECT_KEY: 'norad:90001', PRODUCT: theory, SOURCE_ID: 'synthetic-e2e-source', RECORD: ref(record), AVAILABLE_AT_MS: origin - 60000n,
      PRODUCER_SHA256: sha(producer), PROPAGATOR_SHA256: sha(evaluator[i]), CONFIGURATION: profiles[i],
      INPUTS: [receipt(input, origin - hour), receipt(resolved, origin - 120000n), receipt(producer), receipt(evaluator[i])],
      VALID: true, REFUSED: current && theory === 'ap',
    });
  });
  const scores = [];
  const scorer = receipt(Buffer.from('synthetic scoring artifact'));
  for (let i = 0; i < 20; i++) {
    const origin = first + BigInt(i) * hour;
    const target = origin + 6n * hour;
    const reference = ref(omm('reference', target, 'sgp4'));
    for (const [j, prediction] of contexts(origin).entries()) scores.push(T(M.XMTCausalScoreT, {
      PREDICTION: prediction, PREDICTION_ORIGIN_MS: origin, TARGET_MS: target,
      REFERENCE: reference, REFERENCE_AVAILABLE_AT_MS: target + hour,
      REFERENCE_CLASS: M.xmtReferenceCategory.PreciseOrbit, ASSESSMENT: M.xmtAssessmentCategory.Forecast,
      OUTCOME: M.xmtAccuracyOutcome.Scored, ERROR_3D_KM: [0.003, 0.002, 0.001][j],
      SCORE_AVAILABLE_AT_MS: target + hour + 60000n, SCORER: scorer,
      SCORE_INPUTS: [receipt(Buffer.from('synthetic scoring configuration'), first - hour)],
    }));
  }
  // Explicit ineligible evidence must retain its distinction after transport.
  scores.push(T(M.XMTCausalScoreT, { PREDICTION: contexts(first)[0], PREDICTION_ORIGIN_MS: first, TARGET_MS: first,
    ASSESSMENT: M.xmtAssessmentCategory.Nowcast, OUTCOME: M.xmtAccuracyOutcome.ReferenceMissing }));
  scores.push(T(M.XMTCausalScoreT, { PREDICTION: contexts(first)[1], PREDICTION_ORIGIN_MS: first, TARGET_MS: first + hour,
    REFERENCE_CLASS: M.xmtReferenceCategory.NextPublicSet, NEXT_PUBLIC_SET: true,
    ASSESSMENT: M.xmtAssessmentCategory.Hindcast, OUTCOME: M.xmtAccuracyOutcome.PredictionRefused }));
  scores.push(new M.XMTCausalScoreT());
  const current = contexts(asOf, true);
  const model = parseIdl(path.join(root, 'schema'), 'XMT');
  const typed = (name, value) => {
    const out = new M[`${name}T`]();
    for (const [key, item] of Object.entries(value)) {
      const field = model.tables.get(name).fields.find(f => f.name === key);
      assert.ok(field, `${name}.${key} is canonical`);
      const convert = v => model.tables.has(field.elem) ? typed(field.elem, v) : v;
      out[key] = field.vector ? item.map(convert) : convert(item);
    }
    return out;
  };
  const ruleFixture = path.join(root, 'scripts/e2e/fixtures/catalog-serve-v6.xmt.json');
  const ruleSource = JSON.parse(fs.readFileSync(path.join(root, 'scripts/e2e/fixtures/catalog-serve-v6-source.json')));
  assert.equal(sha(fs.readFileSync(ruleFixture)), ruleSource.fixtureSha256, 'reviewed v6 source-to-canonical fixture');
  assert.equal(ruleSource.objectScoringEnabled, false, 'actual v6 has no selected minimum');
  const ruleRecord = typed('XMT', JSON.parse(fs.readFileSync(ruleFixture)));
  const rule = receipt(encode(ruleRecord));
  const selector = receipt(Buffer.from('synthetic selector artifact'));
  // Synthetic freeze wire coverage only; the fake producer is not admitted
  // evidence of a passing tuning run. The real v6 fixture above is unfrozen.
  const freezeRecord = T(M.XMTT, { CAUSAL_FREEZE: T(M.XMTCausalFreezeT, {
    PROTOCOL: 'catalog-serve-causal/1', FROZEN_AT_MS: first - hour, RULE: rule, SELECTOR: selector,
    PRODUCER: receipt(Buffer.from('synthetic tuning artifact')),
    INPUTS: [receipt(Buffer.from('synthetic disjoint tune/check manifest')), receipt(Buffer.from('synthetic tuning results'))],
    MIN_SAMPLES: 10, CANDIDATES: [5, 10, 20].map((n, i) => T(M.XMTCausalTuningCandidateT, { MIN_SAMPLES: n, PASSED: i < 2, OBJECT_DECISIONS: [12, 20, 0][i] })),
    TUNING_OBJECT_SHA256: [sha(JSON.stringify('norad:90002'))],
  }) });
  const policy = T(M.XMTCausalPolicyT, { RULE: rule, FREEZE: receipt(encode(freezeRecord), first - hour), CURRENT_PRODUCTS: current, SCORES: scores, SCORE_ROWS: scores.length,
    INPUTS: [receipt(Buffer.from('synthetic membership/group snapshot'), asOf - hour), selector] });
  const recipe = T(M.XMTT, { INTEGRATE_RECIPE: T(M.XMTIntegrateRecipeT, { AS_OF_MS: asOf, SELECTION: T(M.XMTSelectionPolicyT, { SOURCE_ORDER: ['synthetic-e2e-source'], CAUSAL: policy }) }) });
  const recipeBytes = encode(recipe);
  assert.equal(current[0].CONFIGURATION.CID, scores[0].PREDICTION.CONFIGURATION.CID, 'same immutable configuration lineage');
  assert.notEqual(current[0].RECORD.CID, scores[0].PREDICTION.RECORD.CID, 'different historical/current products are retained');
  assert.notEqual(current[0].INPUTS[1].CID, scores[0].PREDICTION.INPUTS[1].CID, 'different resolved run PCFs are retained');
  const stats = theories.map((theory, i) => T(M.XMTMeasuredErrorT, { OBJECT_KEY: 'norad:90001', SOURCE_ID: 'synthetic-e2e-source', PRODUCT: theory,
    MEDIAN_3D_KM: [0.003, 0.002, 0.001][i], P95_3D_KM: [0.003, 0.002, 0.001][i], SAMPLES: 20, LEAD_START_HOURS: 0, LEAD_END_HOURS: 24 }));
  const available = i => T(M.XMTProductSelectionT, { SOURCE_ID: current[i].SOURCE_ID, EPOCH_MS: asOf,
    OMM_REF: current[i].RECORD, COVARIANCE_ORIGIN: M.xmtCovarianceOrigin.Absent });
  const recommendations = [T(M.XMTCausalRecommendationT, { LEAD_START_HOURS: 0, LEAD_END_HOURS: 24, SELECTED_PRODUCT: 'ap', AVAILABLE_PRODUCT: 'sgp4xp',
    BASIS: M.xmtRecommendationBasis.ObjectScores, CELL: 'synthetic/fixture', REFERENCE_CLASS: M.xmtReferenceCategory.PreciseOrbit, SAMPLES: 20, SCORES: stats, AVAILABLE: available(1) }),
    T(M.XMTCausalRecommendationT, { LEAD_START_HOURS: 24, LEAD_END_HOURS: 120, SELECTED_PRODUCT: 'sgp4', AVAILABLE_PRODUCT: 'sgp4', BASIS: M.xmtRecommendationBasis.Default, CELL: 'default', AVAILABLE: available(0) })];
  const report = T(M.XMTT, { INTEGRATE_REPORT: T(M.XMTIntegrateReportT, { AS_OF_MS: asOf, RECIPE_CID: cid(recipeBytes),
    SELECTION: T(M.XMTSelectionPolicyT, { CAUSAL: T(M.XMTCausalPolicyT, { ...policy, SCORES: [] }) }),
    OBJECTS: [T(M.XMTIntegratedObjectT, { KEY: 'norad:90001', NORAD_CAT_ID: 90001, RECOMMENDATIONS: recommendations })],
    CAUSAL_REJECTIONS: [T(M.XMTReasonCountT, { REASON: 'non-forecast', COUNT: 2 }), T(M.XMTReasonCountT, { REASON: 'unknown-availability', COUNT: 1 })] }) });
  const defaults = T(M.XMTT, { INTEGRATE_RECIPE: T(M.XMTIntegrateRecipeT, { SELECTION: T(M.XMTSelectionPolicyT, { CAUSAL: T(M.XMTCausalPolicyT, { SCORES: [new M.XMTCausalScoreT()], CURRENT_PRODUCTS: [new M.XMTCausalProductT()] }) }) }) });
  const messages = [['v6-rule', ruleRecord], ['synthetic-freeze', freezeRecord], ['recipe', recipe], ['report', report], ['defaults', defaults]];

  const populated = closure(model, 'XMT');
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  fs.mkdirSync(path.join(tmp, 'cpp'));
  run('tar', ['-xzf', path.join(root, 'dist/XMT/XMT.cpp.tar.gz'), '-C', path.join(tmp, 'cpp')]);
  const replace = (source, before, after) => { assert.ok(source.includes(before), before); return source.replace(before, after); };
  let cpp = cppCopySource({ model, root: 'XMT', include: 'XMT/main_generated.h', populated });
  for (const [before, after] of [['VerifyXMTBuffer(v)', 'VerifySizePrefixedXMTBuffer(v)'], ['XMTBufferHasIdentifier(bytes.data())', 'SizePrefixedXMTBufferHasIdentifier(bytes.data())'], ['FinishXMTBuffer(', 'FinishSizePrefixedXMTBuffer('], ['GetXMT(bytes.data())', 'GetSizePrefixedXMT(bytes.data())']]) cpp = replace(cpp, before, after);
  // OIL's established identifier helper shadows its nested table name in
  // C++. The consuming source uses an elaborated type; IDL names stay fixed.
  cpp = cpp.replaceAll('Offset<OILIdentifier>', 'Offset<struct OILIdentifier>')
    .replaceAll('const OILIdentifier *', 'const struct OILIdentifier *');
  fs.writeFileSync(path.join(tmp, 'copy.cpp'), cpp);
  run(process.env.CXX || 'c++', ['-std=c++17', '-O0', '-I', include, '-I', path.join(tmp, 'cpp'), 'copy.cpp', '-o', 'copy']);
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsxmtcausal\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
  fs.cpSync(path.join(root, 'lib/go/XMT'), path.join(tmp, 'XMT'), { recursive: true });
  let go = goCopySource({ model, root: 'XMT', pkg: 'XMT', populated });
  for (const [before, after] of [['XMTBufferHasIdentifier(data)', 'SizePrefixedXMTBufferHasIdentifier(data)'], ['FinishXMTBuffer(', 'FinishSizePrefixedXMTBuffer('], ['GetRootAsXMT(data, 0)', 'GetSizePrefixedRootAsXMT(data, 0)']]) go = replace(go, before, after);
  fs.writeFileSync(path.join(tmp, 'XMT/wire_e2e.go'), go);
  fs.mkdirSync(path.join(tmp, 'runner'));
  fs.writeFileSync(path.join(tmp, 'runner/main.go'), 'package main\nimport ("os"; p "sdsxmtcausal/XMT")\nfunc main() { p.WireE2E(os.Args[1:]) }\n');
  const file = (name, leg) => path.join(tmp, `${name}.${leg}.xmt`);
  for (const [name, value] of messages) fs.writeFileSync(file(name, 'js'), encode(value));
  run(path.join(tmp, 'copy'), messages.flatMap(([name]) => [file(name, 'js'), file(name, 'cpp')]));
  run('go', ['run', '-mod=mod', './runner', ...messages.flatMap(([name]) => [file(name, 'cpp'), file(name, 'go')])]);
  for (const [name, expected] of messages) for (const leg of ['js', 'cpp', 'go']) {
    const raw = read(fs.readFileSync(file(name, leg)));
    assert.deepEqual(raw.unpack(), expected, `${name}/${leg}: every field preserved`);
    assert.deepEqual(encode(raw.unpack()), encode(expected), `${name}/${leg}: canonical JS re-encoding`);
  }
  const ruleBack = read(fs.readFileSync(file('v6-rule', 'go'))).unpack().CAUSAL_RULE;
  assert.equal(ruleBack.SOURCE_CLASSES.length, 4);
  assert.equal(ruleBack.REGIMES.length, 9);
  assert.equal(ruleBack.CELLS.length, 12);
  assert.equal(ruleBack.CELLS.reduce((n, c) => n + c.LEADS.length, ruleBack.DEFAULT_LEADS.length), 19);
  assert.deepEqual(ruleBack.DEFAULT_LEADS.map(l => [l.LEAD_START_HOURS, l.LEAD_END_HOURS, l.PRODUCT]), [[0, 120, 'sgp4']]);
  const back = read(fs.readFileSync(file('report', 'go'))).unpack().INTEGRATE_REPORT;
  assert.equal(back.OBJECTS[0].RECOMMENDATIONS[0].SELECTED_PRODUCT, 'ap');
  assert.equal(back.OBJECTS[0].RECOMMENDATIONS[0].AVAILABLE_PRODUCT, 'sgp4xp');
  assert.ok(back.OBJECTS[0].RECOMMENDATIONS.every(r => r.MEASURED === false));
  assert.equal(back.RECIPE_CID, cid(recipeBytes));
  assert.equal(read(fs.readFileSync(file('defaults', 'go'))).unpack().INTEGRATE_RECIPE.SELECTION.CAUSAL.CURRENT_PRODUCTS[0].AVAILABLE_AT_MS, -1n);
  console.log('PASS: size-prefixed JS -> C++ -> Go -> JS preserves exact receipts, distinct historical/current inputs, score chronology/classification, refusal and multiple unmeasured lead spans');

  const defs = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/XMT/main.fb.schema.json'), 'utf8')).definitions;
  for (const name of newTables) assert.deepEqual(Object.keys(defs[name].properties), model.tables.get(name).fields.map(f => f.name), `${name}: field explorer exposes every field`);
  console.log('PASS: generated Field Explorer contains every new causal contract field');
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
