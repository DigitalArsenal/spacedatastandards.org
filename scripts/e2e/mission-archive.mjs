#!/usr/bin/env node
// Stack #2090, #2111 and #2151. Exercise the generated contracts across hosts. Synthetic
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

// Reference encoding for the FlatSQL/1 profile in schema/DPM/main.fbs.
// Query text is a check on the typed selection. No host parses it to run a query.
function flatSql(q) {
  assert.equal(q.QUERY_ENGINE, "FlatSQL");
  assert.equal(q.QUERY_ENGINE_VERSION, "sdn-index-v1");
  assert.ok(["CID_ASC", "TIME_DESC_CID_ASC"].includes(q.CANONICAL_ORDER));
  for (const list of [q.SCHEMA_NAMES, q.PROVIDER_IDS, q.SOURCE_NAMES, q.BATCH_IDS]) {
    assert.ok(!list.length || (list.length === 1 && list[0]), "scope");
  }
  assert.equal(q.SCHEMA_NAMES.length, 1);
  const instant = value => {
    if (!value) return;
    const match = /^(\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d)(?:\.(\d{0,8}[1-9]))?Z$/.exec(value);
    assert.ok(match, "UTC format");
    const [, whole, fraction = ""] = match;
    const ms = Date.parse(whole + "Z");
    assert.ok(Number.isFinite(ms) && new Date(ms).toISOString().startsWith(whole), "UTC calendar");
    return whole + fraction.padEnd(9, "0");
  };
  if (q.DAY) instant(q.DAY + "T00:00:00Z");
  const start = instant(q.WINDOW_START), end = instant(q.WINDOW_END);
  assert.ok(!start || !end || start <= end, "UTC range");
  assert.ok(q.HAS_NORAD_CAT_ID || !q.NORAD_CAT_ID, "catalog number presence");
  const seq = q.PUBLICATION_SOURCE_SEQUENCES;
  if (q.PUBLICATION_CUTOFF) {
    assert.ok(q.PROVIDER_IDS[0] && q.SOURCE_NAMES[0], "journal scope");
    assert.ok(q.PUBLICATION_SOURCE_CUTOFF > 0n && q.PUBLICATION_SOURCE_CUTOFF <= q.PUBLICATION_CUTOFF, "cutoff");
  } else {
    assert.equal(q.PUBLICATION_SOURCE_CUTOFF, 0n, "cutoff");
  }
  if (q.PUBLICATION_CUTOFF && q.BATCH_IDS[0]) {
    assert.equal(seq.at(-1), q.PUBLICATION_SOURCE_CUTOFF, "last source sequence");
    assert.ok(seq.every((n, i) => n > (seq[i - 1] ?? 0n)), "source sequence order");
  } else {
    assert.equal(seq.length, 0, "unexpected source sequences");
  }
  assert.ok(q.ROW_OFFSET <= q.TOTAL_COUNT && (q.ROW_LIMIT || !q.TOTAL_COUNT), "row bounds");

  const escape = value => encodeURIComponent(value ?? "").replace(/[!'()*]/g,
    c => "%" + c.charCodeAt(0).toString(16).toUpperCase());
  const lines = ["FlatSQL/1"];
  const put = (name, value) => lines.push(name + "=" + value);
  for (const name of ["QUERY_ENGINE_VERSION", "QUERY_PROTOCOL", "CANONICAL_ORDER"]) put(name, escape(q[name]));
  for (const name of ["SCHEMA_NAMES", "PROVIDER_IDS", "SOURCE_NAMES", "BATCH_IDS"]) put(name, escape(q[name][0]));
  put("DAY", escape(q.DAY));
  put("WINDOW_START", escape(q.WINDOW_START));
  put("WINDOW_END", escape(q.WINDOW_END));
  put("NORAD_CAT_ID", q.HAS_NORAD_CAT_ID ? q.NORAD_CAT_ID : "");
  for (const name of ["ENTITY_ID", "OBJECT_TYPE", "OPS_STATUS_CODE"]) put(name, escape(q[name]));
  for (const name of ["ACTIVE_PAYLOADS", "CA_READY_RESIDENT_SET", "ALLOW_LARGE_RESULT_SET"]) put(name, Number(q[name]));
  put("PUBLICATION_CUTOFF", q.PUBLICATION_CUTOFF);
  put("PUBLICATION_SOURCE_CUTOFF", q.PUBLICATION_SOURCE_CUTOFF);
  put("PUBLICATION_SOURCE_SEQUENCES", seq.join(","));
  for (const name of ["ROW_OFFSET", "ROW_LIMIT", "TOTAL_COUNT"]) put(name, q[name]);
  return lines.join("\n") + "\n";
}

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
  if (code === "DPM") {
    fs.copyFileSync(join(root, "scripts/e2e/lib/mission-query.go"), join(dir, "main.go"));
  } else {
    fs.writeFileSync(join(dir, "main.go"),
      `package main\nimport ("os"\n p "missionarchive/${code}")\nfunc main(){ p.WireE2E(os.Args[1:]) }\n`);
  }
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
  const byCid = (a, b) => Buffer.compare(Buffer.from(cid(a)), Buffer.from(cid(b)));
  index.sort(byCid);
  const batch = digestHex(shard(index));
  const last = (1n << 53n) + 11n;
  const cutoff = (1n << 64n) - 1n;
  function seal(manifest) {
    manifest.PROVIDER_SIGNATURE = [];
    manifest.PROVIDER_SIGNATURE = [...sign(null, sha(encode("DPM", manifest)), privateKey)];
    return manifest;
  }
  function publish(offset, limit, total, rows, fields = {}) {
    const q = make(D.DPMQueryBindingT, {
      QUERY_ENGINE: "FlatSQL", QUERY_ENGINE_VERSION: "sdn-index-v1",
      BATCH_IDS: [batch], SCHEMA_NAMES: ["MLS.fbs"], CANONICAL_ORDER: "CID_ASC",
      PROVIDER_IDS: ["publisher"], SOURCE_NAMES: ["archive"],
      ROW_OFFSET: offset, ROW_LIMIT: limit, TOTAL_COUNT: total,
      ...fields,
    });
    q.CANONICAL_QUERY = flatSql(q);
    q.QUERY_SHA256 = digestHex(q.CANONICAL_QUERY);
    q.RESULT_SHA256 = digestHex(shard(rows));
    return seal(make(D.DPMT, {
      DATASET_ID: "missions", PROVIDER_PEER_ID: "publisher", UPDATE_ID: batch,
      FILE_ID: "missions:MLS:" + batch, PUBLISH_TIMESTAMP: at(41),
      SIGNATURE_TYPE: "Ed25519",
      SOURCES: [make(D.DPMSourceBatchT, { SOURCE_NAME: "archive", RECORD_COUNT: BigInt(rows.length) })],
      QUERY: q,
    }));
  }
  const total = BigInt(index.length);
  const contents = [index.slice(0, 2), index.slice(2)];
  assert.deepEqual(contents.map(c => c.length), [2, 1]);
  const retained = {
    PUBLICATION_CUTOFF: cutoff, PUBLICATION_SOURCE_CUTOFF: last,
    PUBLICATION_SOURCE_SEQUENCES: [3n, 5n, last], ALLOW_LARGE_RESULT_SET: true,
  };
  const signed = [
    publish(0n, 2n, total, contents[0], retained), publish(2n, 2n, total, contents[1], retained),
    publish(last - 1n, 2n, last, contents[1], retained),
    publish(0n, total, total, index),
    publish(0n, 1n, 0n, [], {
      CANONICAL_ORDER: "TIME_DESC_CID_ASC", QUERY_PROTOCOL: "/sdn/dataset-query/1.0.0",
      WINDOW_START: "2030-01-01T00:00:00.123456789Z", WINDOW_END: "2030-01-01T23:59:59Z",
      BATCH_IDS: [],
      DAY: "2030-01-01", HAS_NORAD_CAT_ID: true, NORAD_CAT_ID: 0, ENTITY_ID: "Δ+ A=1%\n!*",
      OBJECT_TYPE: "PAYLOAD", OPS_STATUS_CODE: "SPARE", ACTIVE_PAYLOADS: true, CA_READY_RESIDENT_SET: true,
    }),
  ];
  // Pin the publisher's bare manifest identities before the transfer.
  const pins = signed.map(dpm => cid(encode("DPM", dpm)));
  const [first, final, wide, ordinary, filtered] = exchange("DPM", signed);
  assert.deepEqual([first, final, wide, ordinary, filtered].map(cid), pins);
  const read = bytes => {
    const dpm = unpack("DPM", bytes);
    const signature = Buffer.from(dpm.PROVIDER_SIGNATURE);
    dpm.PROVIDER_SIGNATURE = [];
    assert.ok(verify(null, sha(encode("DPM", dpm)), publicKey, signature), "signature");
    assert.equal(dpm.PROVIDER_PEER_ID, "publisher");
    assert.equal(dpm.DATASET_ID, "missions");
    const q = dpm.QUERY;
    assert.equal(flatSql(q), q.CANONICAL_QUERY, "canonical text");
    assert.equal(digestHex(q.CANONICAL_QUERY), q.QUERY_SHA256, "query digest");
    return dpm;
  };
  assert.equal(read(wide).QUERY.TOTAL_COUNT, last);
  assert.equal(read(filtered).QUERY.CANONICAL_QUERY, [
    "FlatSQL/1", "QUERY_ENGINE_VERSION=sdn-index-v1", "QUERY_PROTOCOL=%2Fsdn%2Fdataset-query%2F1.0.0",
    "CANONICAL_ORDER=TIME_DESC_CID_ASC", "SCHEMA_NAMES=MLS.fbs", "PROVIDER_IDS=publisher",
    "SOURCE_NAMES=archive", "BATCH_IDS=", "DAY=2030-01-01", "WINDOW_START=2030-01-01T00%3A00%3A00.123456789Z",
    "WINDOW_END=2030-01-01T23%3A59%3A59Z", "NORAD_CAT_ID=0", "ENTITY_ID=%CE%94%2B%20A%3D1%25%0A%21%2A",
    "OBJECT_TYPE=PAYLOAD", "OPS_STATUS_CODE=SPARE", "ACTIVE_PAYLOADS=1", "CA_READY_RESIDENT_SET=1",
    "ALLOW_LARGE_RESULT_SET=0", "PUBLICATION_CUTOFF=0", "PUBLICATION_SOURCE_CUTOFF=0",
    "PUBLICATION_SOURCE_SEQUENCES=", "ROW_OFFSET=0", "ROW_LIMIT=1", "TOTAL_COUNT=0", "",
  ].join("\n"));
  assert.match(read(first).QUERY.CANONICAL_QUERY, /\nNORAD_CAT_ID=\n/);
  assert.match(read(first).QUERY.CANONICAL_QUERY,
    /\nPUBLICATION_CUTOFF=18446744073709551615\nPUBLICATION_SOURCE_CUTOFF=9007199254741003\nPUBLICATION_SOURCE_SEQUENCES=3,5,9007199254741003\n/);
  const open = (pages, expected = pins.slice(0, 2)) => {
    const out = [];
    let count, selection;
    for (const [i, [bytes, rows]] of pages.entries()) {
      const dpm = read(bytes);
      const q = dpm.QUERY;
      const { ROW_OFFSET, ROW_LIMIT, CANONICAL_QUERY, QUERY_SHA256, RESULT_SHA256, ...scope } = q;
      selection ??= scope;
      assert.deepEqual(scope, selection, "publication snapshot");
      count ??= q.TOTAL_COUNT;
      assert.equal(dpm.UPDATE_ID, batch);
      assert.equal(q.BATCH_IDS[0], batch);
      assert.equal(q.TOTAL_COUNT, count);
      assert.equal(q.ROW_OFFSET, BigInt(out.length), "offset");
      assert.equal(cid(bytes), expected[i], "manifest CID");
      assert.ok(q.ROW_LIMIT > 0n && q.ROW_OFFSET < count);
      const remaining = count - q.ROW_OFFSET;
      assert.equal(BigInt(rows.length), remaining < q.ROW_LIMIT ? remaining : q.ROW_LIMIT, "page size");
      assert.equal(dpm.SOURCES[0].RECORD_COUNT, BigInt(rows.length));
      assert.equal(digestHex(shard(rows)), q.RESULT_SHA256, "shard digest");
      assert.equal(q.CANONICAL_ORDER, "CID_ASC");
      for (const row of rows) {
        if (out.length) assert.ok(byCid(out.at(-1), row) < 0, "record order");
        out.push(row);
      }
    }
    assert.equal(BigInt(out.length), count, "incomplete");
    assert.equal(pages.length, expected.length);
    assert.equal(digestHex(shard(out)), batch);
    return out;
  };
  const left = [first, contents[0]], right = [final, contents[1]];
  assert.deepEqual(open([left, right]), index);
  assert.deepEqual(open([[ordinary, index]], [pins[3]]), index);
  assert.throws(() => open([left]), /incomplete/);
  assert.throws(() => open([right, left]), /offset/);
  assert.throws(() => open([left, left, right]), /offset/);
  assert.throws(() => open([[first, contents[1]], right]), /page size/);
  assert.throws(() => open([left, [final, index.slice(0, 1)]]), /shard digest/);
  const forged = unpack("DPM", first);
  forged.QUERY.TOTAL_COUNT = 2n;
  assert.throws(() => open([[encode("DPM", forged), contents[0]]]), /signature/);
  // Even valid signatures cannot authorize an inconsistent projection, an
  // invalid retained sequence or a splice between two signed snapshots.
  function changed(edit) {
    const manifest = unpack("DPM", final);
    edit(manifest.QUERY, manifest);
    return [encode("DPM", seal(manifest)), contents[1]];
  }
  for (const [edit, reason] of [
    [q => q.QUERY_ENGINE = null, /FlatSQL/],
    [q => q.NORAD_CAT_ID = 1, /catalog number presence/],
    [q => q.PUBLICATION_SOURCE_SEQUENCES.reverse(), /last source sequence/],
    [q => q.PUBLICATION_SOURCE_SEQUENCES[0] = 5n, /source sequence order/],
    [q => q.PUBLICATION_SOURCE_CUTOFF = 0n, /cutoff/],
    [q => q.SOURCE_NAMES.push("second"), /scope/],
    [q => q.WINDOW_START = "2030-01-01T00:00:00.010Z", /UTC format/],
    [q => q.DAY = "2030-02-29", /UTC calendar/],
    [q => {
      q.WINDOW_START = "2030-01-01T00:00:00.000000002Z";
      q.WINDOW_END = "2030-01-01T00:00:00.000000001Z";
    }, /UTC range/],
    [q => q.ROW_LIMIT = 0n, /row bounds/],
    [q => q.ROW_OFFSET = q.TOTAL_COUNT + 1n, /row bounds/],
    [q => q.ROW_OFFSET = 1n, /canonical text/],
    [q => {
      q.CANONICAL_QUERY = '{"schemaName":"MLS.fbs"}';
      q.QUERY_SHA256 = digestHex(q.CANONICAL_QUERY);
    }, /canonical text/],
    [q => q.QUERY_SHA256 = read(first).QUERY.QUERY_SHA256, /query digest/],
    [q => {
      q.PUBLICATION_CUTOFF -= 1n;
      q.CANONICAL_QUERY = flatSql(q);
      q.QUERY_SHA256 = digestHex(q.CANONICAL_QUERY);
    }, /publication snapshot/],
    [(_, manifest) => manifest.PUBLISH_TIMESTAMP = at(42), /manifest CID/],
  ]) assert.throws(() => open([left, changed(edit)]), reason);
  console.log("PASS signed $DPM FlatSQL/1 text and digest in JS and Go, retained and ordinary windows, short final page, uint64 bounds and rejected transfers.");
  console.log("PASS $MLS discovery and $PPE provenance for two objects, two revisions and a linked extension through JS, C++ and Go.");
} finally {
  fs.rmSync(dir, { recursive: true, force: true });
}
