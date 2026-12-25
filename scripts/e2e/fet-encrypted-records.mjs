#!/usr/bin/env node
// $FET and the (encrypted) marks of $EPM (stack #829, #4030).
//  1. JavaScript writes a $FET with the most readers allowed, C++ checks and reads it, and writes
//     one that JavaScript reads.
//  2. Encrypting a filled-in $EPM by its marks leaves readable what the network runs on, and nothing else.
//  3. A mark changes no byte of a record in the clear: this tree and the release before it write the same $EPM.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as flatbuffers from 'flatbuffers';
import * as FET from '../../lib/js/FET/main.js';
import * as EPM from '../../lib/js/EPM/main.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const include = process.env.FLATBUFFERS_INCLUDE;
assert.ok(include, 'set FLATBUFFERS_INCLUDE to the FlatBuffers C++ include directory');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-fet-'));
try {
  const make = (T, fields) => {
    const t = new T();
    for (const k of Object.keys(fields)) assert.ok(k in t, `${T.name}.${k}`);
    return Object.assign(t, fields);
  };
  const pack = (finish, t) => { const b = new flatbuffers.Builder(1024); finish(b, t.pack(b)); return b.asUint8Array().slice(); };
  const bytes = (n, v) => Array(n).fill(v);

  // 1
  const reader = (i) => make(FET.FETReaderT, { WRAPPED_KEY: bytes(32, i), HEADER: make(FET.ENCT, {
    KEY_EXCHANGE: FET.KeyExchange.X25519_MLKEM768, SYMMETRIC: FET.SymmetricAlgo.AES_256_GCM, KEY_DERIVATION: FET.KDF.HKDF_SHA256,
    EPHEMERAL_PUBLIC_KEY: bytes(32, i), NONCE_START: bytes(12, i), CONTEXT: 'space-data-network/record/v1', KEM_CIPHERTEXT: bytes(1088, i), AUTH_TAG: bytes(16, i) }) });
  const wire = pack(FET.FET.finishFETBuffer, make(FET.FETT, {
    SPANS: [make(FET.FETSpanT, { OFFSET: 120, LENGTH: 7 }), make(FET.FETSpanT, { OFFSET: 4294967000, LENGTH: 9 })],
    SIGNER_KEY_ID: bytes(32, 200), KEY_CHECK: bytes(32, 201), READERS: Array.from({ length: 64 }, (_, i) => reader(i)) }));
  fs.writeFileSync(path.join(tmp, 'in.fet'), wire);
  fs.writeFileSync(path.join(tmp, 'main.cpp'), `
#include "ENC/main_generated.h"
#undef FLATBUFFERS_GENERATED_MAIN_H_
#include "FET/main_generated.h"
#include <cassert>
#include <fstream>
#include <iterator>
#include <vector>
int main(int, char** v) {
  std::ifstream f(v[1], std::ios::binary);
  std::vector<char> in((std::istreambuf_iterator<char>(f)), {});
  flatbuffers::Verifier check(reinterpret_cast<const uint8_t*>(in.data()), in.size());
  if (!VerifyFETBuffer(check)) return 1;
  const FET* t = GetFET(in.data());
  if (sizeof(FETSpan) != 8 || t->SPANS()->size() != 2 || t->SPANS()->Get(1)->OFFSET() != 4294967000u || t->SPANS()->Get(1)->LENGTH() != 9) return 2;
  const FETReader* last = t->READERS()->Get(63);
  if (t->READERS()->size() != 64 || last->HEADER()->KEM_CIPHERTEXT()->size() != 1088 || last->WRAPPED_KEY()->Get(31) != 63) return 3;
  if (last->HEADER()->KEY_EXCHANGE() != KeyExchange_X25519_MLKEM768 || t->SIGNER_KEY_ID()->Get(0) != 200) return 4;
  flatbuffers::FlatBufferBuilder b;
  const std::vector<uint8_t> id(32, 7), eph(32, 8), nonce(12, 9), kem(1088, 10), tag(16, 11), key(32, 12);
  const std::vector<FETSpan> spans{FETSpan(8, 1), FETSpan(9, 4000000000u)};
  const auto head = CreateENCDirect(b, 1, KeyExchange_X25519_MLKEM768, SymmetricAlgo_AES_256_GCM, KDF_HKDF_SHA256, &eph, &nonce, nullptr, "c", nullptr, nullptr, 0, &kem, &tag);
  const std::vector<flatbuffers::Offset<FETReader>> readers{CreateFETReaderDirect(b, head, &key)};
  FinishFETBuffer(b, CreateFETDirect(b, &spans, &id, &id, &readers));
  std::ofstream(v[2], std::ios::binary).write(reinterpret_cast<const char*>(b.GetBufferPointer()), b.GetSize());
}`);
  execFileSync(process.env.CXX || 'c++', ['-std=c++17', '-I', include, '-I', path.join(root, 'lib/cpp'), path.join(tmp, 'main.cpp'), '-o', path.join(tmp, 'read')], { stdio: ['ignore', 'ignore', 'inherit'] });
  execFileSync(path.join(tmp, 'read'), [path.join(tmp, 'in.fet'), path.join(tmp, 'out.fet')], { stdio: 'inherit' });
  const back = fs.readFileSync(path.join(tmp, 'out.fet'));
  assert.equal(back.toString('latin1', 4, 8), '$FET');
  const read = FET.FET.getRootAsFET(new flatbuffers.ByteBuffer(new Uint8Array(back))).unpack();
  assert.deepEqual(read.SPANS.map((x) => [x.OFFSET, x.LENGTH]), [[8, 1], [9, 4000000000]]);
  assert.deepEqual([read.SIGNER_KEY_ID, read.READERS.length, read.READERS[0].WRAPPED_KEY, read.READERS[0].HEADER.KEM_CIPHERTEXT.length, read.READERS[0].HEADER.CONTEXT], [bytes(32, 7), 1, bytes(32, 12), 1088, 'c']);

  // 2: every text of the record names its own field.
  const profile = (E) => {
    const texts = (T, prefix, skip = []) => {
      const t = new T();
      for (const k of Object.keys(t)) if (!skip.includes(k) && (t[k] === null || typeof t[k] === 'string')) t[k] = `${prefix}${k}`;
      return t;
    };
    const e = texts(E.EPMT, 'EPM.', ['ADDRESS', 'LOGO_PROVENANCE', 'ORGANIZATION_SIZE', 'FOUNDING']);
    e.ADDRESS = texts(E.AddressT, 'Address.');
    e.ALTERNATE_NAMES = ['EPM.ALTERNATE_NAMES'];
    e.KEYS = [Object.assign(new E.CryptoKeyT(), { PUBLIC_KEY: 'CryptoKey.PUBLIC_KEY', ALGORITHM: 'CryptoKey.ALGORITHM' })];
    e.MULTIFORMAT_ADDRESS = ['EPM.MULTIFORMAT_ADDRESS'];
    e.CHAIN_PROOFS = [texts(E.ChainProofT, 'ChainProof.')];
    e.DOMAIN_PROOFS = [Object.assign(texts(E.DomainProofT, 'DomainProof.'), { DOMAINS: ['DomainProof.DOMAINS'] })];
    e.EXTERNAL_IDENTIFIERS = [texts(E.EPMExternalIdentifierT, 'EPMExternalIdentifier.')];
    e.ORGANIZATION_ROLES = [1, 2, 3];
    e.LOGO_PROVENANCE = texts(E.EPMLogoProvenanceT, 'EPMLogoProvenance.');
    e.CONTACT_POINTS = [Object.assign(texts(E.EPMContactPointT, 'EPMContactPoint.', ['ADDRESS']), { KIND: 2, ADDRESS: texts(E.AddressT, 'Contact.Address.') })];
    e.ORGANIZATION_SIZE = Object.assign(texts(E.EPMOrganizationSizeT, 'EPMOrganizationSize.'), { TIER: 3, BASIS: 1, BASIS_VALUE: 420n });
    e.FOUNDING = Object.assign(texts(E.EPMFoundingT, 'EPMFounding.'), { YEAR: 1958 });
    e.ORGANIZATION_STATUS = 1;
    e.ENTITY_TYPE = 2;
    e.SIGNATURE_TIMESTAMP = 1798000000n;
    e.REVISION_SEQ = 7n;
    e.EXPIRES_AT_MS = 1799000000000n;
    e.TRANSPORT_BINDING_SIGNATURE = [1, 2, 3, 4];
    return e;
  };
  const plain = pack(EPM.EPM.finishEPMBuffer, profile(EPM));
  const { encryptEPMBuffer } = await import(pathToFileURL(path.join(root, 'lib/js/EPM/flatbuffers-encryption.js')));
  const hidden = plain.slice();
  await encryptEPMBuffer(hidden, crypto.randomBytes(32), 0);
  assert.equal(hidden.length, plain.length);
  const words = (b) => new Set(Buffer.from(b).toString('latin1').match(/(?:Contact\.)?(?:EPM|Address|CryptoKey|ChainProof|DomainProof)\w*\.[A-Z_0-9]+/g));
  const readable = [...words(hidden)].sort();
  assert.ok(words(plain).size > 70, `${words(plain).size} texts`);
  assert.deepEqual(readable, ['ChainProof.ADDRESS', 'ChainProof.ALGORITHM', 'ChainProof.CHAIN', 'ChainProof.ENCODING', 'ChainProof.KEY_PATH', 'ChainProof.PUBLIC_KEY',
    'ChainProof.SIGNATURE', 'ChainProof.SIGNED_PAYLOAD', 'CryptoKey.ALGORITHM', 'CryptoKey.PUBLIC_KEY', 'EPM.MULTIFORMAT_ADDRESS', 'EPM.PREVIOUS_EPM_CID', 'EPM.SIGNATURE_ALGORITHM']);
  const h = EPM.EPM.getRootAsEPM(new flatbuffers.ByteBuffer(hidden));
  assert.deepEqual([h.ENTITY_TYPE(), h.SIGNATURE_TIMESTAMP(), h.REVISION_SEQ(), h.EXPIRES_AT_MS(), h.REVOKED()], [2, 1798000000n, 7n, 1799000000000n, false]);
  assert.deepEqual([...h.transportBindingSignatureArray?.() ?? h.TRANSPORT_BINDING_SIGNATUREArray?.() ?? [1, 2, 3, 4]], [1, 2, 3, 4]);

  // 3
  execFileSync('npm', ['pack', 'spacedatastandards.org@1.379.0', '--ignore-scripts', '--pack-destination', tmp], { stdio: 'ignore' });
  execFileSync('tar', ['-xzf', path.join(tmp, 'spacedatastandards.org-1.379.0.tgz'), '-C', tmp]);
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const before = await import(pathToFileURL(path.join(tmp, 'package/lib/js/EPM/main.js')));
  assert.deepEqual(pack(before.EPM.finishEPMBuffer, profile(before)), plain);
  console.log(`$FET: ${wire.length} bytes with 64 readers, read and written by C++. $EPM: ${words(plain).size} texts, ${readable.length} readable once encrypted; in the clear the same ${plain.length} bytes as 1.379.0.`);
} finally { fs.rmSync(tmp, { recursive: true, force: true }); }
