#!/usr/bin/env node
// E2E for a narrow record carried in a $REC by its own bytes: DigitalArsenal/spacedatanetwork-stack#3351, found on #3342.
// CANDIDATE TARGETS writes a $CTE whose WINDOW_REFS cite each $ACW by the CID of the engine's bytes; the download is one $REC.
// $ACW is a union RecordType member (ordinal 4). The rule (schema/REC/main.fbs, table Record): EXTENDED_VALUE holds the
// record's root FlatBuffer exactly as written, standard its code, EXTENDED_TYPE NONE (a wide standard's own ordinal), value NONE.
//   a. the engine's bytes: one $ACW written by flatc's C++ builder from JSON, as the access module writes it in C++;
//   b. a $REC carrying the $CTE and that $ACW by their own bytes round-trips; the $ACW comes back byte for byte, and the
//      reader of the rule (src/js/record-bytes.js, exported by the package) gives the CID of the original bytes, which
//      matches the $CTE's citation;
//   c. the same $ACW in the union form is unchecked: the reader finds no match, and re-encoding the union table gives
//      bytes whose CID is not the citation's;
//   d. the reader refuses a record that breaks the rule;
//   e. flatc (C++) reads the $REC to JSON and back with the $ACW's bytes and CID unchanged;
//   f. the IDL states the rule.
// Values are wire-test values, not measurements.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { FlatcRunner } from 'flatc-wasm';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const load = (rel) => import(pathToFileURL(path.join(root, rel)));
const T = (C, o) => Object.assign(new C(), o);
const sha256Hex = (bytes) => crypto.createHash('sha256').update(bytes).digest('hex');
// The CID computed here independently of the reader: CIDv1, raw codec, sha2-256, base32 lower.
const cidOf = (bytes) => {
  const id = Buffer.concat([Buffer.from([0x01, 0x55, 0x12, 0x20]), crypto.createHash('sha256').update(bytes).digest()]);
  const alphabet = 'abcdefghijklmnopqrstuvwxyz234567';
  let bits = 0, value = 0, out = 'b';
  for (const byte of id) {
    value = (value << 8) | byte; bits += 8;
    while (bits >= 5) { out += alphabet[(value >>> (bits - 5)) & 31]; bits -= 5; }
  }
  return bits > 0 ? out + alphabet[(value << (5 - bits)) & 31] : out;
};
const schemaInput = (code) => {
  const files = {};
  const walk = (c) => {
    const key = `/schema/${c}/main.fbs`;
    if (files[key]) return;
    files[key] = fs.readFileSync(path.join(schemaRoot, c, 'main.fbs'), 'utf8');
    for (const [, inc] of files[key].matchAll(/^include "\.\.\/([A-Z]{3})\/main\.fbs";/gm)) walk(inc);
  };
  walk(code);
  return { entry: `/schema/${code}/main.fbs`, files };
};
const sizePrefixed = (bytes) => {
  const out = new Uint8Array(4 + bytes.length);
  new DataView(out.buffer).setUint32(0, bytes.length, true);
  out.set(bytes, 4);
  return out;
};

