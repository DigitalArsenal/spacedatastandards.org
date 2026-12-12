#!/usr/bin/env node
// Stack #2090 and #2111. Exercise the generated data contracts across hosts. Synthetic
// wire records only, with two revisions of one object and a second target.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash, generateKeyPairSync, sign, verify } from "node:crypto";
import fs from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import * as fb from "flatbuffers";
import { CID } from "multiformats/cid";
import * as digest from "multiformats/hashes/digest";
import * as P from "../../lib/js/PPE/main.js";
import * as D from "../../lib/js/DPM/main.js";
import * as M from "../../lib/js/MLS/main.js";
import { allArms, closure, cppCopySource, goCopySource, parseIdl } from "./lib/idl-wire.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
const dir = fs.mkdtempSync(join(tmpdir(), "sds-mission-archive-"));
const run = (cmd, args) => execFileSync(cmd, args, { cwd: dir, encoding: "utf8" });
const make = (Type, fields) => Object.assign(new Type(), fields);
const sha = bytes => createHash("sha256").update(bytes).digest();
const cid = bytes => CID.createV1(0x55, digest.create(0x12, sha(bytes))).toString();
const at = s => new Date(Date.UTC(2030, 0, 1) + s * 1000).toISOString();
const encode = (code, value) => {
  const builder = new fb.Builder(1024);
  const type = { PPE: P.PPE, MLS: M.MLS, DPM: D.DPM }[code];
  type["finish" + code + "Buffer"](builder, value.pack(builder));
  return Buffer.from(builder.asUint8Array());
};
const unpack = (code, bytes) => {
  const type = { PPE: P.PPE, MLS: M.MLS, DPM: D.DPM }[code];
  const bb = new fb.ByteBuffer(bytes);
  assert.ok(type.bufferHasIdentifier(bb));
  return type["getRootAs" + code](bb).unpack();
};

function exchange(code, values) {
  const model = parseIdl(join(root, "schema"), code);
  const opts = { model, root: code, populated: closure(model, code, { arms: allArms }) };
  const cpp = "#include <cmath>\n#include <ctime>\n#undef DOMAIN\n#undef TIME_UTC\n#undef BYTE_ORDER\n"
    + cppCopySource({ ...opts, include: code + "/main_generated.h" });
  const file = (i, host) => join(dir, code + "-" + i + "-" + host + ".fb");
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || join(
    run("go", ["env", "GOMODCACHE"]).trim(), "github.com/google/flatbuffers@v25.12.19+incompatible/include");
  fs.writeFileSync(join(dir, code + ".cpp"), cpp);
  run(process.env.CXX || "c++", ["-std=c++17", "-I", include, "-I", join(root, "lib/cpp"), code + ".cpp", "-o", "copy"]);
  values.forEach((v, i) => fs.writeFileSync(file(i, "js"), encode(code, v)));
  run(join(dir, "copy"), values.flatMap((_, i) => [file(i, "js"), file(i, "cpp")]));
  fs.cpSync(join(root, "lib/go", code), join(dir, code), { recursive: true });
  fs.writeFileSync(join(dir, code, "wire.go"), goCopySource({ ...opts, pkg: code }));
  fs.writeFileSync(join(dir, "main.go"),
    `package main\nimport ("os"\n p "missionarchive/${code}")\nfunc main(){ p.WireE2E(os.Args[1:]) }\n`);
  run("go", ["run", "-mod=mod", "./main.go", ...values.flatMap((_, i) => [file(i, "cpp"), file(i, "go")])]);
  return values.map((original, i) => {
    const bytes = fs.readFileSync(file(i, "js"));
    for (const host of ["js", "cpp", "go"]) {
      const decoded = unpack(code, fs.readFileSync(file(i, host)));
      assert.deepEqual(decoded, original, code + " fields via " + host);
      assert.deepEqual(encode(code, decoded), bytes, code + " canonical bytes via " + host);
    }
    return bytes;
  });
}

