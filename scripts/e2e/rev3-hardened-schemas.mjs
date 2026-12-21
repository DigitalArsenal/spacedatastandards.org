#!/usr/bin/env node
// E2E for Phase A hardened schemas & #3234 EPM annex clarity (DigitalArsenal/spacedatanetwork-stack#3356, #3234):
//   a. IDL & ordinal guards against prior main (62d7f29771f): only $OGR (wide ordinal 351) is added in
//      RecordTypeExtended (frozen 255-member union RecordType and wide ordinals 256..350 untouched);
//      all 11 extended standards ($EPM, $QRP, $STF, $PUR, $ACL, $TNR, $TRE, $PNM, $DPM, $PIN, $PRR)
//      keep every released table, field, type, default, and enum ordinal in place with strictly appended
//      fields/members; all 339 untouched standards are byte-identical; UPPER_SNAKE_CASE, no MIN/MAX,
//      no libc macros, no enum/field camelCase shadows;
//   b. JS -> C++ -> Go -> JS byte-exact wire round trips for $OGR (GROUP_DEF, GROUP_EDGE, GROUP_EPOCH +
//      populated) and all 11 extended standards, with C++ and Go dropped-field controls;
//   c. $EPM Canonical Serialization (schema/EPM/CANONICAL_SERIALIZATION.md rule 9, #3234 & #3356):
//      existing 1.0.12 and 1.0.13 conformance vectors project byte-identically and verify unchanged;
//      a hardened 1.0.14 $EPM carrying SIGNATURE_ALGORITHM, DOMAIN_PROOFS, CryptoKey.KEY_ROLE,
//      REVISION_SEQ, PREVIOUS_EPM_CID, EXPIRES_AT_MS, REVOKED, TRANSPORT_BINDING_SIGNATURE, and
//      PHOTO_CID binds every single field inside the JCS preimage and tampering with any one breaks
//      verification;
//   d. flatc strict JSON <-> binary round trip on $OGR verifying exact UPPER_SNAKE_CASE IDL keys;
//   e. cross-release compatibility: prior main $REC reads $OGR (351) bytes unchanged, and prior JS
//      bindings read all 11 extended standards with all prior fields intact;
//   f. fbjson defines $OGR and every appended table/field.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { FlatcRunner } from 'flatc-wasm';
import { allArms, closure, cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';
import { jcs, preimage, projectDomainProof } from './lib/epm-preimage.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const PRIOR = '62d7f29771f';
const NEW_CODES = ['OGR'];
const EXTENDED_CODES = ['EPM', 'QRP', 'STF', 'PUR', 'ACL', 'TNR', 'TRE', 'PNM', 'DPM', 'PIN', 'PRR'];
// PR #138 landed source-only changes to PVN and SPW before full codegen/versioning ran;
// their IDL bodies after END_HEADER stay byte-identical while generateVersion.py stamps their headers.
const HEADER_STAMPED_FROM_PRIOR = new Set(['PVN', 'SPW']);
const WIRE_CODES = [...NEW_CODES, ...EXTENDED_CODES];
const LIBC_MACROS = new Set(['DOMAIN', 'TIME_UTC', 'BYTE_ORDER', 'MIN', 'MAX', 'BIG_ENDIAN', 'LITTLE_ENDIAN']);
const camel = (s) => s.toLowerCase().replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());

const EXPECTED_APPENDED_FIELDS = {
  EPM: {
    CryptoKey: ['KEY_ROLE'],
    EPM: ['REVISION_SEQ', 'PREVIOUS_EPM_CID', 'EXPIRES_AT_MS', 'REVOKED', 'TRANSPORT_BINDING_SIGNATURE', 'PHOTO_CID'],
  },
  QRP: {
    QRP: ['ROUTING_TAGS', 'NONCE', 'EXPIRES_AT_MS', 'SIGNATURE_ALGORITHM', 'SIGNATURE'],
  },
  STF: {
    STF: ['SIGNATURE_ALGORITHM', 'REVISION_SEQ', 'REVOKED', 'REVOKED_AT_MS'],
  },
  PUR: {
    PUR: ['PAYMENT_PROVIDER_ID', 'BUYER_SIGNATURE_ALGORITHM', 'PROVIDER_SIGNATURE_ALGORITHM', 'REVISION_SEQ'],
  },
  ACL: {
    ACL: [
      'PAYMENT_PROVIDER_ID', 'SIGNATURE_ALGORITHM', 'REVISION_SEQ', 'REVOKED_AT_MS', 'STATUS_EXPLICIT',
      'INVITE_ID', 'INVITE_NONCE', 'ORG_INVITE_SIGNATURE', 'CLAIMANT_EPM_CID', 'CLAIMANT_SIGNATURE',
      'GROUP_ID', 'SEAT_LIMIT',
    ],
  },
  TNR: { TNR: ['SIGNATURE_ALGORITHM', 'EXPIRES_AT_MS', 'REVISION_SEQ', 'SCOPE'] },
  TRE: { TRE: ['SIGNATURE_ALGORITHM', 'EXPIRES_AT_MS', 'REVISION_SEQ', 'SCOPE'] },
  PNM: { PNM: ['SIGNATURE_SCOPE', 'PUBLISHER_PEER_ID', 'EXPIRES_AT_MS'] },
  DPM: { DPM: ['STORAGE_BACKEND', 'ACCESS_POLICY', 'EXPIRES_AT_MS', 'REVISION_SEQ', 'REVOKED'] },
  PIN: {
    PINRule: ['TTL_SECONDS', 'MAX_BYTES'],
    PIN: ['SIGNATURE_ALGORITHM', 'SIGNATURE'],
  },
  PRR: {},
};

