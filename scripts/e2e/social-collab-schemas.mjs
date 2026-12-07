#!/usr/bin/env node
// One E2E for the SDN social chat & collaborative scenario schemas (stack #1770, #930, v1.322.0):
//   a. IDL & ordinal rules: checkReservedEnumNames, checkRecordTypeOrdinals,
//      check-epm-published-profile; $CHT (309), $FLW (310), $PRS (311), $SRM (312)
//      hold wide ordinals in RecordTypeExtended (never entering the frozen 255-member
//      RecordType union); no = nan defaults on new standards, no reserved MIN/MAX,
//      no libc macro collisions, no enum/field shadows, UPPER_SNAKE_CASE fields;
//      $SCN and $VST preserve every v1.321.0 field and append new fields strictly last;
//      fbjson root types match.
//   b. JS -> C++ -> Go -> JS byte-exact wire round trip of every reachable table
//      (populated) and stated realistic messages for $SRM (public, private PQC E2EE
//      with KEY_COMMITMENT + ENCRYPTED_METADATA + PREV_KEY_CIPHERTEXT, immutable DM),
//      $CHT (public revision/mention/annotation + E2EE ciphertext), $FLW (follow +
//      tombstone), $PRS (lunar presenter state + E2EE presence), $VST (Earth default
//      399 and Moon 301), and $SCN (collaborative revision lineage).
//   c. flatc strict JSON <-> binary round trip with IDL-exact UPPER_SNAKE_CASE keys.
//   d. $REC wide-record dispatch carrying $CHT, $FLW, $PRS, $SRM alongside $SCN.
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
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-social-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, {
  cwd,
  encoding: 'utf8',
  stdio: ['ignore', 'pipe', 'pipe'],
  maxBuffer: 256 * 1024 * 1024,
});
const CXX = process.env.CXX || 'c++';
const camel = (s) => s.toLowerCase().replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
const LIBC_MACROS = new Set(['DOMAIN', 'TIME_UTC', 'BYTE_ORDER', 'MIN', 'MAX', 'BIG_ENDIAN', 'LITTLE_ENDIAN']);
const NEW_CODES = ['CHT', 'FLW', 'PRS', 'SRM'];
const EXTENDED_CODES = ['SCN', 'VST'];
const ALL_CODES = [...NEW_CODES, ...EXTENDED_CODES];
const BASELINE = 'v1.321.0';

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
const bytes = (n, salt) => Array.from({ length: n }, (_, i) => (i * 37 + salt) & 0xff);
const hex = (n, salt) => Buffer.from(bytes(n, salt)).toString('hex');

