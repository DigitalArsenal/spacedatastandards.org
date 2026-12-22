#!/usr/bin/env node
// One E2E for the v1.372.0 strictly append-only SDS additions (#2090, #2173, #2195):
//   - #2090 ($MLS 1.333.0 -> 1.333.1, $PPE 1.0.7 -> 1.0.8):
//       MLS appends OBJECT_NAME, OBJECT_ID, OBJECT_NAIF_ID, CENTER_NAIF_ID,
//         TRAJECTORY_START_EPOCH, TRAJECTORY_STOP_EPOCH, REVISION_ID, SUPERSEDES_MLS_CID.
//       PPE appends enum ppeIntervalSourceKind (UNSPECIFIED..MODELED), tables
//         PPEInputLink & PPEIntervalProvenance, and fields MISSION_ID, REVISION_ID,
//         SUPERSEDES_PPE_CID, INTERVAL_PROVENANCE, INPUT_LINKS.
//   - #2173 ($VAM 1.150.1 -> 1.150.2):
//       VAMPart appends ACTIVATION_MILESTONE_ID (preserving ordinary parts without it).
//   - #2195 ($EGP 0.0.2 -> 0.0.3, $ACH 1.326.0 -> 1.326.1, $SCN 1.136.19 -> 1.136.20):
//       EGPWalker appends CENTER_NAME, CENTER_NAIF_ID, BODY_RADIUS_KM, GM_KM3_S2.
//       ACH appends tables ACHRelayConfig, ACHRecordRef, ACHRelayNodePhase,
//         ACHSeparationEvidence, ACHRoutedInterval and fields RELAY_CONFIG,
//         INPUT_REFERENCES, RELAY_PHASES, SEPARATION_EVIDENCE, ROUTED_INTERVALS.
//       SCNReference appends CONSTELLATION_DESIGN_CID, ACCESS_CHAIN_CID.
//
// Proves:
//   a. IDL, ordinal, version-bump, and Field Explorer schema guards against
//      origin/main (346 untouched standards byte-identical, exact append-only deltas);
//   b. JS -> C++ -> Go -> JS byte-exact wire round trips + C++ and Go dropped-field
//      controls for all 6 schemas, including coexisting archived $MLS/$PPE revisions,
//      all 5 $PPE interval source kinds, deployable vs ordinary $VAM parts, lunar &
//      default $EGP Walker centers, accepted & coincident-rejected multi-body $ACH
//      relay design evidence, and reference-based $SCN CID replay;
//   c. flatc strict JSON <-> binary round trips with exact UPPER_SNAKE_CASE keys;
//   d. Bidirectional 1.371.0 <-> 1.372.0 cross-release compatibility for all 6 schemas.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { FlatcRunner } from 'flatc-wasm';
import { cppCopySource, goCopySource, parseIdl } from './lib/idl-wire.mjs';
import {
  parseSchemaFieldDefinitions,
  parseSchemaFields,
  resolveSchemaRootDefinitionName,
} from '../../website/src/lib/schemaFields.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const PRIOR_REF = 'origin/main';
const TOUCHED = ['MLS', 'PPE', 'VAM', 'EGP', 'ACH', 'SCN'];
const LIBC_MACROS = new Set([
  'DOMAIN',
  'TIME_UTC',
  'BYTE_ORDER',
  'MIN',
  'MAX',
  'BIG_ENDIAN',
  'LITTLE_ENDIAN',
]);