try {
  fs.writeFileSync(join(dir, "go.mod"), "module missionarchive\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n");
  const K = P.ppeSourceKind;
  const revisions = [[-701, 1], [-702, 1], [-701, 2]];
  const records = revisions.map(([id, rev]) => {
    const name = "source-" + id + "-" + rev;
    const interval = (start, stop, kind, source) => make(P.PPESourceIntervalT, {
      START_SECONDS: start, STOP_SECONDS: stop, KIND: kind, SOURCE_RECORD_CID: cid(source),
      PROVENANCE: make(P.PVNT, {
        SOURCE_ID: source, SOURCE_SHA256: sha(source).toString("hex"), RETRIEVED_AT: at(100 + rev),
      }),
    });
    return make(P.PPET, {
      OBJECT: make(P.CATT, { OBJECT_ID: "object-" + id }),
      OBJECT_NAIF_ID: id, CENTER_NAIF_ID: 399,
      TIME_SYSTEM: P.timingStandard.UTC, REFERENCE_EPOCH: at(0), START_TIME: at(0), STOP_TIME: at(30),
      INPUT_CIDS: [cid("site"), cid("model")].sort(),
      SOURCE_INTERVALS: [
        interval(0, 10, K.RECONSTRUCTION, name),
        interval(10, 11, K.GAP_FILL, name + "-fill"),
        interval(11, 30, K.RECONSTRUCTION, name),
      ],
      POSITION_RECORDS: [make(P.PPEPositionRecordT, {
        EPOCH_MID: at(15), EPOCH_MID_SECONDS: 15, EPOCH_HALF_SPAN: 15, NUM_COEFFICIENTS: 2,
        POS_COEFF_X: [7000, rev], POS_COEFF_Y: [0, id], POS_COEFF_Z: [1, 0],
      })],
    });
  });
  const continuation = make(P.PPET, {
    OBJECT_NAIF_ID: -701, CENTER_NAIF_ID: 399,
    PARENT_PPE_CID: cid(encode("PPE", records[2])),
    TIME_SYSTEM: P.timingStandard.UTC, REFERENCE_EPOCH: at(30), START_TIME: at(30), STOP_TIME: at(32),
    SOURCE_INTERVALS: [
      new P.PPESourceIntervalT(0, 1, K.OBSERVATION_INTERPOLATION),
      new P.PPESourceIntervalT(1, 2, K.MODELED),
    ],
  });
  const stream = exchange("PPE", [...records, continuation]);
  const index = exchange("MLS", records.map((p, i) => make(M.MLST, {
    ID: "timeline-" + i, MISSION_ID: "flight-" + p.OBJECT_NAIF_ID, PPE_CID: cid(stream[i]),
    OBJECT_NAIF_ID: p.OBJECT_NAIF_ID, CENTER_NAIF_ID: p.CENTER_NAIF_ID, OBJECT_ID: p.OBJECT.OBJECT_ID,
    TRAJECTORY_START_EPOCH: p.START_TIME, TRAJECTORY_STOP_EPOCH: p.STOP_TIME,
  })));
  const rows = index.map(b => unpack("MLS", b)).filter(m => m.OBJECT_NAIF_ID === -701);
  assert.equal(rows.length, 2);
  assert.notEqual(rows[0].PPE_CID, rows[1].PPE_CID);
  const store = new Map(stream.map(b => [cid(b), b]));
  for (const m of rows) {
    const p = unpack("PPE", store.get(m.PPE_CID));
    assert.deepEqual([m.OBJECT_ID, m.CENTER_NAIF_ID, m.TRAJECTORY_START_EPOCH, m.TRAJECTORY_STOP_EPOCH],
      [p.OBJECT.OBJECT_ID, p.CENTER_NAIF_ID, p.START_TIME, p.STOP_TIME]);
    assert.equal(p.SOURCE_INTERVALS.find(i => i.START_SECONDS <= 10 && i.STOP_SECONDS > 10).KIND, K.GAP_FILL);
  }
  assert.equal(unpack("PPE", stream.at(-1)).PARENT_PPE_CID, rows[1].PPE_CID);
  // Publish the actual $MLS records in two signed windows. The wire fixture
  // signs a canonical JS encoding. The SDN publisher E2E covers its own
  // ordered builder, peer identity, notification and shard retrieval.
  const { publicKey, privateKey } = generateKeyPairSync("ed25519");
  const digestHex = data => sha(data).toString("hex");
  const shard = rows => Buffer.concat(rows.flatMap(frame => {
    const size = Buffer.alloc(4);
    size.writeUInt32LE(frame.byteLength);
    return [size, frame];
  }));
  const batch = digestHex(shard(index));
  function publish(offset, limit, total, rows) {
    const text = `SELECT * FROM MLS ORDER BY ID LIMIT ${limit} OFFSET ${offset}`;
    const manifest = make(D.DPMT, {
      DATASET_ID: "missions", PROVIDER_PEER_ID: "publisher", UPDATE_ID: batch,
      FILE_ID: "missions:MLS:" + batch, PUBLISH_TIMESTAMP: at(41),
      SIGNATURE_TYPE: "Ed25519",
      SOURCES: [make(D.DPMSourceBatchT, { SOURCE_NAME: "archive", RECORD_COUNT: BigInt(rows.length) })],
      QUERY: make(D.DPMQueryBindingT, {
        CANONICAL_QUERY: text, QUERY_SHA256: digestHex(text), RESULT_SHA256: digestHex(shard(rows)),
        BATCH_IDS: [batch], SCHEMA_NAMES: ["MLS"], CANONICAL_ORDER: "ID",
        ROW_OFFSET: offset, ROW_LIMIT: limit, TOTAL_COUNT: total,
      }),
    });
    manifest.PROVIDER_SIGNATURE = [...sign(null, sha(encode("DPM", manifest)), privateKey)];
    return manifest;
  }
  const last = (1n << 53n) + 11n;
  const total = BigInt(index.length);
  const contents = [index.slice(0, 2), index.slice(2)];
  assert.deepEqual(contents.map(c => c.length), [2, 1]);
  const [first, final, wide] = exchange("DPM", [
    publish(0n, 2n, total, contents[0]), publish(2n, 2n, total, contents[1]),
    publish(last - 1n, 2n, last, contents[1]),
  ]);
  assert.equal(unpack("DPM", wide).QUERY.TOTAL_COUNT, last);
  const open = pages => {
    const out = [];
    let count;
    for (const [bytes, rows] of pages) {
      const dpm = unpack("DPM", bytes);
      const signature = Buffer.from(dpm.PROVIDER_SIGNATURE);
      dpm.PROVIDER_SIGNATURE = [];
      assert.ok(verify(null, sha(encode("DPM", dpm)), publicKey, signature), "signature");
      const q = dpm.QUERY;
      count ??= q.TOTAL_COUNT;
      assert.equal(dpm.UPDATE_ID, batch);
      assert.equal(q.BATCH_IDS[0], batch);
      assert.equal(q.TOTAL_COUNT, count);
      assert.equal(q.ROW_OFFSET, BigInt(out.length), "offset");
      assert.ok(q.ROW_LIMIT > 0n && q.ROW_OFFSET < count);
      const remaining = count - q.ROW_OFFSET;
      assert.equal(BigInt(rows.length), remaining < q.ROW_LIMIT ? remaining : q.ROW_LIMIT, "page size");
      assert.equal(dpm.SOURCES[0].RECORD_COUNT, BigInt(rows.length));
      assert.equal(digestHex(shard(rows)), q.RESULT_SHA256, "shard digest");
      out.push(...rows);
    }
    assert.equal(BigInt(out.length), count, "incomplete");
    assert.equal(digestHex(shard(out)), batch);
    return out;
  };
  const left = [first, contents[0]], right = [final, contents[1]];
  assert.deepEqual(open([left, right]), index);
  assert.throws(() => open([left]), /incomplete/);
  assert.throws(() => open([right, left]), /offset/);
  assert.throws(() => open([left, left, right]), /offset/);
  assert.throws(() => open([[first, contents[1]], right]), /page size/);
  assert.throws(() => open([left, [final, index.slice(0, 1)]]), /shard digest/);
  const forged = unpack("DPM", first);
  forged.QUERY.TOTAL_COUNT = 2n;
  assert.throws(() => open([[encode("DPM", forged), contents[0]]]), /signature/);
  console.log("PASS signed $DPM windows, short final page, uint64 counts and six rejected transfers.");
  console.log("PASS $MLS discovery and $PPE provenance for two objects, two revisions and a linked extension through JS, C++ and Go.");
} finally {
  fs.rmSync(dir, { recursive: true, force: true });
}
