#!/usr/bin/env node
// One E2E for the post-quantum schema extensions (stack #1625, v1.318.0):
//   a. IDL rules: the wire guards (checkReservedEnumNames, checkRecordTypeOrdinals)
//      pass; every enum member and table field of $ENC, $KMF, $EPM, $PNM and $PLG
//      that v1.317.0 carried keeps its name and ordinal, new ones are appended
//      only, at the ordinals stated here; $KMF members are PascalCase with no
//      underscore, $ENC members keep $ENC's upper-case style, fields are
//      UPPER_SNAKE_CASE; no reserved MIN/MAX member, no enum/field shadow.
//   b. JS -> C++ -> Go -> JS byte-exact wire round trip of every reachable table
//      (populated) and of stated messages:
//        $ENC  hybrid X25519_MLKEM768 + AES_256_GCM + HKDF_SHA384, 32-byte
//              X25519 ephemeral key, 1088-byte KEM_CIPHERTEXT, 16-byte AUTH_TAG;
//              pure MLKEM1024 + SHAKE256 with an EMPTY EPHEMERAL_PUBLIC_KEY and a
//              1568-byte ciphertext; a legacy X25519 header without the new fields;
//        $KMF  HybridX25519MlKem768Public, MlDsa65Public, MlKem768Seed + Seed64;
//        $EPM  x25519-ml-kem-768 encryption and ml-dsa-65 signing CryptoKeys with
//              SIGNATURE_ALGORITHM "ml-dsa-65" (and the published-EPM profile
//              check accepting it);
//        $PNM  SIGNATURE_TYPE "ml-dsa-65";
//        $PLG  SIGNATURE_ALGORITHM "ml-dsa-65", and a manifest without it
//              (absent = legacy ed25519) decoding unchanged.
//   c. flatc JSON <-> binary round trip of the stated messages with IDL-exact keys.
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
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-pqc-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, {
  cwd,
  encoding: 'utf8',
  stdio: ['ignore', 'pipe', 'pipe'],
  maxBuffer: 256 * 1024 * 1024,
});
const CXX = process.env.CXX || 'c++';
const camel = (s) => s.toLowerCase().replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
const LIBC_MACROS = new Set(['DOMAIN', 'TIME_UTC', 'BYTE_ORDER', 'MIN', 'MAX', 'BIG_ENDIAN', 'LITTLE_ENDIAN']);
const CODES = ['ENC', 'KMF', 'EPM', 'PNM', 'PLG'];
const BASELINE = 'v1.317.0';

// What v1.317.0 published, and what #1625 appends (name -> ordinal).
const ENUMS = {
  ENC: {
    KeyExchange: { before: ['X25519', 'Secp256k1', 'P256'], added: ['X25519_MLKEM768', 'MLKEM768', 'MLKEM1024'] },
    SymmetricAlgo: { before: ['AES_256_CTR'], added: ['AES_256_GCM'] },
    KDF: { before: ['HKDF_SHA256'], added: ['HKDF_SHA384', 'SHAKE256'] },
  },
  KMF: {
    keyMaterialAlgorithm: {
      before: ['Unknown', 'Ed25519Seed', 'Ed25519Public', 'X25519Private', 'X25519Public', 'Aes256Gcm', 'Opaque', 'Secp256k1Public'],
      added: ['MlKem768Seed', 'MlKem768Public', 'MlKem1024Seed', 'MlKem1024Public', 'MlDsa65Seed', 'MlDsa65Public',
        'MlDsa87Seed', 'MlDsa87Public', 'HybridX25519MlKem768Seed', 'HybridX25519MlKem768Public',
        'SlhDsaSha2256sSeed', 'SlhDsaSha2256sPublic'],
    },
    keyMaterialEncoding: { before: ['Unknown', 'RawBytes', 'Seed32', 'PublicKey32'], added: ['Seed64', 'MlKemPublic', 'MlDsaPublic', 'HybridPublic', 'SlhDsaPublic'] },
  },
};
// Table -> [fields v1.317.0 ended with, fields #1625 appends].
const TABLE_TAILS = {
  ENC: { ENC: [['ROOT_TYPE', 'TIMESTAMP'], ['KEM_CIPHERTEXT', 'AUTH_TAG']] },
  PLG: { PLG: [['PRIMARY_CATEGORY', 'CATEGORIES'], ['SIGNATURE_ALGORITHM']] },
};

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
const hex = (n, salt) => Buffer.from(bytes(n, salt)).toString('hex');

