#!/usr/bin/env node
// One E2E for stack #2450: $SSG Stream Signature (new standard, wide record type 333), the final frame a serving
// node appends to an answer stream of size-prefixed SDS frames (first user: stack #2414, data_proxy records answers).
//   a. IDL vs origin/main: under schema/ only SSG (new) and REC (include + wide ordinal 333) change; SSG has exactly
//      its fields, no enums, and its type name is defined nowhere else; the ordinal contract appends SSG=333 only. The
//      statement documented in schema/SSG/main.fbs is the statement both implementations below build, and its first
//      line names no other signature in the standards.
//   b. A real answer stream ($QRP page header + two $CAT records, size-prefixed) signed two ways: Go (generated Go
//      SSG, circl ML-DSA-65, as the SDN host signs) and JS (generated JS SSG, OpenSSL ML-DSA-65 through node:crypto),
//      from one 32-byte test seed. Each implementation verifies the other's stream by the IDL's six steps and rebuilds
//      the identical statement bytes; a signature made by one ML-DSA implementation verifies under the other.
//   c. Tampering is refused by both verifiers at the step the IDL names: one flipped record byte, a dropped record
//      (digest and length recomputed), a different signing time, a different target, a request for another target, a
//      byte after the trailer, a truncated trailer, an earlier $SSG, an untrusted key, a flipped signature byte, a
//      target outside 0x21-0x7E, a negative time, and the same fields signed under another statement's first line.
//   d. JS -> C++ -> Go -> JS byte-exact parity for SSG (fully populated and the real trailer); $REC carries SSG as wide
//      record type 333; required fields are enforced; fbjson describes every SSG field.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { allArms, closure, cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-ssg-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const BASE = process.env.SDS_E2E_BASE || 'origin/main';
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}${f.required ? '!' : ''}`;

const TAG = 'SDN-STREAM-SIGNATURE-V1';
const ALG = 'ml-dsa-65';
const SSG_FIELDS = ['REQUEST_TARGET:string=!', 'SIGNED_AT_MS:int64=', 'STREAM_LENGTH:uint64=', 'STREAM_SHA256:[ubyte]=!',
  'SIGNATURE_ALGORITHM:string=!', 'SIGNER_KEY_SHA256:[ubyte]=!', 'SIGNATURE:[ubyte]=!'];
// The statement lines after the tag: label and the SSG field it carries, in field order.
const LINES = [['target', 'REQUEST_TARGET'], ['signed-at-ms', 'SIGNED_AT_MS'], ['length', 'STREAM_LENGTH'], ['sha256', 'STREAM_SHA256'],
  ['algorithm', 'SIGNATURE_ALGORITHM'], ['key-sha256', 'SIGNER_KEY_SHA256']];
const TARGET = '/api/v1/source/example/records?SCHEMA_NAME=CAT&LIMIT=2';
const SIGNED_AT_MS = 1797303600000n; // 2026-12-15T02:20:00Z
const SEED = crypto.createHash('sha256').update('sds-e2e-ssg-test-seed-not-a-key').digest(); // public test seed

const diffPath = (a, b, at = '') => {
  if (Object.is(a, b)) return null;
  if (typeof a === 'bigint' || typeof b === 'bigint') return a === b ? null : `${at || '.'}: ${String(a)} != ${String(b)}`;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return `${at || '.'}: ${String(a)} != ${String(b)}`;
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const d = diffPath(a[k], b[k], `${at}.${k}`);
    if (d) return d;
  }
  return null;
};
const sha256 = (b) => crypto.createHash('sha256').update(b).digest();
const hex = (b) => Buffer.from(b).toString('hex');

// The Go side: generated Go SSG + circl ML-DSA-65 (the library the SDN host signs with), written from the IDL text.
const GO_TOOL = String.raw`package main

import (
	"bytes"
	"crypto/sha256"
	"encoding/binary"
	"encoding/hex"
	"fmt"
	"os"
	"strconv"

	"github.com/cloudflare/circl/sign/mldsa/mldsa65"
	flatbuffers "github.com/google/flatbuffers/go"
	"sdsssg/SSG"
)

const tag = "SDN-STREAM-SIGNATURE-V1"