const EXPECTED_APPENDED_ENUMS = {
  QRP: { qrpFilterOp: ['Prefix'] },
  STF: { paymentMethod: ['Fiat_ApplePay', 'Fiat_GooglePay', 'Fiat_SamsungPay', 'Fiat_PayPal', 'Fiat_Card'] },
  PIN: { pinClass: ['PEER_EPM_CACHE', 'ROOM_DAG', 'ORG_CLUSTER'] },
  PRR: { peerRegistryTrustCategory: ['Ultimate', 'Never'] },
};

const EXPECTED_NEW_TYPES = {
  EPM: { tables: [], enums: ['epmKeyRole'] },
  QRP: { tables: ['QRPRoutingTag'], enums: [] },
  DPM: { tables: [], enums: ['dpmStorageBackend', 'dpmAccessPolicy'] },
};

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-rev3-hardened-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, {
  cwd,
  encoding: 'utf8',
  stdio: ['ignore', 'pipe', 'pipe'],
  maxBuffer: 256 * 1024 * 1024,
});
const CXX = process.env.CXX || 'c++';
const T = (C, o) => Object.assign(new C(), o);
const plain = (o) => JSON.parse(JSON.stringify(o, (k, v) => (typeof v === 'number' && Number.isNaN(v) ? 'NaN' : typeof v === 'bigint' ? `${v}n` : v)));
const bytes = (n, salt) => Array.from({ length: n }, (_, i) => (i * 29 + salt) & 0xff);
const hex = (n, salt) => Buffer.from(bytes(n, salt)).toString('hex');

const needs = (code, seen = new Set()) => {
  for (const m of fs.readFileSync(path.join(schemaRoot, code, 'main.fbs'), 'utf8').matchAll(/^include "\.\.\/(\w+)\/main\.fbs";$/gm)) {
    if (!seen.has(m[1])) { seen.add(m[1]); needs(m[1], seen); }
  }
  return [...seen];
};