try {
  // ---- a. IDL rules.
  run(process.execPath, [path.join(root, 'scripts/checkReservedEnumNames.mjs')], root);
  run(process.execPath, [path.join(root, 'scripts/checkRecordTypeOrdinals.mjs')], root);

  const models = {};
  for (const code of CODES) {
    const rawIdl = fs.readFileSync(path.join(schemaRoot, code, 'main.fbs'), 'utf8');
    assert.match(rawIdl, new RegExp(`file_identifier "\\$${code}";`));
    assert.match(rawIdl, new RegExp(`root_type ${code};`));
    const model = parseIdl(schemaRoot, code);
    models[code] = model;
    assert.equal(model.root, code);
    for (const [enumName, e] of model.enums) {
      assert.ok(!e.members.some((m) => /^(MIN|MAX)$/i.test(m.name)), `${code}.${enumName}: no reserved MIN/MAX member`);
    }
    for (const [tableName, t] of model.tables) {
      for (const f of t.fields) {
        assert.ok(!LIBC_MACROS.has(f.name), `${code}.${tableName}.${f.name}: no libc macro collision`);
        // Exact-case shadow breaks the generated TS. $ENC's KEY_EXCHANGE: KeyExchange
        // differs only in case; it predates this change and is wire-frozen.
        if (model.enums.has(f.elem)) {
          assert.notEqual(camel(f.name), f.elem, `${code}.${tableName}.${f.name}: enum shadow`);
        }
      }
    }
    const fbjson = JSON.parse(fs.readFileSync(path.join(root, `lib/fbjson/${code}/main.fb.schema.json`), 'utf8'));
    assert.equal(fbjson['x-flatbuffer-root-type'], code);
  }
  for (const [code, enums] of Object.entries(ENUMS)) {
    for (const [enumName, { before, added }] of Object.entries(enums)) {
      const members = models[code].enums.get(enumName).members;
      assert.deepEqual(members.map((m) => [m.name, m.value]), [...before, ...added].map((n, i) => [n, i]),
        `${code}.${enumName}: v1.317.0 members keep their ordinals, #1625 members are appended`);
      for (const name of added) {
        if (code === 'KMF') assert.match(name, /^[A-Z][A-Za-z0-9]*$/, `${code}.${enumName}.${name}: PascalCase, no underscore`);
        else assert.match(name, /^[A-Z][A-Z0-9_]*$/, `${code}.${enumName}.${name}: $ENC upper-case style`);
      }
    }
  }
  for (const [code, tables] of Object.entries(TABLE_TAILS)) {
    for (const [tableName, [before, added]] of Object.entries(tables)) {
      const names = models[code].tables.get(tableName).fields.map((f) => f.name);
      assert.deepEqual(names.slice(-(before.length + added.length)), [...before, ...added], `${code}.${tableName}: new fields are last`);
    }
  }
  for (const code of CODES) {
    for (const t of models[code].tables.values()) {
      for (const f of t.fields) assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `${code}.${t.name}.${f.name}: UPPER_SNAKE_CASE`);
    }
  }
  // Every v1.317.0 enum member and table field, from the release itself, keeps its place.
  let baselineChecked = false;
  try {
    run('git', ['rev-parse', '--verify', `${BASELINE}^{commit}`], root);
    baselineChecked = true;
  } catch { /* a checkout without tags falls back to the stated lists above */ }
  if (baselineChecked) {
    const old = path.join(tmp, 'baseline');
    for (const dir of fs.readdirSync(schemaRoot)) {
      if (!fs.existsSync(path.join(schemaRoot, dir, 'main.fbs'))) continue;
      fs.mkdirSync(path.join(old, dir), { recursive: true });
      try {
        fs.writeFileSync(path.join(old, dir, 'main.fbs'), run('git', ['show', `${BASELINE}:schema/${dir}/main.fbs`], root));
      } catch { /* standard newer than the baseline */ }
    }
    for (const code of CODES) {
      const before = parseIdl(old, code);
      const now = models[code];
      for (const [name, e] of before.enums) {
        const cur = now.enums.get(name);
        assert.ok(cur, `${code}: enum ${name} kept`);
        assert.equal(cur.base, e.base, `${code}.${name}: underlying type kept`);
        assert.deepEqual(cur.members.slice(0, e.members.length), e.members, `${code}.${name}: members append-only`);
      }
      for (const [name, t] of before.tables) {
        const cur = now.tables.get(name);
        assert.ok(cur, `${code}: table ${name} kept`);
        assert.deepEqual(cur.fields.slice(0, t.fields.length), t.fields, `${code}.${name}: fields append-only, never retyped`);
      }
    }
  }

  // ---- b. JS -> C++ -> Go -> JS wire round trip.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const M = {};
  for (const code of CODES) M[code] = await import(pathToFileURL(path.join(root, `lib/js/${code}/main.js`)));
  const T = (cls, v) => Object.assign(new cls(), v);
  const { ENC, KMF, EPM, PNM, PLG } = M;

  const messages = {
    ENC: [
      ['hybrid', T(ENC.ENCT, {
        VERSION: 1,
        KEY_EXCHANGE: ENC.KeyExchange.X25519_MLKEM768,
        SYMMETRIC: ENC.SymmetricAlgo.AES_256_GCM,
        KEY_DERIVATION: ENC.KDF.HKDF_SHA384,
        EPHEMERAL_PUBLIC_KEY: bytes(32, 1),
        NONCE_START: bytes(12, 2),
        RECIPIENT_KEY_ID: bytes(32, 3),
        CONTEXT: 'sdn-pqc-e2e',
        ROOT_TYPE: 'OMM',
        TIMESTAMP: 1796400000000n,
        KEM_CIPHERTEXT: bytes(1088, 4),
        AUTH_TAG: bytes(16, 5),
      })],
      ['pure-1024', T(ENC.ENCT, {
        KEY_EXCHANGE: ENC.KeyExchange.MLKEM1024,
        SYMMETRIC: ENC.SymmetricAlgo.AES_256_GCM,
        KEY_DERIVATION: ENC.KDF.SHAKE256,
        EPHEMERAL_PUBLIC_KEY: [],
        NONCE_START: bytes(12, 6),
        KEM_CIPHERTEXT: bytes(1568, 7),
        AUTH_TAG: bytes(16, 8),
      })],
      ['legacy', T(ENC.ENCT, { EPHEMERAL_PUBLIC_KEY: bytes(32, 9), NONCE_START: bytes(12, 10) })],
    ],
    KMF: [
      ['hybrid-public', T(KMF.KMFT, {
        KEY_ID: 'node-kem', ROLE: KMF.keyMaterialRole.DecryptKey,
        ALGORITHM: KMF.keyMaterialAlgorithm.HybridX25519MlKem768Public,
        ENCODING: KMF.keyMaterialEncoding.HybridPublic, KEY_BYTES: bytes(1216, 11), VERSION: 1,
      })],
      ['mldsa65-public', T(KMF.KMFT, {
        KEY_ID: 'node-sig', ROLE: KMF.keyMaterialRole.VerificationKey,
        ALGORITHM: KMF.keyMaterialAlgorithm.MlDsa65Public,
        ENCODING: KMF.keyMaterialEncoding.MlDsaPublic, KEY_BYTES: bytes(1952, 12), VERSION: 2,
      })],
      ['mlkem768-seed', T(KMF.KMFT, {
        KEY_ID: 'node-kem-seed', ROLE: KMF.keyMaterialRole.DecryptKey,
        ALGORITHM: KMF.keyMaterialAlgorithm.MlKem768Seed,
        ENCODING: KMF.keyMaterialEncoding.Seed64, KEY_BYTES: bytes(64, 13), EXPIRES_AT: 1796400000000n,
      })],
    ],
    EPM: [
      ['pqc-keys', T(EPM.EPMT, {
        DN: 'pqc-node',
        KEYS: [
          T(EPM.CryptoKeyT, { KEY_TYPE: EPM.KeyType.Encryption, PUBLIC_KEY: hex(1216, 14), ALGORITHM: 'x25519-ml-kem-768', ENCODING: 'raw-x25519-ml-kem-768' }),
          T(EPM.CryptoKeyT, { KEY_TYPE: EPM.KeyType.Signing, PUBLIC_KEY: hex(1952, 15), ALGORITHM: 'ml-dsa-65', ENCODING: 'raw-ml-dsa-65' }),
        ],
        SIGNATURE: hex(3309, 16),
        SIGNATURE_TIMESTAMP: 1796400000n,
        SIGNATURE_ALGORITHM: 'ml-dsa-65',
      })],
    ],
    PNM: [
      ['mldsa65', T(PNM.PNMT, {
        CID: 'bafkreipqce2e', FILE_ID: 'OMM-pqc', SIGNATURE: hex(3309, 17), SIGNATURE_TYPE: 'ml-dsa-65',
        TIMESTAMP_SIGNATURE: hex(3309, 18), TIMESTAMP_SIGNATURE_TYPE: 'ml-dsa-65',
      })],
    ],
    PLG: [
      ['mldsa65', T(PLG.PLGT, { PLUGIN_ID: 'org.example.pqc', NAME: 'PQC', VERSION: '1.0.0', SIGNATURE: bytes(3309, 19), SIGNATURE_ALGORITHM: 'ml-dsa-65' })],
      ['legacy', T(PLG.PLGT, { PLUGIN_ID: 'org.example.legacy', NAME: 'Legacy', VERSION: '1.0.0', SIGNATURE: bytes(64, 20) })],
    ],
  };

  const encode = (code, o) => {
    const b = new fb.Builder(4096);
    M[code][code][`finish${code}Buffer`](b, o.pack(b));
    return Buffer.from(b.asUint8Array());
  };
  const decodeBytes = (code, u8) => M[code][code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(u8))).unpack();
  const decode = (code, f) => decodeBytes(code, fs.readFileSync(f));

  // Defaults keep the pre-PQC meaning.
  {
    const legacyEnc = decodeBytes('ENC', encode('ENC', messages.ENC[2][1]));
    assert.equal(legacyEnc.KEY_EXCHANGE, ENC.KeyExchange.X25519);
    assert.equal(legacyEnc.SYMMETRIC, ENC.SymmetricAlgo.AES_256_CTR);
    assert.equal(legacyEnc.KEY_DERIVATION, ENC.KDF.HKDF_SHA256);
    assert.deepEqual(legacyEnc.KEM_CIPHERTEXT, []);
    assert.deepEqual(legacyEnc.AUTH_TAG, []);
    const pure = decodeBytes('ENC', encode('ENC', messages.ENC[1][1]));
    assert.deepEqual(pure.EPHEMERAL_PUBLIC_KEY, [], 'pure ML-KEM: empty EPHEMERAL_PUBLIC_KEY');
    assert.equal(pure.KEM_CIPHERTEXT.length, 1568);
    const legacyPlg = decodeBytes('PLG', encode('PLG', messages.PLG[1][1]));
    assert.equal(legacyPlg.SIGNATURE_ALGORITHM, null, 'PLG: absent SIGNATURE_ALGORITHM (legacy ed25519)');
    assert.equal(new KMF.KMFT().ALGORITHM, KMF.keyMaterialAlgorithm.Unknown);
  }

  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'FlatBuffers C++ headers present');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdspqc\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');

  const flatc = await FlatcRunner.init();
  const keys = (v) => (v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => (Array.isArray(v) ? keys(x) : [k, ...keys(x)])) : []);
  let wireCount = 0;
  for (const code of CODES) {
    const model = models[code];
    const visited = new Set();
    const populated = populate(model, M[code], code, visited);
    assert.deepEqual([...visited].sort(), closure(model, code).sort(), `${code}: every reachable table populated`);

    const dir = path.join(tmp, `wire-${code}`);
    fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
    const list = [['populated', populated], ...messages[code]];
    for (const [name, o] of list) fs.writeFileSync(file(name, 'js'), encode(code, o));
    assert.ok(M[code][code].bufferHasIdentifier(new fb.ByteBuffer(fs.readFileSync(file(list[1][0], 'js')))), `$${code} file identifier present`);

    const copyTables = closure(model, code, { arms: allArms });
    fs.writeFileSync(
      path.join(dir, 'copy.cpp'),
      '#include <cmath>\n#include <ctime>\n#undef DOMAIN\n#undef TIME_UTC\n#undef BYTE_ORDER\n'
        + cppCopySource({ model, root: code, include: `${code}/main_generated.h`, populated: copyTables }),
    );
    run('tar', ['-xzf', path.join(root, `dist/${code}/${code}.cpp.tar.gz`), '-C', path.join(dir, 'cpp')]);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), list.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);

    const goDir = path.join(tmp, `go${code}`);
    run('cp', ['-R', path.join(root, `lib/go/${code}`), goDir]);
    run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goCopySource({ model, root: code, pkg: code, populated: copyTables }));
    fs.mkdirSync(path.join(tmp, `run${code}`));
    fs.writeFileSync(
      path.join(tmp, `run${code}/main.go`),
      `package main\nimport (\n "os"\n p "sdspqc/go${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`,
    );
    run('go', ['run', '-mod=mod', `./run${code}`, ...list.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);

    for (const [name, o] of list) {
      const jsBytes = fs.readFileSync(file(name, 'js'));
      const dJs = diffPath(decode(code, file(name, 'js')), o);
      assert.ok(dJs === null, `${code} ${name}: JS round-trip mismatch: ${dJs}`);
      for (const leg of ['cpp', 'go']) {
        const dLeg = diffPath(decode(code, file(name, leg)), o);
        assert.ok(dLeg === null, `${code} ${name}: ${leg} round-trip mismatch: ${dLeg}`);
        assert.equal(Buffer.compare(encode(code, decode(code, file(name, leg))), jsBytes), 0, `${code} ${name}: ${leg} re-encodes byte-identical to JS`);
      }
      wireCount += 1;
    }

    // ---- c. flatc JSON <-> binary round trip with IDL-exact keys.
    const files = {};
    const addSchema = (c) => {
      const key = `/schema/${c}/main.fbs`;
      if (files[key]) return;
      files[key] = fs.readFileSync(path.join(schemaRoot, c, 'main.fbs'), 'utf8');
      for (const m of files[key].matchAll(/^include "\.\.\/([A-Z0-9]+)\/main\.fbs";/gm)) addSchema(m[1]);
    };
    addSchema(code);
    const schemaInput = { entry: `/schema/${code}/main.fbs`, files };
    for (const [name, o] of messages[code]) {
      const bin = fs.readFileSync(file(name, 'js'));
      const sized = new Uint8Array(4 + bin.length);
      new DataView(sized.buffer).setUint32(0, bin.length, true);
      sized.set(bin, 4);
      const jsonText = flatc.generateJSON(schemaInput, { path: `/${code}.bin`, data: sized }, { strictJson: true });
      const json = JSON.parse(jsonText);
      for (const key of keys(json)) assert.match(key, /^[A-Z][A-Z0-9_]*$/, `${code} ${name} JSON key ${key} must be UPPER_SNAKE_CASE`);
      const back = flatc.generateBinary(schemaInput, jsonText).subarray(4);
      assert.ok(M[code][code].bufferHasIdentifier(new fb.ByteBuffer(back)), `${code} ${name}: binary from JSON has $${code} identifier`);
      const dJson = diffPath(decodeBytes(code, back), o);
      assert.ok(dJson === null, `${code} ${name}: JSON <-> binary round-trip mismatch: ${dJson}`);
      if (code === 'ENC' && name === 'hybrid') {
        assert.equal(json.KEY_EXCHANGE, 'X25519_MLKEM768');
        assert.equal(json.SYMMETRIC, 'AES_256_GCM');
        assert.equal(json.KEY_DERIVATION, 'HKDF_SHA384');
      }
      if (code === 'KMF' && name === 'hybrid-public') {
        assert.equal(json.ALGORITHM, 'HybridX25519MlKem768Public');
        assert.equal(json.ENCODING, 'HybridPublic');
      }
      if (code === 'EPM') {
        // The published-EPM profile accepts the post-quantum keys by their FIPS lengths.
        // flatc's JSON omits default values (KEY_TYPE Signing), so the profile
        // reads the IDL-keyed mirror of the decoded record with enum names.
        const decoded = decodeBytes(code, back);
        const mirror = {
          DN: decoded.DN,
          KEYS: decoded.KEYS.map((k) => ({ KEY_TYPE: EPM.KeyType[k.KEY_TYPE], PUBLIC_KEY: k.PUBLIC_KEY, ALGORITHM: k.ALGORITHM, ENCODING: k.ENCODING })),
          SIGNATURE: decoded.SIGNATURE,
          SIGNATURE_TIMESTAMP: Number(decoded.SIGNATURE_TIMESTAMP),
          SIGNATURE_ALGORITHM: decoded.SIGNATURE_ALGORITHM,
        };
        const epmJson = path.join(tmp, 'pqc.epm.json');
        fs.writeFileSync(epmJson, JSON.stringify(mirror));
        run(process.execPath, [path.join(root, 'scripts/check-epm-published-profile.mjs'), epmJson], root);
      }
      if (code === 'PLG' && name === 'legacy') assert.equal(json.SIGNATURE_ALGORITHM, undefined, 'legacy PLG JSON has no SIGNATURE_ALGORITHM');
    }
  }

  console.log(`PASS: PQC schema extensions ($ENC, $KMF, $EPM, $PNM, $PLG): IDL append-only rules${baselineChecked ? ` against ${BASELINE}` : ''}, ${wireCount} JS<->C++<->Go wire round trips, flatc JSON<->binary verified.`);
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
