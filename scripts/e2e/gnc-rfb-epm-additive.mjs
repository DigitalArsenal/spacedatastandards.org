#!/usr/bin/env node
// One E2E for additive SDS Wave-2 extensions (DigitalArsenal/spacedatanetwork-stack#3285, #3150, #3233):
//   - $GNC (#3285): gncBindingLanguage appends JAVASCRIPT=2, TYPESCRIPT=3, C=4, CPP=5;
//   - $RFB (#3150): rfPolarization appends LINEAR=7; table RFB appends RX_POWER_MIN, RX_POWER_MAX,
//     RX_REF_ANTENNA_GAIN, RX_REF_POLARIZATION (= UNKNOWN), RX_MIN_ELEVATION, RX_REF_BANDWIDTH,
//     RX_REF_CONDITIONS;
//   - $EPM (#3233): epmSizeBasis, epmSizeTier, EPMOrganizationSize, EPMFounding; table EPM appends
//     ORGANIZATION_SIZE, FOUNDING inside the signed JCS preimage (CANONICAL_SERIALIZATION.md rule 10).
//
// Proves:
//   a. IDL & ordinal guards against v1.363.0 (8377a7c8afa): 349 untouched standards byte-identical,
//      $REC frozen union & wide ordinals untouched, exact fields/enums appended last, version headers
//      moved by one patch each, UPPER_SNAKE_CASE, no MIN/MAX, no libc macros, no enum/field shadows;
//   b. JS -> C++ -> Go -> JS byte-exact wire round trips across $GNC (all 6 languages), $RFB (GPS L1
//      C/A -158.5/-153.0 dBW with LINEAR polarization + default UNKNOWN unset record), and $EPM
//      (ORGANIZATION_SIZE + FOUNDING), plus C++ and Go dropped-field controls;
//   c. $EPM Canonical Serialization rule 10: 1.0.12 and 1.0.13 conformance vectors project identically
//      and verify unchanged; empty/default 1.0.15 tables omit from preimage; signed 1.0.15 record
//      verifies across JS/C++/Go and tampering any of the 11 new subfields breaks verification;
//      unknown epmSizeTier/epmSizeBasis ordinals are refused fail-closed;
//   d. flatc strict JSON <-> binary round trips verify exact UPPER_SNAKE_CASE IDL keys;
//   e. cross-release compatibility: v1.363.0 bindings read new records unchanged on prior fields, and
//      new bindings read v1.363.0 records with safe defaults (RX_REF_POLARIZATION === UNKNOWN, etc.);
//   f. fbjson defines every new table and field.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { FlatcRunner } from 'flatc-wasm';
import { allArms, closure, cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';
import { preimage } from './lib/epm-preimage.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const PRIOR = 'v1.363.0';
const TOUCHED = ['GNC', 'RFB', 'EPM'];
const LIBC_MACROS = new Set(['DOMAIN', 'TIME_UTC', 'BYTE_ORDER', 'MIN', 'MAX', 'BIG_ENDIAN', 'LITTLE_ENDIAN']);
const camel = (s) => s.toLowerCase().replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
const versionOf = (text) => text.match(/^\/\/ Version: (\S+)$/m)[1];

const EXPECTED_APPENDED_FIELDS = {
  GNC: {},
  RFB: {
    RFB: [
      'RX_POWER_MIN',
      'RX_POWER_MAX',
      'RX_REF_ANTENNA_GAIN',
      'RX_REF_POLARIZATION',
      'RX_MIN_ELEVATION',
      'RX_REF_BANDWIDTH',
      'RX_REF_CONDITIONS',
    ],
  },
  EPM: {
    EPM: ['ORGANIZATION_SIZE', 'FOUNDING'],
  },
};

const EXPECTED_APPENDED_ENUMS = {
  GNC: { gncBindingLanguage: ['JAVASCRIPT', 'TYPESCRIPT', 'C', 'CPP'] },
  RFB: { rfPolarization: ['LINEAR'] },
  EPM: {},
};

const EXPECTED_NEW_TYPES = {
  GNC: { tables: [], enums: [] },
  RFB: { tables: [], enums: [] },
  EPM: { tables: ['EPMFounding', 'EPMOrganizationSize'], enums: ['epmSizeBasis', 'epmSizeTier'] },
};

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-gnc-rfb-epm-additive-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, {
  cwd,
  encoding: 'utf8',
  stdio: ['ignore', 'pipe', 'pipe'],
  maxBuffer: 256 * 1024 * 1024,
});
const CXX = process.env.CXX || 'c++';
const T = (C, o) => Object.assign(new C(), o);
const plain = (o) => JSON.parse(JSON.stringify(o, (_k, v) => (typeof v === 'number' && Number.isNaN(v) ? 'NaN' : typeof v === 'bigint' ? `${v}n` : v)));