func statement(target string, signedAt int64, length uint64, digest []byte, alg string, keyDigest []byte) []byte {
	var b bytes.Buffer
	b.WriteString(tag + "\n")
	b.WriteString("target:" + target + "\n")
	b.WriteString("signed-at-ms:" + strconv.FormatInt(signedAt, 10) + "\n")
	b.WriteString("length:" + strconv.FormatUint(length, 10) + "\n")
	b.WriteString("sha256:" + hex.EncodeToString(digest) + "\n")
	b.WriteString("algorithm:" + alg + "\n")
	b.WriteString("key-sha256:" + hex.EncodeToString(keyDigest) + "\n")
	return b.Bytes()
}

func targetOK(t string) bool {
	if len(t) == 0 {
		return false
	}
	for i := 0; i < len(t); i++ {
		if t[i] < 0x21 || t[i] > 0x7e {
			return false
		}
	}
	return true
}

func keys(seedHex string) (*mldsa65.PublicKey, *mldsa65.PrivateKey) {
	seed, err := hex.DecodeString(seedHex)
	if err != nil || len(seed) != mldsa65.SeedSize {
		panic("seed")
	}
	var s [mldsa65.SeedSize]byte
	copy(s[:], seed)
	return mldsa65.NewKeyFromSeed(&s)
}

func sign(seedHex, prefixPath, target, signedAtText, framePath, statementPath string) error {
	pk, sk := keys(seedHex)
	if !targetOK(target) {
		return fmt.Errorf("REFUSED target outside 0x21-0x7E")
	}
	prefix, err := os.ReadFile(prefixPath)
	if err != nil {
		return err
	}
	signedAt, err := strconv.ParseInt(signedAtText, 10, 64)
	if err != nil || signedAt <= 0 {
		return fmt.Errorf("REFUSED signing time")
	}
	digest := sha256.Sum256(prefix)
	keyDigest := sha256.Sum256(pk.Bytes())
	st := statement(target, signedAt, uint64(len(prefix)), digest[:], "ml-dsa-65", keyDigest[:])
	sig := make([]byte, mldsa65.SignatureSize)
	if err := mldsa65.SignTo(sk, st, nil, false, sig); err != nil {
		return err
	}
	b := flatbuffers.NewBuilder(4096)
	t, d, a, k, g := b.CreateString(target), b.CreateByteVector(digest[:]), b.CreateString("ml-dsa-65"), b.CreateByteVector(keyDigest[:]), b.CreateByteVector(sig)
	SSG.SSGStart(b)
	SSG.SSGAddREQUEST_TARGET(b, t)
	SSG.SSGAddSIGNED_AT_MS(b, signedAt)
	SSG.SSGAddSTREAM_LENGTH(b, uint64(len(prefix)))
	SSG.SSGAddSTREAM_SHA256(b, d)
	SSG.SSGAddSIGNATURE_ALGORITHM(b, a)
	SSG.SSGAddSIGNER_KEY_SHA256(b, k)
	SSG.SSGAddSIGNATURE(b, g)
	SSG.FinishSizePrefixedSSGBuffer(b, SSG.SSGEnd(b))
	if err := os.WriteFile(framePath, b.FinishedBytes(), 0o644); err != nil {
		return err
	}
	return os.WriteFile(statementPath, st, 0o644)
}