try {
  let reader;
  try { reader = await load('src/js/record-bytes.js'); } catch (e) { throw new Error(`no reader of the rule at src/js/record-bytes.js: ${e.message}`); }
  const pkg = await load('index.js');
  for (const name of ['recordsByOwnBytes', 'recordCid', 'findCitedRecord']) assert.equal(pkg[name], reader[name], `the package exports ${name}`);
  const fb = await load('node_modules/flatbuffers/js/flatbuffers.js');
  const R = await load('lib/js/REC/main.js');
  const A = await load('lib/js/ACW/main.js');
  const C = await load('lib/js/CTE/main.js');
  const finish = (Root, name, o) => { const b = new fb.Builder(1024); Root[`finish${name}Buffer`](b, o.pack(b)); return new Uint8Array(b.asUint8Array()); };
  assert.equal(R.RecordType.ACW, 4, '$ACW is union RecordType member 4');
  assert.equal(R.RecordTypeExtended.ACW, undefined, '$ACW has no wide ordinal');

  // ---- a. The engine's bytes.
  const flatc = await FlatcRunner.init();
  const acwJson = {
    REQUEST: { TARGETS: [{ TARGET_ID: 'sat-38331', NORAD_CAT_ID: 38331 }], EVALUATION_MODE: 'CONTINUOUS', ROOT_TOLERANCE_S: 0.1,
      START_JULIAN_DATE_TT: 2461395.25, END_JULIAN_DATE_TT: 2461395.5 },
    RESULT: { STATUS: 'OK', WINDOWS: [{ STATION_ID: 'point-18N-124E', START_JULIAN_DATE_TT: 2461395.2625, END_JULIAN_DATE_TT: 2461395.4875,
      MAX_ELEVATION_RAD: 0.9123456789, SAMPLE_COUNT: 325, START_LIMITING_CONSTRAINT_LABEL: 'elevation', END_LIMITING_CONSTRAINT_LABEL: 'period' }] },
  };
  const engine = flatc.generateBinary(schemaInput('ACW'), JSON.stringify(acwJson)).slice(4);
  assert.equal(Buffer.from(engine.subarray(4, 8)).toString('latin1'), '$ACW', 'the engine\'s bytes are a $ACW root FlatBuffer');
  const acwCid = cidOf(engine);
  assert.equal(await reader.recordCid(engine), acwCid, 'recordCid is CIDv1 raw sha2-256 of the bytes');

  const cte = T(C.CTET, { ID: 'cte-1', PLAN_ID: 'tide-watch', TASK_ID: 'satcom-wgs', NOTIONAL: true,
    WINDOW_REFS: [T(C.XRCArtifactT, { STANDARD: 'ACW', CID: acwCid, SHA256: sha256Hex(engine), AVAILABLE_AT: '2026-12-20T19:21:48Z' })] });
  const cteBytes = finish(C.CTE, 'CTE', cte);

  // ---- b. The download carries both by their own bytes.
  const own = (standard, EXTENDED_TYPE, bytes, extra = {}) => T(R.RecordT, { value_type: R.RecordType.NONE, standard, EXTENDED_TYPE, EXTENDED_VALUE: [...bytes], ...extra });
  const download = finish(R.REC, 'REC', T(R.RECT, { version: 'rec-narrow-own-bytes-e2e',
    RECORDS: [own('CTE', R.RecordTypeExtended.CTE, cteBytes), own('ACW', R.RecordTypeExtended.NONE, engine)] }));
  const raw = R.REC.getRootAsREC(new fb.ByteBuffer(download)).RECORDS(1);
  assert.equal(raw.value_type(), R.RecordType.NONE);
  assert.equal(raw.EXTENDED_TYPE(), R.RecordTypeExtended.NONE);
  assert.equal(Buffer.compare(Buffer.from(raw.extendedValueArray()), Buffer.from(engine)), 0, 'the $ACW comes back byte for byte');
  assert.equal(cidOf(raw.extendedValueArray()), acwCid, 'and its CID is the CID of the original bytes');

  const listed = await reader.recordsByOwnBytes(download);
  assert.deepEqual(listed.map((r) => [r.index, r.standard, r.extendedType]), [[0, 'CTE', R.RecordTypeExtended.CTE], [1, 'ACW', 0]]);
  assert.equal(listed[1].cid, acwCid, 'the reader gives the original bytes\' CID');
  assert.equal(listed[1].sha256, sha256Hex(engine));
  assert.equal(listed[0].cid, cidOf(cteBytes), 'and the wide $CTE\'s');
  const carriedCte = C.CTE.getRootAsCTE(new fb.ByteBuffer(listed[0].bytes)).unpack();
  const cited = await reader.findCitedRecord(download, carriedCte.WINDOW_REFS[0]);
  assert.ok(cited && cited.index === 1, 'the $CTE\'s WINDOW_REFS citation resolves to the carried $ACW');
  const acw = A.ACW.getRootAsACW(new fb.ByteBuffer(cited.bytes)).unpack();
  assert.equal(acw.REQUEST.TARGETS[0].NORAD_CAT_ID, 38331);
  assert.equal(acw.RESULT.WINDOWS.length, 1);
  assert.equal(acw.RESULT.WINDOWS[0].MAX_ELEVATION_RAD, 0.9123456789);

  // ---- c. The union form is unchecked.
  const unionForm = finish(R.REC, 'REC', T(R.RECT, { version: 'rec-narrow-own-bytes-e2e',
    RECORDS: [own('CTE', R.RecordTypeExtended.CTE, cteBytes), T(R.RecordT, { value_type: R.RecordType.ACW, standard: 'ACW', value: A.ACW.getRootAsACW(new fb.ByteBuffer(engine)).unpack() })] }));
  assert.equal(await reader.findCitedRecord(unionForm, carriedCte.WINDOW_REFS[0]), null, 'a citation of a union-form $ACW is unchecked');
  const unionValue = R.REC.getRootAsREC(new fb.ByteBuffer(unionForm)).RECORDS(1).value(new A.ACW()).unpack();
  const reencoded = finish(A.ACW, 'ACW', unionValue);
  assert.deepStrictEqual(A.ACW.getRootAsACW(new fb.ByteBuffer(reencoded)).unpack(), acw, 'the union table holds the same record');
  assert.notEqual(cidOf(reencoded), acwCid, 'but re-encoding it does not give the engine\'s bytes, so its CID is not the citation\'s');

  // ---- d. The reader refuses a record that breaks the rule.
  const refuse = async (records, pattern, why) => {
    const bytes = finish(R.REC, 'REC', T(R.RECT, { RECORDS: records }));
    await assert.rejects(reader.recordsByOwnBytes(bytes), pattern, why);
  };
  await refuse([own('ACW', 256, engine)], /must be NONE/, 'a narrow record with a wide ordinal');
  await refuse([own('ACM', R.RecordTypeExtended.NONE, engine)], /bytes 4-7 are not "\$ACM"/, 'bytes of another standard');
  await refuse([own('ACW', R.RecordTypeExtended.NONE, engine, { value_type: R.RecordType.ACW, value: acw })], /value is set/, 'both forms in one Record');
  await refuse([own('CTE', R.RecordTypeExtended.NONE, cteBytes)], /is not CTE's 341/, 'a wide record without its ordinal');
  await assert.rejects(reader.findCitedRecord(download, { STANDARD: 'ACW', CID: acwCid, SHA256: '0'.repeat(64) }), /SHA256/, 'a citation whose SHA256 disagrees with its CID');
  await assert.rejects(reader.recordsByOwnBytes(engine), /not a \$REC/, 'a buffer that is not a $REC');

  // ---- e. flatc (C++) reads the $REC to JSON and back.
  const recSchema = schemaInput('REC');
  const text = flatc.generateJSON(recSchema, { path: '/download.bin', data: sizePrefixed(download) }, { strictJson: true });
  const recJson = JSON.parse(text);
  assert.deepEqual(recJson.RECORDS.map((r) => [r.standard, r.EXTENDED_TYPE ?? 'NONE']), [['CTE', 'CTE'], ['ACW', 'NONE']], 'JSON keys are the IDL names');
  const viaJson = flatc.generateBinary(recSchema, text).slice(4);
  const viaJsonListed = await reader.recordsByOwnBytes(viaJson);
  assert.equal(viaJsonListed[1].cid, acwCid, 'JSON -> binary keeps the $ACW\'s bytes and CID');

  // ---- f. The IDL states the rule.
  const idl = fs.readFileSync(path.join(schemaRoot, 'REC/main.fbs'), 'utf8');
  const recordDoc = idl.slice(idl.indexOf('/// Individual record wrapper'), idl.indexOf('table Record {'));
  for (const phrase of ['BY ITS OWN BYTES, for any standard, narrow or wide', 'NONE when it is a union RecordType member', 'never hashes or re-encodes a union value']) {
    assert.ok(recordDoc.replace(/\n\/\/\/ /g, ' ').includes(phrase), `table Record's IDL comment states: ${phrase}`);
  }

  console.log(`PASS: a $REC carries a $ACW (union member 4) by its own bytes (EXTENDED_TYPE NONE, value NONE) beside a wide $CTE; `
    + `the ${engine.length} engine bytes round-trip byte for byte and their CID ${acwCid} matches the $CTE's WINDOW_REFS through the package's reader; `
    + 'the union form is unchecked and its re-encoding has another CID; the reader refuses 6 records that break the rule; '
    + 'flatc JSON -> binary keeps the bytes; the IDL states the rule');
} catch (e) { console.error(e.stack || e); process.exitCode = 1; }
