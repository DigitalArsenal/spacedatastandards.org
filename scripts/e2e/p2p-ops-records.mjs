#!/usr/bin/env node
// E2E for the SDN Peer-to-Peer Operations schemas (DigitalArsenal/spacedatanetwork-stack#3319, Epic #3318, v1.360.0):
//   a. IDL against v1.359.0 (037b84b1): only $ADJ (346), $DVA (347), $OPS (348), $ORD (349), and $WRS (350) are added
//      in RecordTypeExtended (frozen 255-member union RecordType untouched); all 13 extended standards ($COT, $PRS, $SRM,
//      $SCN, $WKS, $RPC, $RFE, $WPN, $DMG, $ARM, $MSL, $EWR, $FCS) are strictly append-only; every other released standard
//      is byte-identical; UPPER_SNAKE_CASE, no reserved MIN/MAX, no libc macros, no = nan defaults on new standards;
//   b. JS -> C++ -> Go -> JS byte-exact wire round trips for realistic and fully-populated records across all 5 new
//      standards ($OPS, $ORD, $ADJ, $DVA, $WRS) plus extended $COT, $PRS, $SRM, $WPN, $DMG, $EWR, with dropped-field controls;
//   c. flatc strict JSON <-> binary round trip verifying every JSON key is an exact IDL field name;
//   d. v1.359.0 $REC bindings read a $REC carrying all 5 new wide records with bytes unchanged;
//   e. fbjson defines every new table and field.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { FlatcRunner } from 'flatc-wasm';
import { closure, cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const PRIOR = '037b84b1'; // v1.359.0
const NEW_CODES = ['ADJ', 'DVA', 'OPS', 'ORD', 'WRS'];
const EXTENDED_CODES = ['ARM', 'COT', 'DMG', 'EWR', 'FCS', 'MSL', 'PRS', 'RFE', 'RPC', 'SCN', 'SRM', 'WKS', 'WPN'];
const LATER = ['MSR', 'RFL', 'SIT', 'ION', 'CVG', 'PLN', 'CTE']; // appended to in 1.361.0 (stack #3304, #3282, #3305, #3331, #3317, #3326); their own E2Es check them
const CHANGED = [...EXTENDED_CODES, 'REC', ...LATER];
const WIRE_CODES = [...NEW_CODES, 'COT', 'PRS', 'SRM', 'WPN', 'DMG', 'EWR'];
const LIBC_MACROS = new Set(['DOMAIN', 'TIME_UTC', 'BYTE_ORDER', 'MIN', 'MAX', 'BIG_ENDIAN', 'LITTLE_ENDIAN']);
const camel = (s) => s.toLowerCase().replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-p2p-ops-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, {
  cwd,
  encoding: 'utf8',
  stdio: ['ignore', 'pipe', 'pipe'],
  maxBuffer: 256 * 1024 * 1024,
});
const CXX = process.env.CXX || 'c++';
const T = (C, o) => Object.assign(new C(), o);
const plain = (o) => JSON.parse(JSON.stringify(o, (k, v) => (typeof v === 'bigint' ? Number(v) : v)));
const bytes = (n, salt) => Array.from({ length: n }, (_, i) => (i * 31 + salt) & 0xff);
const hex = (n, salt) => Buffer.from(bytes(n, salt)).toString('hex');

const needs = (code, seen = new Set()) => {
  for (const m of fs.readFileSync(path.join(schemaRoot, code, 'main.fbs'), 'utf8').matchAll(/^include "\.\.\/(\w+)\/main\.fbs";$/gm)) {
    if (!seen.has(m[1])) { seen.add(m[1]); needs(m[1], seen); }
  }
  return [...seen];
};