try {
  // ---- a. IDL & ordinal guards against prior main.
  run(process.execPath, [path.join(root, 'scripts/checkReservedEnumNames.mjs')], root);
  run(process.execPath, [path.join(root, 'scripts/checkRecordTypeOrdinals.mjs')], root);
  run(process.execPath, [path.join(root, 'scripts/check-epm-published-profile.mjs'), '--self'], root);

  const prior = path.join(tmp, 'prior');
  fs.mkdirSync(prior);
  const priorLibArgs = ['REC', ...EXTENDED_CODES].map((c) => `lib/js/${c}`).join(' ');
  run('sh', ['-c', `git -C "${root}" archive ${PRIOR} schema ${priorLibArgs} | tar -x -C "${prior}"`]);
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));

  const dirs = fs.readdirSync(schemaRoot).filter((d) => fs.existsSync(path.join(schemaRoot, d, 'main.fbs'))).sort();
  const priorDirs = fs.readdirSync(path.join(prior, 'schema')).filter((d) => fs.existsSync(path.join(prior, 'schema', d, 'main.fbs'))).sort();
  assert.deepEqual(dirs, [...priorDirs, ...NEW_CODES].sort(), 'only OGR added since prior main');

  const idlBody = (src) => {
    const marker = '// -----------------------------------END_HEADER';
    const idx = src.indexOf(marker);
    return idx >= 0 ? src.slice(idx + marker.length).trim() : src.trim();
  };
  let unchanged = 0;
  for (const dir of dirs) {
    if (NEW_CODES.includes(dir) || EXTENDED_CODES.includes(dir) || dir === 'REC') continue;
    const nowText = fs.readFileSync(path.join(schemaRoot, dir, 'main.fbs'), 'utf8');
    const priorText = fs.readFileSync(path.join(prior, 'schema', dir, 'main.fbs'), 'utf8');
    if (HEADER_STAMPED_FROM_PRIOR.has(dir)) {
      assert.equal(idlBody(nowText), idlBody(priorText), `$${dir} IDL body is byte-identical to ${PRIOR}`);
    } else {
      assert.equal(nowText, priorText, `$${dir} is byte-identical to ${PRIOR}`);
    }
    unchanged += 1;
  }

  const recNow = parseIdl(schemaRoot, 'REC');
  const recWas = parseIdl(path.join(prior, 'schema'), 'REC');
  const wide = (m) => m.enums.get('RecordTypeExtended').members.map((x) => `${x.name}=${x.value}`);
  assert.deepEqual(recNow.unions.get('RecordType').arms, recWas.unions.get('RecordType').arms, 'union RecordType frozen untouched');
  assert.deepEqual(wide(recNow).slice(0, wide(recWas).length), wide(recWas), 'released wide ordinals untouched');
  assert.deepEqual(wide(recNow).slice(wide(recWas).length), ['OGR=351'], 'OGR appended at wide ordinal 351');
  const ordinalsDoc = JSON.parse(fs.readFileSync(path.join(schemaRoot, 'REC/RECORDTYPE_ORDINALS.json'), 'utf8'));
  assert.equal(ordinalsDoc.extended_ordinals.OGR, 351, 'ordinal contract records OGR=351');
  assert.equal(ordinalsDoc.ordinals.OGR, undefined, 'OGR must not enter frozen RecordType union');

  const modelOf = {};
  for (const code of WIRE_CODES) {
    const raw = fs.readFileSync(path.join(schemaRoot, code, 'main.fbs'), 'utf8');
    assert.match(raw, new RegExp(`^root_type ${code};$`, 'm'), `${code} root_type`);
    assert.match(raw, new RegExp(`^file_identifier "\\$${code}";$`, 'm'), `${code} file_identifier`);
    const model = parseIdl(schemaRoot, code);
    modelOf[code] = model;
    const incl = new Set(needs(code).flatMap((c) => [...parseIdl(schemaRoot, c).tables.keys()]));
    const ownTables = [...model.tables.keys()].filter((n) => !incl.has(n));
    const fieldCamel = new Set(ownTables.flatMap((n) => model.tables.get(n).fields.map((f) => camel(f.name).toLowerCase())));

    if (NEW_CODES.includes(code)) {
      assert.ok(!/=\s*[-+]?nan\b/i.test(raw), `${code}: no = nan defaults`);
      for (const name of ownTables) {
        const seen = new Set();
        for (const f of model.tables.get(name).fields) {
          assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `${code}.${name}.${f.name}: UPPER_SNAKE_CASE`);
          assert.ok(!LIBC_MACROS.has(f.name), `${code}.${name}.${f.name}: no libc macro`);
          assert.ok(!seen.has(f.name), `${code}.${name}.${f.name}: unique`);
          seen.add(f.name);
        }
      }
      for (const [ename, e] of model.enums) {
        assert.ok(!fieldCamel.has(ename.toLowerCase()), `${code}.${ename}: cannot shadow a field`);
        e.members.forEach((m, i) => assert.equal(m.value, i, `${code}.${ename}.${m.name}: dense sequential`));
      }
    } else {
      const before = parseIdl(path.join(prior, 'schema'), code);
      const inclEnums = new Set(needs(code).flatMap((c) => [...parseIdl(schemaRoot, c).enums.keys()]));
      const ownEnums = [...model.enums.keys()].filter((n) => !inclEnums.has(n));
      for (const [ename, e] of before.enums) {
        if (inclEnums.has(ename)) continue;
        const cur = model.enums.get(ename);
        assert.ok(cur, `${code}: enum ${ename} preserved`);
        assert.equal(cur.base, e.base, `${code}.${ename}: base type preserved`);
        assert.deepEqual(cur.members.slice(0, e.members.length), e.members, `${code}.${ename}: existing ordinals preserved`);
        assert.deepEqual(
          cur.members.slice(e.members.length).map((m) => m.name),
          EXPECTED_APPENDED_ENUMS[code]?.[ename] || [],
          `${code}.${ename}: exact appended members`,
        );
      }
      for (const [tname, t] of before.tables) {
        if (incl.has(tname)) continue;
        const cur = model.tables.get(tname);
        assert.ok(cur, `${code}: table ${tname} preserved`);
        assert.deepEqual(cur.fields.slice(0, t.fields.length), t.fields, `${code}.${tname}: existing fields preserved`);
        const appended = cur.fields.slice(t.fields.length);
        assert.deepEqual(
          appended.map((f) => f.name),
          EXPECTED_APPENDED_FIELDS[code]?.[tname] || [],
          `${code}.${tname}: exact appended fields`,
        );
        for (const f of appended) {
          assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `${code}.${tname}.${f.name}: UPPER_SNAKE_CASE`);
          assert.ok(!LIBC_MACROS.has(f.name), `${code}.${tname}.${f.name}: no libc macro`);
        }
      }
      const newTables = ownTables.filter((t) => !before.tables.has(t)).sort();
      const newEnums = ownEnums.filter((e) => !before.enums.has(e)).sort();
      assert.deepEqual(newTables, (EXPECTED_NEW_TYPES[code]?.tables || []).sort(), `${code}: exact new tables`);
      assert.deepEqual(newEnums, (EXPECTED_NEW_TYPES[code]?.enums || []).sort(), `${code}: exact new enums`);
      for (const ename of newEnums) {
        assert.ok(!fieldCamel.has(ename.toLowerCase()), `${code}.${ename}: new enum cannot shadow a field`);
      }
    }
  }

  // ---- b. JS -> C++ -> Go -> JS byte-exact wire round trips.
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const libOf = {};
  for (const code of [...WIRE_CODES, 'REC']) {
    libOf[code] = await import(pathToFileURL(path.join(root, `lib/js/${code}/main.js`)));
  }
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'C++ flatbuffers headers available');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsrev3\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');

  let leg = 0;
  const encode = (o, code, L = libOf[code]) => {
    const b = new fb.Builder(4096);
    L[code][`finish${code}Buffer`](b, o.pack(b));
    return Buffer.from(b.asUint8Array());
  };
  const decode = (buf, code, L = libOf[code]) => L[code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(buf))).unpack();
  const wire = (messages, { code, cppDrop = null, goDrop = null }) => {
    const model = modelOf[code];
    const tag = `${code}${leg++}`;
    const dir = path.join(tmp, tag);
    fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, l) => path.join(dir, `${name}.${l}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), Buffer.isBuffer(o) ? o : encode(o, code));
    const copyTables = [...new Set([code, ...closure(model, code, { arms: allArms })])];
    let cppSource = cppCopySource({ model, root: code, include: `${code}/main_generated.h`, populated: copyTables });
    let goSource = goCopySource({ model, root: code, pkg: code, populated: copyTables });
    if (cppDrop) { assert.ok(cppSource.includes(cppDrop), `C++ drop control found: ${cppDrop}`); cppSource = cppSource.replace(cppDrop, ''); }
    if (goDrop) { assert.ok(goSource.includes(goDrop), `Go drop control found: ${goDrop}`); goSource = goSource.replace(goDrop, ''); }
    run('tar', ['-xzf', path.join(root, `dist/${code}/${code}.cpp.tar.gz`), '-C', path.join(dir, 'cpp')]);
    fs.writeFileSync(path.join(dir, 'copy.cpp'), cppSource);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);
    const goDir = path.join(tmp, `go${tag}`);
    run('cp', ['-R', path.join(root, 'lib/go', code), goDir]);
    run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goSource);
    fs.mkdirSync(path.join(tmp, `run${tag}`));
    fs.writeFileSync(
      path.join(tmp, `run${tag}/main.go`),
      `package main\nimport (\n "os"\n p "sdsrev3/go${tag}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`,
    );
    run('go', ['run', '-mod=mod', `./run${tag}`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);
    const back = {};
    for (const [name, o] of messages) {
      const js = fs.readFileSync(file(name, 'js'));
      const first = decode(js, code);
      if (!Buffer.isBuffer(o)) assert.deepStrictEqual(first, o, `${code}.${name}: JS changed a field`);
      back[name] = {
        js,
        first,
        cpp: decode(fs.readFileSync(file(name, 'cpp')), code),
        go: decode(fs.readFileSync(file(name, 'go')), code),
      };
      if (!cppDrop && !goDrop) {
        for (const l of ['cpp', 'go']) {
          assert.deepStrictEqual(back[name][l], first, `${code}.${name}: ${l} changed a field`);
          assert.equal(Buffer.compare(encode(back[name][l], code), js), 0, `${code}.${name}: ${l} re-encodes byte-equal to JS`);
        }
      }
    }
    return back;
  };
  const populatedOf = (code) => {
    const visited = new Set();
    const o = populate(modelOf[code], libOf[code], code, visited, { n: 1 });
    assert.deepEqual([...visited].sort(), closure(modelOf[code], code).sort(), `${code}: every table populated`);
    return o;
  };

  // Realistic $OGR fixtures covering GROUP_DEF, GROUP_EDGE, and GROUP_EPOCH (TreeKEM).
  const O = libOf.OGR;
  const ogrDef = T(O.OGRT, {
    RECORD_ID: 'ogr-rec-def-001',
    KIND: O.ogrRecordKind.GROUP_DEF,
    GROUP_ID: 'org.example.flight-dynamics.rpo',
    PARENT_GROUP_ID: 'org.example.flight-dynamics',
    ORG_EPM_CID: 'bafkreiepmorgexample000000000000000000000000000000000000000',
    DISPLAY_NAME: 'Flight Dynamics / RPO Sub-team',
    REVISION_SEQ: 3n,
    REVOKED: false,
    REVOKED_AT_MS: 0n,
    SEAT_LIMIT: 25,
    KEY_EPOCH: 0n,
    CREATED_AT_MS: 1797810000000n,
    EXPIRES_AT_MS: 1829346000000n,
    SIGNER_EPM_CID: 'bafkreiepmadmin000000000000000000000000000000000000000000',
    SIGNATURE_ALGORITHM: 'ml-dsa-65',
    SIGNATURE: bytes(64, 17),
  });
  const ogrEdge = T(O.OGRT, {
    RECORD_ID: 'ogr-rec-edge-002',
    KIND: O.ogrRecordKind.GROUP_EDGE,
    GROUP_ID: 'org.example.flight-dynamics.rpo',
    PARENT_GROUP_ID: 'org.example.flight-dynamics',
    ORG_EPM_CID: ogrDef.ORG_EPM_CID,
    MEMBER_EPM_CID: 'bafkreiepmuser0000000000000000000000000000000000000000000',
    MEMBER_ROLE: O.ogrMemberRole.GROUP_ADMIN,
    REVISION_SEQ: 4n,
    REVOKED: false,
    REVOKED_AT_MS: 0n,
    SEAT_LIMIT: 0,
    KEY_EPOCH: 0n,
    CREATED_AT_MS: 1797810001000n,
    EXPIRES_AT_MS: 1829346000000n,
    SIGNER_EPM_CID: ogrDef.SIGNER_EPM_CID,
    SIGNATURE_ALGORITHM: 'ml-dsa-65',
    SIGNATURE: bytes(64, 23),
  });
  const ogrEpoch = T(O.OGRT, {
    RECORD_ID: 'ogr-rec-epoch-003',
    KIND: O.ogrRecordKind.GROUP_EPOCH,
    GROUP_ID: 'org.example.flight-dynamics.rpo',
    ORG_EPM_CID: ogrDef.ORG_EPM_CID,
    REVISION_SEQ: 5n,
    REVOKED: false,
    REVOKED_AT_MS: 0n,
    KEY_EPOCH: 7n,
    TREEKEM_NODES: [
      T(O.OGRTreeNodeT, { NODE_INDEX: 0, PUBLIC_KEY: bytes(64, 31), WRAPPED_EPOCH_KEY: bytes(48, 37), RECIPIENT_KEY_ID: 'leaf-0-alice' }),
      T(O.OGRTreeNodeT, { NODE_INDEX: 1, PUBLIC_KEY: bytes(64, 41), WRAPPED_EPOCH_KEY: bytes(48, 43), RECIPIENT_KEY_ID: 'node-1-parent' }),
    ],
    CREATED_AT_MS: 1797810002000n,
    EXPIRES_AT_MS: 1805586002000n,
    SIGNER_EPM_CID: ogrDef.SIGNER_EPM_CID,
    SIGNATURE_ALGORITHM: 'ml-dsa-65',
    SIGNATURE: bytes(64, 47),
  });

  const ogrBack = wire([['def', ogrDef], ['edge', ogrEdge], ['epoch', ogrEpoch], ['populated', populatedOf('OGR')]], { code: 'OGR' });
  const encodedOgr = ogrBack.epoch.js;

  // Wire round trips for all 11 extended standards (with explicit fixtures for new enum extremes such as PRR Never=6 & Ultimate=5, ACL STATUS_EXPLICIT=true, PIN ORG_CLUSTER=12).
  const customFixtures = {
    PRR: [
      ['ultimate', T(libOf.PRR.PRRT, { PEER_ID: '12D3KooWUltimatePeer', TRUST_LEVEL: libOf.PRR.peerRegistryTrustCategory.Ultimate })],
      ['never', T(libOf.PRR.PRRT, { PEER_ID: '12D3KooWNeverPeer', TRUST_LEVEL: libOf.PRR.peerRegistryTrustCategory.Never })],
    ],
    ACL: [
      ['explicit', T(libOf.ACL.ACLT, {
        GRANT_ID: 'grant-1', LISTING_ID: 'listing-1', BUYER_PEER_ID: '12D3KooWBuyer',
        STATUS: libOf.ACL.grantLifecycleStatus.Active, STATUS_EXPLICIT: true,
        PAYMENT_METHOD: libOf.ACL.paymentMethod.Fiat_ApplePay, PAYMENT_PROVIDER_ID: 'stripe',
        SIGNATURE_ALGORITHM: 'ml-dsa-65', REVISION_SEQ: 2n,
        INVITE_ID: 'inv-1', INVITE_NONCE: 'nonce-abc123', ORG_INVITE_SIGNATURE: bytes(64, 53),
        CLAIMANT_EPM_CID: 'bafkreiepmclaimant', CLAIMANT_SIGNATURE: bytes(64, 59),
        GROUP_ID: ogrDef.GROUP_ID, SEAT_LIMIT: 10,
      })],
    ],
    PIN: [
      ['org_cluster', T(libOf.PIN.PINT, {
        RULES: [
          T(libOf.PIN.PINRuleT, { CLASS: libOf.PIN.pinClass.PEER_EPM_CACHE, ENABLED: true, TTL_SECONDS: 86400n, MAX_BYTES: 104857600n }),
          T(libOf.PIN.PINRuleT, { CLASS: libOf.PIN.pinClass.ROOM_DAG, ENABLED: true, TTL_SECONDS: 604800n, MAX_BYTES: 524288000n }),
          T(libOf.PIN.PINRuleT, { CLASS: libOf.PIN.pinClass.ORG_CLUSTER, ENABLED: true, TTL_SECONDS: 0n, MAX_BYTES: 1073741824n }),
        ],
        UPDATED_AT: 1797810000000n,
        SIGNATURE_ALGORITHM: 'ml-dsa-65',
        SIGNATURE: bytes(64, 61),
      })],
    ],
  };

  for (const code of EXTENDED_CODES) {
    const msgs = [...(customFixtures[code] || []), ['populated', populatedOf(code)]];
    wire(msgs, { code });
  }

  // Controls: dropped field in C++ ($OGR) and Go ($ACL) must be caught.
  const cppDropRes = wire([['epoch', ogrEpoch]], { code: 'OGR', cppDrop: 'x.add_KEY_EPOCH(s->KEY_EPOCH());' });
  assert.notDeepStrictEqual(cppDropRes.epoch.cpp, cppDropRes.epoch.first, 'C++ dropped OGR.KEY_EPOCH caught');
  const goDropRes = wire([['explicit', customFixtures.ACL[0][1]]], { code: 'ACL', goDrop: 'ACLAddSTATUS_EXPLICIT(b, s.STATUS_EXPLICIT())' });
  assert.notDeepStrictEqual(goDropRes.explicit.go, goDropRes.explicit.first, 'Go dropped ACL.STATUS_EXPLICIT caught');

  // ---- c. $EPM Canonical Serialization (#3234 & #3356 rule 9).
  const E = libOf.EPM;
  const verifyEd25519 = (pre, pubHex, sigHex) => crypto.verify(
    null,
    pre,
    crypto.createPublicKey({ key: { kty: 'OKP', crv: 'Ed25519', x: Buffer.from(pubHex, 'hex').toString('base64url') }, format: 'jwk' }),
    Buffer.from(sigHex, 'hex'),
  );
  const vectorDir = path.join(root, 'scripts/e2e/fixtures/epm-organization');
  for (const vname of ['epm-1.0.12-signed.json', 'epm-1.0.13-organization-signed.json']) {
    const vec = JSON.parse(fs.readFileSync(path.join(vectorDir, vname), 'utf8'));
    const rec = decode(Buffer.from(vec.record_base64, 'base64'), 'EPM');
    const pre = preimage(rec, E);
    assert.equal(pre.toString('utf8'), vec.preimage, `${vname}: preimage unchanged under rule 9`);
    const pubHex = rec.KEYS.find((k) => k.KEY_TYPE === E.KeyType.Signing).PUBLIC_KEY;
    assert.ok(verifyEd25519(pre, pubHex, rec.SIGNATURE), `${vname}: signature still verifies under rule 9`);
  }

  // Sign a 1.0.14 hardened EPM and prove every rule-9 field is bound inside the preimage.
  const kp = crypto.generateKeyPairSync('ed25519');
  const pubHex = Buffer.from(kp.publicKey.export({ format: 'jwk' }).x, 'base64url').toString('hex');
  const hardenedEpm = T(E.EPMT, {
    DN: 'hardened-user',
    ENTITY_TYPE: E.EntityType.User,
    KEYS: [
      T(E.CryptoKeyT, { PUBLIC_KEY: hex(32, 71), KEY_TYPE: E.KeyType.Encryption, ALGORITHM: 'ed25519', KEY_ROLE: E.epmKeyRole.ENCRYPTION }),
      T(E.CryptoKeyT, { PUBLIC_KEY: pubHex, KEY_TYPE: E.KeyType.Signing, ALGORITHM: 'ed25519', KEY_ROLE: E.epmKeyRole.IDENTITY_SIGNING }),
    ],
    SIGNATURE_TIMESTAMP: 1797810000n,
    SIGNATURE_ALGORITHM: 'ed25519',
    DOMAIN_PROOFS: [
      T(E.DomainProofT, {
        PUBLIC_KEY: pubHex,
        SIGNATURE: hex(64, 73),
        SIGNED_PAYLOAD: hex(32, 79),
        ALGORITHM: 'ed25519',
        ENCODING: 'raw-ed25519',
        DOMAINS: ['node.example.org'],
      }),
    ],
    REVISION_SEQ: 4n,
    PREVIOUS_EPM_CID: 'bafkreipreviousepm0000000000000000000000000000000000000000',
    EXPIRES_AT_MS: 1829346000000n,
    REVOKED: true,
    TRANSPORT_BINDING_SIGNATURE: bytes(64, 83),
    PHOTO_CID: 'bafkreiphotocid00000000000000000000000000000000000000000000',
  });
  const hardenedPre = preimage(hardenedEpm, E);
  hardenedEpm.SIGNATURE = crypto.sign(null, hardenedPre, kp.privateKey).toString('hex');
  const hardenedBytes = encode(hardenedEpm, 'EPM');
  const hardenedDecoded = decode(hardenedBytes, 'EPM');
  assert.equal(preimage(hardenedDecoded, E).toString('utf8'), hardenedPre.toString('utf8'), '1.0.14 EPM preimage round-trips');
  assert.ok(verifyEd25519(preimage(hardenedDecoded, E), pubHex, hardenedDecoded.SIGNATURE), '1.0.14 EPM verifies');
  const projected14 = JSON.parse(hardenedPre.toString('utf8'));
  for (const field of ['SIGNATURE_ALGORITHM', 'DOMAIN_PROOFS', 'REVISION_SEQ', 'PREVIOUS_EPM_CID', 'EXPIRES_AT_MS', 'REVOKED', 'TRANSPORT_BINDING_SIGNATURE', 'PHOTO_CID']) {
    assert.ok(field in projected14, `rule 9 includes ${field} in JCS preimage`);
  }
  assert.equal(projected14.KEYS[1].KEY_ROLE, 'IDENTITY_SIGNING', 'rule 9 projects CryptoKey.KEY_ROLE by enum name');
  assert.equal(projected14.TRANSPORT_BINDING_SIGNATURE, Buffer.from(bytes(64, 83)).toString('hex'), 'rule 9 projects TRANSPORT_BINDING_SIGNATURE as lowercase hex');
  assert.deepEqual(projectDomainProof(hardenedDecoded.DOMAIN_PROOFS[0]).DOMAINS, ['node.example.org'], 'DOMAIN_PROOFS projects DOMAINS');

  const epmTampers = {
    SIGNATURE_ALGORITHM: (o) => { o.SIGNATURE_ALGORITHM = 'secp256k1'; },
    DOMAIN_PROOFS: (o) => { o.DOMAIN_PROOFS[0].DOMAINS = ['evil.example.net']; },
    'KEYS[].KEY_ROLE': (o) => { o.KEYS[1].KEY_ROLE = E.epmKeyRole.TRANSPORT_PEER_ID; },
    REVISION_SEQ: (o) => { o.REVISION_SEQ = 5n; },
    PREVIOUS_EPM_CID: (o) => { o.PREVIOUS_EPM_CID = 'bafkreiforgedprev'; },
    EXPIRES_AT_MS: (o) => { o.EXPIRES_AT_MS = 1999999999999n; },
    REVOKED: (o) => { o.REVOKED = false; },
    TRANSPORT_BINDING_SIGNATURE: (o) => { o.TRANSPORT_BINDING_SIGNATURE[0] ^= 0xff; },
    PHOTO_CID: (o) => { o.PHOTO_CID = 'bafkreiforgedphoto'; },
  };
  for (const [label, mutate] of Object.entries(epmTampers)) {
    const copy = decode(hardenedBytes, 'EPM');
    mutate(copy);
    const re = decode(encode(copy, 'EPM'), 'EPM');
    assert.equal(verifyEd25519(preimage(re, E), pubHex, re.SIGNATURE), false, `tampering ${label} breaks 1.0.14 EPM signature`);
  }

  // ---- d. flatc strict JSON <-> binary round trip on $OGR.
  const flatc = await FlatcRunner.init();
  const ogrSchemaInput = {
    entry: '/schema/OGR/main.fbs',
    files: { '/schema/OGR/main.fbs': fs.readFileSync(path.join(schemaRoot, 'OGR/main.fbs'), 'utf8') },
  };
  const sized = new Uint8Array(4 + encodedOgr.length);
  new DataView(sized.buffer).setUint32(0, encodedOgr.length, true);
  sized.set(encodedOgr, 4);
  const ogrJson = flatc.generateJSON(ogrSchemaInput, { path: '/OGR.bin', data: sized }, { strictJson: true });
  const knownOgr = new Set([...modelOf.OGR.tables.values()].flatMap((t) => t.fields.map((f) => f.name)));
  let jsonKeysChecked = 0;
  const walk = (v) => {
    if (Array.isArray(v)) return v.forEach(walk);
    if (v && typeof v === 'object') {
      for (const [k, x] of Object.entries(v)) {
        assert.ok(knownOgr.has(k) && k === k.toUpperCase(), `OGR JSON key ${k} matches IDL`);
        jsonKeysChecked += 1;
        walk(x);
      }
    }
  };
  walk(JSON.parse(ogrJson));
  const backOgr = flatc.generateBinary(ogrSchemaInput, ogrJson).subarray(4);
  assert.deepStrictEqual(plain(decode(backOgr, 'OGR')), plain(decode(encodedOgr, 'OGR')), 'OGR JSON -> binary round-trips');

  // ---- e. Cross-release compatibility: prior REC reads $OGR (351); prior JS reads all 11 extended standards.
  const OldREC = await import(pathToFileURL(path.join(prior, 'lib/js/REC/main.js')));
  const NewREC = libOf.REC;
  const rec = T(NewREC.RECT, {
    version: 'rev3-hardened-e2e',
    RECORDS: [T(NewREC.RecordT, {
      value_type: NewREC.RecordType.NONE,
      standard: 'OGR',
      EXTENDED_TYPE: NewREC.RecordTypeExtended.OGR,
      EXTENDED_VALUE: [...encodedOgr],
    })],
  });
  const wb = new fb.Builder(4096);
  NewREC.REC.finishRECBuffer(wb, rec.pack(wb));
  const viaOldRec = OldREC.REC.getRootAsREC(new fb.ByteBuffer(new Uint8Array(wb.asUint8Array()))).unpack();
  assert.deepEqual(viaOldRec.RECORDS.map((r) => [r.standard, r.EXTENDED_TYPE]), [['OGR', 351]], 'prior REC reads OGR=351');
  assert.equal(Buffer.compare(Buffer.from(viaOldRec.RECORDS[0].EXTENDED_VALUE), encodedOgr), 0, 'prior REC preserves OGR bytes');

  const assertOldSubsetEqual = (oldVal, newVal, label) => {
    if (Array.isArray(oldVal)) {
      assert.equal(oldVal.length, newVal.length, `${label}.length`);
      oldVal.forEach((v, i) => assertOldSubsetEqual(v, newVal[i], `${label}[${i}]`));
      return;
    }
    if (oldVal && typeof oldVal === 'object') {
      for (const k of Object.keys(oldVal)) assertOldSubsetEqual(oldVal[k], newVal[k], `${label}.${k}`);
      return;
    }
    assert.deepStrictEqual(oldVal, newVal, label);
  };
  for (const code of EXTENDED_CODES) {
    const OldMod = await import(pathToFileURL(path.join(prior, `lib/js/${code}/main.js`)));
    const pop = populatedOf(code);
    const buf = encode(pop, code);
    const oldRead = decode(buf, code, OldMod);
    const newRead = decode(buf, code);
    assertOldSubsetEqual(plain(oldRead), plain(newRead), `prior bindings read extended $${code} unchanged`);
  }

  // ---- f. fbjson defines $OGR and every appended field.
  for (const code of WIRE_CODES) {
    const fbjson = JSON.parse(fs.readFileSync(path.join(root, `lib/fbjson/${code}/main.fb.schema.json`), 'utf8'));
    assert.equal(fbjson['x-flatbuffer-root-type'], code, `${code}: fbjson root type`);
    if (code === 'OGR') {
      for (const [tname, t] of modelOf.OGR.tables) {
        for (const f of t.fields) assert.ok(fbjson.definitions?.[tname]?.properties?.[f.name], `fbjson OGR.${tname}.${f.name}`);
      }
    } else {
      for (const [tname, fields] of Object.entries(EXPECTED_APPENDED_FIELDS[code] || {})) {
        for (const f of fields) assert.ok(fbjson.definitions?.[tname]?.properties?.[f], `fbjson ${code}.${tname}.${f}`);
      }
      for (const tname of EXPECTED_NEW_TYPES[code]?.tables || []) {
        for (const f of modelOf[code].tables.get(tname).fields) {
          assert.ok(fbjson.definitions?.[tname]?.properties?.[f.name], `fbjson ${code}.${tname}.${f.name}`);
        }
      }
    }
  }

  console.log(
    `PASS: added $OGR(351) and strictly append-only extended ${EXTENDED_CODES.length} schemas; `
    + `${unchanged} standards byte-identical to ${PRIOR}; all ${WIRE_CODES.length} schemas byte-equal JS -> C++ -> Go -> JS; `
    + `C++/Go drop controls caught; 1.0.12 & 1.0.13 EPM vectors unchanged, 1.0.14 rule-9 preimage verified (${Object.keys(epmTampers).length} tamper checks); `
    + `${jsonKeysChecked} OGR strict JSON keys verified; prior $REC + all 11 extended backward-reads verified; fbjson complete.`,
  );
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