const needs = (code, seen = new Set()) => {
  for (const m of fs.readFileSync(path.join(schemaRoot, code, 'main.fbs'), 'utf8').matchAll(/^include "\.\.\/(\w+)\/main\.fbs";$/gm)) {
    if (!seen.has(m[1])) { seen.add(m[1]); needs(m[1], seen); }
  }
  return [...seen];
};

try {
  // ---- a. IDL & ordinal guards against v1.363.0.
  run(process.execPath, [path.join(root, 'scripts/checkReservedEnumNames.mjs')], root);
  run(process.execPath, [path.join(root, 'scripts/checkRecordTypeOrdinals.mjs')], root);
  run(process.execPath, [path.join(root, 'scripts/check-epm-published-profile.mjs'), '--self'], root);

  const prior = path.join(tmp, 'prior');
  fs.mkdirSync(prior);
  const priorLibArgs = TOUCHED.map((c) => `lib/js/${c}`).join(' ');
  run('sh', ['-c', `git -C "${root}" archive ${PRIOR} schema ${priorLibArgs} | tar -x -C "${prior}"`]);
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));

  const dirs = fs.readdirSync(schemaRoot).filter((d) => fs.existsSync(path.join(schemaRoot, d, 'main.fbs'))).sort();
  const priorDirs = fs.readdirSync(path.join(prior, 'schema')).filter((d) => fs.existsSync(path.join(prior, 'schema', d, 'main.fbs'))).sort();
  assert.deepEqual(dirs, priorDirs, 'no standard added or removed');

  let unchanged = 0;
  for (const dir of dirs) {
    if (TOUCHED.includes(dir)) continue;
    assert.equal(
      fs.readFileSync(path.join(schemaRoot, dir, 'main.fbs'), 'utf8'),
      fs.readFileSync(path.join(prior, 'schema', dir, 'main.fbs'), 'utf8'),
      `$${dir} is byte-identical to ${PRIOR}`,
    );
    unchanged += 1;
  }

  const modelOf = {};
  const versions = [];
  for (const code of TOUCHED) {
    const rawNow = fs.readFileSync(path.join(schemaRoot, code, 'main.fbs'), 'utf8');
    const rawWas = fs.readFileSync(path.join(prior, 'schema', code, 'main.fbs'), 'utf8');
    assert.match(rawNow, new RegExp(`^root_type ${code};$`, 'm'), `${code} root_type`);
    assert.match(rawNow, new RegExp(`^file_identifier "\\$${code}";$`, 'm'), `${code} file_identifier`);
    assert.equal((rawNow.match(/\(deprecated\)/g) || []).length, (rawWas.match(/\(deprecated\)/g) || []).length, `${code}: deprecated slots unchanged`);

    const model = modelOf[code] = parseIdl(schemaRoot, code);
    const before = parseIdl(path.join(prior, 'schema'), code);
    const inclTables = new Set(needs(code).flatMap((c) => [...parseIdl(schemaRoot, c).tables.keys()]));
    const inclEnums = new Set(needs(code).flatMap((c) => [...parseIdl(schemaRoot, c).enums.keys()]));
    const ownTables = [...model.tables.keys()].filter((n) => !inclTables.has(n));
    const ownEnums = [...model.enums.keys()].filter((n) => !inclEnums.has(n));
    const fieldCamel = new Set(ownTables.flatMap((n) => model.tables.get(n).fields.map((f) => camel(f.name).toLowerCase())));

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
      if (inclTables.has(tname)) continue;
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
    assert.deepEqual(newTables, EXPECTED_NEW_TYPES[code].tables, `${code}: exact new tables`);
    assert.deepEqual(newEnums, EXPECTED_NEW_TYPES[code].enums, `${code}: exact new enums`);
    for (const ename of newEnums) {
      assert.ok(!fieldCamel.has(ename.toLowerCase()), `${code}.${ename}: new enum cannot shadow a field`);
      const e = model.enums.get(ename);
      e.members.forEach((m, i) => assert.equal(m.value, i, `${code}.${ename}.${m.name}: dense sequential`));
      assert.equal(e.members[0].name, 'UNSPECIFIED', `${code}.${ename}: ordinal 0 is UNSPECIFIED`);
    }
    for (const tname of newTables) {
      for (const f of model.tables.get(tname).fields) {
        assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `${code}.${tname}.${f.name}: UPPER_SNAKE_CASE`);
        assert.ok(!LIBC_MACROS.has(f.name), `${code}.${tname}.${f.name}: no libc macro`);
      }
    }

    const [a, b] = [versionOf(rawWas), versionOf(rawNow)].map((v) => v.split('.').map(Number));
    assert.deepEqual(b, [a[0], a[1], a[2] + 1], `${code}: generateVersion.py moved ${versionOf(rawWas)} by one patch`);
    versions.push(`$${code} ${versionOf(rawWas)} -> ${versionOf(rawNow)}`);
  }

  // Assert RFB.RX_REF_POLARIZATION defaults to UNKNOWN (never ordinal-0 LHCP).
  const rxPolField = modelOf.RFB.tables.get('RFB').fields.find((f) => f.name === 'RX_REF_POLARIZATION');
  assert.equal(rxPolField.def, 'UNKNOWN', 'RFB.RX_REF_POLARIZATION defaults to UNKNOWN');

  // ---- b. JS -> C++ -> Go -> JS byte-exact wire round trips.
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const libOf = {};
  for (const code of TOUCHED) {
    libOf[code] = await import(pathToFileURL(path.join(root, `lib/js/${code}/main.js`)));
  }
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'C++ flatbuffers headers available');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdswave2\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');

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
      `package main\nimport (\n "os"\n p "sdswave2/go${tag}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`,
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

  // 1. $GNC multi-language bindings fixture.
  const G = libOf.GNC;
  assert.deepEqual(
    [G.gncBindingLanguage.UNSPECIFIED, G.gncBindingLanguage.PYTHON_3, G.gncBindingLanguage.JAVASCRIPT, G.gncBindingLanguage.TYPESCRIPT, G.gncBindingLanguage.C, G.gncBindingLanguage.CPP],
    [0, 1, 2, 3, 4, 5],
    'gncBindingLanguage ordinals 0..5',
  );
  const gncMultiLang = T(G.GNCT, {
    INVOCATION_ID: 'inv-multilang-001',
    OBJECT_ID: 'sat-demo-01',
    ENVELOPE_KIND: G.gncEnvelopeKind.CONFIG,
    BINDING_CONTEXT: T(G.GNCBindingContextT, {
      RUN_ID: 'run-2026-12-21',
      PHASE: G.gncBindingPhase.INITIAL_STATE,
      STEP_S: 60,
      DURATION_S: 86400,
      STEP_INDEX: 0n,
      BINDINGS: [
        T(G.GNCBindingT, { BINDING_ID: 'b-py', ROLE: G.gncBindingRole.ON_START, ENABLED: true, LANGUAGE: G.gncBindingLanguage.PYTHON_3, SOURCE_PATH: 'hooks.py', FUNCTION_NAME: 'on_start', SAMPLE_EVERY_STEPS: 0 }),
        T(G.GNCBindingT, { BINDING_ID: 'b-js', ROLE: G.gncBindingRole.ON_STEP, ENABLED: true, LANGUAGE: G.gncBindingLanguage.JAVASCRIPT, SOURCE_PATH: 'hooks.js', FUNCTION_NAME: 'onStep', SAMPLE_EVERY_STEPS: 1 }),
        T(G.GNCBindingT, { BINDING_ID: 'b-ts', ROLE: G.gncBindingRole.ON_COMPLETE, ENABLED: true, LANGUAGE: G.gncBindingLanguage.TYPESCRIPT, SOURCE_PATH: 'hooks.ts', FUNCTION_NAME: 'onComplete', SAMPLE_EVERY_STEPS: 0 }),
        T(G.GNCBindingT, { BINDING_ID: 'b-c', ROLE: G.gncBindingRole.EXTERNAL_FORCE, ENABLED: true, LANGUAGE: G.gncBindingLanguage.C, SOURCE_PATH: 'drag.c', FUNCTION_NAME: 'compute_force', SAMPLE_EVERY_STEPS: 1 }),
        T(G.GNCBindingT, { BINDING_ID: 'b-cpp', ROLE: G.gncBindingRole.EXTERNAL_FORCE_AND_TORQUE, ENABLED: true, LANGUAGE: G.gncBindingLanguage.CPP, SOURCE_PATH: 'srp.cpp', FUNCTION_NAME: 'compute_wrench', SAMPLE_EVERY_STEPS: 2 }),
        T(G.GNCBindingT, { BINDING_ID: 'b-unset', ROLE: G.gncBindingRole.UNSPECIFIED, ENABLED: false, LANGUAGE: G.gncBindingLanguage.UNSPECIFIED, SOURCE_PATH: '', FUNCTION_NAME: '', SAMPLE_EVERY_STEPS: 0 }),
      ],
    }),
  });
  const gncBack = wire([['multilang', gncMultiLang], ['populated', populatedOf('GNC')]], { code: 'GNC' });
  assert.deepEqual(
    gncBack.multilang.go.BINDING_CONTEXT.BINDINGS.map((b) => G.gncBindingLanguage[b.LANGUAGE]),
    ['PYTHON_3', 'JAVASCRIPT', 'TYPESCRIPT', 'C', 'CPP', 'UNSPECIFIED'],
    'all 6 gncBindingLanguage values round-trip JS -> C++ -> Go -> JS',
  );

  // 2. $RFB GPS L1 C/A guaranteed user-received power + unset default-UNKNOWN control.
  const R = libOf.RFB;
  assert.equal(R.rfPolarization.UNKNOWN, 6, 'rfPolarization.UNKNOWN stays 6');
  assert.equal(R.rfPolarization.LINEAR, 7, 'rfPolarization.LINEAR appended at 7');
  const rfbGpsL1 = T(R.RFBT, {
    ID: 'nav-l1-ca-ref',
    NAME: 'L1 C/A',
    BAND: R.rfBandDesignation.L,
    MODE: 'BPSK(1)',
    PURPOSE: 'RNSS',
    FREQ_MIN: 1565.19,
    FREQ_MAX: 1585.65,
    CENTER_FREQ: 1575.42,
    BANDWIDTH: 20.46,
    POLARIZATION: R.rfPolarization.RHCP,
    LINK_DIRECTION: R.linkCategory.DOWNLINK,
    SERVICE: 'Radionavigation-Satellite',
    XMT_STATUS: R.rfTransmitterState.ACTIVE,
    CITATION: 'IS-GPS-200N (01-AUG-2022) 3.3.1.6 Table 3-Va, 6.3.1',
    RX_POWER_MIN: -158.5,
    RX_POWER_MAX: -153.0,
    RX_REF_ANTENNA_GAIN: 3.0,
    RX_REF_POLARIZATION: R.rfPolarization.LINEAR,
    RX_MIN_ELEVATION: 5.0,
    RX_REF_BANDWIDTH: 20.46,
    RX_REF_CONDITIONS: 'near ground, worst normal orientation',
  });
  const rfbBare = T(R.RFBT, { ID: 'rfb-bare-unset', NAME: 'S-Band TT&C', BAND: R.rfBandDesignation.S, CENTER_FREQ: 2250.0 });
  assert.equal(rfbBare.RX_REF_POLARIZATION, R.rfPolarization.UNKNOWN, 'new RFBT defaults RX_REF_POLARIZATION to UNKNOWN');
  const rfbBack = wire([['gpsL1', rfbGpsL1], ['bare', rfbBare], ['populated', populatedOf('RFB')]], { code: 'RFB' });
  assert.equal(rfbBack.gpsL1.go.RX_POWER_MIN, -158.5);
  assert.equal(rfbBack.gpsL1.go.RX_POWER_MAX, -153.0);
  assert.equal(rfbBack.gpsL1.go.RX_REF_POLARIZATION, R.rfPolarization.LINEAR);
  assert.equal(rfbBack.bare.go.RX_REF_POLARIZATION, R.rfPolarization.UNKNOWN);
  const rfbDropped = wire([['gpsL1', rfbGpsL1]], { code: 'RFB', cppDrop: 'x.add_RX_POWER_MIN(s->RX_POWER_MIN());' });
  assert.notDeepStrictEqual(rfbDropped.gpsL1.cpp, rfbDropped.gpsL1.first, 'C++ dropped RFB.RX_POWER_MIN caught');

  // 3. $EPM sourced organization size & founding year + Rule 10 signing preimage.
  const E = libOf.EPM;
  assert.deepEqual(
    [E.epmSizeBasis.UNSPECIFIED, E.epmSizeBasis.EMPLOYEES, E.epmSizeBasis.ANNUAL_REVENUE_USD, E.epmSizeBasis.SATELLITES_OPERATED, E.epmSizeBasis.LAUNCHES],
    [0, 1, 2, 3, 4],
    'epmSizeBasis ordinals 0..4',
  );
  assert.deepEqual(
    [E.epmSizeTier.UNSPECIFIED, E.epmSizeTier.STARTUP_SEED, E.epmSizeTier.STARTUP_GROWTH, E.epmSizeTier.SMALL, E.epmSizeTier.MID, E.epmSizeTier.LARGE, E.epmSizeTier.PRIME],
    [0, 1, 2, 3, 4, 5, 6],
    'epmSizeTier ordinals 0..6',
  );

  const kp = crypto.generateKeyPairSync('ed25519');
  const pubHex = Buffer.from(kp.publicKey.export({ format: 'jwk' }).x, 'base64url').toString('hex');
  const verifyEd25519 = (pre, keyHex, sigHex) => crypto.verify(
    null,
    pre,
    crypto.createPublicKey({ key: { kty: 'OKP', crv: 'Ed25519', x: Buffer.from(keyHex, 'hex').toString('base64url') }, format: 'jwk' }),
    Buffer.from(sigHex, 'hex'),
  );

  const orgV15 = T(E.EPMT, {
    DN: 'org:example-propulsion',
    LEGAL_NAME: 'Example Propulsion Systems, Inc.',
    ENTITY_TYPE: E.EntityType.Organization,
    ORGANIZATION_ID: 'org-example-propulsion-01',
    WEBSITE: 'https://example.com',
    ORGANIZATION_ROLES: [E.epmOrganizationRole.COMPONENT_SUPPLIER, E.epmOrganizationRole.SATELLITE_MANUFACTURER],
    ORGANIZATION_STATUS: E.epmOrganizationStatus.ACTIVE,
    KEYS: [T(E.CryptoKeyT, { PUBLIC_KEY: pubHex, KEY_TYPE: E.KeyType.Signing, ALGORITHM: 'ed25519', ENCODING: 'raw-ed25519', KEY_ROLE: E.epmKeyRole.IDENTITY_SIGNING })],
    SIGNATURE_TIMESTAMP: 1797820000n,
    SIGNATURE_ALGORITHM: 'ed25519',
    ORGANIZATION_SIZE: T(E.EPMOrganizationSizeT, {
      TIER: E.epmSizeTier.SMALL,
      BASIS: E.epmSizeBasis.EMPLOYEES,
      BASIS_VALUE: 420n,
      STATED_VALUE: '420 employees',
      AS_OF: '2026-06-30',
      SOURCE_URL: 'https://example.com/about/facts',
      RETRIEVED_AT: '2026-12-21T05:00:00Z',
    }),
    FOUNDING: T(E.EPMFoundingT, {
      YEAR: 2018,
      STATED_VALUE: '2018-04-12',
      SOURCE_URL: 'https://example.com/registry/entity-420',
      RETRIEVED_AT: '2026-12-21T05:00:00Z',
    }),
  });
  const orgV15Pre = preimage(orgV15, E);
  orgV15.SIGNATURE = crypto.sign(null, orgV15Pre, kp.privateKey).toString('hex');

  const orgPrimeRev = T(E.EPMT, {
    DN: 'org:example-prime',
    LEGAL_NAME: 'Example Aerospace Prime Corp.',
    ENTITY_TYPE: E.EntityType.Organization,
    ORGANIZATION_ID: 'org-example-prime-01',
    ORGANIZATION_SIZE: T(E.EPMOrganizationSizeT, {
      TIER: E.epmSizeTier.PRIME,
      BASIS: E.epmSizeBasis.ANNUAL_REVENUE_USD,
      BASIS_VALUE: 14200000000n,
      STATED_VALUE: '$14.2 billion (FY2025)',
      AS_OF: '2025-12-31',
      SOURCE_URL: 'https://example.com/filings/fy2025',
      RETRIEVED_AT: '2026-12-21T05:00:00Z',
    }),
    FOUNDING: T(E.EPMFoundingT, {
      YEAR: 1958,
      STATED_VALUE: '1958',
      SOURCE_URL: 'https://example.com/registry/prime',
      RETRIEVED_AT: '2026-12-21T05:00:00Z',
    }),
  });

  const epmBack = wire([['orgV15', orgV15], ['orgPrimeRev', orgPrimeRev], ['populated', populatedOf('EPM')]], { code: 'EPM' });
  const epmDropped = wire([['orgV15', orgV15]], { code: 'EPM', goDrop: 'EPMAddFOUNDING(b, v_FOUNDING)' });
  assert.notDeepStrictEqual(epmDropped.orgV15.go, epmDropped.orgV15.first, 'Go dropped EPM.FOUNDING caught');

  // ---- c. $EPM Canonical Serialization rule 10 checks.
  const vectorDir = path.join(root, 'scripts/e2e/fixtures/epm-organization');
  for (const vname of ['epm-1.0.12-signed.json', 'epm-1.0.13-organization-signed.json']) {
    const vec = JSON.parse(fs.readFileSync(path.join(vectorDir, vname), 'utf8'));
    const rec = decode(Buffer.from(vec.record_base64, 'base64'), 'EPM');
    const pre = preimage(rec, E);
    assert.equal(pre.toString('utf8'), vec.preimage, `${vname}: preimage unchanged under rule 10`);
    const keyHex = rec.KEYS.find((k) => k.KEY_TYPE === E.KeyType.Signing).PUBLIC_KEY;
    assert.ok(verifyEd25519(pre, keyHex, rec.SIGNATURE), `${vname}: signature verifies unchanged under rule 10`);
  }

  // Empty/default ORGANIZATION_SIZE and FOUNDING tables must omit cleanly from the preimage.
  const orgEmptySub = decode(epmBack.orgV15.js, 'EPM');
  orgEmptySub.ORGANIZATION_SIZE = null;
  orgEmptySub.FOUNDING = null;
  const basePreStr = preimage(orgEmptySub, E).toString('utf8');
  orgEmptySub.ORGANIZATION_SIZE = T(E.EPMOrganizationSizeT, { TIER: E.epmSizeTier.UNSPECIFIED, BASIS: E.epmSizeBasis.UNSPECIFIED, BASIS_VALUE: 0n, STATED_VALUE: '  ', AS_OF: '', SOURCE_URL: '\t', RETRIEVED_AT: '' });
  orgEmptySub.FOUNDING = T(E.EPMFoundingT, { YEAR: 0, STATED_VALUE: ' ', SOURCE_URL: '', RETRIEVED_AT: '\n' });
  assert.equal(preimage(orgEmptySub, E).toString('utf8'), basePreStr, 'empty/default ORGANIZATION_SIZE and FOUNDING omit cleanly from JCS preimage');

  // Signed 1.0.15 record verifies across JS, C++, Go legs.
  for (const l of ['first', 'cpp', 'go']) {
    const rec = epmBack.orgV15[l];
    assert.equal(preimage(rec, E).toString('utf8'), orgV15Pre.toString('utf8'), `1.0.15 EPM (${l}) preimage byte-identical`);
    assert.ok(verifyEd25519(preimage(rec, E), pubHex, rec.SIGNATURE), `1.0.15 EPM (${l}) signature verifies`);
  }
  const proj15 = JSON.parse(orgV15Pre.toString('utf8'));
  assert.deepEqual(proj15.ORGANIZATION_SIZE, {
    AS_OF: '2026-06-30',
    BASIS: 'EMPLOYEES',
    BASIS_VALUE: 420,
    RETRIEVED_AT: '2026-12-21T05:00:00Z',
    SOURCE_URL: 'https://example.com/about/facts',
    STATED_VALUE: '420 employees',
    TIER: 'SMALL',
  }, 'rule 10 projects ORGANIZATION_SIZE with exact keys and types');
  assert.deepEqual(proj15.FOUNDING, {
    RETRIEVED_AT: '2026-12-21T05:00:00Z',
    SOURCE_URL: 'https://example.com/registry/entity-420',
    STATED_VALUE: '2018-04-12',
    YEAR: 2018,
  }, 'rule 10 projects FOUNDING with exact keys and types');

  // Tampering any of the 11 new subfields breaks signature verification.
  const tampers = {
    'ORGANIZATION_SIZE.TIER': (o) => { o.ORGANIZATION_SIZE.TIER = E.epmSizeTier.PRIME; },
    'ORGANIZATION_SIZE.BASIS': (o) => { o.ORGANIZATION_SIZE.BASIS = E.epmSizeBasis.LAUNCHES; },
    'ORGANIZATION_SIZE.BASIS_VALUE': (o) => { o.ORGANIZATION_SIZE.BASIS_VALUE = 421n; },
    'ORGANIZATION_SIZE.STATED_VALUE': (o) => { o.ORGANIZATION_SIZE.STATED_VALUE = '4200 employees'; },
    'ORGANIZATION_SIZE.AS_OF': (o) => { o.ORGANIZATION_SIZE.AS_OF = '2026-07-01'; },
    'ORGANIZATION_SIZE.SOURCE_URL': (o) => { o.ORGANIZATION_SIZE.SOURCE_URL = 'https://evil.example.net/facts'; },
    'ORGANIZATION_SIZE.RETRIEVED_AT': (o) => { o.ORGANIZATION_SIZE.RETRIEVED_AT = '2026-12-21T06:00:00Z'; },
    'FOUNDING.YEAR': (o) => { o.FOUNDING.YEAR = 2019; },
    'FOUNDING.STATED_VALUE': (o) => { o.FOUNDING.STATED_VALUE = '2019-04-12'; },
    'FOUNDING.SOURCE_URL': (o) => { o.FOUNDING.SOURCE_URL = 'https://evil.example.net/registry'; },
    'FOUNDING.RETRIEVED_AT': (o) => { o.FOUNDING.RETRIEVED_AT = '2026-12-21T06:00:00Z'; },
  };
  for (const [label, mutate] of Object.entries(tampers)) {
    const copy = decode(epmBack.orgV15.js, 'EPM');
    mutate(copy);
    const re = decode(encode(copy, 'EPM'), 'EPM');
    assert.equal(verifyEd25519(preimage(re, E), pubHex, re.SIGNATURE), false, `tampering ${label} breaks 1.0.15 EPM signature`);
  }

  // Unknown enum ordinals fail closed.
  const badTier = decode(epmBack.orgV15.js, 'EPM');
  badTier.ORGANIZATION_SIZE.TIER = 99;
  assert.throws(() => preimage(badTier, E), /refused: epmSizeTier ordinal 99/, 'unknown epmSizeTier ordinal refused');
  const badBasis = decode(epmBack.orgV15.js, 'EPM');
  badBasis.ORGANIZATION_SIZE.BASIS = 99;
  assert.throws(() => preimage(badBasis, E), /refused: epmSizeBasis ordinal 99/, 'unknown epmSizeBasis ordinal refused');

  // ---- d. flatc strict JSON <-> binary round trips.
  const flatc = await FlatcRunner.init();
  const buildSchemaInput = (code) => {
    const files = {};
    const visit = (c) => {
      if (files[`/schema/${c}/main.fbs`]) return;
      const text = fs.readFileSync(path.join(schemaRoot, c, 'main.fbs'), 'utf8');
      files[`/schema/${c}/main.fbs`] = text;
      for (const m of text.matchAll(/^include "\.\.\/(\w+)\/main\.fbs";$/gm)) visit(m[1]);
    };
    visit(code);
    return { entry: `/schema/${code}/main.fbs`, files };
  };
  let jsonKeysChecked = 0;
  for (const [code, buf] of [['GNC', gncBack.multilang.js], ['RFB', rfbBack.gpsL1.js], ['EPM', epmBack.orgV15.js]]) {
    const schemaInput = buildSchemaInput(code);
    const sized = new Uint8Array(4 + buf.length);
    new DataView(sized.buffer).setUint32(0, buf.length, true);
    sized.set(buf, 4);
    const jsonText = flatc.generateJSON(schemaInput, { path: `/${code}.bin`, data: sized }, { strictJson: true });
    const known = new Set([...modelOf[code].tables.values()].flatMap((t) => t.fields.map((f) => f.name)));
    const walk = (v) => {
      if (Array.isArray(v)) return v.forEach(walk);
      if (v && typeof v === 'object') {
        for (const [k, x] of Object.entries(v)) {
          assert.ok(known.has(k) && k === k.toUpperCase(), `${code} JSON key ${k} matches IDL`);
          jsonKeysChecked += 1;
          walk(x);
        }
      }
    };
    walk(JSON.parse(jsonText));
    const roundBin = flatc.generateBinary(schemaInput, jsonText).subarray(4);
    assert.deepStrictEqual(plain(decode(roundBin, code)), plain(decode(buf, code)), `${code} strict JSON -> binary round-trips`);
  }

  // ---- e. Cross-release compatibility against v1.363.0 bindings.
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
  const fixturesByCode = { GNC: gncBack.multilang.js, RFB: rfbBack.gpsL1.js, EPM: epmBack.orgV15.js };
  for (const code of TOUCHED) {
    const OldMod = await import(pathToFileURL(path.join(prior, `lib/js/${code}/main.js`)));
    const buf = fixturesByCode[code];
    const oldRead = decode(buf, code, OldMod);
    const newRead = decode(buf, code);
    assertOldSubsetEqual(plain(oldRead), plain(newRead), `${PRIOR} bindings read new $${code} unchanged on prior fields`);

    // Old-written record decoded by new bindings gets safe defaults.
    const oldReEncoded = encode(oldRead, code, OldMod);
    const decodedByNew = decode(oldReEncoded, code);
    if (code === 'RFB') {
      assert.equal(decodedByNew.RX_POWER_MIN, 0);
      assert.equal(decodedByNew.RX_POWER_MAX, 0);
      assert.equal(decodedByNew.RX_REF_ANTENNA_GAIN, 0);
      assert.equal(decodedByNew.RX_REF_POLARIZATION, R.rfPolarization.UNKNOWN);
      assert.equal(decodedByNew.RX_MIN_ELEVATION, 0);
      assert.equal(decodedByNew.RX_REF_BANDWIDTH, 0);
      assert.equal(decodedByNew.RX_REF_CONDITIONS, null);
    }
    if (code === 'EPM') {
      assert.equal(decodedByNew.ORGANIZATION_SIZE, null);
      assert.equal(decodedByNew.FOUNDING, null);
    }
  }

  // ---- f. fbjson completeness.
  for (const code of TOUCHED) {
    const fbjson = JSON.parse(fs.readFileSync(path.join(root, `lib/fbjson/${code}/main.fb.schema.json`), 'utf8'));
    assert.equal(fbjson['x-flatbuffer-root-type'], code, `${code}: fbjson root type`);
    for (const [tname, fields] of Object.entries(EXPECTED_APPENDED_FIELDS[code])) {
      for (const f of fields) assert.ok(fbjson.definitions?.[tname]?.properties?.[f], `fbjson ${code}.${tname}.${f}`);
    }
    for (const tname of EXPECTED_NEW_TYPES[code].tables) {
      for (const f of modelOf[code].tables.get(tname).fields) {
        assert.ok(fbjson.definitions?.[tname]?.properties?.[f.name], `fbjson ${code}.${tname}.${f.name}`);
      }
    }
    for (const [ename, members] of Object.entries(EXPECTED_APPENDED_ENUMS[code])) {
      const enumVals = fbjson.definitions?.[ename]?.enum || [];
      for (const m of members) assert.ok(enumVals.includes(m), `fbjson ${code}.${ename} includes ${m}`);
    }
    for (const ename of EXPECTED_NEW_TYPES[code].enums) {
      const enumVals = fbjson.definitions?.[ename]?.enum || [];
      for (const m of modelOf[code].enums.get(ename).members) {
        assert.ok(enumVals.includes(m.name), `fbjson ${code}.${ename} includes ${m.name}`);
      }
    }
  }

  console.log(
    `PASS: ${versions.join(', ')}; ${unchanged} other standards byte-identical to ${PRIOR}; `
    + 'all 6 gncBindingLanguage values, $RFB GPS L1 C/A RX power/reference fields (+ LINEAR & default UNKNOWN), '
    + 'and $EPM ORGANIZATION_SIZE + FOUNDING byte-equal JS -> C++ -> Go -> JS; '
    + 'C++ (RFB.RX_POWER_MIN) and Go (EPM.FOUNDING) drop controls caught; '
    + `1.0.12 & 1.0.13 EPM vectors unchanged, 1.0.15 rule-10 preimage verified (${Object.keys(tampers).length} tamper checks + 2 unknown-ordinal refusals); `
    + `${jsonKeysChecked} strict JSON keys verified; cross-release compat with ${PRIOR} & fbjson verified.`,
  );
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
