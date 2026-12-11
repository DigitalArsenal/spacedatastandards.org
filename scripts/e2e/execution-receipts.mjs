#!/usr/bin/env node
// Stack #2078. Save and reopen two runs of the same task in one $REC.
// These are synthetic calls and clocks for a wire exercise. Optional input
// streams supply real $PPE/$MLS bytes. No service, solver or model is invoked.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as fb from 'flatbuffers';
import { CID } from 'multiformats/cid';
import * as digest from 'multiformats/hashes/digest';
import * as R from '../../lib/js/REC/main.js';
import * as S from '../../lib/js/SCN/main.js';
import * as X from '../../lib/js/XRC/main.js';
import { cppCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const { xrcBasis: basis, xrcStepKind: kind, xrcStatus: status } = X;
const make = (Type, fields) => Object.assign(new Type(), fields);
const at = ms => new Date(Date.UTC(2030, 0, 1) + ms).toISOString();
const sha = bytes => createHash('sha256').update(bytes).digest();
const cid = bytes => CID.createV1(0x55, digest.create(0x12, sha(bytes))).toString();
const hex = bytes => sha(bytes).toString('hex');
const store = new Map();
function encode(code, record) {
  const builder = new fb.Builder(1024);
  R[code]['finish' + code + 'Buffer'](builder, record.pack(builder));
  return Buffer.from(builder.asUint8Array());
}
function read(code, bytes, module = R) {
  const buffer = new fb.ByteBuffer(bytes);
  assert.ok(module[code].bufferHasIdentifier(buffer), 'wrong standard ' + code);
  return module[code]['getRootAs' + code](buffer).unpack();
}
function artifact(code, port, bytes, ms, source = basis.OBSERVED) {
  store.set(cid(bytes), bytes);
  return make(X.XRCArtifactT, {
    STANDARD: code, PORT_ID: port, CID: cid(bytes), SHA256: hex(bytes),
    AVAILABLE_AT: at(ms), BASIS: source,
  });
}
function firstFrame(file) {
  const bytes = fs.readFileSync(file);
  const size = bytes.readUInt32LE();
  assert.ok(size >= 8 && size <= bytes.length - 4);
  return bytes.subarray(4, 4 + size);
}

const [trajectoryFile, milestonesFile] = process.argv.slice(2);
assert.equal(Boolean(trajectoryFile), Boolean(milestonesFile), 'supply both streams');
const ppe = trajectoryFile ? firstFrame(trajectoryFile) : encode('PPE', make(R.PPET, {
  START_TIME: at(1000), STOP_TIME: at(2000), EPHEMERIS_SOURCE: 'fixture',
}));
const mls = milestonesFile ? firstFrame(milestonesFile) : encode('MLS', make(R.MLST, {
  ID: 'timeline', MISSION_ID: 'fixture', PPE_CID: cid(ppe),
}));
assert.equal(read('MLS', mls).PPE_CID, cid(ppe));
const coverage = read('PPE', ppe);
const utc = epoch => epoch.endsWith('Z') ? epoch : epoch + 'Z';
const target = make(S.SCNReferenceT, {
  REFERENCE_ID: 'encounter', REFERENCE_KIND: S.scenarioReferenceKind.SATELLITE,
  TRAJECTORY_CID: cid(ppe), MILESTONES_CID: cid(mls), TARGET_NAIF_ID: 301,
  TRAJECTORY_START_EPOCH: utc(coverage.START_TIME), TRAJECTORY_STOP_EPOCH: utc(coverage.STOP_TIME),
});
const scenario = make(S.SCNT, { SCENARIO_ID: 'review', REFERENCES: [target] });
const timeline = artifact('MLS', 'timeline', mls, 0);
const config = artifact('PCF', 'config', encode('PCF', make(R.PCFT, { CONFIGURATION_ID: 'fixture' })), 1);
const frame = a => make(R.TABT, {
  PORT_ID: a.PORT_ID, SIZE: store.get(a.CID).length,
  TYPE_REF: make(R.FlatBufferTypeRefT, { ROOT_TYPE: a.STANDARD, FILE_IDENTIFIER: '$' + a.STANDARD }),
});
function call(id, method, trace, start, failed = false) {
  const traceId = BigInt(trace);
  const data = failed ? null : artifact('PPE', 'trajectory', ppe, start + 4, basis.DERIVED);
  const request = make(R.PIVRequestT, {
    METHOD_ID: method, TRACE_ID: traceId, INPUTS: [frame(timeline)], PAYLOAD_ARENA: mls,
  });
  const response = make(R.PIVResponseT, {
    TRACE_ID: traceId, STATUS_CODE: failed ? 404 : 0,
    STATUS: failed ? R.pivStatus.FAILED : R.pivStatus.OK,
    ERROR_CODE: failed ? 'NO_COVERAGE' : null,
    OUTPUTS: failed ? [] : [frame(data)], PAYLOAD_ARENA: failed ? [] : ppe,
  });
  const pivot = (port, fields, time) => artifact('PIV', port, encode('PIV', make(R.PIVT, fields)), time);
  return make(X.XRCStepT, {
    STEP_ID: id, PARENT_STEP_ID: 'select', KIND: kind.MODULE, ACTOR_ID: 'fixture-host',
    METHOD_ID: method, IMPLEMENTATION_ID: 'fixture-archive', IMPLEMENTATION_VERSION: '1',
    TRACE_ID: String(traceId), BASIS: basis.OBSERVED, STATUS: failed ? status.FAILED : status.SUCCEEDED,
    HAS_STATUS_CODE: true, STATUS_CODE: response.STATUS_CODE, FAILURE_CODE: response.ERROR_CODE,
    STARTED_AT: at(start), ENDED_AT: at(start + 4), DURATION_MS: 4, CONFIGURATION: config,
    INPUTS: [pivot('request', { REQUEST: request }, start), timeline],
    OUTPUTS: [pivot('response', { RESPONSE: response }, start + 4), ...(data ? [data] : [])],
  });
}
const decision = make(X.XRCStepT, {
  STEP_ID: 'select', KIND: kind.DECISION, BASIS: basis.OBSERVED,
  SELECTION_BASIS: 'Use the trajectory identified by the timeline.', EVIDENCE: [timeline],
  STARTED_AT: at(2), STATUS: status.SUCCEEDED,
});
const retry = call('retry', 'lookup_archive', 12, 10);
retry.SUPERSEDES_STEP_ID = 'miss';
const use = make(X.XRCStepT, {
  STEP_ID: 'use', KIND: kind.TOOL, BASIS: basis.OBSERVED, METHOD_ID: 'select_trajectory',
  INPUTS: [make(X.XRCArtifactT, { ...retry.OUTPUTS[1], SOURCE_STEP_ID: 'retry' })],
  STARTED_AT: at(15), STATUS: status.SUCCEEDED,
});
function run(id, steps) {
  return make(X.XRCT, { SCENARIO_ID: scenario.SCENARIO_ID, TASK_ID: 'select-flight', RUN_ID: id, STEPS: steps });
}
const runs = [
  run('first', [decision, call('miss', 'lookup_recent', 11, 4, true), retry, use]),
  run('second', [decision,
    make(X.XRCStepT, { STEP_ID: 'declined', KIND: kind.API, BASIS: basis.OBSERVED, STATUS: status.REFUSED }),
    call('direct', 'lookup_by_cid', 21, 30),
    make(X.XRCStepT, { STEP_ID: 'plan', KIND: kind.SOLVER, BASIS: basis.PLANNED }),
    make(X.XRCStepT, { STEP_ID: 'alternative', KIND: kind.MODEL, BASIS: basis.HYPOTHETICAL }),
  ]),
];

// The scenario refers to exact $XRC bytes. Its own CID is never embedded
// in those bytes, avoiding circular hashes. The frozen RecordType stays NONE
// for every extended record.
function save(receipts) {
  const bytes = receipts.map(receipt => encode('XRC', receipt));
  const state = make(S.SCNT, { ...scenario, EXECUTION_RECEIPT_CIDS: bytes.map(cid) });
  return encode('REC', make(R.RECT, { RECORDS: [
    make(R.RecordT, { standard: 'SCN', value_type: R.RecordType.SCN, value: state }),
    ...bytes.map(payload => make(R.RecordT, {
      standard: 'XRC', EXTENDED_TYPE: R.RecordTypeExtended.XRC, EXTENDED_VALUE: payload,
    })),
  ] }));
}

function resolveArtifact(a) {
  const bytes = store.get(a.CID);
  assert.ok(bytes && cid(bytes) === a.CID && hex(bytes) === a.SHA256, 'artifact content mismatch');
  assert.equal(bytes.toString('ascii', 4, 8), '$' + a.STANDARD, 'artifact type mismatch');
  return bytes;
}
function matchFrames(records, frames, payload) {
  assert.equal(records.length, frames.length);
  const arena = Buffer.from(payload);
  for (const [i, tab] of frames.entries()) {
    assert.equal(records[i].PORT_ID, tab.PORT_ID);
    assert.equal(tab.TYPE_REF.FILE_IDENTIFIER, '$' + records[i].STANDARD);
    assert.equal(tab.SIZE, resolveArtifact(records[i]).length);
    assert.equal(cid(arena.subarray(tab.OFFSET, tab.OFFSET + tab.SIZE)), records[i].CID);
  }
}
// Independent invocation evidence binds the method, trace and port bytes.
// Re-hashing a receipt with a different attribution must still fail.
function checkCall(step) {
  const [input, ...inputs] = step.INPUTS;
  const [output, ...outputs] = step.OUTPUTS;
  const { REQUEST } = read('PIV', resolveArtifact(input));
  const { RESPONSE } = read('PIV', resolveArtifact(output));
  assert.equal(REQUEST.METHOD_ID, step.METHOD_ID, 'method mismatch');
  assert.equal(String(REQUEST.TRACE_ID), step.TRACE_ID, 'invocation mismatch');
  assert.equal(REQUEST.TRACE_ID, RESPONSE.TRACE_ID);
  assert.equal(step.HAS_STATUS_CODE, true);
  assert.equal(RESPONSE.STATUS_CODE, step.STATUS_CODE);
  assert.equal(RESPONSE.ERROR_CODE, step.FAILURE_CODE);
  assert.equal(RESPONSE.STATUS, step.STATUS === status.SUCCEEDED ? R.pivStatus.OK : R.pivStatus.FAILED);
  matchFrames(inputs, REQUEST.INPUTS, REQUEST.PAYLOAD_ARENA);
  matchFrames(outputs, RESPONSE.OUTPUTS, RESPONSE.PAYLOAD_ARENA);
}
function open(bytes) {
  const [first, ...rows] = read('REC', bytes).RECORDS;
  assert.equal(first.standard, 'SCN');
  assert.equal(first.value_type, R.RecordType.SCN);
  const state = first.value;
  const expected = new Set(state.EXECUTION_RECEIPT_CIDS);
  assert.equal(expected.size, rows.length);
  const ids = new Set();
  const receipts = rows.map(row => {
    assert.equal(row.standard, 'XRC');
    assert.equal(row.value_type, R.RecordType.NONE);
    assert.equal(row.EXTENDED_TYPE, R.RecordTypeExtended.XRC);
    const body = Buffer.from(row.EXTENDED_VALUE);
    assert.ok(expected.delete(cid(body)), 'receipt content mismatch');
    const result = read('XRC', body, X);
    assert.equal(result.SCENARIO_ID, state.SCENARIO_ID, 'scenario mismatch');
    assert.ok(!ids.has(result.RUN_ID), 'duplicate run');
    ids.add(result.RUN_ID);
    const preceding = new Map();
    for (const step of result.STEPS) {
      assert.ok(!preceding.has(step.STEP_ID));
      if (step.PARENT_STEP_ID) assert.ok(preceding.has(step.PARENT_STEP_ID));
      if (step.SUPERSEDES_STEP_ID) assert.ok(preceding.has(step.SUPERSEDES_STEP_ID));
      for (const a of [...step.INPUTS, ...step.OUTPUTS, ...step.EVIDENCE, step.CONFIGURATION].filter(Boolean)) {
        resolveArtifact(a);
        if (a.SOURCE_STEP_ID) {
          const source = preceding.get(a.SOURCE_STEP_ID);
          assert.ok(source?.OUTPUTS.some(o => o.CID === a.CID), 'wrong producing step');
        }
      }
      for (const a of [...step.INPUTS, ...step.EVIDENCE, step.CONFIGURATION].filter(Boolean))
        assert.ok(Date.parse(a.AVAILABLE_AT) <= Date.parse(step.STARTED_AT), 'evidence arrived too late');
      if (step.KIND === kind.MODULE) checkCall(step);
      preceding.set(step.STEP_ID, step);
    }
    return result;
  });
  return { state, receipts };
}

const dir = fs.mkdtempSync(join(os.tmpdir(), 'sds-execution-receipts-'));
const runtime = process.env.FLATBUFFERS_INCLUDE_DIR || join(
  execFileSync('go', ['env', 'GOMODCACHE'], { encoding: 'utf8' }).trim(),
  'github.com/google/flatbuffers@v25.12.19+incompatible/include');
function copier(code, populated) {
  const model = parseIdl(join(root, 'schema'), code);
  if (code === 'REC') {
    // The saved bundle uses only the SCN arm. Extended records keep their
    // original root bytes in Record.EXTENDED_VALUE and are verified below.
    const union = model.unions.get('RecordType');
    union.arms = union.arms.filter(a => a.name === 'SCN');
  }
  const source = join(dir, code + '.cpp'), exe = join(dir, code);
  const preamble = '#include <flatbuffers/flatbuffers.h>\n#undef DOMAIN\n#undef TIME_UTC\n#undef BYTE_ORDER\n';
  fs.writeFileSync(source, preamble + cppCopySource({ model, root: code, include: code + '/main_generated.h', populated }));
  execFileSync(process.env.CXX || 'c++', [
    '-std=c++17', '-I', runtime, '-I', join(root, 'lib/cpp'), source, '-o', exe,
  ]);
  return data => {
    const input = join(dir, code + '.fb'), output = join(dir, code + '-copied.fb');
    fs.writeFileSync(input, data);
    execFileSync(exe, [input, output]);
    return fs.readFileSync(output);
  };
}

try {
  assert.equal(R.RecordTypeExtended.XRC, 333);
  const saved = save(runs);
  const copyBundle = copier('REC', ['REC', 'Record', 'SCN', 'SCNReference']);
  // Check even the optional fields left absent in these two runs, including
  // the published artifact and code hashes, through both sets of bindings.
  const visited = new Set();
  const sample = populate(parseIdl(join(root, 'schema'), 'XRC'), X, 'XRC', visited);
  const copyReceipt = copier('XRC', [...visited]);
  assert.deepEqual(read('XRC', copyReceipt(encode('XRC', sample)), X), sample);
  const copied = copyBundle(saved);
  assert.deepEqual(read('REC', copied), read('REC', saved));
  const { state, receipts } = open(copied);
  assert.deepEqual(receipts, runs);
  assert.equal(receipts[0].TASK_ID, receipts[1].TASK_ID);
  assert.notEqual(receipts[0].RUN_ID, receipts[1].RUN_ID);
  assert.notEqual(receipts[0].STEPS[1].METHOD_ID, receipts[1].STEPS[2].METHOD_ID);
  assert.equal(receipts[0].STEPS[1].STATUS, status.FAILED);
  assert.equal(receipts[1].STEPS[1].STATUS, status.REFUSED);
  assert.equal(receipts[1].STEPS[1].IMPLEMENTATION_ID, null);
  assert.equal(receipts[1].STEPS[1].DURATION_MS, -1);
  assert.equal(receipts[1].STEPS[3].STATUS, status.UNKNOWN);
  assert.equal(receipts[1].STEPS[3].HAS_STATUS_CODE, false);
  assert.deepEqual(read('SCN', encode('SCN', state), S).REFERENCES, [target]);
  for (const [index, row] of read('REC', copied).RECORDS.slice(1).entries()) {
    const receipt = Buffer.from(row.EXTENDED_VALUE);
    assert.equal(cid(receipt), state.EXECUTION_RECEIPT_CIDS[index]);
    assert.deepEqual(read('XRC', copyReceipt(receipt), X), runs[index]);
  }

  const swapped = read('REC', saved);
  swapped.RECORDS[1].EXTENDED_VALUE[9] ^= 1;
  assert.throws(() => open(encode('REC', swapped)), /receipt content mismatch/);
  const damaged = Buffer.from(ppe);
  damaged[damaged.length - 1] ^= 1;
  store.set(cid(ppe), damaged);
  assert.throws(() => open(saved), /artifact content mismatch/);
  store.set(cid(ppe), ppe);
  const changed = (fn, reason) => {
    const records = open(saved).receipts;
    fn(records[0]);
    assert.throws(() => open(save(records)), reason);
  };
  changed(r => { r.SCENARIO_ID = 'other'; }, /scenario mismatch/);
  changed(r => { r.STEPS[2].METHOD_ID = 'lookup_recent'; }, /method mismatch/);
  changed(r => { r.STEPS[2].TRACE_ID = '21'; }, /invocation mismatch/);
  changed(r => { r.STEPS[3].INPUTS[0].SOURCE_STEP_ID = 'miss'; }, /wrong producing step/);
  changed(r => { r.STEPS[0].EVIDENCE[0].AVAILABLE_AT = at(500); }, /evidence arrived too late/);
  console.log('PASS $SCN + two $XRC runs, JS → C++ → JS, retained failure and refusal, verified $PIV and seven negative cases');
  console.log('Trajectory and milestone sources', trajectoryFile ? 'captured streams' : 'wire fixtures', cid(ppe), cid(mls));
} finally {
  for (const file of fs.readdirSync(dir)) fs.unlinkSync(join(dir, file));
  fs.rmdirSync(dir);
}