// verify applies the six steps of schema/SSG/main.fbs and answers "OK" or "REJECT <step> <reason>".
func verify(pubHex, streamPath, requested, statementPath string) (out string) {
	defer func() {
		if recover() != nil {
			out = "REJECT 2 malformed $SSG"
		}
	}()
	body, err := os.ReadFile(streamPath)
	if err != nil {
		return "REJECT 1 unreadable"
	}
	type frame struct{ off, n int }
	var frames []frame
	for off := 0; off < len(body); {
		if off+4 > len(body) {
			return "REJECT 1 short size prefix"
		}
		n := int(binary.LittleEndian.Uint32(body[off:]))
		if n > len(body)-off-4 {
			return "REJECT 1 frame overruns the body"
		}
		frames = append(frames, frame{off, n})
		off += 4 + n
	}
	id := func(f frame) string {
		if f.n < 8 {
			return ""
		}
		return string(body[f.off+8 : f.off+12])
	}
	if len(frames) == 0 || id(frames[len(frames)-1]) != "$SSG" {
		return "REJECT 2 last frame is not $SSG"
	}
	for _, f := range frames[:len(frames)-1] {
		if id(f) == "$SSG" {
			return "REJECT 2 $SSG before the last frame"
		}
	}
	last := frames[len(frames)-1]
	rec := SSG.GetRootAsSSG(body[last.off+4:last.off+4+last.n], 0)
	if rec.STREAM_LENGTH() != uint64(last.off) {
		return "REJECT 3 STREAM_LENGTH"
	}
	digest := sha256.Sum256(body[:last.off])
	if !bytes.Equal(digest[:], rec.STREAM_SHA256Bytes()) {
		return "REJECT 3 STREAM_SHA256"
	}
	target := string(rec.REQUEST_TARGET())
	if !targetOK(target) || target != requested {
		return "REJECT 4 REQUEST_TARGET"
	}
	pub, err := hex.DecodeString(pubHex)
	if err != nil {
		return "REJECT 5 key"
	}
	keyDigest := sha256.Sum256(pub)
	if string(rec.SIGNATURE_ALGORITHM()) != "ml-dsa-65" || rec.SIGNATURELength() != mldsa65.SignatureSize || !bytes.Equal(keyDigest[:], rec.SIGNER_KEY_SHA256Bytes()) {
		return "REJECT 5 signer"
	}
	var pk mldsa65.PublicKey
	if err := pk.UnmarshalBinary(pub); err != nil {
		return "REJECT 5 key"
	}
	if rec.SIGNED_AT_MS() <= 0 {
		return "REJECT 6 SIGNED_AT_MS"
	}
	st := statement(target, rec.SIGNED_AT_MS(), rec.STREAM_LENGTH(), rec.STREAM_SHA256Bytes(), string(rec.SIGNATURE_ALGORITHM()), rec.SIGNER_KEY_SHA256Bytes())
	if err := os.WriteFile(statementPath, st, 0o644); err != nil {
		return "REJECT 6 io"
	}
	if !mldsa65.Verify(&pk, st, nil, rec.SIGNATUREBytes()) {
		return "REJECT 6 signature"
	}
	return "OK"
}