try {
  // ---- a. IDL & ordinal guards against v1.359.0.
  run(process.execPath, [path.join(root, 'scripts/checkReservedEnumNames.mjs')], root);
  run(process.execPath, [path.join(root, 'scripts/checkRecordTypeOrdinals.mjs')], root);
  run(process.execPath, [path.join(root, 'scripts/check-epm-published-profile.mjs'), '--self'], root);

  const prior = path.join(tmp, 'prior');
  fs.mkdirSync(prior);
  run('sh', ['-c', `git -C "${root}" archive ${PRIOR} schema lib/js/REC lib/js/COT lib/js/PRS lib/js/SRM lib/js/WPN lib/js/DMG | tar -x -C "${prior}"`]);
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));

  const dirs = fs.readdirSync(schemaRoot).sort();
  const priorDirs = fs.readdirSync(path.join(prior, 'schema')).sort();
  assert.deepEqual(dirs, [...priorDirs, ...NEW_CODES].sort(), 'only ADJ, DVA, OPS, ORD, WRS added since v1.359.0');

  let unchanged = 0;
  for (const dir of dirs) {
    if (NEW_CODES.includes(dir) || CHANGED.includes(dir)) continue;
    assert.equal(
      fs.readFileSync(path.join(schemaRoot, dir, 'main.fbs'), 'utf8'),
      fs.readFileSync(path.join(prior, 'schema', dir, 'main.fbs'), 'utf8'),
      `$${dir} is byte-identical to v1.359.0`,
    );
    unchanged += 1;
  }

  const recNow = parseIdl(schemaRoot, 'REC');
  const recWas = parseIdl(path.join(prior, 'schema'), 'REC');
  const wide = (m) => m.enums.get('RecordTypeExtended').members.map((x) => `${x.name}=${x.value}`);
  assert.deepEqual(recNow.unions.get('RecordType').arms, recWas.unions.get('RecordType').arms, 'union RecordType frozen untouched');
  assert.deepEqual(wide(recNow).slice(0, wide(recWas).length), wide(recWas), 'released wide ordinals untouched');
  assert.deepEqual(
    wide(recNow).slice(wide(recWas).length),
    ['ADJ=346', 'DVA=347', 'OPS=348', 'ORD=349', 'WRS=350'],
    'exactly 5 wide ordinals appended in order',
  );
  const ordinalsDoc = JSON.parse(fs.readFileSync(path.join(schemaRoot, 'REC/RECORDTYPE_ORDINALS.json'), 'utf8'));
  for (const [code, ord] of [['ADJ', 346], ['DVA', 347], ['OPS', 348], ['ORD', 349], ['WRS', 350]]) {
    assert.equal(ordinalsDoc.extended_ordinals[code], ord, `ordinal contract records ${code}=${ord}`);
    assert.equal(ordinalsDoc.ordinals[code], undefined, `${code} must not enter frozen RecordType union`);
  }

  const modelOf = {};
  for (const code of [...NEW_CODES, ...EXTENDED_CODES]) {
    const raw = fs.readFileSync(path.join(schemaRoot, code, 'main.fbs'), 'utf8');
    assert.match(raw, new RegExp(`^root_type ${code};$`, 'm'), `${code} root_type`);
    assert.match(raw, new RegExp(`^file_identifier "\\$${code}";$`, 'm'), `${code} file_identifier`);
    const model = parseIdl(schemaRoot, code);
    modelOf[code] = model;
    if (NEW_CODES.includes(code)) {
      assert.match(raw, /^\/\/ Version: 0\.0\.\d+$/m, `${code} starts at 0.0.x`);
      assert.ok(!/=\s*[-+]?nan\b/i.test(raw), `${code}: no = nan defaults`);
      const incl = new Set(needs(code).flatMap((c) => [...parseIdl(schemaRoot, c).tables.keys()]));
      const own = [...model.tables.keys()].filter((n) => !incl.has(n));
      for (const name of own) {
        const seen = new Set();
        for (const f of model.tables.get(name).fields) {
          assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `${code}.${name}.${f.name}: UPPER_SNAKE_CASE`);
          assert.ok(!LIBC_MACROS.has(f.name), `${code}.${name}.${f.name}: no libc macro`);
          assert.ok(!seen.has(f.name), `${code}.${name}.${f.name}: unique`);
          seen.add(f.name);
        }
      }
      const fieldNames = new Set(own.flatMap((n) => model.tables.get(n).fields.map((f) => camel(f.name).toLowerCase())));
      for (const [ename, e] of model.enums) {
        if (!ename.startsWith(code.toLowerCase())) continue;
        assert.ok(['UNSPECIFIED', 'NONE'].includes(e.members[0].name) && e.members[0].value === 0, `${code}.${ename}: zero sentinel first`);
        e.members.forEach((m, i) => assert.equal(m.value, i, `${code}.${ename}.${m.name}: dense sequential`));
        assert.ok(!fieldNames.has(ename.toLowerCase()), `${code}.${ename}: cannot shadow a field`);
      }
    } else {
      const before = parseIdl(path.join(prior, 'schema'), code);
      for (const [ename, e] of before.enums) {
        const cur = model.enums.get(ename);
        assert.ok(cur, `${code}: enum ${ename} preserved`);
        assert.equal(cur.base, e.base, `${code}.${ename}: base type preserved`);
        assert.deepEqual(cur.members.slice(0, e.members.length), e.members, `${code}.${ename}: append-only`);
      }
      for (const [tname, t] of before.tables) {
        const cur = model.tables.get(tname);
        assert.ok(cur, `${code}: table ${tname} preserved`);
        assert.deepEqual(cur.fields.slice(0, t.fields.length), t.fields, `${code}.${tname}: append-only`);
      }
    }
  }

  // ---- b. JS -> C++ -> Go -> JS byte-exact wire round trips.
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const libOf = {};
  for (const code of [...WIRE_CODES, 'REC', 'ENC']) {
    libOf[code] = await import(pathToFileURL(path.join(root, `lib/js/${code}/main.js`)));
  }
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'C++ flatbuffers headers available');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsp2pops\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');

  let leg = 0;
  const encode = (o, code) => {
    const b = new fb.Builder(4096);
    libOf[code][code][`finish${code}Buffer`](b, o.pack(b));
    return Buffer.from(b.asUint8Array());
  };
  const decode = (buf, code) => libOf[code][code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(buf))).unpack();
  const wire = (messages, { code, cppDrop = null, goDrop = null }) => {
    const model = modelOf[code];
    const tag = `${code}${leg++}`;
    const dir = path.join(tmp, tag);
    fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, l) => path.join(dir, `${name}.${l}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(o, code));
    const copyTables = closure(model, code);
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
      `package main\nimport (\n "os"\n p "sdsp2pops/go${tag}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`,
    );
    run('go', ['run', '-mod=mod', `./run${tag}`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);
    const back = {};
    for (const [name, o] of messages) {
      const js = fs.readFileSync(file(name, 'js'));
      const first = decode(js, code);
      assert.deepStrictEqual(first, o, `${code}.${name}: JS changed a field`);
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

  // Realistic fixtures for all 5 new standards.
  const alicePub = hex(32, 11);
  const bobPub = hex(32, 22);
  const refPub = hex(32, 33);

  const opsFixture = T(libOf.OPS.OPST, {
    SESSION_ID: 'ops-2026-12-20-geo-wargame',
    ROOT_ROOM_ID: 'room-all-hands-1',
    SCENARIO_CID: 'bafkreihdwdcefgh4dqkjv67uzcmw7ojee6xedzdetojuzjevtenxquvyku',
    MODE: libOf.OPS.opsMode.PVP_REFEREE,
    FOG_MODE: libOf.OPS.opsFogMode.COMPARTMENTED_GSD,
    CLOCK_AUTHORITY_PUBKEY: refPub,
    TURN_DURATION_S: 600,
    LOOKAHEAD_S: 30,
    REVISION_SEQ: 1n,
    CREATED_AT: 1797770000000n,
    UPDATED_AT: 1797770005000n,
    RECORDING_ENABLED: true,
    CLOSED: false,
    NOTIONAL: true,
    SIGNER_PUBKEY: refPub,
    SIGNATURE_ALGORITHM: 'ml-dsa-65',
    TITLE: 'GEO RPO & EW Wargame',
    DESCRIPTION: 'Notional compartmented fog-of-war wargame.',
    REFEREE_PUBKEYS: [refPub],
    ADJUDICATION_MODULE_ID: 'com.digitalarsenal.analysis.sdn-wargame-referee',
    ADJUDICATION_WASM_SHA256: hex(32, 44),
    FACTIONS: [
      T(libOf.OPS.OPSFactionT, {
        FACTION_ID: 'blue',
        NAME: 'Blue Space Force',
        SIDE: libOf.OPS.opsFactionSide.BLUE,
        COMPARTMENT_ROOM_ID: 'room-blue-1',
        BELIEF_TOPIC: '/spacedatanetwork/ops/ops-1/belief/blue',
        MEMBERS: [T(libOf.OPS.OPSMemberRoleT, { MEMBER_PUBKEY: alicePub, ROLE: libOf.OPS.opsRole.COMMANDER, MIN_TRUST_TIER: 5 })],
      }),
      T(libOf.OPS.OPSFactionT, {
        FACTION_ID: 'red',
        NAME: 'Red Orbital Group',
        SIDE: libOf.OPS.opsFactionSide.RED,
        COMPARTMENT_ROOM_ID: 'room-red-1',
        BELIEF_TOPIC: '/spacedatanetwork/ops/ops-1/belief/red',
        MEMBERS: [T(libOf.OPS.OPSMemberRoleT, { MEMBER_PUBKEY: bobPub, ROLE: libOf.OPS.opsRole.OPERATOR, MIN_TRUST_TIER: 4 })],
      }),
    ],
    ENTITY_CONTROLS: [
      T(libOf.OPS.OPSEntityControlT, { ENTITY_ID: 'NORAD:25544', NORAD_CAT_ID: 25544, FACTION_ID: 'blue', CONTROLLER_PUBKEY: alicePub, ALLOWED_SCOPES: ['MANEUVER', 'SENSOR'] }),
    ],
    ROE_POLICY: T(libOf.OPS.OPSRoePolicyT, {
      ALLOW_KINETIC_DEBRIS: true,
      ALLOW_DIRECTED_ENERGY: true,
      ALLOW_RF_EW: true,
      ALLOW_CYBER_DISRUPTION: true,
      REQUIRE_COVARIANCE_GATE: true,
      MAX_TURN_DELTA_V_MPS: 50,
      TRAFFIC_PADDING_BYTES: 4096,
      REQUIRE_EXECUTION_RECEIPT: true,
    }),
    SIGNATURE: bytes(64, 55),
  });

  const ordFixture = T(libOf.ORD.ORDT, {
    ORDER_ID: `${alicePub.slice(0, 16)}:01JFX00000000000000000001`,
    SESSION_ID: 'ops-2026-12-20-geo-wargame',
    ROOM_ID: 'room-blue-1',
    FACTION_ID: 'blue',
    ISSUER_PUBKEY: alicePub,
    KIND: libOf.ORD.ordKind.TURN_REVEAL,
    PATCH_SCOPE: libOf.ORD.ordPatchScope.MANEUVER_PLAN,
    ENTITY_ID: 'NORAD:25544',
    TURN_SEQ: 4n,
    LAMPORT_CLOCK: 17n,
    EFFECTIVE_EPOCH_TAI_MS: 1797770600000n,
    CREATED_AT: 1797770010000n,
    KEY_EPOCH: 2n,
    REF_ORDER_ID: `${alicePub.slice(0, 16)}:01JFX00000000000000000000`,
    SIGNATURE_ALGORITHM: 'ml-dsa-65',
    PREV_ORDER_CIDS: ['bafkreiaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa'],
    COMMIT_HASH_SHA256: bytes(32, 66),
    PAYLOAD: T(libOf.ORD.ORDPayloadT, {
      TARGET_ENTITY_ID: 'NORAD:25544',
      PAYLOAD_STANDARD: 'MNV',
      PAYLOAD_BYTES: bytes(24, 77),
      REVEAL_NONCE: bytes(32, 88),
      RNG_SEED_SHARE: bytes(32, 99),
      NOTE: 'Prograde phasing burn',
    }),
    SIGNATURE: bytes(64, 101),
  });

  const adjFixture = T(libOf.ADJ.ADJT, {
    ADJUDICATION_ID: 'adj-ops-1-turn-4',
    SESSION_ID: 'ops-2026-12-20-geo-wargame',
    TURN_SEQ: 4n,
    EPOCH_START_TAI_MS: 1797770000000n,
    EPOCH_END_TAI_MS: 1797770600000n,
    ADJUDICATED_AT: 1797770601000n,
    ENGINE_MODULE_ID: 'com.digitalarsenal.analysis.sdn-wargame-referee',
    ENGINE_WASM_SHA256: hex(32, 44),
    EXECUTION_RECEIPT_CID: 'bafkreixrc0000000000000000000000000000000000000000000000000',
    TRUTH_STATE_CID: 'bafkreitruth0000000000000000000000000000000000000000000000',
    NOTIONAL: true,
    COMBINED_RNG_SEED: bytes(32, 111),
    STATE_HASH_SHA256: bytes(32, 112),
    INPUT_ORDER_CIDS: ['bafkreiord1', 'bafkreiord2'],
    ENGAGEMENTS: [
      T(libOf.ADJ.ADJEngagementT, {
        EVENT_ID: 'eng-4-1',
        TRIGGER_ORDER_ID: ordFixture.ORDER_ID,
        ATTACKER_ENTITY_ID: 'red-jammer-1',
        TARGET_ENTITY_ID: 'NORAD:25544',
        ATTACKER_FACTION_ID: 'red',
        TARGET_FACTION_ID: 'blue',
        PHENOMENOLOGY: libOf.ADJ.adjPhenomenology.RF_JAMMING,
        OUTCOME: libOf.ADJ.adjOutcome.DEGRADED,
        EVENT_EPOCH_TAI_MS: 1797770300000n,
        MISS_DISTANCE_M: -1,
        PK_BPS: -1,
        RNG_ROLL_BPS: -1,
        JS_RATIO_DB: 14.5,
        HAS_JS_DB: true,
        DEW_IRRADIANCE_WM2: 0,
        HAS_DEW_METRIC: false,
        RF_LINK_RFL_CID: 'bafkreirfl1',
        SUMMARY: 'Uplink J/S 14.5 dB triggered GSD DISABLE_UPLINK',
      }),
    ],
    FACTION_BELIEFS: [
      T(libOf.ADJ.ADJFactionBeliefT, {
        FACTION_ID: 'blue',
        COMPARTMENT_ROOM_ID: 'room-blue-1',
        BELIEF_REC_CID: 'bafkreibluebelief4',
        PLAINTEXT_BELIEF_SHA256: hex(32, 120),
      }),
    ],
    ATTESTATIONS: [
      T(libOf.ADJ.ADJAttestationT, {
        SIGNER_PUBKEY: refPub,
        SIGNATURE_ALGORITHM: 'ml-dsa-65',
        SIGNATURE: bytes(64, 125),
      }),
    ],
  });

  const dvaFixture = T(libOf.DVA.DVAT, {
    DELEGATION_ID: 'dva-iphone-17-pro-1',
    ROOT_PUBKEY: alicePub,
    ROOT_EPM_CID: 'bafkreiepmalice',
    DEVICE_ID: 'dev-se-001',
    DEVICE_LABEL: 'iPhone Field Ops',
    PLATFORM: libOf.DVA.dvaPlatform.APPLE_SECURE_ENCLAVE,
    ATTESTATION_FORMAT: libOf.DVA.dvaAttestationFormat.APPLE_APP_ATTEST_CBOR,
    SIGNING_ALGORITHM: 'ml-dsa-65',
    ENCRYPTION_ALGORITHM: 'x25519-ml-kem-768',
    ROOT_SIGNATURE_ALGORITHM: 'ml-dsa-65',
    MAX_TRUST_TIER: 5,
    NOT_BEFORE_MS: 1797770000000n,
    NOT_AFTER_MS: 1805546000000n,
    REVISION_SEQ: 1,
    REVOKED: false,
    REVOKED_AT_MS: 0n,
    DELEGATED_SIGNING_PUBKEY: bytes(64, 130),
    DELEGATED_ENCRYPTION_PUBKEY: bytes(64, 131),
    HARDWARE_P256_PUBKEY: bytes(65, 132),
    ATTESTATION_BLOB: bytes(128, 133),
    ATTESTATION_NONCE: bytes(32, 134),
    ALLOWED_SCOPES: [libOf.DVA.dvaScope.CHAT_AND_PRESENCE, libOf.DVA.dvaScope.LIVE_COT_POSITION, libOf.DVA.dvaScope.CONSOLE_LOGIN_APPROVE],
    ROOT_SIGNATURE: bytes(64, 135),
    DEVICE_COUNTERSIGNATURE: bytes(64, 136),
  });

  const wrsFixture = T(libOf.WRS.WRST, {
    SIGNAL_ID: 'wrs-sig-1',
    ROOM_ID: 'room-blue-1',
    FROM_PUBKEY: alicePub,
    TO_PUBKEY: bobPub,
    KIND: libOf.WRS.wrsKind.PTT_GRANT,
    KEY_EPOCH: 2n,
    TIMESTAMP_MS: 1797770020000n,
    TTL_MS: 10000,
    SIGNATURE_ALGORITHM: 'ml-dsa-65',
    PAYLOAD: T(libOf.WRS.WRSPayloadT, {
      SDP_MLINE_INDEX: -1,
      VOICE_NET_ID: 'blue-flight-loop',
      PTT_SEQ: 9n,
      PTT_LEASE_MS: 15000,
      SFRAME_E2EE: true,
    }),
    SIGNATURE: bytes(64, 140),
  });

  const fixtureByCode = {
    OPS: opsFixture,
    ORD: ordFixture,
    ADJ: adjFixture,
    DVA: dvaFixture,
    WRS: wrsFixture,
  };

  const encodedNew = {};
  for (const code of WIRE_CODES) {
    const msgs = [['populated', populatedOf(code)]];
    if (fixtureByCode[code]) msgs.unshift(['fixture', fixtureByCode[code]]);
    const res = wire(msgs, { code });
    if (fixtureByCode[code]) encodedNew[code] = res.fixture.js;
  }

  // Controls: dropped field in C++ and Go must be caught.
  const cppDropRes = wire([['fixture', adjFixture]], { code: 'ADJ', cppDrop: 'x.add_JS_RATIO_DB(s->JS_RATIO_DB());' });
  assert.notDeepStrictEqual(cppDropRes.fixture.cpp, cppDropRes.fixture.first, 'C++ dropped field caught');
  const goDropRes = wire([['fixture', dvaFixture]], { code: 'DVA', goDrop: 'DVAAddDEVICE_LABEL(b, v_DEVICE_LABEL)' });
  assert.notDeepStrictEqual(goDropRes.fixture.go, goDropRes.fixture.first, 'Go dropped field caught');

  // Backward-read checks: v1.359.0 JS bindings read extended COT/PRS/SRM/WPN/DMG without breaking old fields (recursing into extended nested tables).
  const assertOldSubsetEqual = (oldVal, newVal, label) => {
    if (Array.isArray(oldVal)) {
      assert.equal(oldVal.length, newVal.length, `${label}.length`);
      oldVal.forEach((v, i) => assertOldSubsetEqual(v, newVal[i], `${label}[${i}]`));
      return;
    }
    if (oldVal && typeof oldVal === 'object') {
      for (const k of Object.keys(oldVal)) {
        assertOldSubsetEqual(oldVal[k], newVal[k], `${label}.${k}`);
      }
      return;
    }
    assert.deepStrictEqual(oldVal, newVal, label);
  };
  for (const code of ['COT', 'PRS', 'SRM', 'WPN', 'DMG']) {
    const OldMod = await import(pathToFileURL(path.join(prior, `lib/js/${code}/main.js`)));
    const pop = populatedOf(code);
    const buf = encode(pop, code);
    const oldRead = OldMod[code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(buf))).unpack();
    const newRead = decode(buf, code);
    assertOldSubsetEqual(plain(oldRead), plain(newRead), `v1.359.0 reads $${code} unchanged`);
  }

  // ---- c. flatc strict JSON <-> binary round trip on all 5 new standards.
  const flatc = await FlatcRunner.init();
  let jsonKeysChecked = 0;
  for (const code of NEW_CODES) {
    const files = {};
    for (const c of [code, ...needs(code)]) {
      files[`/schema/${c}/main.fbs`] = fs.readFileSync(path.join(schemaRoot, c, 'main.fbs'), 'utf8');
    }
    const schemaInput = { entry: `/schema/${code}/main.fbs`, files };
    const raw = encodedNew[code];
    const sized = new Uint8Array(4 + raw.length);
    new DataView(sized.buffer).setUint32(0, raw.length, true);
    sized.set(raw, 4);
    const out = flatc.generateJSON(schemaInput, { path: `/${code}.bin`, data: sized }, { strictJson: true });
    const known = new Set([...modelOf[code].tables.values()].flatMap((t) => t.fields.map((f) => f.name)));
    const walk = (v) => {
      if (Array.isArray(v)) return v.forEach(walk);
      if (v && typeof v === 'object') {
        for (const [k, x] of Object.entries(v)) {
          assert.ok(known.has(k) && k === k.toUpperCase(), `${code}: JSON key ${k} matches IDL`);
          jsonKeysChecked += 1;
          walk(x);
        }
      }
    };
    walk(JSON.parse(out));
    const backBytes = flatc.generateBinary(schemaInput, out).subarray(4);
    assert.deepStrictEqual(plain(decode(backBytes, code)), plain(decode(raw, code)), `${code}: JSON -> binary round-trips`);
  }

  // ---- d. v1.359.0 $REC bindings carry all 5 new wide records unchanged.
  const OldREC = await import(pathToFileURL(path.join(prior, 'lib/js/REC/main.js')));
  const NewREC = libOf.REC;
  const rec = T(NewREC.RECT, {
    version: 'p2p-ops-e2e',
    RECORDS: NEW_CODES.map((code) => T(NewREC.RecordT, {
      value_type: NewREC.RecordType.NONE,
      standard: code,
      EXTENDED_TYPE: NewREC.RecordTypeExtended[code],
      EXTENDED_VALUE: [...encodedNew[code]],
    })),
  });
  const wb = new fb.Builder(4096);
  NewREC.REC.finishRECBuffer(wb, rec.pack(wb));
  const viaOld = OldREC.REC.getRootAsREC(new fb.ByteBuffer(new Uint8Array(wb.asUint8Array()))).unpack();
  assert.deepStrictEqual(
    viaOld.RECORDS.map((r) => [r.standard, r.EXTENDED_TYPE]),
    [['ADJ', 346], ['DVA', 347], ['OPS', 348], ['ORD', 349], ['WRS', 350]],
    'v1.359.0 $REC reads every new wide ordinal',
  );
  NEW_CODES.forEach((code, i) => {
    assert.equal(Buffer.compare(Buffer.from(viaOld.RECORDS[i].EXTENDED_VALUE), encodedNew[code]), 0, `v1.359.0 preserves $${code} bytes`);
  });

  // ---- e. fbjson defines every new table and field.
  for (const code of NEW_CODES) {
    const fbjson = JSON.parse(fs.readFileSync(path.join(root, `lib/fbjson/${code}/main.fb.schema.json`), 'utf8'));
    assert.equal(fbjson['x-flatbuffer-root-type'], code, `${code}: fbjson root type`);
    const incl = new Set(needs(code).flatMap((c) => [...parseIdl(schemaRoot, c).tables.keys()]));
    for (const [tname, t] of modelOf[code].tables) {
      if (incl.has(tname)) continue;
      for (const f of t.fields) {
        assert.ok(fbjson.definitions?.[tname]?.properties?.[f.name], `fbjson ${code}.${tname} defines ${f.name}`);
      }
    }
  }

  console.log(
    `PASS: added $ADJ(346), $DVA(347), $OPS(348), $ORD(349), $WRS(350) and append-only extended ${EXTENDED_CODES.length} schemas; `
    + `${unchanged} standards byte-identical to v1.359.0; ${WIRE_CODES.length} schemas byte-equal JS -> C++ -> Go -> JS; `
    + `C++/Go drop controls caught; ${jsonKeysChecked} strict JSON keys verified; v1.359.0 $REC + extended backward-read verified; fbjson complete.`,
  );
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
