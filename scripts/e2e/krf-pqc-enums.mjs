#!/usr/bin/env node
// E2E for the $KRF post-quantum key reference algorithms (stack #1652, v1.320.0):
//   a. IDL rules: the wire guards pass; every keyReferenceAlgorithm member
//      v1.319.0 carried keeps its name and ordinal (Unknown..Opaque = 0..6);
//      the post-quantum members are appended after Opaque, with the same names
//      and order as the post-quantum members of $KMF keyMaterialAlgorithm;
//      every other $KRF enum and field is unchanged.
//   b. JS -> C++ -> Go -> JS byte-exact wire round trip of a populated $KRF and
//      of stated messages: MlDsa65Seed (32-byte seed, host-managed),
//      HybridX25519MlKem768Seed (96-byte seed), MlDsa65Public (1952-byte
//      verifier in PUBLIC_KEY), HybridX25519MlKem768Public (1216 bytes), and a
//      legacy Ed25519Public reference.
//   c. flatc JSON <-> binary round trip of the stated messages, enum names in
//      the JSON.
//   d. The aggregate $REC bindings carry the same keyReferenceAlgorithm values.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { FlatcRunner } from 'flatc-wasm';
import { allArms, closure, cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-krf-pqc-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, {
  cwd,
  encoding: 'utf8',
  stdio: ['ignore', 'pipe', 'pipe'],
  maxBuffer: 256 * 1024 * 1024,
});
const CXX = process.env.CXX || 'c++';
const CODE = 'KRF';
const BASELINE = 'v1.319.0';
const BEFORE = ['Unknown', 'Ed25519Seed', 'Ed25519Public', 'X25519Private', 'X25519Public', 'Aes256Gcm', 'Opaque'];
const ADDED = ['MlKem768Seed', 'MlKem768Public', 'MlKem1024Seed', 'MlKem1024Public', 'MlDsa65Seed', 'MlDsa65Public',
  'MlDsa87Seed', 'MlDsa87Public', 'HybridX25519MlKem768Seed', 'HybridX25519MlKem768Public',
  'SlhDsaSha2256sSeed', 'SlhDsaSha2256sPublic'];

const diffPath = (a, b, at = '') => {
  if (Object.is(a, b)) return null;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) {
    return `${at || '.'}: ${String(a)} != ${String(b)}`;
  }
  if (a.constructor?.name !== b.constructor?.name) {
    return `${at || '.'}: ${a.constructor?.name} != ${b.constructor?.name}`;
  }
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const d = diffPath(a[k], b[k], `${at}.${k}`);
    if (d) return d;
  }
  return null;
};
const bytes = (n, salt) => Array.from({ length: n }, (_, i) => (i * 31 + salt) & 0xff);