func main() {
	switch os.Args[1] {
	case "pub":
		pk, _ := keys(os.Args[2])
		fmt.Print(hex.EncodeToString(pk.Bytes()))
	case "sign":
		if err := sign(os.Args[2], os.Args[3], os.Args[4], os.Args[5], os.Args[6], os.Args[7]); err != nil {
			fmt.Print(err.Error())
		} else {
			fmt.Print("SIGNED")
		}
	case "verify":
		fmt.Print(verify(os.Args[2], os.Args[3], os.Args[4], os.Args[5]))
	}
}
`;

try {
  // ---- a. IDL vs the base
  const changed = run('git', ['-C', root, 'diff', '--name-only', BASE, '--', 'schema']).trim().split('\n').filter(Boolean);
  const untracked = run('git', ['-C', root, 'ls-files', '--others', '--exclude-standard', '--', 'schema']).trim().split('\n').filter(Boolean);
  assert.deepEqual([...new Set([...changed, ...untracked])].sort(),
    ['schema/REC/RECORDTYPE_ORDINALS.json', 'schema/REC/main.fbs', 'schema/SSG/main.fbs'], 'only SSG and REC change');
  const before = path.join(tmp, 'before');
  fs.mkdirSync(before);
  run('sh', ['-c', `git -C "${root}" archive ${BASE} schema | tar -x -C "${before}"`]);
  assert.ok(!fs.existsSync(path.join(before, 'schema/SSG')), 'SSG is new');

  const idl = fs.readFileSync(path.join(schemaRoot, 'SSG/main.fbs'), 'utf8');
  const model = parseIdl(schemaRoot, 'SSG');
  assert.equal(model.root, 'SSG');
  assert.match(idl, /^file_identifier "\$SSG";$/m);
  assert.deepEqual([...model.tables.keys()], ['SSG'], 'SSG tables');
  assert.deepEqual(model.tables.get('SSG').fields.map(fieldSig), SSG_FIELDS, 'SSG fields');
  assert.equal(model.enums.size, 0, 'SSG has no enums');
  const owners = fs.readdirSync(schemaRoot).filter((code) => code !== 'SSG' && fs.existsSync(path.join(schemaRoot, code, 'main.fbs'))
    && /\b(table|enum|struct|union)\s+SSG\b|^\s*SSG\s*:/m.test(fs.readFileSync(path.join(schemaRoot, code, 'main.fbs'), 'utf8')));
  assert.deepEqual(owners, [], 'no other standard defines a type or field named SSG');
  const rec = parseIdl(schemaRoot, 'REC');
  const recBefore = parseIdl(path.join(before, 'schema'), 'REC');
  const ext = rec.enums.get('RecordTypeExtended');
  const extBefore = recBefore.enums.get('RecordTypeExtended');
  assert.deepEqual(ext.members.slice(0, extBefore.members.length), extBefore.members, 'existing wide ordinals unchanged');
  assert.deepEqual(ext.members.slice(extBefore.members.length), [{ name: 'SSG', value: 333 }], 'SSG appended as wide ordinal 333');
  assert.deepEqual(rec.unions.get('RecordType'), recBefore.unions.get('RecordType'), 'union RecordType unchanged');
  const ordinals = JSON.parse(fs.readFileSync(path.join(schemaRoot, 'REC/RECORDTYPE_ORDINALS.json'), 'utf8'));
  const ordinalsBefore = JSON.parse(fs.readFileSync(path.join(before, 'schema/REC/RECORDTYPE_ORDINALS.json'), 'utf8'));
  assert.deepEqual(ordinals, { ...ordinalsBefore, extended_ordinals: { ...ordinalsBefore.extended_ordinals, SSG: 333 } }, 'ordinal contract appends SSG=333 only');

  // The statement block in the IDL header is the statement built below, line for line.
  const block = idl.split('\n').filter((l) => /^\/\/ {5}\S/.test(l)).map((l) => l.slice(7));
  assert.deepEqual(block, [TAG, ...LINES.map(([label, field]) => `${label}:<${field}>`)], 'IDL statement block = implemented statement');
  const signed = new Set(LINES.map(([, f]) => f));
  assert.deepEqual(model.tables.get('SSG').fields.map((f) => f.name).filter((n) => !signed.has(n)), ['SIGNATURE'], 'every field but SIGNATURE is signed');
  // Domain separation: no other standard names this first line; it is not a prefix of any other SDN statement tag.
  const tags = new Map();
  for (const code of fs.readdirSync(schemaRoot)) {
    for (const file of fs.existsSync(path.join(schemaRoot, code)) && fs.statSync(path.join(schemaRoot, code)).isDirectory() ? fs.readdirSync(path.join(schemaRoot, code)) : []) {
      if (!/\.(fbs|md)$/.test(file)) continue;
      for (const m of fs.readFileSync(path.join(schemaRoot, code, file), 'utf8').matchAll(/SDN-[A-Z0-9-]+-[Vv]\d+/g)) tags.set(m[0], [...(tags.get(m[0]) || []), `${code}/${file}`]);
    }
  }
  assert.deepEqual([...new Set(tags.get(TAG))], ['SSG/main.fbs'], `${TAG} appears only in SSG`);
  for (const other of tags.keys()) if (other !== TAG) assert.ok(!other.startsWith(TAG) && !TAG.startsWith(other), `${TAG} vs ${other}`);

  // ---- b. A real answer stream, signed in Go and in JS
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const M = {};
  for (const code of ['SSG', 'QRP', 'CAT', 'REC']) M[code] = await import(pathToFileURL(path.join(root, `lib/js/${code}/main.js`)));
  const T = (cls, v) => Object.assign(new cls(), v);
  const codec = (code) => ({
    encode: (o) => { const b = new fb.Builder(1024); M[code][code][`finish${code}Buffer`](b, o.pack(b)); return Buffer.from(b.asUint8Array()); },
    frame: (o) => { const b = new fb.Builder(1024); M[code][code][`finishSizePrefixed${code}Buffer`](b, o.pack(b)); return Buffer.from(b.asUint8Array()); },
    decode: (bytes) => M[code][code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(bytes))).unpack(),
  });
  const page = codec('QRP').frame(T(M.QRP.QRPT, {
    KIND: M.QRP.qrpKind.Page, STATUS: M.QRP.qrpStatus.Ok, SCHEMA_NAME: 'CAT', FILE_IDENTIFIER: '$CAT', LIMIT: 2, RECORD_COUNT: 2,
    GENERATED_AT_MS: SIGNED_AT_MS - 41n, ETAG: '"cat-25544-20580"',
  }));
  const cats = [
    { OBJECT_NAME: 'ISS (ZARYA)', OBJECT_ID: '1998-067A', NORAD_CAT_ID: 25544, LAUNCH_DATE: '1998-11-20' },
    { OBJECT_NAME: 'HST', OBJECT_ID: '1990-037B', NORAD_CAT_ID: 20580, LAUNCH_DATE: '1990-04-24' },
  ].map((c) => codec('CAT').frame(T(M.CAT.CATT, c)));
  const prefix = Buffer.concat([page, ...cats]);
  assert.equal(page.subarray(8, 12).toString('latin1'), '$QRP');
  for (const c of cats) assert.equal(c.subarray(8, 12).toString('latin1'), '$CAT');

  // The Go tool: generated Go SSG from lib/go, circl from the SDN host's pin.
  const goDir = path.join(tmp, 'go');
  fs.mkdirSync(goDir);
  run('cp', ['-R', path.join(root, 'lib/go/SSG'), path.join(goDir, 'SSG')]);
  run('chmod', ['-R', 'u+w', goDir]);
  fs.writeFileSync(path.join(goDir, 'go.mod'), 'module sdsssg\n\ngo 1.22\n\nrequire (\n\tgithub.com/cloudflare/circl v1.6.5\n\tgithub.com/google/flatbuffers v25.12.19+incompatible\n)\n');
  fs.mkdirSync(path.join(goDir, 'cmd'));
  fs.writeFileSync(path.join(goDir, 'cmd/main.go'), GO_TOOL);
  run('go', ['mod', 'tidy'], goDir);
  run('go', ['build', '-o', path.join(tmp, 'ssgtool'), './cmd'], goDir);
  const tool = (...args) => run(path.join(tmp, 'ssgtool'), args.map(String));
  const file = (name, bytes) => { const p = path.join(tmp, name); if (bytes) fs.writeFileSync(p, bytes); return p; };

  const pubHex = tool('pub', hex(SEED));
  const pub = Buffer.from(pubHex, 'hex');
  assert.equal(pub.length, 1952, 'ML-DSA-65 public key is 1952 bytes');
  const jsPublic = crypto.createPublicKey({ key: { kty: 'AKP', alg: 'ML-DSA-65', pub: pub.toString('base64url') }, format: 'jwk' });
  const jsPrivate = crypto.createPrivateKey({ key: { kty: 'AKP', alg: 'ML-DSA-65', priv: SEED.toString('base64url'), pub: pub.toString('base64url') }, format: 'jwk' });
  const trusted = new Map([[hex(sha256(pub)), jsPublic]]);

  const statementOf = (s) => Buffer.from([TAG, ...LINES.map(([label, field]) => {
    const v = s[field];
    return `${label}:${Array.isArray(v) || v instanceof Uint8Array ? hex(v) : String(v)}`;
  })].map((l) => `${l}\n`).join(''), 'latin1');
  const targetOK = (t) => typeof t === 'string' && /^[\x21-\x7e]+$/.test(t);
  // The JS verifier: the six steps of schema/SSG/main.fbs.
  const jsVerify = (body, requested) => {
    const frames = [];
    for (let off = 0; off < body.length;) {
      if (off + 4 > body.length) return 'REJECT 1 short size prefix';
      const n = body.readUInt32LE(off);
      if (n > body.length - off - 4) return 'REJECT 1 frame overruns the body';
      frames.push({ off, n });
      off += 4 + n;
    }
    const id = (f) => (f.n < 8 ? '' : body.subarray(f.off + 8, f.off + 12).toString('latin1'));
    const last = frames.at(-1);
    if (!last || id(last) !== '$SSG') return 'REJECT 2 last frame is not $SSG';
    if (frames.slice(0, -1).some((f) => id(f) === '$SSG')) return 'REJECT 2 $SSG before the last frame';
    const s = codec('SSG').decode(body.subarray(last.off + 4, last.off + 4 + last.n));
    if (s.STREAM_LENGTH !== BigInt(last.off)) return 'REJECT 3 STREAM_LENGTH';
    if (!sha256(body.subarray(0, last.off)).equals(Buffer.from(s.STREAM_SHA256))) return 'REJECT 3 STREAM_SHA256';
    if (!targetOK(s.REQUEST_TARGET) || s.REQUEST_TARGET !== requested) return 'REJECT 4 REQUEST_TARGET';
    const key = trusted.get(hex(s.SIGNER_KEY_SHA256));
    if (s.SIGNATURE_ALGORITHM !== ALG || s.SIGNATURE.length !== 3309 || !key) return 'REJECT 5 signer';
    if (s.SIGNED_AT_MS <= 0n) return 'REJECT 6 SIGNED_AT_MS';
    return crypto.verify(null, statementOf(s), key, Buffer.from(s.SIGNATURE)) ? 'OK' : 'REJECT 6 signature';
  };
  const goVerify = (body, requested = TARGET, key = pubHex) => tool('verify', key, file('verify.bin', body), requested, file('go-statement.txt'));
  const both = (body, requested = TARGET) => ({ go: goVerify(body, requested), js: jsVerify(body, requested) });
  const jsSign = (fields, body = prefix, firstLine = TAG) => {
    const s = T(M.SSG.SSGT, {
      REQUEST_TARGET: TARGET, SIGNED_AT_MS, STREAM_LENGTH: BigInt(body.length), STREAM_SHA256: [...sha256(body)],
      SIGNATURE_ALGORITHM: ALG, SIGNER_KEY_SHA256: [...sha256(pub)], ...fields,
    });
    const st = Buffer.concat([Buffer.from(`${firstLine}\n`), statementOf(s).subarray(TAG.length + 1)]);
    s.SIGNATURE = [...crypto.sign(null, st, jsPrivate)];
    return { s, frame: codec('SSG').frame(s), statement: st };
  };

  // Go signs (as the SDN host will), JS and Go verify.
  assert.equal(tool('sign', hex(SEED), file('prefix.bin', prefix), TARGET, SIGNED_AT_MS, file('go-frame.bin'), file('go-sign-statement.txt')), 'SIGNED');
  const goFrame = fs.readFileSync(file('go-frame.bin'));
  assert.equal(goFrame.subarray(8, 12).toString('latin1'), '$SSG', 'Go trailer carries $SSG');
  const goStream = Buffer.concat([prefix, goFrame]);
  const goSsg = codec('SSG').decode(goFrame.subarray(4));
  assert.equal(goSsg.REQUEST_TARGET, TARGET);
  assert.equal(goSsg.SIGNED_AT_MS, SIGNED_AT_MS);
  assert.equal(goSsg.STREAM_LENGTH, BigInt(prefix.length));
  assert.deepEqual(Buffer.from(goSsg.STREAM_SHA256), sha256(prefix));
  assert.equal(goSsg.SIGNATURE_ALGORITHM, ALG);
  assert.deepEqual(Buffer.from(goSsg.SIGNER_KEY_SHA256), sha256(pub));
  assert.equal(goSsg.SIGNATURE.length, 3309, 'ML-DSA-65 signature is 3309 bytes');
  const goStatement = fs.readFileSync(file('go-sign-statement.txt'));
  assert.equal(Buffer.compare(statementOf(goSsg), goStatement), 0, 'JS rebuilds the Go signer\'s statement byte for byte');
  assert.equal(goStatement.toString('latin1'), `${TAG}\ntarget:${TARGET}\nsigned-at-ms:${SIGNED_AT_MS}\nlength:${prefix.length}\n`
    + `sha256:${hex(sha256(prefix))}\nalgorithm:${ALG}\nkey-sha256:${hex(sha256(pub))}\n`, 'statement text');
  assert.ok(crypto.verify(null, goStatement, jsPublic, Buffer.from(goSsg.SIGNATURE)), 'OpenSSL verifies the circl signature');
  assert.deepEqual(both(goStream), { go: 'OK', js: 'OK' }, 'Go-signed stream verifies in Go and JS');
  assert.equal(Buffer.compare(fs.readFileSync(file('go-statement.txt')), goStatement), 0, 'Go verifier rebuilds the signed statement');

  // JS signs with the same seed (OpenSSL, hedged), Go and JS verify: the statement is signed, not the FlatBuffer layout.
  const jsSigned = jsSign({});
  const jsStream = Buffer.concat([prefix, jsSigned.frame]);
  assert.deepEqual(both(jsStream), { go: 'OK', js: 'OK' }, 'JS-signed stream verifies in Go and JS');
  assert.equal(Buffer.compare(fs.readFileSync(file('go-statement.txt')), jsSigned.statement), 0, 'Go rebuilds the JS signer\'s statement byte for byte');

  // ---- c. Tampering, refused by both at the named step
  const reencode = (fields, body = prefix) => Buffer.concat([body, codec('SSG').frame(T(M.SSG.SSGT, { ...goSsg, ...fields }))]);
  const flipped = Buffer.from(goStream);
  flipped[page.length + cats[0].length + 20] ^= 0x01;
  const dropped = Buffer.concat([page, cats[0]]);
  const sigFlip = Buffer.from(goStream);
  const sigAt = goStream.indexOf(Buffer.from(goSsg.SIGNATURE), prefix.length);
  assert.ok(sigAt > prefix.length, 'signature bytes located in the trailer');
  sigFlip[sigAt + 1000] ^= 0x01;
  const otherKey = tool('pub', hex(sha256(Buffer.from('another node'))));
  const cases = [
    ['one record byte flipped', flipped, TARGET, 'REJECT 3 STREAM_SHA256'],
    ['a record dropped, digest and length recomputed', reencode({ STREAM_LENGTH: BigInt(dropped.length), STREAM_SHA256: [...sha256(dropped)] }, dropped), TARGET, 'REJECT 6 signature'],
    ['signing time changed', reencode({ SIGNED_AT_MS: SIGNED_AT_MS + 1n }), TARGET, 'REJECT 6 signature'],
    ['target changed and requested', reencode({ REQUEST_TARGET: TARGET.replace('LIMIT=2', 'LIMIT=3') }), TARGET.replace('LIMIT=2', 'LIMIT=3'), 'REJECT 6 signature'],
    ['answer replayed for another request', goStream, TARGET.replace('LIMIT=2', 'LIMIT=3'), 'REJECT 4 REQUEST_TARGET'],
    ['a byte after the trailer', Buffer.concat([goStream, Buffer.from([0])]), TARGET, 'REJECT 1 short size prefix'],
    ['a frame after the trailer', Buffer.concat([goStream, cats[0]]), TARGET, 'REJECT 2 last frame is not $SSG'],
    ['trailer truncated', goStream.subarray(0, goStream.length - 1), TARGET, 'REJECT 1 frame overruns the body'],
    ['an earlier $SSG frame', Buffer.concat([page, goFrame, ...cats, goFrame]), TARGET, 'REJECT 2 $SSG before the last frame'],
    ['STREAM_LENGTH off by one', reencode({ STREAM_LENGTH: BigInt(prefix.length - 1) }), TARGET, 'REJECT 3 STREAM_LENGTH'],
    ['signature byte flipped', sigFlip, TARGET, 'REJECT 6 signature'],
    ['algorithm renamed', reencode({ SIGNATURE_ALGORITHM: 'ML-DSA-65' }), TARGET, 'REJECT 5 signer'],
    ['target with a space', reencode({ REQUEST_TARGET: '/api/v1/source/example/records?SEARCH=a b' }), '/api/v1/source/example/records?SEARCH=a b', 'REJECT 4 REQUEST_TARGET'],
    ['negative signing time', reencode({ SIGNED_AT_MS: -1n }), TARGET, 'REJECT 6 SIGNED_AT_MS'],
    ['same fields under another statement tag', Buffer.concat([prefix, jsSign({}, prefix, 'SDN-MODULE-PUBLICATION-V1').frame]), TARGET, 'REJECT 6 signature'],
  ];
  for (const [name, body, requested, expected] of cases) {
    assert.deepEqual(both(body, requested), { go: expected, js: expected }, name);
  }
  assert.equal(goVerify(goStream, TARGET, otherKey), 'REJECT 5 signer', 'a key the verifier does not trust (Go)');
  const keep = new Map(trusted);
  trusted.clear();
  trusted.set(hex(sha256(Buffer.from(otherKey, 'hex'))), jsPublic);
  assert.equal(jsVerify(goStream, TARGET), 'REJECT 5 signer', 'a key the verifier does not trust (JS)');
  trusted.clear();
  for (const [k, v] of keep) trusted.set(k, v);
  assert.match(tool('sign', hex(SEED), file('prefix.bin'), '/api/v1/source/x/records?SEARCH=café', SIGNED_AT_MS, file('x.bin'), file('x.txt')), /^REFUSED target/, 'the signer refuses a target outside 0x21-0x7E');

  // ---- d. Wire parity, $REC, required fields, fbjson
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible'], goDir));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'FlatBuffers C++ headers present');
  const wire = path.join(tmp, 'wire');
  fs.mkdirSync(path.join(wire, 'cpp'), { recursive: true });
  const visited = new Set();
  const messages = [['populated', populate(model, M.SSG, 'SSG', visited)], ['go-trailer', goSsg], ['js-trailer', codec('SSG').decode(jsSigned.frame.subarray(4))]];
  assert.deepEqual([...visited], ['SSG']);
  const leg = (name, l) => path.join(wire, `${name}.${l}.fb`);
  for (const [name, o] of messages) fs.writeFileSync(leg(name, 'js'), codec('SSG').encode(o));
  const copyTables = closure(model, 'SSG', { arms: allArms });
  fs.writeFileSync(path.join(wire, 'copy.cpp'), '#include <cmath>\n#include <ctime>\n'
    + cppCopySource({ model, root: 'SSG', include: 'SSG/main_generated.h', populated: copyTables }));
  run('tar', ['-xzf', path.join(root, 'dist/SSG/SSG.cpp.tar.gz'), '-C', path.join(wire, 'cpp')]);
  run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(wire, 'cpp'), 'copy.cpp', '-o', 'copy'], wire);
  run(path.join(wire, 'copy'), messages.flatMap(([n]) => [leg(n, 'js'), leg(n, 'cpp')]), wire);
  fs.writeFileSync(path.join(goDir, 'SSG/wire_e2e.go'), goCopySource({ model, root: 'SSG', pkg: 'SSG', populated: copyTables }));
  fs.mkdirSync(path.join(goDir, 'wire'));
  fs.writeFileSync(path.join(goDir, 'wire/main.go'), 'package main\nimport (\n "os"\n p "sdsssg/SSG"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n');
  run('go', ['run', './wire', ...messages.flatMap(([n]) => [leg(n, 'cpp'), leg(n, 'go')])], goDir);
  for (const [name, o] of messages) {
    const bytes = fs.readFileSync(leg(name, 'js'));
    assert.equal(diffPath(codec('SSG').decode(bytes), o), null, `SSG/${name}: JS round trip`);
    for (const l of ['cpp', 'go']) {
      const back = codec('SSG').decode(fs.readFileSync(leg(name, l)));
      assert.equal(diffPath(back, o), null, `SSG/${name}: ${l} altered a field`);
      assert.equal(Buffer.compare(codec('SSG').encode(back), bytes), 0, `SSG/${name}: ${l} bytes match JS`);
    }
  }

  assert.equal(M.REC.RecordTypeExtended.SSG, 333);
  const root333 = goFrame.subarray(4);
  const wrapped = codec('REC').decode(codec('REC').encode(T(M.REC.RECT, {
    RECORDS: [T(M.REC.RecordT, { standard: 'SSG', EXTENDED_TYPE: M.REC.RecordTypeExtended.SSG, EXTENDED_VALUE: [...root333] })],
  })));
  assert.equal(wrapped.RECORDS[0].value_type, M.REC.RecordType.NONE, 'wide records leave the union NONE');
  assert.equal(wrapped.RECORDS[0].EXTENDED_TYPE, 333);
  assert.equal(Buffer.compare(Buffer.from(wrapped.RECORDS[0].EXTENDED_VALUE), root333), 0, 'EXTENDED_VALUE is the SSG root bytes');
  const minimal = { STREAM_SHA256: [1], SIGNER_KEY_SHA256: [2], SIGNATURE: [3] };
  assert.throws(() => codec('SSG').encode(T(M.SSG.SSGT, { ...minimal, SIGNATURE_ALGORITHM: ALG })), /must be set/, 'REQUEST_TARGET is required');
  assert.throws(() => codec('SSG').encode(T(M.SSG.SSGT, { ...minimal, REQUEST_TARGET: TARGET })), /must be set/, 'SIGNATURE_ALGORITHM is required');
  const fbjson = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/SSG/main.fb.schema.json'), 'utf8'));
  for (const sig of SSG_FIELDS) {
    const name = sig.split(':')[0];
    assert.ok(fbjson.definitions?.SSG?.properties?.[name]?.description?.trim(), `SSG.${name} has an fbjson description`);
  }

  console.log(`STREAM-SIGNATURE E2E PASS ($SSG wide ordinal 333; ${prefix.length}-byte $QRP+2x$CAT answer, ${goFrame.length}-byte trailer; `
    + `Go(circl) and JS(OpenSSL) sign and verify each other; ${cases.length + 2} tamper cases refused by both; JS->C++->Go->JS parity)`);
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