const versionOf = (text) => text.match(/^\/\/ Version: (\S+)$/m)[1];
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}`;
const camel = (s) => s.toLowerCase().replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
const sha256Hex = (data) => crypto.createHash('sha256').update(data).digest('hex');

const B32 = 'abcdefghijklmnopqrstuvwxyz234567';
function cidV1Raw(bytes) {
  const raw = Buffer.concat([Buffer.from([0x01, 0x55, 0x12, 0x20]), crypto.createHash('sha256').update(bytes).digest()]);
  let out = 'b';
  let bits = 0;
  let value = 0;
  for (const byte of raw) {
    value = ((value & ((1 << bits) - 1)) << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      out += B32[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  return bits > 0 ? out + B32[(value << (5 - bits)) & 31] : out;
}

const EXPECTED_APPENDED = {
  MLS: {
    MLS: [
      'OBJECT_NAME:string=',
      'OBJECT_ID:string=',
      'OBJECT_NAIF_ID:int=',
      'CENTER_NAIF_ID:int=',
      'TRAJECTORY_START_EPOCH:string=',
      'TRAJECTORY_STOP_EPOCH:string=',
      'REVISION_ID:string=',
      'SUPERSEDES_MLS_CID:string=',
    ],
  },
  PPE: {
    PPE: [
      'MISSION_ID:string=',
      'REVISION_ID:string=',
      'SUPERSEDES_PPE_CID:string=',
      'INTERVAL_PROVENANCE:[PPEIntervalProvenance]=',
      'INPUT_LINKS:[PPEInputLink]=',
    ],
  },
  VAM: {
    VAMPart: ['ACTIVATION_MILESTONE_ID:string='],
  },
  EGP: {
    EGPWalker: [
      'CENTER_NAME:string=',
      'CENTER_NAIF_ID:int=',
      'BODY_RADIUS_KM:double=',
      'GM_KM3_S2:double=',
    ],
  },
  ACH: {
    ACH: [
      'RELAY_CONFIG:ACHRelayConfig=',
      'INPUT_REFERENCES:[ACHRecordRef]=',
      'RELAY_PHASES:[ACHRelayNodePhase]=',
      'SEPARATION_EVIDENCE:ACHSeparationEvidence=',
      'ROUTED_INTERVALS:[ACHRoutedInterval]=',
    ],
  },
  SCN: {
    SCNReference: [
      'CONSTELLATION_DESIGN_CID:string=',
      'ACCESS_CHAIN_CID:string=',
    ],
  },
};

const EXPECTED_NEW_TABLES = {
  MLS: [],
  PPE: ['PPEInputLink', 'PPEIntervalProvenance'],
  VAM: [],
  EGP: [],
  ACH: ['ACHRelayConfig', 'ACHRecordRef', 'ACHRelayNodePhase', 'ACHSeparationEvidence', 'ACHRoutedInterval'],
  SCN: [],
};

const EXPECTED_NEW_ENUMS = {
  MLS: [],
  PPE: ['ppeIntervalSourceKind'],
  VAM: [],
  EGP: [],
  ACH: [],
  SCN: [],
};

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-wave-2090-2173-2195-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, {
  cwd,
  encoding: 'utf8',
  stdio: ['ignore', 'pipe', 'pipe'],
  maxBuffer: 256 * 1024 * 1024,
});
const CXX = process.env.CXX || 'c++';
const T = (C, o) => Object.assign(new C(), o);
const plain = (o) => JSON.parse(JSON.stringify(o, (_k, v) => (
  typeof v === 'number' && Number.isNaN(v) ? 'NaN'
    : typeof v === 'bigint' ? `${v}n`
      : v
)));

try {
  // ---- a. IDL, ordinal, version-bump, and Field Explorer schema guards.
  run(process.execPath, [path.join(root, 'scripts/checkReservedEnumNames.mjs')], root);
  run(process.execPath, [path.join(root, 'scripts/checkRecordTypeOrdinals.mjs')], root);
  run(process.execPath, [path.join(root, 'scripts/check-epm-published-profile.mjs'), '--self'], root);

  const prior = path.join(tmp, 'prior');
  fs.mkdirSync(prior);
  run('sh', ['-c', `git -C "${root}" archive ${PRIOR_REF} schema ${TOUCHED.map((c) => `lib/js/${c}`).join(' ')} | tar -x -C "${prior}"`]);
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
      `$${dir} is byte-identical to ${PRIOR_REF}`,
    );
    unchanged += 1;
  }

  const kinds = (model) => {
    const out = new Map();
    for (const [n, x] of model.tables) out.set(`T${n}`, x.fields.map(fieldSig));
    for (const [n, e] of model.enums) out.set(`E${n}`, [e.base, ...e.members.map((m) => `${m.name}=${m.value}`)]);
    return out;
  };

  const models = {};
  const versions = {};
  for (const code of TOUCHED) {
    const nowText = fs.readFileSync(path.join(schemaRoot, `${code}/main.fbs`), 'utf8');
    const wasText = fs.readFileSync(path.join(prior, `schema/${code}/main.fbs`), 'utf8');
    const nowVer = versionOf(nowText);
    const wasVer = versionOf(wasText);
    const [wMaj, wMin, wPat] = wasVer.split('.').map(Number);
    assert.equal(nowVer, `${wMaj}.${wMin}.${wPat + 1}`, `$${code} version bumped by one patch (${wasVer} -> ${nowVer})`);
    versions[code] = `${wasVer}->${nowVer}`;

    const nowModel = parseIdl(schemaRoot, code);
    const wasModel = parseIdl(path.join(prior, 'schema'), code);
    models[code] = nowModel;
    const nowKinds = kinds(nowModel);
    const wasKinds = kinds(wasModel);

    for (const [key, sig] of wasKinds) {
      assert.ok(nowKinds.has(key), `${code}: ${key} preserved`);
      const isTable = key.startsWith('T');
      const name = key.slice(1);
      const expectedAppend = isTable ? EXPECTED_APPENDED[code][name] : null;
      if (expectedAppend) {
        assert.deepEqual(nowKinds.get(key).slice(0, sig.length), sig, `${code}.${name}: prior slots untouched`);
        assert.deepEqual(nowKinds.get(key).slice(sig.length), expectedAppend, `${code}.${name}: exact append-only delta`);
      } else {
        assert.deepEqual(nowKinds.get(key), sig, `${code}: ${key} unchanged`);
      }
    }

    const newTables = [...nowModel.tables.keys()].filter((k) => !wasModel.tables.has(k)).sort();
    assert.deepEqual(newTables, [...EXPECTED_NEW_TABLES[code]].sort(), `${code}: exact new tables`);
    const newEnums = [...nowModel.enums.keys()].filter((k) => !wasModel.enums.has(k)).sort();
    assert.deepEqual(newEnums, [...EXPECTED_NEW_ENUMS[code]].sort(), `${code}: exact new enums`);

    for (const [hostTable, appendedSigs] of Object.entries(EXPECTED_APPENDED[code])) {
      const fields = nowModel.tables.get(hostTable).fields.slice(-appendedSigs.length);
      for (const f of fields) {
        assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `${code}.${hostTable}.${f.name}: UPPER_SNAKE_CASE`);
        assert.equal(LIBC_MACROS.has(f.name), false, `${code}.${hostTable}.${f.name}: no libc macro collision`);
        if (nowModel.enums.has(f.elem)) {
          assert.notEqual(camel(f.name).toLowerCase(), f.elem.toLowerCase(), `${code}.${hostTable}.${f.name}: no enum shadow`);
        }
      }
    }
    for (const newTable of EXPECTED_NEW_TABLES[code]) {
      for (const f of nowModel.tables.get(newTable).fields) {
        assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `${code}.${newTable}.${f.name}: UPPER_SNAKE_CASE`);
        assert.equal(LIBC_MACROS.has(f.name), false, `${code}.${newTable}.${f.name}: no libc macro collision`);
        if (nowModel.enums.has(f.elem)) {
          assert.notEqual(camel(f.name).toLowerCase(), f.elem.toLowerCase(), `${code}.${newTable}.${f.name}: no enum shadow`);
        }
      }
    }

    // Verify lib/fbjson, lib/json, and Field Explorer link resolution
    const fbJson = JSON.parse(fs.readFileSync(path.join(root, `lib/fbjson/${code}/main.fb.schema.json`), 'utf8'));
    const stdJson = JSON.parse(fs.readFileSync(path.join(root, `lib/json/${code}/main.schema.json`), 'utf8'));
    assert.equal(fbJson['x-flatbuffer-root-type'], code, `${code}: fbjson root type`);
    assert.equal(resolveSchemaRootDefinitionName(fbJson, code), code, `${code}: Field Explorer resolves root`);
    assert.ok(parseSchemaFields(fbJson, code).length > 0, `${code}: Field Explorer exposes fields`);
    const explorerDefs = new Set(parseSchemaFieldDefinitions(fbJson, code).map((d) => d.name));
    for (const nt of EXPECTED_NEW_TABLES[code]) {
      assert.ok(explorerDefs.has(nt), `${code}: Field Explorer includes ${nt}`);
      assert.ok(fbJson.definitions?.[nt]?.properties, `${code}: fbjson defines ${nt}`);
      assert.ok(stdJson.definitions?.[nt]?.properties, `${code}: json schema defines ${nt}`);
    }
    for (const [hostTable, sigs] of Object.entries(EXPECTED_APPENDED[code])) {
      for (const s of sigs) {
        const fieldName = s.split(':')[0];
        assert.ok(fieldName in fbJson.definitions[hostTable].properties, `${code}.${hostTable}.${fieldName} in fbjson`);
        assert.ok(fieldName in stdJson.definitions[hostTable].properties, `${code}.${hostTable}.${fieldName} in json schema`);
      }
    }
  }

  // ---- b. JS -> C++ -> Go -> JS byte-exact wire round trips + dropped-field controls.
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const mods = Object.fromEntries(await Promise.all(
    TOUCHED.map(async (c) => [c, await import(pathToFileURL(path.join(root, `lib/js/${c}/main.js`)))]),
  ));
  const codecFor = (code) => ({
    encode: (o) => {
      const b = new fb.Builder(4096);
      mods[code][code][`finish${code}Buffer`](b, o.pack(b));
      return Buffer.from(b.asUint8Array());
    },
    decode: (bytes) => mods[code][code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(bytes))).unpack(),
  });
  const codecs = Object.fromEntries(TOUCHED.map((c) => [c, codecFor(c)]));

  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'C++ flatbuffers headers present');
  fs.writeFileSync(
    path.join(tmp, 'go.mod'),
    'module sdswave209021732195\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n',
  );

  const wire = (code, messages, { populatedTables, tag = 'wire', cppDrop = null, goDrop = null }) => {
    const codec = codecs[code];
    const dir = path.join(tmp, `${tag}-${code}`);
    fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), codec.encode(o));

    let cppSource = cppCopySource({ model: models[code], root: code, include: `${code}/main_generated.h`, populated: populatedTables });
    let goSource = goCopySource({ model: models[code], root: code, pkg: code, populated: populatedTables });
    if (cppDrop) {
      assert.ok(cppSource.includes(cppDrop), `${code} C++ control matches ${cppDrop}`);
      cppSource = cppSource.replace(cppDrop, '');
    }
    if (goDrop) {
      const [needle, repl = ''] = Array.isArray(goDrop) ? goDrop : [goDrop, ''];
      assert.ok(goSource.includes(needle), `${code} Go control matches ${needle}`);
      goSource = goSource.replace(needle, repl);
    }

    run('tar', ['-xzf', path.join(root, `dist/${code}/${code}.cpp.tar.gz`), '-C', path.join(dir, 'cpp')]);
    fs.writeFileSync(path.join(dir, 'copy.cpp'), cppSource);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);

    const goDir = path.join(tmp, `${tag}${code}`);
    run('cp', ['-R', path.join(root, `lib/go/${code}`), goDir]);
    run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goSource);
    fs.mkdirSync(path.join(tmp, `run${tag}${code}`));
    fs.writeFileSync(
      path.join(tmp, `run${tag}${code}/main.go`),
      `package main\nimport (\n "os"\n p "sdswave209021732195/${tag}${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`,
    );
    run('go', ['run', '-mod=mod', `./run${tag}${code}`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);

    const back = {};
    for (const [name, o] of messages) {
      const js = fs.readFileSync(file(name, 'js'));
      const first = codec.decode(js);
      assert.deepStrictEqual(first, o, `${code}/${name}: JS changed a field`);
      back[name] = { js, first, cpp: codec.decode(fs.readFileSync(file(name, 'cpp'))), go: codec.decode(fs.readFileSync(file(name, 'go'))) };
      if (!cppDrop && !goDrop) {
        for (const leg of ['cpp', 'go']) {
          assert.deepStrictEqual(back[name][leg], first, `${code}/${name}: ${leg} changed a field`);
          assert.equal(Buffer.compare(codec.encode(back[name][leg]), js), 0, `${code}/${name}: ${leg} re-encodes byte-identical`);
        }
      }
    }
    return back;
  };

  // --- #2090 fixtures: coexisting archived revisions of $PPE + $MLS for Artemis II
  const P = mods.PPE;
  const M = mods.MLS;
  const sampleInputLink = (std, tag, role) => {
    const raw = Buffer.from(`immutable-input:${std}:${tag}`);
    return T(P.PPEInputLinkT, {
      STANDARD: std,
      CID: cidV1Raw(raw),
      SHA256: sha256Hex(raw),
      ROLE: role,
      RECORD_ID: tag,
    });
  };
  const ppePosSeg = (mid, halfSpan, c0) => T(P.PPEPositionRecordT, {
    EPOCH_MID: mid,
    EPOCH_HALF_SPAN: halfSpan,
    NUM_COEFFICIENTS: 4,
    BASIS_TYPE: P.polynomialBasisType.CHEBYSHEV,
    POS_COEFF_X: [c0, 12.5, -0.25, 0.0125],
    POS_COEFF_Y: [c0 + 100.0, -4.5, 0.5, -0.025],
    POS_COEFF_Z: [c0 - 50.0, 2.25, -0.125, 0.00625],
    HAS_VELOCITY_COEFFICIENTS: false,
    MAX_POSITION_RESIDUAL: 0.001,
    RMS_POSITION_RESIDUAL: 0.00025,
    EPOCH_MID_SECONDS: 0.0,
  });

  const ppeRev1 = T(P.PPET, {
    CENTER_NAME: 'EARTH',
    START_TIME: '2026-04-01T22:35:00Z',
    STOP_TIME: '2026-04-11T00:07:00Z',
    POSITION_RECORDS: [ppePosSeg('2026-04-06T11:21:00Z', 391560.0, 125000.0)],
    EPHEMERIS_SOURCE: 'JPL Horizons SPK -1024 rev1',
    OBJECT_NAIF_ID: -1024,
    CENTER_NAIF_ID: 399,
    MISSION_ID: 'artemis-ii',
    REVISION_ID: 'rev-1',
    SUPERSEDES_PPE_CID: null,
    INTERVAL_PROVENANCE: [
      T(P.PPEIntervalProvenanceT, {
        INTERVAL_ID: 'iv-recon-1',
        SOURCE_KIND: P.ppeIntervalSourceKind.RECONSTRUCTION,
        START_TIME: '2026-04-01T22:35:00Z',
        STOP_TIME: '2026-04-11T00:07:00Z',
        PROVENANCE: T(P.PVNT, {
          SOURCE_ID: 'jpl-horizons',
          SOURCE_KIND: P.pvnSourceKind.Ephemeris,
          ORIGINATOR: 'NASA/JPL',
          PROVIDER_ID: 'sdn-archive',
          PRODUCER: 'ppe-archiver@1.0.0',
          LICENSE_CLASS: P.pvnLicenseClass.Reproducible,
        }),
        INPUT_LINKS: [sampleInputLink('$OEM', 'artemis-ii-rev1-spk', 'ephemeris')],
        DESCRIPTION: 'Initial full-span flight reconstruction',
      }),
    ],
    INPUT_LINKS: [sampleInputLink('$OEM', 'artemis-ii-rev1-spk', 'ephemeris')],
  });
  const ppeRev1Cid = cidV1Raw(codecs.PPE.encode(ppeRev1));

  // Coexisting rev-2 supersedes rev-1 and exercises ALL 5 typed interval source kinds
  const ppeRev2 = T(P.PPET, {
    CENTER_NAME: 'EARTH',
    START_TIME: '2026-04-01T22:35:00Z',
    STOP_TIME: '2026-04-11T00:07:00Z',
    POSITION_RECORDS: [ppePosSeg('2026-04-06T11:21:00Z', 391560.0, 125001.0)],
    EPHEMERIS_SOURCE: 'JPL Horizons SPK -1024 rev2 composite',
    OBJECT_NAIF_ID: -1024,
    CENTER_NAIF_ID: 399,
    MISSION_ID: 'artemis-ii',
    REVISION_ID: 'rev-2',
    SUPERSEDES_PPE_CID: ppeRev1Cid,
    INTERVAL_PROVENANCE: [
      T(P.PPEIntervalProvenanceT, {
        INTERVAL_ID: 'iv-1-recon',
        SOURCE_KIND: P.ppeIntervalSourceKind.RECONSTRUCTION,
        START_TIME: '2026-04-01T22:35:00Z',
        STOP_TIME: '2026-04-03T00:00:00Z',
        PROVENANCE: T(P.PVNT, { SOURCE_ID: 'jpl-horizons', SOURCE_KIND: P.pvnSourceKind.Ephemeris, ORIGINATOR: 'NASA/JPL' }),
        INPUT_LINKS: [sampleInputLink('$OEM', 'horizons-leg1', 'ephemeris')],
        DESCRIPTION: 'Reconstructed ascent and TLI',
      }),
      T(P.PPEIntervalProvenanceT, {
        INTERVAL_ID: 'iv-2-gap',
        SOURCE_KIND: P.ppeIntervalSourceKind.GAP_FILL,
        START_TIME: '2026-04-03T00:00:00Z',
        STOP_TIME: '2026-04-03T06:00:00Z',
        PROVENANCE: T(P.PVNT, { SOURCE_ID: 'sdn-gapfill', SOURCE_KIND: P.pvnSourceKind.Model, ORIGINATOR: 'SDN' }),
        INPUT_LINKS: [sampleInputLink('$PCF', 'cr3bp-bridge-cfg', 'force_model')],
        DESCRIPTION: 'Cislunar telemetry gap fill',
      }),
      T(P.PPEIntervalProvenanceT, {
        INTERVAL_ID: 'iv-3-obs',
        SOURCE_KIND: P.ppeIntervalSourceKind.OBSERVATION,
        START_TIME: '2026-04-03T06:00:00Z',
        STOP_TIME: '2026-04-06T12:00:00Z',
        PROVENANCE: T(P.PVNT, { SOURCE_ID: 'dsn-radiometric', SOURCE_KIND: P.pvnSourceKind.Observation, ORIGINATOR: 'NASA/DSN' }),
        INPUT_LINKS: [sampleInputLink('$TDM', 'dsn-goldstone-pass-42', 'observations')],
        DESCRIPTION: 'DSN two-way Doppler and range fit',
      }),
      T(P.PPEIntervalProvenanceT, {
        INTERVAL_ID: 'iv-4-interp',
        SOURCE_KIND: P.ppeIntervalSourceKind.INTERPOLATION,
        START_TIME: '2026-04-06T12:00:00Z',
        STOP_TIME: '2026-04-08T00:00:00Z',
        PROVENANCE: T(P.PVNT, { SOURCE_ID: 'cheb-bridge', SOURCE_KIND: P.pvnSourceKind.Ephemeris, ORIGINATOR: 'SDN' }),
        INPUT_LINKS: [sampleInputLink('$PPE', 'lunar-flyby-anchor', 'anchor')],
        DESCRIPTION: 'Hermite-Chebyshev anchor interpolation',
      }),
      T(P.PPEIntervalProvenanceT, {
        INTERVAL_ID: 'iv-5-modeled',
        SOURCE_KIND: P.ppeIntervalSourceKind.MODELED,
        START_TIME: '2026-04-08T00:00:00Z',
        STOP_TIME: '2026-04-11T00:07:00Z',
        PROVENANCE: T(P.PVNT, { SOURCE_ID: 'entry-model', SOURCE_KIND: P.pvnSourceKind.Model, ORIGINATOR: 'SDN' }),
        INPUT_LINKS: [sampleInputLink('$EOP', 'iers-eop-20260408', 'eop'), sampleInputLink('$SPW', 'swpc-20260408', 'space_weather')],
        DESCRIPTION: 'Modeled atmospheric entry and splashdown',
      }),
    ],
    INPUT_LINKS: [sampleInputLink('$PPE', 'artemis-ii-rev1', 'prior_revision')],
  });
  const ppeRev2Cid = cidV1Raw(codecs.PPE.encode(ppeRev2));
  assert.notEqual(ppeRev1Cid, ppeRev2Cid, 'coexisting $PPE revisions have distinct immutable CIDs');

  const ppeBack = wire('PPE', [['rev1', ppeRev1], ['rev2', ppeRev2]], {
    populatedTables: ['PPE', 'PPEPositionRecord', 'PPEIntervalProvenance', 'PPEInputLink', 'PVN'],
  });
  assert.equal(ppeBack.rev2.go.MISSION_ID, 'artemis-ii');
  assert.equal(ppeBack.rev2.go.REVISION_ID, 'rev-2');
  assert.equal(ppeBack.rev2.go.SUPERSEDES_PPE_CID, ppeRev1Cid);
  assert.deepEqual(
    ppeBack.rev2.go.INTERVAL_PROVENANCE.map((iv) => iv.SOURCE_KIND),
    [
      P.ppeIntervalSourceKind.RECONSTRUCTION,
      P.ppeIntervalSourceKind.GAP_FILL,
      P.ppeIntervalSourceKind.OBSERVATION,
      P.ppeIntervalSourceKind.INTERPOLATION,
      P.ppeIntervalSourceKind.MODELED,
    ],
  );

  const mlsRev1 = T(M.MLST, {
    ID: 'mls-artemis-ii-rev1',
    NAME: 'Artemis II',
    MISSION_ID: 'artemis-ii',
    T0_EPOCH: '2026-04-01T22:35:00Z',
    PPE_CID: ppeRev1Cid,
    MILESTONES: [
      T(M.MLSMilestoneT, { ID: 'liftoff', NAME: 'SLS Liftoff', KIND: M.mlsMilestoneKind.LIFTOFF, EPOCH: '2026-04-01T22:35:00Z', ELAPSED_S: 0.0, BODY_NAIF_ID: 399 }),
    ],
    OBJECT_NAME: 'Artemis II (Orion)',
    OBJECT_ID: '2026-069A',
    OBJECT_NAIF_ID: -1024,
    CENTER_NAIF_ID: 399,
    TRAJECTORY_START_EPOCH: '2026-04-01T22:35:00Z',
    TRAJECTORY_STOP_EPOCH: '2026-04-11T00:07:00Z',
    REVISION_ID: 'rev-1',
  });
  const mlsRev1Cid = cidV1Raw(codecs.MLS.encode(mlsRev1));

  const mlsRev2 = T(M.MLST, {
    ID: 'mls-artemis-ii-rev2',
    NAME: 'Artemis II',
    MISSION_ID: 'artemis-ii',
    T0_EPOCH: '2026-04-01T22:35:00Z',
    PPE_CID: ppeRev2Cid,
    MILESTONES: [
      T(M.MLSMilestoneT, { ID: 'liftoff', NAME: 'SLS Liftoff', KIND: M.mlsMilestoneKind.LIFTOFF, EPOCH: '2026-04-01T22:35:00Z', ELAPSED_S: 0.0, BODY_NAIF_ID: 399 }),
      T(M.MLSMilestoneT, { ID: 'orion-drogue-deploy', NAME: 'Drogue Chute Deploy', KIND: M.mlsMilestoneKind.OTHER, EPOCH: '2026-04-11T00:01:30Z', ELAPSED_S: 782790.0, BODY_NAIF_ID: 399 }),
      T(M.MLSMilestoneT, { ID: 'orion-main-deploy', NAME: 'Main Chute Deploy', KIND: M.mlsMilestoneKind.OTHER, EPOCH: '2026-04-11T00:03:00Z', ELAPSED_S: 782880.0, BODY_NAIF_ID: 399 }),
      T(M.MLSMilestoneT, { ID: 'orion-splashdown', NAME: 'Pacific Splashdown', KIND: M.mlsMilestoneKind.SPLASHDOWN, EPOCH: '2026-04-11T00:07:00Z', ELAPSED_S: 783120.0, BODY_NAIF_ID: 399 }),
    ],
    OBJECT_NAME: 'Artemis II (Orion)',
    OBJECT_ID: '2026-069A',
    OBJECT_NAIF_ID: -1024,
    CENTER_NAIF_ID: 399,
    TRAJECTORY_START_EPOCH: '2026-04-01T22:35:00Z',
    TRAJECTORY_STOP_EPOCH: '2026-04-11T00:07:00Z',
    REVISION_ID: 'rev-2',
    SUPERSEDES_MLS_CID: mlsRev1Cid,
  });
  const mlsBack = wire('MLS', [['rev1', mlsRev1], ['rev2', mlsRev2]], {
    populatedTables: ['MLS', 'MLSMilestone'],
  });
  assert.equal(mlsBack.rev2.go.OBJECT_NAME, 'Artemis II (Orion)');
  assert.equal(mlsBack.rev2.go.OBJECT_ID, '2026-069A');
  assert.equal(mlsBack.rev2.go.OBJECT_NAIF_ID, -1024);
  assert.equal(mlsBack.rev2.go.CENTER_NAIF_ID, 399);
  assert.equal(mlsBack.rev2.go.TRAJECTORY_START_EPOCH, '2026-04-01T22:35:00Z');
  assert.equal(mlsBack.rev2.go.TRAJECTORY_STOP_EPOCH, '2026-04-11T00:07:00Z');
  assert.equal(mlsBack.rev2.go.SUPERSEDES_MLS_CID, mlsRev1Cid);

  // --- #2173 fixtures: deployable Orion recovery parachutes + ordinary parts in $VAM
  const V = mods.VAM;
  const vamOrion = T(V.VAMT, {
    ID: 'vam-artemis-ii-orion',
    VERSION: '1.0.0',
    ENTITY_ID: 'mission:artemis-ii:orion',
    ENTITY_KIND: 'spacecraft',
    PARTS: [
      T(V.VAMPartT, {
        ID: 'orion-cm',
        NAME: 'Orion Crew Module',
        KIND: V.visualAssetPartKind.CAPSULE,
        GLTF_NODE_NAME: 'Orion_CM',
        STAGE_NUMBER: -1,
        ENTITY_ID: 'mission:artemis-ii:orion:cm',
      }),
      T(V.VAMPartT, {
        ID: 'sls-icps',
        NAME: 'Interim Cryogenic Propulsion Stage',
        KIND: V.visualAssetPartKind.STAGE,
        PARENT_PART_ID: 'orion-cm',
        GLTF_NODE_NAME: 'SLS_ICPS',
        STAGE_NUMBER: 2,
        SEPARATION_MILESTONE_ID: 'orion-icps-sep',
      }),
      T(V.VAMPartT, {
        ID: 'orion-drogues',
        NAME: 'Orion Drogue Parachutes',
        KIND: V.visualAssetPartKind.OTHER,
        PARENT_PART_ID: 'orion-cm',
        GLTF_NODE_NAME: 'Orion_Drogue_Chutes',
        STAGE_NUMBER: -1,
        SEPARATION_MILESTONE_ID: 'orion-main-deploy',
        ACTIVATION_MILESTONE_ID: 'orion-drogue-deploy',
      }),
      T(V.VAMPartT, {
        ID: 'orion-mains',
        NAME: 'Orion Main Parachutes',
        KIND: V.visualAssetPartKind.OTHER,
        PARENT_PART_ID: 'orion-cm',
        GLTF_NODE_NAME: 'Orion_Main_Chutes',
        STAGE_NUMBER: -1,
        SEPARATION_MILESTONE_ID: 'orion-splashdown',
        ACTIVATION_MILESTONE_ID: 'orion-main-deploy',
      }),
    ],
  });
  const vamBack = wire('VAM', [['orion', vamOrion]], { populatedTables: ['VAM', 'VAMPart'] });
  assert.equal(vamBack.orion.go.PARTS[0].ACTIVATION_MILESTONE_ID, null, 'ordinary capsule part leaves ACTIVATION_MILESTONE_ID absent');
  assert.equal(vamBack.orion.go.PARTS[1].ACTIVATION_MILESTONE_ID, null, 'ordinary stage part leaves ACTIVATION_MILESTONE_ID absent');
  assert.equal(vamBack.orion.go.PARTS[2].ACTIVATION_MILESTONE_ID, 'orion-drogue-deploy');
  assert.equal(vamBack.orion.go.PARTS[2].SEPARATION_MILESTONE_ID, 'orion-main-deploy');
  assert.equal(vamBack.orion.go.PARTS[3].ACTIVATION_MILESTONE_ID, 'orion-main-deploy');
  assert.equal(vamBack.orion.go.PARTS[3].SEPARATION_MILESTONE_ID, 'orion-splashdown');

  // --- #2195 fixtures: Lunar Walker center ($EGP) + multi-body optical relay evidence ($ACH) + reference-only $SCN
  const E = mods.EGP;
  const egpLunarWalker = T(E.EGPT, {
    GROUP_ID: 'constellation:lunar-south-pole-elfo',
    NAME: 'Lunar South Pole 4-Sat ELFO Relay',
    MEMBERSHIP_MODE: E.egpMembershipMode.GENERATED,
    UPDATED_AT: '2026-12-21T00:00:00.000Z',
    WALKER: T(E.EGPWalkerT, {
      PATTERN: E.egpWalkerPattern.DELTA,
      TOTAL_SATELLITES: 4,
      PLANES: 4,
      PHASING: 1,
      INCLINATION: 56.2,
      ALTITUDE_KM: 4800.0,
      FIRST_RA_OF_ASC_NODE: 0.0,
      FIRST_MEAN_ANOMALY: 0.0,
      ECCENTRICITY: 0.6,
      ARG_OF_PERICENTER: 90.0,
      EPOCH: '2026-12-21T00:00:00Z',
      CENTER_NAME: 'MOON',
      CENTER_NAIF_ID: 301,
      BODY_RADIUS_KM: 1737.4,
      GM_KM3_S2: 4902.800066,
    }),
  });
  const egpEarthDefault = T(E.EGPT, {
    GROUP_ID: 'constellation:earth-leo-default',
    NAME: 'Earth LEO Default Walker',
    MEMBERSHIP_MODE: E.egpMembershipMode.GENERATED,
    UPDATED_AT: '2026-12-21T00:00:00.000Z',
    WALKER: T(E.EGPWalkerT, {
      PATTERN: E.egpWalkerPattern.DELTA,
      TOTAL_SATELLITES: 24,
      PLANES: 3,
      PHASING: 1,
      INCLINATION: 55.0,
      ALTITUDE_KM: 550.0,
      EPOCH: '2026-12-21T00:00:00Z',
    }),
  });
  const egpBack = wire('EGP', [['lunar', egpLunarWalker], ['earthDefault', egpEarthDefault]], {
    populatedTables: ['EGP', 'EGPWalker'],
  });
  assert.equal(egpBack.lunar.go.WALKER.CENTER_NAME, 'MOON');
  assert.equal(egpBack.lunar.go.WALKER.CENTER_NAIF_ID, 301);
  assert.equal(egpBack.lunar.go.WALKER.BODY_RADIUS_KM, 1737.4);
  assert.equal(egpBack.lunar.go.WALKER.GM_KM3_S2, 4902.800066);
  assert.equal(egpBack.earthDefault.go.WALKER.CENTER_NAME, null);
  assert.equal(egpBack.earthDefault.go.WALKER.CENTER_NAIF_ID, 0);

  const A = mods.ACH;
  const egpLunarCid = cidV1Raw(egpBack.lunar.js);
  const cdsFakeCid = cidV1Raw(Buffer.from('certified-lunar-cds-design'));
  const achAccepted = T(A.ACHT, {
    ANALYSIS_ID: 'ach-lunar-optical-relay-20261221',
    ENVELOPE_KIND: A.achEnvelopeKind.RESULT,
    RESULT_STATE: A.achResultState.ANSWERED,
    SEARCH_MODE: A.achSearchMode.DISCOVER_CYCLE_FREE,
    SOURCE_OBJECT_ID: 'SHACKLETON_RIM',
    MAX_HOPS: 3,
    STUDY_START_S: 0.0,
    STUDY_END_S: 86400.0,
    TOTAL_SERVICE_DURATION_S: 86400.0,
    SERVICE_AVAILABILITY_FRACTION: 1.0,
    LOST_DURATION_S: 0.0,
    DESTINATION_SITE_IDS: ['DSN_GOLDSTONE'],
    RELAY_CONFIG: T(A.ACHRelayConfigT, {
      EPOCH_UTC: '2026-12-21T00:00:00Z',
      STEP_SECONDS: 60.0,
      WAVELENGTH_NM: 1550.0,
      MIN_ELEVATION_DEG: 5.0,
      MAX_SLANT_RANGE_KM: 420000.0,
      MIN_MARGIN_DB: 3.0,
      MIN_SEPARATION_KM: 100.0,
      MIN_SEPARATION_DEG: 1.0,
      OCCULTING_BODY_NAIF_IDS: [301, 399],
      OPTICAL_ONLY: true,
      MAKE_BEFORE_BREAK: true,
    }),
    INPUT_REFERENCES: [
      T(A.ACHRecordRefT, { ROLE: 'source_site', STANDARD: '$SIT', REFERENCE_ID: 'site-shackleton', RECORD_ID: 'SHACKLETON_RIM', CID: cidV1Raw(Buffer.from('sit-shackleton')), BODY_NAIF_ID: 301 }),
      T(A.ACHRecordRefT, { ROLE: 'lunar_constellation', STANDARD: '$EGP', REFERENCE_ID: 'grp-lunar-elfo', RECORD_ID: egpLunarWalker.GROUP_ID, CID: egpLunarCid, BODY_NAIF_ID: 301 }),
      T(A.ACHRecordRefT, { ROLE: 'design', STANDARD: '$CDS', REFERENCE_ID: 'cds-lunar-elfo', RECORD_ID: 'cds-lunar-elfo', CID: cdsFakeCid, BODY_NAIF_ID: 301 }),
      T(A.ACHRecordRefT, { ROLE: 'destination_site', STANDARD: '$SIT', REFERENCE_ID: 'site-goldstone', RECORD_ID: 'DSN_GOLDSTONE', CID: cidV1Raw(Buffer.from('sit-goldstone')), BODY_NAIF_ID: 399 }),
    ],
    RELAY_PHASES: [
      T(A.ACHRelayNodePhaseT, {
        NODE_ID: 'LUNAR_RELAY_1',
        GROUP_ID: egpLunarWalker.GROUP_ID,
        CENTER_NAIF_ID: 301,
        PLANE_INDEX: 0,
        SLOT_INDEX: 0,
        RAAN_DEG: 0.0,
        PHASE_DEG: 0.0,
        INCLINATION_DEG: 56.2,
        SEMI_MAJOR_AXIS_KM: 6537.4,
        ECCENTRICITY: 0.6,
        ARG_OF_PERICENTER_DEG: 90.0,
        HAS_GEO_LONGITUDE: false,
      }),
      T(A.ACHRelayNodePhaseT, {
        NODE_ID: 'LUNAR_RELAY_4',
        GROUP_ID: egpLunarWalker.GROUP_ID,
        CENTER_NAIF_ID: 301,
        PLANE_INDEX: 3,
        SLOT_INDEX: 0,
        RAAN_DEG: 270.0,
        PHASE_DEG: 270.0,
        INCLINATION_DEG: 56.2,
        SEMI_MAJOR_AXIS_KM: 6537.4,
        ECCENTRICITY: 0.6,
        ARG_OF_PERICENTER_DEG: 90.0,
        HAS_GEO_LONGITUDE: false,
      }),
      T(A.ACHRelayNodePhaseT, {
        NODE_ID: 'GEO_RELAY_1',
        GROUP_ID: 'constellation:earth-geo-optical',
        CENTER_NAIF_ID: 399,
        PLANE_INDEX: 0,
        SLOT_INDEX: 0,
        RAAN_DEG: 0.0,
        PHASE_DEG: 0.0,
        INCLINATION_DEG: 0.0,
        SEMI_MAJOR_AXIS_KM: 42164.0,
        ECCENTRICITY: 0.0,
        ARG_OF_PERICENTER_DEG: 0.0,
        HAS_GEO_LONGITUDE: true,
        GEO_LONGITUDE_DEG: -115.0,
      }),
    ],
    SEPARATION_EVIDENCE: T(A.ACHSeparationEvidenceT, {
      CHECKED: true,
      ACCEPTED: true,
      COLLIDING: false,
      MIN_SEPARATION_KM: 5177.133,
      MIN_SEPARATION_DEG: 42.5,
      WORST_TIME_S: 14400.0,
      WORST_EPOCH_UTC: '2026-12-21T04:00:00Z',
      WORST_PAIR_A_ID: 'LUNAR_RELAY_1',
      WORST_PAIR_B_ID: 'LUNAR_RELAY_4',
      THRESHOLD_KM: 100.0,
      THRESHOLD_DEG: 1.0,
    }),
    ROUTED_INTERVALS: [
      T(A.ACHRoutedIntervalT, {
        SEGMENT_INDEX: 0,
        START_S: 0.0,
        END_S: 21600.0,
        DURATION_S: 21600.0,
        START_EPOCH_UTC: '2026-12-21T00:00:00Z',
        END_EPOCH_UTC: '2026-12-21T06:00:00Z',
        PATH_ID: 'SHACKLETON_RIM->LUNAR_RELAY_4->GEO_RELAY_1->DSN_GOLDSTONE',
        HOP_NODE_IDS: ['SHACKLETON_RIM', 'LUNAR_RELAY_4', 'GEO_RELAY_1', 'DSN_GOLDSTONE'],
        HOP_LINK_IDS: ['hop-shackleton-lr4', 'hop-lr4-geo1', 'hop-geo1-goldstone'],
        MIN_MARGIN_DB: 10.252,
        MAX_LATENCY_S: 1.42,
        AVAILABLE_PATH_COUNT: 2,
        MAKE_BEFORE_BREAK: true,
      }),
      T(A.ACHRoutedIntervalT, {
        SEGMENT_INDEX: 1,
        START_S: 21600.0,
        END_S: 43200.0,
        DURATION_S: 21600.0,
        START_EPOCH_UTC: '2026-12-21T06:00:00Z',
        END_EPOCH_UTC: '2026-12-21T12:00:00Z',
        PATH_ID: 'SHACKLETON_RIM->LUNAR_RELAY_1->GEO_RELAY_1->DSN_GOLDSTONE',
        HOP_NODE_IDS: ['SHACKLETON_RIM', 'LUNAR_RELAY_1', 'GEO_RELAY_1', 'DSN_GOLDSTONE'],
        HOP_LINK_IDS: ['hop-shackleton-lr1', 'hop-lr1-geo1', 'hop-geo1-goldstone'],
        MIN_MARGIN_DB: 11.125,
        MAX_LATENCY_S: 1.41,
        AVAILABLE_PATH_COUNT: 2,
        HANDOVER_FROM_PATH_ID: 'SHACKLETON_RIM->LUNAR_RELAY_4->GEO_RELAY_1->DSN_GOLDSTONE',
        MAKE_BEFORE_BREAK: true,
      }),
    ],
  });

  const achRejected = T(A.ACHT, {
    ANALYSIS_ID: 'ach-lunar-coincident-rejected',
    ENVELOPE_KIND: A.achEnvelopeKind.RESULT,
    RESULT_STATE: A.achResultState.REFUSED,
    ERROR_CODE: 'COINCIDENT_RELAYS',
    ERROR_MESSAGE: 'Lunar relays 1 and 2 coincide at 0.000 km separation',
    SEPARATION_EVIDENCE: T(A.ACHSeparationEvidenceT, {
      CHECKED: true,
      ACCEPTED: false,
      COLLIDING: true,
      MIN_SEPARATION_KM: 0.0,
      MIN_SEPARATION_DEG: 0.0,
      WORST_TIME_S: 0.0,
      WORST_EPOCH_UTC: '2026-12-21T00:00:00Z',
      WORST_PAIR_A_ID: 'LUNAR_RELAY_1',
      WORST_PAIR_B_ID: 'LUNAR_RELAY_2',
      THRESHOLD_KM: 100.0,
      THRESHOLD_DEG: 1.0,
      REJECTION_REASON: 'Pair separation 0.000 km < 100.000 km threshold',
    }),
  });

  const achBack = wire('ACH', [['accepted', achAccepted], ['rejected', achRejected]], {
    populatedTables: ['ACH', 'ACHRelayConfig', 'ACHRecordRef', 'ACHRelayNodePhase', 'ACHSeparationEvidence', 'ACHRoutedInterval'],
  });
  assert.equal(achBack.accepted.go.RELAY_CONFIG.WAVELENGTH_NM, 1550.0);
  assert.deepEqual(achBack.accepted.go.RELAY_CONFIG.OCCULTING_BODY_NAIF_IDS, [301, 399]);
  assert.equal(achBack.accepted.go.SEPARATION_EVIDENCE.ACCEPTED, true);
  assert.equal(achBack.accepted.go.SEPARATION_EVIDENCE.MIN_SEPARATION_KM, 5177.133);
  assert.equal(achBack.accepted.go.ROUTED_INTERVALS.length, 2);
  assert.equal(achBack.accepted.go.ROUTED_INTERVALS[1].HANDOVER_FROM_PATH_ID, achAccepted.ROUTED_INTERVALS[0].PATH_ID);
  assert.equal(achBack.rejected.go.SEPARATION_EVIDENCE.ACCEPTED, false);
  assert.equal(achBack.rejected.go.SEPARATION_EVIDENCE.COLLIDING, true);

  const S = mods.SCN;
  const achAcceptedCid = cidV1Raw(achBack.accepted.js);
  const scnRelay = T(S.SCNT, {
    SCENARIO_ID: 'spaceaware-scenario/2/2026-12-21T00:00:00Z',
    TITLE: 'Lunar South Pole Optical Relay',
    EPOCH: '2026-12-21T00:00:00Z',
    REFERENCES: [
      T(S.SCNReferenceT, {
        REFERENCE_ID: 'grp-lunar-elfo',
        NAME: 'Lunar South Pole 4-Sat ELFO Relay',
        REFERENCE_KIND: S.scenarioReferenceKind.GROUP,
        CONSTELLATION_DESIGN_CID: cdsFakeCid,
        ACCESS_CHAIN_CID: achAcceptedCid,
      }),
    ],
  });
  const scnBack = wire('SCN', [['relay', scnRelay]], { populatedTables: ['SCN', 'SCNReference'] });
  assert.equal(scnBack.relay.go.REFERENCES[0].CONSTELLATION_DESIGN_CID, cdsFakeCid);
  assert.equal(scnBack.relay.go.REFERENCES[0].ACCESS_CHAIN_CID, achAcceptedCid);

  // Dropped-field controls across C++ & Go (one per issue)
  const ppeDropCtrl = wire('PPE', [['rev2', ppeRev2]], {
    populatedTables: ['PPE', 'PPEPositionRecord', 'PPEIntervalProvenance', 'PPEInputLink', 'PVN'],
    tag: 'ctrlppe',
    cppDrop: 'if (s->MISSION_ID()) x.add_MISSION_ID(v_MISSION_ID);',
  });
  assert.equal(ppeDropCtrl.rev2.cpp.MISSION_ID, null, 'C++ dropped PPE.MISSION_ID caught');

  const vamDropCtrl = wire('VAM', [['orion', vamOrion]], {
    populatedTables: ['VAM', 'VAMPart'],
    tag: 'ctrlvam',
    goDrop: ['if v_ACTIVATION_MILESTONE_ID != 0 { VAMPartAddACTIVATION_MILESTONE_ID(b, v_ACTIVATION_MILESTONE_ID) }', '_ = v_ACTIVATION_MILESTONE_ID'],
  });
  assert.equal(vamDropCtrl.orion.go.PARTS[2].ACTIVATION_MILESTONE_ID, null, 'Go dropped VAMPart.ACTIVATION_MILESTONE_ID caught');

  const egpDropCtrl = wire('EGP', [['lunar', egpLunarWalker]], {
    populatedTables: ['EGP', 'EGPWalker'],
    tag: 'ctrlegp',
    cppDrop: 'x.add_CENTER_NAIF_ID(s->CENTER_NAIF_ID());',
  });
  assert.equal(egpDropCtrl.lunar.cpp.WALKER.CENTER_NAIF_ID, 0, 'C++ dropped EGPWalker.CENTER_NAIF_ID caught');

  const achDropCtrl = wire('ACH', [['accepted', achAccepted]], {
    populatedTables: ['ACH', 'ACHRelayConfig', 'ACHRecordRef', 'ACHRelayNodePhase', 'ACHSeparationEvidence', 'ACHRoutedInterval'],
    tag: 'ctrlach',
    goDrop: ['if v_SEPARATION_EVIDENCE != 0 { ACHAddSEPARATION_EVIDENCE(b, v_SEPARATION_EVIDENCE) }', '_ = v_SEPARATION_EVIDENCE'],
  });
  assert.equal(achDropCtrl.accepted.go.SEPARATION_EVIDENCE, null, 'Go dropped ACH.SEPARATION_EVIDENCE caught');

  // ---- c. flatc strict JSON <-> binary round trips across all 6 standards.
  const flatc = await FlatcRunner.init();
  const buildSchemaInput = (code) => {
    const files = {};
    const visit = (rel) => {
      if (files[rel]) return;
      const text = fs.readFileSync(path.join(root, rel.slice(1)), 'utf8');
      files[rel] = text;
      for (const m of text.matchAll(/^\s*include\s+"([^"]+)"\s*;/gm)) {
        visit(path.posix.normalize(path.posix.join(path.posix.dirname(rel), m[1])));
      }
    };
    const entry = `/schema/${code}/main.fbs`;
    visit(entry);
    return { entry, files };
  };

  for (const [code, original] of [
    ['MLS', mlsRev2],
    ['PPE', ppeRev2],
    ['VAM', vamOrion],
    ['EGP', egpLunarWalker],
    ['ACH', achAccepted],
    ['SCN', scnRelay],
  ]) {
    const schemaInput = buildSchemaInput(code);
    const bin = codecs[code].encode(original);
    const sized = new Uint8Array(4 + bin.length);
    new DataView(sized.buffer).setUint32(0, bin.length, true);
    sized.set(bin, 4);
    const jsonText = flatc.generateJSON(schemaInput, { path: `/${code}.bin`, data: sized }, { strictJson: true });
    const parsed = JSON.parse(jsonText.replace(/:\s*[-+]?(nan|inf|infinity)\b/gi, ': null'));
    const knownKeys = new Set([...models[code].tables.values()].flatMap((t) => t.fields.map((f) => f.name)));
    const walk = (v) => {
      if (Array.isArray(v)) return v.forEach(walk);
      if (v && typeof v === 'object') {
        for (const [k, x] of Object.entries(v)) {
          assert.ok(knownKeys.has(k) && k === k.toUpperCase(), `${code} strict JSON key ${k} matches IDL`);
          walk(x);
        }
      }
    };
    walk(parsed);
    const roundBin = flatc.generateBinary(schemaInput, jsonText).subarray(4);
    assert.deepStrictEqual(plain(codecs[code].decode(roundBin)), plain(original), `${code}: flatc JSON <-> binary exact`);
  }

  // ---- d. Bidirectional cross-release compatibility against origin/main (1.371.0) for all 6 standards.
  const priorMods = Object.fromEntries(await Promise.all(
    TOUCHED.map(async (c) => [c, await import(pathToFileURL(path.join(prior, `lib/js/${c}/main.js`)))]),
  ));
  const encodePrior = (code, o) => {
    const b = new fb.Builder(2048);
    priorMods[code][code][`finish${code}Buffer`](b, o.pack(b));
    return Buffer.from(b.asUint8Array());
  };
  const decodePrior = (code, bytes) => priorMods[code][code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(bytes))).unpack();

  // Historical 1.371.0 records -> decoded by 1.372.0 (new fields cleanly null/default)
  const histMls = codecs.MLS.decode(encodePrior('MLS', T(priorMods.MLS.MLST, { ID: 'mls-old', NAME: 'Old', MISSION_ID: 'legacy' })));
  assert.equal(histMls.OBJECT_NAME, null);
  assert.equal(histMls.OBJECT_NAIF_ID, 0);
  assert.equal(histMls.TRAJECTORY_START_EPOCH, null);
  assert.equal(histMls.SUPERSEDES_MLS_CID, null);

  const histPpe = codecs.PPE.decode(encodePrior('PPE', T(priorMods.PPE.PPET, { CENTER_NAME: 'EARTH', OBJECT_NAIF_ID: 25544, CENTER_NAIF_ID: 399 })));
  assert.equal(histPpe.MISSION_ID, null);
  assert.equal(histPpe.REVISION_ID, null);
  assert.deepEqual(histPpe.INTERVAL_PROVENANCE, []);
  assert.deepEqual(histPpe.INPUT_LINKS, []);

  const histVam = codecs.VAM.decode(encodePrior('VAM', T(priorMods.VAM.VAMT, {
    ID: 'vam-old',
    ENTITY_ID: 'ent-old',
    PARTS: [T(priorMods.VAM.VAMPartT, { ID: 'stage1', SEPARATION_MILESTONE_ID: 'meco' })],
  })));
  assert.equal(histVam.PARTS[0].SEPARATION_MILESTONE_ID, 'meco');
  assert.equal(histVam.PARTS[0].ACTIVATION_MILESTONE_ID, null);

  const histEgp = codecs.EGP.decode(encodePrior('EGP', T(priorMods.EGP.EGPT, {
    GROUP_ID: 'grp-old',
    NAME: 'Old Walker',
    UPDATED_AT: '2026-12-01T00:00:00.000Z',
    WALKER: T(priorMods.EGP.EGPWalkerT, { TOTAL_SATELLITES: 12, PLANES: 3, ALTITUDE_KM: 600.0 }),
  })));
  assert.equal(histEgp.WALKER.CENTER_NAME, null);
  assert.equal(histEgp.WALKER.CENTER_NAIF_ID, 0);
  assert.equal(histEgp.WALKER.BODY_RADIUS_KM, 0);

  const histAch = codecs.ACH.decode(encodePrior('ACH', T(priorMods.ACH.ACHT, { ANALYSIS_ID: 'ach-old', MAX_HOPS: 2 })));
  assert.equal(histAch.RELAY_CONFIG, null);
  assert.deepEqual(histAch.INPUT_REFERENCES, []);
  assert.deepEqual(histAch.RELAY_PHASES, []);
  assert.equal(histAch.SEPARATION_EVIDENCE, null);
  assert.deepEqual(histAch.ROUTED_INTERVALS, []);

  const histScn = codecs.SCN.decode(encodePrior('SCN', T(priorMods.SCN.SCNT, {
    SCENARIO_ID: 'scn-old',
    REFERENCES: [T(priorMods.SCN.SCNReferenceT, { REFERENCE_ID: 'ref-1', MILESTONES_CID: 'bafkrei-mls' })],
  })));
  assert.equal(histScn.REFERENCES[0].MILESTONES_CID, 'bafkrei-mls');
  assert.equal(histScn.REFERENCES[0].CONSTELLATION_DESIGN_CID, null);
  assert.equal(histScn.REFERENCES[0].ACCESS_CHAIN_CID, null);

  // New 1.372.0 records -> decoded by 1.371.0 (all prior fields preserved intact)
  assert.equal(decodePrior('MLS', mlsBack.rev2.js).MISSION_ID, 'artemis-ii');
  assert.equal(decodePrior('PPE', ppeBack.rev2.js).OBJECT_NAIF_ID, -1024);
  assert.equal(decodePrior('VAM', vamBack.orion.js).PARTS[2].SEPARATION_MILESTONE_ID, 'orion-main-deploy');
  assert.equal(decodePrior('EGP', egpBack.lunar.js).WALKER.TOTAL_SATELLITES, 4);
  assert.equal(decodePrior('ACH', achBack.accepted.js).SERVICE_AVAILABILITY_FRACTION, 1.0);
  assert.equal(decodePrior('SCN', scnBack.relay.js).REFERENCES[0].REFERENCE_ID, 'grp-lunar-elfo');

  console.log(
    `PASS additive-wave-2090-2173-2195: ${TOUCHED.map((c) => `$${c} ${versions[c]}`).join(', ')}; ` +
    `${unchanged} untouched schemas byte-identical; JS<->C++<->Go<->JS wire + dropped-field controls + ` +
    `flatc JSON + 1.371.0<->1.372.0 cross-release compat OK`,
  );
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