try {
  // ---- a. IDL rules.
  run(process.execPath, [path.join(root, 'scripts/checkReservedEnumNames.mjs')], root);
  run(process.execPath, [path.join(root, 'scripts/checkRecordTypeOrdinals.mjs')], root);

  const model = parseIdl(schemaRoot, CODE);
  assert.equal(model.root, CODE);
  const alg = model.enums.get('keyReferenceAlgorithm');
  assert.equal(alg.base, 'byte');
  assert.deepEqual(alg.members.map((m) => [m.name, m.value]), [...BEFORE, ...ADDED].map((n, i) => [n, i]),
    'KRF.keyReferenceAlgorithm: v1.319.0 members keep 0..6, post-quantum members appended after Opaque');
  for (const m of alg.members) assert.ok(!/^(MIN|MAX)$/i.test(m.name), 'no reserved MIN/MAX member');

  // Same post-quantum names, same order, as $KMF keyMaterialAlgorithm.
  const kmf = parseIdl(schemaRoot, 'KMF').enums.get('keyMaterialAlgorithm').members.map((m) => m.name);
  assert.deepEqual(kmf.slice(kmf.indexOf('MlKem768Seed')), ADDED, 'KRF post-quantum members match KMF by name and order');

  const fbjson = JSON.parse(fs.readFileSync(path.join(root, `lib/fbjson/${CODE}/main.fb.schema.json`), 'utf8'));
  assert.equal(fbjson['x-flatbuffer-root-type'], CODE);

  let baselineChecked = false;
  try {
    run('git', ['rev-parse', '--verify', `${BASELINE}^{commit}`], root);
    baselineChecked = true;
  } catch { /* a checkout without tags falls back to the stated lists above */ }
  if (baselineChecked) {
    const old = path.join(tmp, 'baseline', CODE);
    fs.mkdirSync(old, { recursive: true });
    fs.writeFileSync(path.join(old, 'main.fbs'), run('git', ['show', `${BASELINE}:schema/${CODE}/main.fbs`], root));
    const before = parseIdl(path.join(tmp, 'baseline'), CODE);
    for (const [name, e] of before.enums) {
      const cur = model.enums.get(name);
      assert.ok(cur, `enum ${name} kept`);
      assert.equal(cur.base, e.base, `${name}: underlying type kept`);
      if (name === 'keyReferenceAlgorithm') {
        assert.deepEqual(cur.members.slice(0, e.members.length), e.members, `${name}: append-only`);
      } else {
        assert.deepEqual(cur.members, e.members, `${name}: unchanged`);
      }
    }
    for (const [name, t] of before.tables) {
      assert.deepEqual(model.tables.get(name).fields, t.fields, `table ${name}: unchanged`);
    }
  }

  // ---- b. JS -> C++ -> Go -> JS wire round trip.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const K = await import(pathToFileURL(path.join(root, `lib/js/${CODE}/main.js`)));
  const T = (cls, v) => Object.assign(new cls(), v);
  const A = K.keyReferenceAlgorithm;
  assert.equal(A.Opaque, 6);
  assert.equal(A.MlDsa65Seed, 11);
  assert.equal(A.HybridX25519MlKem768Seed, 15);

  const messages = [
    ['mldsa65-seed', T(K.KRFT, {
      KEY_ID: 'grant-signer', SLOT_ID: 'slot-mldsa65', ROLE: K.keyReferenceRole.ProviderSigning,
      ALGORITHM: A.MlDsa65Seed, VERSION: 1, EXPIRES_AT: 1796400000000n, HOST_MANAGED: true,
    })],
    ['hybrid-seed', T(K.KRFT, {
      KEY_ID: 'content-kem', SLOT_ID: 'slot-xwing', ROLE: K.keyReferenceRole.DecryptKey,
      ALGORITHM: A.HybridX25519MlKem768Seed, VERSION: 2, HOST_MANAGED: true,
    })],
    ['mldsa65-public', T(K.KRFT, {
      KEY_ID: 'requester-sig', ROLE: K.keyReferenceRole.VerificationKey,
      ALGORITHM: A.MlDsa65Public, PUBLIC_KEY: bytes(1952, 1), VERSION: 3, HOST_MANAGED: false,
    })],
    ['hybrid-public', T(K.KRFT, {
      KEY_ID: 'requester-kem', ROLE: K.keyReferenceRole.ProviderWrapping,
      ALGORITHM: A.HybridX25519MlKem768Public, PUBLIC_KEY: bytes(1216, 2), VERSION: 4, HOST_MANAGED: false,
    })],
    ['legacy-ed25519', T(K.KRFT, {
      KEY_ID: 'legacy', ROLE: K.keyReferenceRole.RequesterSigning,
      ALGORITHM: A.Ed25519Public, PUBLIC_KEY: bytes(32, 3), HOST_MANAGED: false,
    })],
  ];

  const encode = (o) => {
    const b = new fb.Builder(4096);
    K.KRF.finishKRFBuffer(b, o.pack(b));
    return Buffer.from(b.asUint8Array());
  };
  const decodeBytes = (u8) => K.KRF.getRootAsKRF(new fb.ByteBuffer(new Uint8Array(u8))).unpack();
  const decode = (f) => decodeBytes(fs.readFileSync(f));

  assert.equal(new K.KRFT().ALGORITHM, A.Unknown, 'default algorithm stays Unknown');

  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'FlatBuffers C++ headers present');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdskrf\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');

  const visited = new Set();
  const populated = populate(model, K, CODE, visited);
  assert.deepEqual([...visited].sort(), closure(model, CODE).sort(), 'every reachable table populated');

  const dir = path.join(tmp, 'wire');
  fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
  const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
  const list = [['populated', populated], ...messages];
  for (const [name, o] of list) fs.writeFileSync(file(name, 'js'), encode(o));
  assert.ok(K.KRF.bufferHasIdentifier(new fb.ByteBuffer(fs.readFileSync(file('mldsa65-seed', 'js')))), '$KRF file identifier present');

  const copyTables = closure(model, CODE, { arms: allArms });
  fs.writeFileSync(
    path.join(dir, 'copy.cpp'),
    '#include <cmath>\n#include <ctime>\n#undef DOMAIN\n#undef TIME_UTC\n#undef BYTE_ORDER\n'
      + cppCopySource({ model, root: CODE, include: `${CODE}/main_generated.h`, populated: copyTables }),
  );
  run('tar', ['-xzf', path.join(root, `dist/${CODE}/${CODE}.cpp.tar.gz`), '-C', path.join(dir, 'cpp')]);
  // The C++ header from the release archive names the new enumerators.
  const header = fs.readFileSync(path.join(dir, 'cpp', CODE, 'main_generated.h'), 'utf8');
  assert.match(header, /keyReferenceAlgorithm_MlDsa65Seed = 11/);
  assert.match(header, /keyReferenceAlgorithm_HybridX25519MlKem768Seed = 15/);
  run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
  run(path.join(dir, 'copy'), list.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);

  const goDir = path.join(tmp, `go${CODE}`);
  run('cp', ['-R', path.join(root, `lib/go/${CODE}`), goDir]);
  run('chmod', ['-R', 'u+w', goDir]);
  const goEnum = fs.readFileSync(path.join(goDir, 'keyReferenceAlgorithm.go'), 'utf8');
  assert.match(goEnum, /keyReferenceAlgorithmMlDsa65Seed\s+keyReferenceAlgorithm = 11/);
  assert.match(goEnum, /keyReferenceAlgorithmHybridX25519MlKem768Seed\s+keyReferenceAlgorithm = 15/);
  fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goCopySource({ model, root: CODE, pkg: CODE, populated: copyTables }));
  fs.mkdirSync(path.join(tmp, 'runKRF'));
  fs.writeFileSync(
    path.join(tmp, 'runKRF/main.go'),
    `package main\nimport (\n "os"\n p "sdskrf/go${CODE}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`,
  );
  run('go', ['run', '-mod=mod', './runKRF', ...list.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);

  let wireCount = 0;
  for (const [name, o] of list) {
    const jsBytes = fs.readFileSync(file(name, 'js'));
    const dJs = diffPath(decode(file(name, 'js')), o);
    assert.ok(dJs === null, `${name}: JS round-trip mismatch: ${dJs}`);
    for (const leg of ['cpp', 'go']) {
      const got = decode(file(name, leg));
      const dLeg = diffPath(got, o);
      assert.ok(dLeg === null, `${name}: ${leg} round-trip mismatch: ${dLeg}`);
      assert.equal(got.ALGORITHM, o.ALGORITHM, `${name}: ${leg} keeps ALGORITHM`);
      assert.equal(Buffer.compare(encode(got), jsBytes), 0, `${name}: ${leg} re-encodes byte-identical to JS`);
    }
    wireCount += 1;
  }

  // ---- c. flatc JSON <-> binary.
  const flatc = await FlatcRunner.init();
  const schemaInput = {
    entry: `/schema/${CODE}/main.fbs`,
    files: { [`/schema/${CODE}/main.fbs`]: fs.readFileSync(path.join(schemaRoot, CODE, 'main.fbs'), 'utf8') },
  };
  const jsonNames = {};
  for (const [name, o] of messages) {
    const bin = fs.readFileSync(file(name, 'js'));
    const sized = new Uint8Array(4 + bin.length);
    new DataView(sized.buffer).setUint32(0, bin.length, true);
    sized.set(bin, 4);
    const jsonText = flatc.generateJSON(schemaInput, { path: `/${CODE}.bin`, data: sized }, { strictJson: true });
    const json = JSON.parse(jsonText);
    jsonNames[name] = json.ALGORITHM;
    assert.equal(json.ALGORITHM, A[o.ALGORITHM], `${name}: JSON carries the enum name`);
    const back = flatc.generateBinary(schemaInput, jsonText).subarray(4);
    assert.ok(K.KRF.bufferHasIdentifier(new fb.ByteBuffer(back)));
    const d = diffPath(decodeBytes(back), o);
    assert.ok(d === null, `${name}: JSON <-> binary round-trip mismatch: ${d}`);
  }
  assert.equal(jsonNames['mldsa65-seed'], 'MlDsa65Seed');
  assert.equal(jsonNames['hybrid-seed'], 'HybridX25519MlKem768Seed');

  // ---- d. $REC carries the same enum.
  const R = await import(pathToFileURL(path.join(root, 'lib/js/REC/main.js')));
  for (const [i, n] of [...BEFORE, ...ADDED].entries()) assert.equal(R.keyReferenceAlgorithm[n], i, `REC keyReferenceAlgorithm.${n}`);
  const recGo = fs.readFileSync(path.join(root, 'lib/go/REC/keyReferenceAlgorithm.go'), 'utf8');
  assert.match(recGo, /keyReferenceAlgorithmSlhDsaSha2256sPublic\s+keyReferenceAlgorithm = 18/);

  console.log(`PASS: $KRF keyReferenceAlgorithm post-quantum members: append-only${baselineChecked ? ` against ${BASELINE}` : ''}, names/order match $KMF, `
    + `${wireCount} JS->C++->Go->JS byte-identical round trips (MlDsa65Seed=${A.MlDsa65Seed}, HybridX25519MlKem768Seed=${A.HybridX25519MlKem768Seed}), `
    + 'flatc JSON<->binary, $REC enum verified.');
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