try {
  // ---- a. IDL, ordinal, and baseline append-only rules.
  run(process.execPath, [path.join(root, 'scripts/checkReservedEnumNames.mjs')], root);
  run(process.execPath, [path.join(root, 'scripts/checkRecordTypeOrdinals.mjs')], root);
  run(process.execPath, [path.join(root, 'scripts/check-epm-published-profile.mjs'), '--self'], root);

  const ordinalsDoc = JSON.parse(fs.readFileSync(path.join(schemaRoot, 'REC/RECORDTYPE_ORDINALS.json'), 'utf8'));
  const expectedOrdinals = { CHT: 309, FLW: 310, PRS: 311, SRM: 312 };
  for (const [code, expected] of Object.entries(expectedOrdinals)) {
    assert.equal(ordinalsDoc.extended_ordinals[code], expected, `${code} holds wide ordinal ${expected}`);
    assert.equal(ordinalsDoc.ordinals[code], undefined, `${code} must not enter the frozen union RecordType`);
  }

  const models = {};
  for (const code of ALL_CODES) {
    const rawIdl = fs.readFileSync(path.join(schemaRoot, code, 'main.fbs'), 'utf8');
    assert.match(rawIdl, new RegExp(`file_identifier "\\$${code}";`));
    assert.match(rawIdl, new RegExp(`root_type ${code};`));
    if (NEW_CODES.includes(code)) {
      assert.ok(!/=\s*[-+]?nan\b/i.test(rawIdl), `${code}: no = nan default`);
    }
    const model = parseIdl(schemaRoot, code);
    models[code] = model;
    assert.equal(model.root, code);
    assert.equal(model.unsupported.size, 0, `${code}: no unsupported struct fields`);
    for (const [enumName, e] of model.enums) {
      assert.ok(
        !e.members.some((m) => /^(MIN|MAX)$/i.test(m.name)),
        `${code}.${enumName}: no reserved MIN/MAX member`,
      );
    }
    for (const [tableName, t] of model.tables) {
      for (const f of t.fields) {
        assert.ok(!LIBC_MACROS.has(f.name), `${code}.${tableName}.${f.name}: no libc macro collision`);
        // Enforce UPPER_SNAKE_CASE and enum-shadow rules on tables declared by this standard
        // (transitive legacy includes like $RFM CelestialFrameWrapper.frame or $ENC predate these checks).
        if (tableName.startsWith(code)) {
          assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `${code}.${tableName}.${f.name}: UPPER_SNAKE_CASE`);
          if (model.enums.has(f.elem)) {
            assert.notEqual(camel(f.name).toLowerCase(), f.elem.toLowerCase(), `${code}.${tableName}.${f.name}: enum shadow`);
          }
        }
      }
    }
    const fbjson = JSON.parse(fs.readFileSync(path.join(root, `lib/fbjson/${code}/main.fb.schema.json`), 'utf8'));
    assert.equal(fbjson['x-flatbuffer-root-type'], code);
  }

  // Exact tail checks for additive $SCN and $VST extensions.
  const scnFields = models.SCN.tables.get('SCN').fields.map((f) => f.name);
  assert.deepEqual(
    scnFields.slice(-8),
    ['SCENE_SETTINGS', 'PARENT_CID', 'ROOM_ID', 'TITLE', 'DESCRIPTION', 'REVISION_NOTE', 'REVISION_SEQ', 'CREATED_AT'],
    '$SCN new collaboration fields appended strictly last',
  );
  const vstFields = models.VST.tables.get('VST').fields.map((f) => f.name);
  assert.deepEqual(
    vstFields.slice(-2),
    ['FOCUSED_REFERENCE_INDEX', 'CENTER_BODY_NAIF_ID'],
    '$VST CENTER_BODY_NAIF_ID appended strictly last',
  );

  // Full baseline diff against v1.321.0 tag when present.
  let baselineChecked = false;
  try {
    run('git', ['rev-parse', '--verify', `${BASELINE}^{commit}`], root);
    baselineChecked = true;
  } catch { /* fallback if checkout lacks tags */ }
  if (baselineChecked) {
    const oldDir = path.join(tmp, 'baseline');
    for (const dir of fs.readdirSync(schemaRoot)) {
      if (!fs.existsSync(path.join(schemaRoot, dir, 'main.fbs'))) continue;
      fs.mkdirSync(path.join(oldDir, dir), { recursive: true });
      try {
        fs.writeFileSync(path.join(oldDir, dir, 'main.fbs'), run('git', ['show', `${BASELINE}:schema/${dir}/main.fbs`], root));
      } catch { /* new standard not in baseline */ }
    }
    for (const code of EXTENDED_CODES) {
      const before = parseIdl(oldDir, code);
      const now = models[code];
      for (const [name, e] of before.enums) {
        const cur = now.enums.get(name);
        assert.ok(cur, `${code}: enum ${name} kept`);
        assert.equal(cur.base, e.base, `${code}.${name}: base type kept`);
        assert.deepEqual(cur.members.slice(0, e.members.length), e.members, `${code}.${name}: append-only`);
      }
      for (const [name, t] of before.tables) {
        const cur = now.tables.get(name);
        assert.ok(cur, `${code}: table ${name} kept`);
        assert.deepEqual(cur.fields.slice(0, t.fields.length), t.fields, `${code}.${name}: fields append-only`);
      }
    }
  }

  // ---- b. JS -> C++ -> Go -> JS wire round trip.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const M = {};
  for (const code of [...ALL_CODES, 'REC', 'ENC', 'KMF', 'GJN']) {
    M[code] = await import(pathToFileURL(path.join(root, `lib/js/${code}/main.js`)));
  }
  const T = (cls, v) => Object.assign(new cls(), v);
  const { SRM, CHT, FLW, PRS, SCN, VST, REC, ENC, KMF, GJN } = M;

  const encode = (code, o) => {
    const b = new fb.Builder(4096);
    M[code][code][`finish${code}Buffer`](b, o.pack(b));
    return Buffer.from(b.asUint8Array());
  };
  const decodeBytes = (code, u8) => M[code][code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(u8))).unpack();
  const decode = (code, f) => decodeBytes(code, fs.readFileSync(f));

  // Verify default field semantics.
  {
    const defSrm = new SRM.SRMT();
    assert.equal(defSrm.VISIBILITY, SRM.srmVisibility.PUBLIC);
    assert.equal(defSrm.KEY_EPOCH, 1n);
    assert.equal(defSrm.DELETED, false);
    assert.equal(defSrm.SHARE_HISTORY_ON_JOIN, false);
    assert.equal(new SRM.SRMMemberT().ROLE, SRM.srmMemberRole.COLLABORATOR);
    assert.equal(new CHT.CHTT().KIND, CHT.chtMessageKind.TEXT);
    assert.equal(new CHT.CHTAnnotationAnchorT().CENTER_BODY_NAIF_ID, 399);
    assert.equal(new FLW.FLWT().RELATION, FLW.flwRelation.FOLLOW);
    assert.equal(new PRS.PRSPayloadT().CENTER_BODY_NAIF_ID, 399);
    assert.equal(new PRS.PRSPayloadT().HAS_SIM_SPEED, false);
    assert.equal(new PRS.PRST().TTL_MS, 15000);
    assert.equal(new VST.VSTT().CENTER_BODY_NAIF_ID, 399);
  }

  const alicePub = hex(32, 1);
  const bobPub = hex(32, 2);
  const alicePrefix = alicePub.slice(0, 16);
  const bobPrefix = bobPub.slice(0, 16);

  const encHybridWrap = T(ENC.ENCT, {
    VERSION: 1,
    KEY_EXCHANGE: ENC.KeyExchange.X25519_MLKEM768,
    SYMMETRIC: ENC.SymmetricAlgo.AES_256_CTR,
    KEY_DERIVATION: ENC.KDF.HKDF_SHA256,
    EPHEMERAL_PUBLIC_KEY: bytes(32, 10),
    NONCE_START: bytes(12, 11),
    RECIPIENT_KEY_ID: bytes(16, 12),
    CONTEXT: `space-data-network/channel/room-pqc-1/e2/${hex(32, 13)}/${bobPub}`,
    TIMESTAMP: 1796640000000n,
    KEM_CIPHERTEXT: bytes(1088, 14),
  });
  const kmfWrap = T(KMF.KMFT, {
    KEY_ID: 'room-pqc-1-e2',
    ROLE: KMF.keyMaterialRole.PublicationContent,
    ALGORITHM: KMF.keyMaterialAlgorithm.Aes256Gcm,
    ENCODING: KMF.keyMaterialEncoding.RawBytes,
    KEY_BYTES: bytes(32, 15),
    VERSION: 2,
  });
  const encGcmHeader = T(ENC.ENCT, {
    VERSION: 1,
    KEY_EXCHANGE: ENC.KeyExchange.X25519,
    SYMMETRIC: ENC.SymmetricAlgo.AES_256_GCM,
    KEY_DERIVATION: ENC.KDF.HKDF_SHA256,
    EPHEMERAL_PUBLIC_KEY: bytes(32, 20),
    NONCE_START: bytes(12, 21),
    RECIPIENT_KEY_ID: [0, 0, 0, 0, 0, 0, 0, 2],
    CONTEXT: 'space-data-network/channel/room-pqc-1/v1',
    TIMESTAMP: 1796640100000n,
    AUTH_TAG: bytes(16, 22),
  });

  const lunarView = T(VST.VSTT, {
    CAMERA: T(VST.VSTCameraOptionsT, {
      CAMERA_FRAME_MODE: VST.viewerCameraFrameMode.RADIAL_INTRACK,
      SATELLITE_ALIGNMENT: VST.viewerSatelliteAlignmentMode.ORBITAL,
      DISTANCE_FROM_TARGET: 1250.5,
      ROTATION: T(VST.VSTCameraRotationT, {
        QUATERNION_X: 0, QUATERNION_Y: 0, QUATERNION_Z: 0, QUATERNION_W: 1, USES_QUATERNION: true,
      }),
    }),
    DISPLAY_SETTINGS: T(VST.VSTDisplaySettingsT, {
      MAP_MODE: VST.viewerMapMode.GEOGRAPHICAL_DAY_NIGHT,
      USE_STARFIELD: true,
    }),
    FOCUSED_REFERENCE_ID: 'sat-25544',
    FOCUSED_REFERENCE_INDEX: 0,
    CENTER_BODY_NAIF_ID: 301,
  });

  const stated = {
    SRM: [
      ['public-room', T(SRM.SRMT, {
        ROOM_ID: 'room-conjunction-watch',
        TITLE: 'LEO Conjunction Watch',
        VISIBILITY: SRM.srmVisibility.PUBLIC,
        SCENARIO_ID: 'scn-iss-conj-1',
        HEAD_SCENARIO_CID: 'bafkreiscnrev1',
        CREATOR_PUBKEY: alicePub,
        KEY_EPOCH: 1n,
        CREATED_AT: 1796640000000n,
        UPDATED_AT: 1796640005000n,
        DELETED: false,
        SHARE_HISTORY_ON_JOIN: false,
        SIGNATURE_ALGORITHM: 'ed25519',
        DESCRIPTION: 'Open collaboration room for active ISS conjunction screening.',
        TAGS: ['conjunction', 'leo', 'iss'],
        RECOMMENDED_SOURCES: ['celestrak:OMM', 'sdn:SIT'],
        MEMBERS: [
          T(SRM.SRMMemberT, { MEMBER_ID: alicePub, EPM_CID: 'bafkreialice', ROLE: SRM.srmMemberRole.OWNER, JOINED_AT: 1796640000000n }),
          T(SRM.SRMMemberT, { MEMBER_ID: bobPub, EPM_CID: 'bafkreibob', ROLE: SRM.srmMemberRole.COLLABORATOR, JOINED_AT: 1796640005000n }),
        ],
        SIGNER_PUBKEY: alicePub,
        SIGNATURE: bytes(64, 30),
      })],
      ['private-e2ee-pqc', T(SRM.SRMT, {
        ROOM_ID: 'room-pqc-1',
        PREV_MANIFEST_CID: 'bafkreisrmgenesis1',
        VISIBILITY: SRM.srmVisibility.PRIVATE_E2EE,
        SCENARIO_ID: 'scn-rpo-classified',
        HEAD_SCENARIO_CID: 'bafkreiscnenc2',
        CREATOR_PUBKEY: alicePub,
        KEY_EPOCH: 2n,
        CREATED_AT: 1796640000000n,
        UPDATED_AT: 1796640050000n,
        DELETED: false,
        SHARE_HISTORY_ON_JOIN: true,
        SIGNATURE_ALGORITHM: 'ml-dsa-65',
        KEY_COMMITMENT: bytes(32, 13),
        ENCRYPTED_METADATA_ENC: encGcmHeader,
        ENCRYPTED_METADATA: bytes(96, 31),
        PREV_KEY_ENC: encGcmHeader,
        PREV_KEY_CIPHERTEXT: bytes(48, 32),
        MEMBERS: [
          T(SRM.SRMMemberT, {
            MEMBER_ID: bobPub,
            EPM_CID: 'bafkreibob',
            ROLE: SRM.srmMemberRole.COLLABORATOR,
            ENCRYPTION_PUBKEY: bytes(1216, 33),
            ENCRYPTION_ALGORITHM: 'x25519-ml-kem-768',
            KEY_WRAP_ENC: [...encode('ENC', encHybridWrap)],
            KEY_WRAP_KMF: [...encode('KMF', kmfWrap)],
            JOINED_AT: 1796640050000n,
            REMOVED: false,
          }),
        ],
        SIGNER_PUBKEY: alicePub,
        SIGNATURE: bytes(3309, 34),
      })],
      ['direct-message', T(SRM.SRMT, {
        ROOM_ID: `dm:${hex(16, 35)}`,
        VISIBILITY: SRM.srmVisibility.DIRECT_MESSAGE,
        CREATOR_PUBKEY: alicePub,
        KEY_EPOCH: 1n,
        CREATED_AT: 1796640000000n,
        UPDATED_AT: 1796640000000n,
        KEY_COMMITMENT: bytes(32, 36),
        MEMBERS: [
          T(SRM.SRMMemberT, { MEMBER_ID: alicePub, ROLE: SRM.srmMemberRole.COLLABORATOR, JOINED_AT: 1796640000000n }),
          T(SRM.SRMMemberT, { MEMBER_ID: bobPub, ROLE: SRM.srmMemberRole.COLLABORATOR, JOINED_AT: 1796640000000n }),
        ],
        SIGNER_PUBKEY: alicePub,
        SIGNATURE: bytes(64, 37),
      })],
    ],
    CHT: [
      ['public-revision-mention', T(CHT.CHTT, {
        MESSAGE_ID: `${alicePrefix}:01JF9X00000000000000000001`,
        ROOM_ID: 'room-conjunction-watch',
        AUTHOR_PUBKEY: alicePub,
        AUTHOR_EPM_CID: 'bafkreialice',
        KIND: CHT.chtMessageKind.SCENARIO_REVISION,
        KEY_EPOCH: 0n,
        LAMPORT_CLOCK: 42n,
        CREATED_AT: 1796640100000n,
        SIGNATURE_ALGORITHM: 'ed25519',
        PREV_MESSAGE_CIDS: ['bafkreichthead1', 'bafkreichthead2'],
        BODY: T(CHT.CHTBodyT, {
          TEXT: 'Pushed rev #2: check @ISS TCA at @2026-12-07T14:30:00Z',
          MENTIONS: [
            T(CHT.CHTMentionT, {
              KIND: CHT.chtMentionKind.CATALOG_OBJECT,
              LABEL: '@ISS',
              TARGET_ID: '25544',
              NORAD_CAT_ID: 25544,
              EPOCH_UTC: '2026-12-07T14:30:00Z',
            }),
            T(CHT.CHTMentionT, {
              KIND: CHT.chtMentionKind.EPOCH,
              LABEL: '@2026-12-07T14:30:00Z',
              TARGET_ID: '2026-12-07T14:30:00Z',
              EPOCH_UTC: '2026-12-07T14:30:00Z',
            }),
          ],
          REVISION: T(CHT.CHTRevisionSummaryT, {
            SCENARIO_CID: 'bafkreiscnrev2',
            PARENT_CID: 'bafkreiscnrev1',
            SCENARIO_ID: 'scn-iss-conj-1',
            REVISION_SEQ: 2,
            ENCRYPTED_WITH_ROOM_KEY: false,
            OBJECTS_ADDED: 2,
            OBJECTS_REMOVED: 0,
            GROUPS_CHANGED: 1,
            MANEUVERS_CHANGED: 1,
            SENSORS_CHANGED: 0,
            VIEW_OR_CLOCK_CHANGED: true,
          }),
          ANNOTATION: T(CHT.CHTAnnotationAnchorT, {
            NORAD_CAT_ID: 25544,
            REFERENCE_ID: 'sat-25544',
            POSITION: T(GJN.GJNPositionT, { LONGITUDE: -80.604, LATITUDE: 28.608, ALTITUDE: 420000, HAS_ALTITUDE: true }),
            CENTER_BODY_NAIF_ID: 399,
            EPOCH_UTC: '2026-12-07T14:30:00Z',
            WINDOW_SECONDS: 600,
            COLOR: '#38bdf8',
          }),
          ATTACHMENT_CIDS: ['bafkreirpt1'],
        }),
        SIGNATURE: bytes(64, 40),
      })],
      ['e2ee-ciphertext', T(CHT.CHTT, {
        MESSAGE_ID: `${bobPrefix}:01JF9X00000000000000000002`,
        ROOM_ID: 'room-pqc-1',
        AUTHOR_PUBKEY: bobPub,
        KIND: CHT.chtMessageKind.TEXT,
        THREAD_ROOT_ID: `${alicePrefix}:01JF9X00000000000000000001`,
        KEY_EPOCH: 2n,
        LAMPORT_CLOCK: 43n,
        CREATED_AT: 1796640150000n,
        SIGNATURE_ALGORITHM: 'ed25519',
        PREV_MESSAGE_CIDS: ['bafkreichtprev1'],
        ENCRYPTION_HEADER: encGcmHeader,
        CIPHERTEXT: bytes(128, 41),
        SIGNATURE: bytes(64, 42),
      })],
    ],
    FLW: [
      ['follow-user', T(FLW.FLWT, {
        EDGE_ID: `${alicePub}:USER:${bobPub}`,
        FOLLOWER_PUBKEY: alicePub,
        TARGET_KIND: FLW.flwTargetKind.USER,
        TARGET_ID: bobPub,
        RELATION: FLW.flwRelation.FOLLOW,
        CREATED_AT: 1796640000000n,
        UPDATED_AT: 1796640000000n,
        DELETED: false,
        SIGNATURE_ALGORITHM: 'ed25519',
        NOTE: 'Cislunar mission analyst',
        SIGNATURE: bytes(64, 50),
      })],
      ['tombstone-provider', T(FLW.FLWT, {
        EDGE_ID: `${alicePub}:PROVIDER_NODE:16Uiu2HAmTest`,
        FOLLOWER_PUBKEY: alicePub,
        TARGET_KIND: FLW.flwTargetKind.PROVIDER_NODE,
        TARGET_ID: '16Uiu2HAmTest',
        RELATION: FLW.flwRelation.FOLLOW,
        CREATED_AT: 1796640000000n,
        UPDATED_AT: 1796640200000n,
        DELETED: true,
        SIGNATURE_ALGORITHM: 'ml-dsa-65',
        SIGNATURE: bytes(3309, 51),
      })],
    ],
    PRS: [
      ['lunar-presenter', T(PRS.PRST, {
        ROOM_ID: 'room-conjunction-watch',
        AUTHOR_PUBKEY: alicePub,
        KEY_EPOCH: 0n,
        TIMESTAMP_MS: 1796640200000n,
        TTL_MS: 15000,
        SIGNATURE_ALGORITHM: 'ed25519',
        PAYLOAD: T(PRS.PRSPayloadT, {
          ACTIVITY: PRS.prsActivity.PRESENTING,
          EPOCH: '2026-12-07T14:30:00Z',
          SIM_SPEED: 60,
          HAS_SIM_SPEED: true,
          ANIMATING: true,
          CENTER_BODY_NAIF_ID: 301,
          FOCUSED_REFERENCE_ID: 'sat-25544',
          VIEW_STATE: lunarView,
          LOADED_SCENARIO_CID: 'bafkreiscnrev2',
        }),
        SIGNATURE: bytes(64, 60),
      })],
      ['e2ee-online', T(PRS.PRST, {
        ROOM_ID: 'room-pqc-1',
        AUTHOR_PUBKEY: bobPub,
        KEY_EPOCH: 2n,
        TIMESTAMP_MS: 1796640205000n,
        TTL_MS: 10000,
        SIGNATURE_ALGORITHM: 'ed25519',
        ENCRYPTION_HEADER: encGcmHeader,
        CIPHERTEXT: bytes(64, 61),
        SIGNATURE: bytes(64, 62),
      })],
    ],
    VST: [
      ['lunar-center-body', lunarView],
      ['earth-default-center', T(VST.VSTT, { FOCUSED_REFERENCE_ID: 'earth-default', FOCUSED_REFERENCE_INDEX: -1 })],
    ],
    SCN: [
      ['collab-revision', T(SCN.SCNT, {
        SCENARIO_ID: 'scn-lunar-rpo-1',
        EPOCH: '2026-12-07T14:30:00Z',
        SIM_SPEED: 60,
        VIEW_STATE: lunarView,
        PARENT_CID: 'bafkreiscnrev1',
        ROOM_ID: 'room-conjunction-watch',
        TITLE: 'Lunar Gateway RPO Screening',
        DESCRIPTION: 'Collaborative approach analysis around Moon NAIF 301.',
        REVISION_NOTE: 'Added chaser burn option B and centered view on Moon',
        REVISION_SEQ: 2,
        CREATED_AT: 1796640100000n,
      })],
    ],
  };

  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'FlatBuffers C++ headers present');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdssocial\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');

  const flatc = await FlatcRunner.init();
  const jsonKeys = (v) => (v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => (Array.isArray(v) ? jsonKeys(x) : [k, ...jsonKeys(x)])) : []);

  let wireCount = 0;
  for (const code of ALL_CODES) {
    const model = models[code];
    const cases = [];
    // Full auto-populated closure for all new schemas + VST (SCN has pre-existing = nan defaults on unused tables).
    if (code !== 'SCN') {
      const visited = new Set();
      const populated = populate(model, M[code], code, visited);
      assert.deepEqual([...visited].sort(), closure(model, code).sort(), `${code}: every reachable table populated`);
      cases.push(['populated', populated]);
    }
    cases.push(...stated[code]);

    const dir = path.join(tmp, `wire-${code}`);
    fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
    for (const [name, o] of cases) fs.writeFileSync(file(name, 'js'), encode(code, o));
    const firstJs = fs.readFileSync(file(cases[0][0], 'js'));
    assert.ok(M[code][code].bufferHasIdentifier(new fb.ByteBuffer(firstJs)), `$${code} file identifier present`);

    const copyTables = closure(model, code, { arms: allArms });
    fs.writeFileSync(
      path.join(dir, 'copy.cpp'),
      '#include <cmath>\n#include <ctime>\n#undef DOMAIN\n#undef TIME_UTC\n#undef BYTE_ORDER\n'
        + cppCopySource({ model, root: code, include: `${code}/main_generated.h`, populated: copyTables }),
    );
    run('tar', ['-xzf', path.join(root, `dist/${code}/${code}.cpp.tar.gz`), '-C', path.join(dir, 'cpp')]);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), cases.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);

    const goDir = path.join(tmp, `go${code}`);
    run('cp', ['-R', path.join(root, `lib/go/${code}`), goDir]);
    run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goCopySource({ model, root: code, pkg: code, populated: copyTables }));
    const runDir = path.join(tmp, `run${code}`);
    fs.mkdirSync(runDir);
    fs.writeFileSync(
      path.join(runDir, 'main.go'),
      `package main\nimport (\n "os"\n p "sdssocial/go${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`,
    );
    run('go', ['run', '-mod=mod', `./run${code}`, ...cases.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);

    for (const [name, o] of cases) {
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

    // ---- c. flatc strict JSON <-> binary round trip with UPPER_SNAKE_CASE keys.
    const files = {};
    const addSchema = (c) => {
      const key = `/schema/${c}/main.fbs`;
      if (files[key]) return;
      files[key] = fs.readFileSync(path.join(schemaRoot, c, 'main.fbs'), 'utf8');
      for (const m of files[key].matchAll(/^include "\.\.\/([A-Z0-9]+)\/main\.fbs";/gm)) addSchema(m[1]);
    };
    addSchema(code);
    const schemaInput = { entry: `/schema/${code}/main.fbs`, files };
    for (const [name, o] of stated[code]) {
      const bare = fs.readFileSync(file(name, 'js'));
      const sized = new Uint8Array(4 + bare.length);
      new DataView(sized.buffer).setUint32(0, bare.length, true);
      sized.set(bare, 4);
      const jsonText = flatc.generateJSON(schemaInput, { path: `/${code}.bin`, data: sized }, { strictJson: true });
      for (const key of jsonKeys(JSON.parse(jsonText))) {
        assert.equal(key, key.toUpperCase(), `${code} ${name} JSON key ${key} must be UPPER_SNAKE_CASE`);
      }
      const backBare = flatc.generateBinary(schemaInput, jsonText).subarray(4);
      assert.ok(M[code][code].bufferHasIdentifier(new fb.ByteBuffer(backBare)), `${code} ${name}: JSON binary has $${code} identifier`);
      const dJson = diffPath(decodeBytes(code, backBare), o);
      assert.ok(dJson === null, `${code} ${name}: JSON <-> binary mismatch: ${dJson}`);
    }
  }

  // ---- d. $REC wide-record dispatch ($CHT 309, $FLW 310, $PRS 311, $SRM 312) + $SCN union arm.
  const recBuilder = new fb.Builder(16384);
  const widePayloads = [
    ['CHT', REC.RecordTypeExtended.CHT, encode('CHT', stated.CHT[0][1]), stated.CHT[0][1]],
    ['FLW', REC.RecordTypeExtended.FLW, encode('FLW', stated.FLW[0][1]), stated.FLW[0][1]],
    ['PRS', REC.RecordTypeExtended.PRS, encode('PRS', stated.PRS[0][1]), stated.PRS[0][1]],
    ['SRM', REC.RecordTypeExtended.SRM, encode('SRM', stated.SRM[1][1]), stated.SRM[1][1]],
  ];
  const recObj = T(REC.RECT, {
    version: 'social-collab-e2e',
    RECORDS: [
      T(REC.RecordT, {
        value_type: REC.RecordType.SCN,
        value: stated.SCN[0][1],
        standard: 'SCN',
      }),
      ...widePayloads.map(([code, extOrdinal, buf]) => T(REC.RecordT, {
        value_type: REC.RecordType.NONE,
        standard: code,
        EXTENDED_TYPE: extOrdinal,
        EXTENDED_VALUE: [...buf],
      })),
    ],
  });
  REC.REC.finishRECBuffer(recBuilder, recObj.pack(recBuilder));
  const recBytes = recBuilder.asUint8Array();
  assert.ok(REC.REC.bufferHasIdentifier(new fb.ByteBuffer(recBytes)), '$REC identifier present');
  const recBack = REC.REC.getRootAsREC(new fb.ByteBuffer(recBytes)).unpack();
  assert.equal(recBack.RECORDS.length, 5);
  assert.equal(recBack.RECORDS[0].standard, 'SCN');
  assert.equal(recBack.RECORDS[0].value.VIEW_STATE.CENTER_BODY_NAIF_ID, 301);
  assert.equal(recBack.RECORDS[0].value.PARENT_CID, 'bafkreiscnrev1');
  assert.equal(recBack.RECORDS[0].value.ROOM_ID, 'room-conjunction-watch');
  for (let i = 0; i < widePayloads.length; i += 1) {
    const [code, extOrdinal, , expectedObj] = widePayloads[i];
    const row = recBack.RECORDS[i + 1];
    assert.equal(row.value_type, REC.RecordType.NONE);
    assert.equal(row.standard, code);
    assert.equal(row.EXTENDED_TYPE, extOrdinal);
    const innerBB = new fb.ByteBuffer(new Uint8Array(row.EXTENDED_VALUE));
    assert.ok(M[code][code].bufferHasIdentifier(innerBB), `$REC[${i + 1}] carries $${code}`);
    const unpackedInner = M[code][code][`getRootAs${code}`](innerBB).unpack();
    const dRec = diffPath(unpackedInner, expectedObj);
    assert.ok(dRec === null, `$REC wide dispatch mismatch for ${code}: ${dRec}`);
    if (code === 'SRM') {
      const member = unpackedInner.MEMBERS[0];
      const wrapEncBB = new fb.ByteBuffer(new Uint8Array(member.KEY_WRAP_ENC));
      const wrapKmfBB = new fb.ByteBuffer(new Uint8Array(member.KEY_WRAP_KMF));
      assert.ok(ENC.ENC.bufferHasIdentifier(wrapEncBB), 'SRMMember.KEY_WRAP_ENC carries standalone $ENC bytes');
      assert.ok(KMF.KMF.bufferHasIdentifier(wrapKmfBB), 'SRMMember.KEY_WRAP_KMF carries standalone $KMF bytes');
      assert.equal(diffPath(ENC.ENC.getRootAsENC(wrapEncBB).unpack(), encHybridWrap), null);
      assert.equal(diffPath(KMF.KMF.getRootAsKMF(wrapKmfBB).unpack(), kmfWrap), null);
    }
  }

  console.log(
    `PASS: $CHT(309), $FLW(310), $PRS(311), $SRM(312), $SCN, $VST verified (${wireCount} JS<->C++<->Go wire legs, strict flatc JSON, $REC wide dispatch, baseline ${baselineChecked ? BASELINE : 'static'}).`,
  );
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
