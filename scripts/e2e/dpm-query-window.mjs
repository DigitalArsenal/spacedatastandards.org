#!/usr/bin/env node
// End-to-end verification for #2111 & #2151 ($DPM 1.0.12 -> 1.0.13):
//   - #2111: Signed record window table `DPMRecordWindow` (`RECORD_OFFSET`,
//     `REQUESTED_LIMIT`, `TOTAL_RECORD_COUNT`) appended as optional
//     `DPMQueryBinding.RECORD_WINDOW`.
//   - #2151: Complete typed FlatSQL selection appended to `DPMQueryBinding`
//     (`PUBLICATION_CUTOFF`, `PUBLICATION_SOURCE_CUTOFF`,
//     `PUBLICATION_SOURCE_SEQUENCES`, `EPOCH_DAY`, `HAS_NORAD_CAT_ID`,
//     `NORAD_CAT_ID`, `ENTITY_ID`, `OBJECT_TYPE`, `OPS_STATUS_CODE`,
//     `ACTIVE_PAYLOADS`, `CA_READY_RESIDENT_SET`, `ALLOW_LARGE_RESULT_SET`,
//     `ORDER_BY_CID`) plus deterministic non-JSON `CANONICAL_QUERY` and
//     `QUERY_SHA256` derivation rules.
//
// Proves:
//   a. IDL, ordinal, version-bump, and Field Explorer schema guards against
//      origin/main (351 untouched standards byte-identical, exact append-only
//      delta on DPMQueryBinding + new DPMRecordWindow table);
//   b. JS -> C++ -> Go -> JS byte-exact wire round trips for paginated,
//      zero-NORAD, and unpaginated/default $DPM records, plus C++ and Go
//      dropped-field controls;
//   c. flatc strict JSON <-> binary round trips and lib/fbjson + lib/json
//      completeness;
//   d. Cross-release compatibility against origin/main (1.370.0) JS bindings
//      both ways (historical $DPM bytes decode cleanly with RECORD_WINDOW=null
//      and new fields at defaults; new bytes decode on 1.370.0 unchanged on
//      all prior fields);
//   e. Cryptographically signed (Ed25519) multi-page batch assembly (250 rows:
//      two full pages of 100 + short final window of 50), deterministic
//      non-JSON canonical query derivation (refusing JSON), and fail-closed
//      rejection of reordered pages, omitted middle/final pages, substituted
//      pages/shards, substituted publication snapshots, and post-sign tampering.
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

const EXPECTED_DPM_RECORD_WINDOW = [
  'RECORD_OFFSET:uint64=',
  'REQUESTED_LIMIT:uint64=',
  'TOTAL_RECORD_COUNT:uint64=',
];

const EXPECTED_APPENDED_QUERY_FIELDS = [
  'RECORD_WINDOW:DPMRecordWindow=',
  'PUBLICATION_CUTOFF:uint64=',
  'PUBLICATION_SOURCE_CUTOFF:uint64=',
  'PUBLICATION_SOURCE_SEQUENCES:[uint64]=',
  'EPOCH_DAY:string=',
  'HAS_NORAD_CAT_ID:bool=false',
  'NORAD_CAT_ID:uint32=',
  'ENTITY_ID:string=',
  'OBJECT_TYPE:string=',
  'OPS_STATUS_CODE:string=',
  'ACTIVE_PAYLOADS:bool=false',
  'CA_READY_RESIDENT_SET:bool=false',
  'ALLOW_LARGE_RESULT_SET:bool=false',
  'ORDER_BY_CID:bool=false',
];

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-dpm-query-window-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, {
  cwd,
  encoding: 'utf8',
  stdio: ['ignore', 'pipe', 'pipe'],
  maxBuffer: 256 * 1024 * 1024,
});
const CXX = process.env.CXX || 'c++';
const T = (C, o) => Object.assign(new C(), o);
const sha256Hex = (data) => crypto.createHash('sha256').update(data).digest('hex');

/**
 * URL query-value escaping matching Go's `url.QueryEscape` / RFC 3986
 * `application/x-www-form-urlencoded` rules for byte-deterministic
 * `CANONICAL_QUERY` generation across Go and JS/TS consumers.
 */
function queryEscape(str) {
  return encodeURIComponent(str)
    .replace(/%20/g, '+')
    .replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
}

/**
 * Deterministic non-JSON canonical query derivation from a typed
 * `DPMQueryBindingT` per `schema/DPM/main.fbs`.
 */
function buildCanonicalQueryFromTyped(q) {
  const pairs = [];
  const addStr = (k, v) => {
    const s = typeof v === 'string' ? v : '';
    if (s.length > 0) pairs.push(`${k}=${queryEscape(s)}`);
  };
  const addSortedList = (k, list) => {
    const clean = [...new Set((list ?? []).map((x) => (typeof x === 'string' ? x : '')).filter(Boolean))].sort();
    if (clean.length > 0) addStr(k, clean.join(','));
  };
  const addBool = (k, v) => {
    if (v === true) pairs.push(`${k}=true`);
  };
  const addPositiveU64 = (k, v) => {
    const n = BigInt(v ?? 0n);
    if (n > 0n) pairs.push(`${k}=${n.toString(10)}`);
  };

  // Exact ascending ASCII lexicographical order of keys (21 canonical keys):
  addBool('activePayloads', q.ACTIVE_PAYLOADS);
  addBool('allowLargeResultSet', q.ALLOW_LARGE_RESULT_SET);
  addSortedList('batchId', q.BATCH_IDS);
  addBool('caReadyResidentSet', q.CA_READY_RESIDENT_SET);
  addStr('day', q.EPOCH_DAY);
  addStr('entityId', q.ENTITY_ID);
  addStr('from', q.WINDOW_START);
  if (q.RECORD_WINDOW) {
    pairs.push(`limit=${BigInt(q.RECORD_WINDOW.REQUESTED_LIMIT ?? 0n).toString(10)}`);
  }
  if (q.HAS_NORAD_CAT_ID) {
    pairs.push(`noradCatId=${Number(q.NORAD_CAT_ID ?? 0) >>> 0}`);
  }
  addStr('objectType', q.OBJECT_TYPE);
  if (q.RECORD_WINDOW) {
    pairs.push(`offset=${BigInt(q.RECORD_WINDOW.RECORD_OFFSET ?? 0n).toString(10)}`);
  }
  addStr('opsStatusCode', q.OPS_STATUS_CODE);
  addBool('orderByCid', q.ORDER_BY_CID);
  addSortedList('providerId', q.PROVIDER_IDS);
  addPositiveU64('publicationCutoff', q.PUBLICATION_CUTOFF);
  addPositiveU64('publicationSourceCutoff', q.PUBLICATION_SOURCE_CUTOFF);
  if (Array.isArray(q.PUBLICATION_SOURCE_SEQUENCES) && q.PUBLICATION_SOURCE_SEQUENCES.length > 0) {
    addStr(
      'publicationSourceSequences',
      q.PUBLICATION_SOURCE_SEQUENCES.map((s) => BigInt(s).toString(10)).join(','),
    );
  }
  addSortedList('schemaName', q.SCHEMA_NAMES);
  addSortedList('sourceName', q.SOURCE_NAMES);
  addStr('to', q.WINDOW_END);
  if (q.RECORD_WINDOW) {
    pairs.push(`totalRecordCount=${BigInt(q.RECORD_WINDOW.TOTAL_RECORD_COUNT ?? 0n).toString(10)}`);
  }

  return pairs.join('&');
}

try {
  // ---- a. IDL, ordinal, version-bump, and Field Explorer schema guards.
  run(process.execPath, [path.join(root, 'scripts/checkReservedEnumNames.mjs')], root);
  run(process.execPath, [path.join(root, 'scripts/checkRecordTypeOrdinals.mjs')], root);
  run(process.execPath, [path.join(root, 'scripts/check-epm-published-profile.mjs'), '--self'], root);

  const prior = path.join(tmp, 'prior');
  fs.mkdirSync(prior);
  run('sh', ['-c', `git -C "${root}" archive ${PRIOR_REF} schema lib/js/DPM | tar -x -C "${prior}"`]);
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));

  const dirs = fs.readdirSync(schemaRoot).filter((d) => fs.existsSync(path.join(schemaRoot, d, 'main.fbs'))).sort();
  const priorDirs = fs.readdirSync(path.join(prior, 'schema')).filter((d) => fs.existsSync(path.join(prior, 'schema', d, 'main.fbs'))).sort();
  assert.deepEqual(dirs, priorDirs, 'no standard added or removed');

  let unchanged = 0;
  for (const dir of dirs) {
    if (dir === 'DPM') continue;
    assert.equal(
      fs.readFileSync(path.join(schemaRoot, dir, 'main.fbs'), 'utf8'),
      fs.readFileSync(path.join(prior, 'schema', dir, 'main.fbs'), 'utf8'),
      `$${dir} is byte-identical to ${PRIOR_REF}`,
    );
    unchanged += 1;
  }

  const nowText = fs.readFileSync(path.join(schemaRoot, 'DPM/main.fbs'), 'utf8');
  const wasText = fs.readFileSync(path.join(prior, 'schema/DPM/main.fbs'), 'utf8');
  const nowVer = versionOf(nowText);
  const wasVer = versionOf(wasText);
  const [wMaj, wMin, wPat] = wasVer.split('.').map(Number);
  assert.equal(nowVer, `${wMaj}.${wMin}.${wPat + 1}`, `$DPM version bumped by one patch (${wasVer} -> ${nowVer})`);

  const nowModel = parseIdl(schemaRoot, 'DPM');
  const wasModel = parseIdl(path.join(prior, 'schema'), 'DPM');
  const kinds = (model) => {
    const out = new Map();
    for (const [n, x] of model.tables) out.set(`T${n}`, x.fields.map(fieldSig));
    for (const [n, e] of model.enums) out.set(`E${n}`, [e.base, ...e.members.map((m) => `${m.name}=${m.value}`)]);
    return out;
  };
  const nowKinds = kinds(nowModel);
  const wasKinds = kinds(wasModel);

  for (const [key, sig] of wasKinds) {
    assert.ok(nowKinds.has(key), `DPM: ${key} is preserved`);
    if (key === 'TDPMQueryBinding') {
      assert.deepEqual(nowKinds.get(key).slice(0, sig.length), sig, 'DPMQueryBinding: slots 0..12 untouched');
      assert.deepEqual(
        nowKinds.get(key).slice(sig.length),
        EXPECTED_APPENDED_QUERY_FIELDS,
        'DPMQueryBinding: exact append-only delta',
      );
      for (const f of nowModel.tables.get('DPMQueryBinding').fields.slice(sig.length)) {
        assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `DPMQueryBinding.${f.name}: UPPER_SNAKE_CASE`);
        assert.equal(LIBC_MACROS.has(f.name), false, `DPMQueryBinding.${f.name}: no libc macro collision`);
      }
    } else {
      assert.deepEqual(nowKinds.get(key), sig, `DPM: ${key} is unchanged`);
    }
  }
  const newTables = [...nowModel.tables.keys()].filter((k) => !wasModel.tables.has(k));
  assert.deepEqual(newTables, ['DPMRecordWindow'], 'DPM: only DPMRecordWindow added');
  assert.deepEqual(nowKinds.get('TDPMRecordWindow'), EXPECTED_DPM_RECORD_WINDOW, 'DPMRecordWindow fields exact');
  for (const f of nowModel.tables.get('DPMRecordWindow').fields) {
    assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `DPMRecordWindow.${f.name}: UPPER_SNAKE_CASE`);
    assert.equal(LIBC_MACROS.has(f.name), false, `DPMRecordWindow.${f.name}: no libc macro collision`);
  }
  assert.deepEqual(
    [...nowModel.enums.keys()].filter((k) => !wasModel.enums.has(k)),
    [],
    'DPM: no new enums added',
  );

  // Guard lib/fbjson & lib/json completeness + Field Explorer root/link resolution
  const dpmFbJson = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/DPM/main.fb.schema.json'), 'utf8'));
  const dpmJson = JSON.parse(fs.readFileSync(path.join(root, 'lib/json/DPM/main.schema.json'), 'utf8'));
  assert.equal(dpmFbJson['x-flatbuffer-root-type'], 'DPM');
  assert.equal(resolveSchemaRootDefinitionName(dpmFbJson, 'DPM'), 'DPM');
  assert.ok(parseSchemaFields(dpmFbJson, 'DPM').some((f) => f.name === 'QUERY'));
  const explorerDefs = parseSchemaFieldDefinitions(dpmFbJson, 'DPM');
  const qbDef = explorerDefs.find((d) => d.name === 'DPMQueryBinding');
  const rwDef = explorerDefs.find((d) => d.name === 'DPMRecordWindow');
  assert.ok(qbDef && rwDef, 'Field Explorer exposes DPMQueryBinding and DPMRecordWindow');
  const rwField = qbDef.fields.find((f) => f.name === 'RECORD_WINDOW');
  assert.deepEqual(rwField.typeParts, [{ text: 'DPMRecordWindow', definitionName: 'DPMRecordWindow' }]);

  for (const schemaObj of [dpmFbJson, dpmJson]) {
    assert.ok(schemaObj.definitions?.DPMRecordWindow?.properties, 'schema defines DPMRecordWindow');
    for (const k of ['RECORD_OFFSET', 'REQUESTED_LIMIT', 'TOTAL_RECORD_COUNT']) {
      assert.ok(k in schemaObj.definitions.DPMRecordWindow.properties, `DPMRecordWindow.${k} in JSON schema`);
    }
    for (const k of [
      'RECORD_WINDOW',
      'PUBLICATION_CUTOFF',
      'PUBLICATION_SOURCE_CUTOFF',
      'PUBLICATION_SOURCE_SEQUENCES',
      'EPOCH_DAY',
      'HAS_NORAD_CAT_ID',
      'NORAD_CAT_ID',
      'ENTITY_ID',
      'OBJECT_TYPE',
      'OPS_STATUS_CODE',
      'ACTIVE_PAYLOADS',
      'CA_READY_RESIDENT_SET',
      'ALLOW_LARGE_RESULT_SET',
      'ORDER_BY_CID',
    ]) {
      assert.ok(k in schemaObj.definitions.DPMQueryBinding.properties, `DPMQueryBinding.${k} in JSON schema`);
    }
  }

  // ---- b. JS -> C++ -> Go -> JS byte-exact wire round trips + dropped-field controls.
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const D = await import(pathToFileURL(path.join(root, 'lib/js/DPM/main.js')));

  const encodeDpm = (o) => {
    const b = new fb.Builder(4096);
    D.DPM.finishDPMBuffer(b, o.pack(b));
    return Buffer.from(b.asUint8Array());
  };
  const decodeDpm = (bytes) => D.DPM.getRootAsDPM(new fb.ByteBuffer(new Uint8Array(bytes))).unpack();

  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'C++ flatbuffers headers present');
  fs.writeFileSync(
    path.join(tmp, 'go.mod'),
    'module sdsdpmquerywindow\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n',
  );

  const wire = (messages, { populatedTables, tag = 'wire', cppDrop = null, goDrop = null }) => {
    const dir = path.join(tmp, `${tag}-DPM`);
    fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encodeDpm(o));

    let cppSource = cppCopySource({ model: nowModel, root: 'DPM', include: 'DPM/main_generated.h', populated: populatedTables });
    let goSource = goCopySource({ model: nowModel, root: 'DPM', pkg: 'DPM', populated: populatedTables });
    if (cppDrop) {
      assert.ok(cppSource.includes(cppDrop), `DPM C++ control matches ${cppDrop}`);
      cppSource = cppSource.replace(cppDrop, '');
    }
    if (goDrop) {
      assert.ok(goSource.includes(goDrop), `DPM Go control matches ${goDrop}`);
      goSource = goSource.replace(goDrop, '');
    }

    run('tar', ['-xzf', path.join(root, 'dist/DPM/DPM.cpp.tar.gz'), '-C', path.join(dir, 'cpp')]);
    fs.writeFileSync(path.join(dir, 'copy.cpp'), cppSource);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);

    const goDir = path.join(tmp, `${tag}DPM`);
    run('cp', ['-R', path.join(root, 'lib/go/DPM'), goDir]);
    run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goSource);
    fs.mkdirSync(path.join(tmp, `run${tag}DPM`));
    fs.writeFileSync(
      path.join(tmp, `run${tag}DPM/main.go`),
      `package main\nimport (\n "os"\n p "sdsdpmquerywindow/${tag}DPM"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`,
    );
    run('go', ['run', '-mod=mod', `./run${tag}DPM`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);

    const back = {};
    for (const [name, o] of messages) {
      const js = fs.readFileSync(file(name, 'js'));
      const first = decodeDpm(js);
      assert.deepStrictEqual(first, o, `DPM/${name}: JS changed a field`);
      back[name] = {
        js,
        first,
        cpp: decodeDpm(fs.readFileSync(file(name, 'cpp'))),
        go: decodeDpm(fs.readFileSync(file(name, 'go'))),
      };
      if (!cppDrop && !goDrop) {
        for (const leg of ['cpp', 'go']) {
          assert.deepStrictEqual(back[name][leg], first, `DPM/${name}: ${leg} changed a field`);
          assert.equal(Buffer.compare(encodeDpm(back[name][leg]), js), 0, `DPM/${name}: ${leg} re-encodes byte-identical`);
        }
      }
    }
    return back;
  };

  const makeBinding = (fields) => {
    const q = T(D.DPMQueryBindingT, {
      QUERY_ENGINE: 'FlatSQL',
      QUERY_ENGINE_VERSION: '3.12.6',
      CANONICAL_ORDER: 'FlatSQL export order v1',
      QUERY_PROTOCOL: '/sdn/dataset-query/1.0.0',
      RESULT_SHA256: sha256Hex('ordered-result-placeholder'),
      ...fields,
    });
    const canonical = buildCanonicalQueryFromTyped(q);
    q.CANONICAL_QUERY = canonical;
    q.QUERY_SHA256 = sha256Hex(canonical);
    return q;
  };

  const fullQuery = makeBinding({
    SCHEMA_NAMES: ['OMM.fbs'],
    PROVIDER_IDS: ['12D3KooWProviderA'],
    SOURCE_NAMES: ['celestrak-gp'],
    BATCH_IDS: ['batch-2026-12-21-01'],
    WINDOW_START: '2026-12-21T00:00:00Z',
    WINDOW_END: '2026-12-21T23:59:59Z',
    RECORD_WINDOW: T(D.DPMRecordWindowT, {
      RECORD_OFFSET: 100n,
      REQUESTED_LIMIT: 100n,
      TOTAL_RECORD_COUNT: 250n,
    }),
    PUBLICATION_CUTOFF: 4200n,
    PUBLICATION_SOURCE_CUTOFF: 912n,
    PUBLICATION_SOURCE_SEQUENCES: [910n, 911n, 912n],
    EPOCH_DAY: '2026-12-21',
    HAS_NORAD_CAT_ID: true,
    NORAD_CAT_ID: 25544,
    ENTITY_ID: 'sat-25544',
    OBJECT_TYPE: 'PAYLOAD',
    OPS_STATUS_CODE: 'OPERATIONAL',
    ACTIVE_PAYLOADS: true,
    CA_READY_RESIDENT_SET: true,
    ALLOW_LARGE_RESULT_SET: true,
    ORDER_BY_CID: true,
  });

  const zeroNoradQuery = makeBinding({
    SCHEMA_NAMES: ['CAT.fbs'],
    RECORD_WINDOW: T(D.DPMRecordWindowT, {
      RECORD_OFFSET: 0n,
      REQUESTED_LIMIT: 50n,
      TOTAL_RECORD_COUNT: 50n,
    }),
    HAS_NORAD_CAT_ID: true,
    NORAD_CAT_ID: 0,
  });

  const unpaginatedQuery = makeBinding({
    SCHEMA_NAMES: ['OMM.fbs'],
    PROVIDER_IDS: ['12D3KooWProviderA'],
    SOURCE_NAMES: ['celestrak-gp'],
    RECORD_WINDOW: null,
  });

  const makeManifest = (updateId, query) => T(D.DPMT, {
    VERSION: '1.0.13',
    DATASET_ID: 'ds:celestrak:gp',
    UPDATE_ID: updateId,
    FILE_ID: `provider-a:gp:OMM.fbs:${updateId}`,
    PROVIDER_PEER_ID: '12D3KooWProviderA',
    PUBLISH_TIMESTAMP: '2026-12-21T12:00:00Z',
    QUERY: query,
    SIGNATURE_TYPE: 'Ed25519',
  });

  const dpmPopulated = makeManifest('upd-full', fullQuery);
  const dpmZeroNorad = makeManifest('upd-norad-zero', zeroNoradQuery);
  const dpmUnpaginated = makeManifest('upd-unpaginated', unpaginatedQuery);

  const dpmTables = ['DPM', 'DPMQueryBinding', 'DPMRecordWindow'];
  const wireBack = wire(
    [
      ['populated', dpmPopulated],
      ['zeroNorad', dpmZeroNorad],
      ['unpaginated', dpmUnpaginated],
    ],
    { populatedTables: dpmTables },
  );

  assert.equal(wireBack.populated.go.QUERY.RECORD_WINDOW.RECORD_OFFSET, 100n);
  assert.equal(wireBack.populated.go.QUERY.RECORD_WINDOW.REQUESTED_LIMIT, 100n);
  assert.equal(wireBack.populated.go.QUERY.RECORD_WINDOW.TOTAL_RECORD_COUNT, 250n);
  assert.equal(wireBack.populated.go.QUERY.PUBLICATION_CUTOFF, 4200n);
  assert.equal(wireBack.populated.go.QUERY.PUBLICATION_SOURCE_CUTOFF, 912n);
  assert.deepEqual(wireBack.populated.go.QUERY.PUBLICATION_SOURCE_SEQUENCES, [910n, 911n, 912n]);
  assert.equal(wireBack.populated.go.QUERY.HAS_NORAD_CAT_ID, true);
  assert.equal(wireBack.populated.go.QUERY.NORAD_CAT_ID, 25544);
  assert.equal(wireBack.zeroNorad.go.QUERY.HAS_NORAD_CAT_ID, true);
  assert.equal(wireBack.zeroNorad.go.QUERY.NORAD_CAT_ID, 0);
  assert.ok(wireBack.zeroNorad.go.QUERY.CANONICAL_QUERY.includes('noradCatId=0'), 'explicit NORAD 0 preserved in canonical query');
  assert.equal(wireBack.unpaginated.go.QUERY.RECORD_WINDOW, null);
  assert.equal(wireBack.unpaginated.go.QUERY.HAS_NORAD_CAT_ID, false);
  assert.equal(wireBack.unpaginated.go.QUERY.CANONICAL_QUERY.includes('noradCatId='), false);
  assert.equal(wireBack.unpaginated.go.QUERY.CANONICAL_QUERY.includes('totalRecordCount='), false);
  assert.equal(wireBack.unpaginated.go.QUERY.CANONICAL_QUERY.includes('offset='), false);
  assert.equal(wireBack.unpaginated.go.QUERY.CANONICAL_QUERY.includes('limit='), false);

  // Dropped-field controls in C++ and Go
  const cppDropCtrl = wire([['populated', dpmPopulated]], {
    populatedTables: dpmTables,
    tag: 'ctrlcpp',
    cppDrop: 'x.add_PUBLICATION_CUTOFF(s->PUBLICATION_CUTOFF());',
  });
  assert.equal(cppDropCtrl.populated.cpp.QUERY.PUBLICATION_CUTOFF, 0n, 'C++ dropped PUBLICATION_CUTOFF caught');

  const goDropCtrl = wire([['populated', dpmPopulated]], {
    populatedTables: dpmTables,
    tag: 'ctrlgo',
    goDrop: 'DPMRecordWindowAddTOTAL_RECORD_COUNT(b, s.TOTAL_RECORD_COUNT())',
  });
  assert.equal(goDropCtrl.populated.go.QUERY.RECORD_WINDOW.TOTAL_RECORD_COUNT, 0n, 'Go dropped TOTAL_RECORD_COUNT caught');

  // ---- c. flatc strict JSON <-> binary round trips.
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
  const dpmSchemaInput = buildSchemaInput('DPM');
  const knownDpmKeys = new Set([...nowModel.tables.values()].flatMap((t) => t.fields.map((f) => f.name)));
  for (const [label, original] of [['populated', dpmPopulated], ['unpaginated', dpmUnpaginated]]) {
    const bin = encodeDpm(original);
    const sized = new Uint8Array(4 + bin.length);
    new DataView(sized.buffer).setUint32(0, bin.length, true);
    sized.set(bin, 4);
    const jsonText = flatc.generateJSON(dpmSchemaInput, { path: `/DPM-${label}.bin`, data: sized }, { strictJson: true });
    const parsed = JSON.parse(jsonText);
    const walkKeys = (v) => {
      if (Array.isArray(v)) return v.forEach(walkKeys);
      if (v && typeof v === 'object') {
        for (const [k, x] of Object.entries(v)) {
          assert.ok(knownDpmKeys.has(k) && k === k.toUpperCase(), `DPM JSON key ${k} matches UPPER_SNAKE_CASE IDL`);
          walkKeys(x);
        }
      }
    };
    walkKeys(parsed);
    if (label === 'populated') {
      assert.equal(parsed.QUERY.RECORD_WINDOW.RECORD_OFFSET, 100);
      assert.equal(parsed.QUERY.RECORD_WINDOW.REQUESTED_LIMIT, 100);
      assert.equal(parsed.QUERY.RECORD_WINDOW.TOTAL_RECORD_COUNT, 250);
      assert.equal(parsed.QUERY.PUBLICATION_CUTOFF, 4200);
      assert.equal(parsed.QUERY.PUBLICATION_SOURCE_CUTOFF, 912);
      assert.deepEqual(parsed.QUERY.PUBLICATION_SOURCE_SEQUENCES, [910, 911, 912]);
      assert.equal(parsed.QUERY.EPOCH_DAY, '2026-12-21');
      assert.equal(parsed.QUERY.HAS_NORAD_CAT_ID, true);
      assert.equal(parsed.QUERY.NORAD_CAT_ID, 25544);
      assert.equal(parsed.QUERY.ORDER_BY_CID, true);
    } else {
      assert.equal(parsed.QUERY.RECORD_WINDOW, undefined);
    }
    const roundTripped = flatc.generateBinary(dpmSchemaInput, jsonText).subarray(4);
    assert.deepStrictEqual(decodeDpm(roundTripped), original, `flatc JSON <-> binary round-trip exact (${label})`);
  }

  // ---- d. Cross-release compatibility against origin/main (1.370.0) JS bindings.
  const PriorD = await import(pathToFileURL(path.join(prior, 'lib/js/DPM/main.js')));
  const historicalCanon = 'providerId=12D3KooWLegacy&schemaName=OMM.fbs&sourceName=celestrak';
  const historicalQuery = T(PriorD.DPMQueryBindingT, {
    CANONICAL_QUERY: historicalCanon,
    QUERY_SHA256: sha256Hex(historicalCanon),
    RESULT_SHA256: sha256Hex('legacy-shard'),
    QUERY_ENGINE: 'FlatSQL',
    QUERY_ENGINE_VERSION: '3.12.0',
    CANONICAL_ORDER: 'FlatSQL export order v1',
    SCHEMA_NAMES: ['OMM.fbs'],
    PROVIDER_IDS: ['12D3KooWLegacy'],
    SOURCE_NAMES: ['celestrak'],
    BATCH_IDS: ['legacy-batch-1'],
    WINDOW_START: '2026-12-01T00:00:00Z',
    WINDOW_END: '2026-12-02T00:00:00Z',
  });
  const historicalDpm = T(PriorD.DPMT, {
    VERSION: '1.0.12',
    DATASET_ID: 'ds:legacy',
    UPDATE_ID: 'upd-legacy',
    FILE_ID: 'legacy:OMM.fbs:upd-legacy',
    PROVIDER_PEER_ID: '12D3KooWLegacy',
    PUBLISH_TIMESTAMP: '2026-12-02T00:00:00Z',
    QUERY: historicalQuery,
  });
  const histBuilder = new fb.Builder(2048);
  PriorD.DPM.finishDPMBuffer(histBuilder, historicalDpm.pack(histBuilder));
  const historicalBytes = Buffer.from(histBuilder.asUint8Array());

  // New 1.371.0 reads historical 1.370.0 bytes cleanly with all new fields null/default
  const decodedHistByNew = decodeDpm(historicalBytes);
  assert.equal(decodedHistByNew.QUERY.CANONICAL_QUERY, historicalCanon);
  assert.deepEqual(decodedHistByNew.QUERY.SCHEMA_NAMES, ['OMM.fbs']);
  assert.equal(decodedHistByNew.QUERY.RECORD_WINDOW, null, 'historical $DPM has RECORD_WINDOW=null');
  assert.equal(decodedHistByNew.QUERY.PUBLICATION_CUTOFF, 0n);
  assert.equal(decodedHistByNew.QUERY.PUBLICATION_SOURCE_CUTOFF, 0n);
  assert.deepEqual(decodedHistByNew.QUERY.PUBLICATION_SOURCE_SEQUENCES, []);
  assert.equal(decodedHistByNew.QUERY.EPOCH_DAY, null);
  assert.equal(decodedHistByNew.QUERY.HAS_NORAD_CAT_ID, false);
  assert.equal(decodedHistByNew.QUERY.NORAD_CAT_ID, 0);
  assert.equal(decodedHistByNew.QUERY.ACTIVE_PAYLOADS, false);
  assert.equal(decodedHistByNew.QUERY.ORDER_BY_CID, false);

  // Old 1.370.0 reads new 1.371.0 bytes cleanly on all prior fields
  const decodedNewByOld = PriorD.DPM.getRootAsDPM(new fb.ByteBuffer(new Uint8Array(encodeDpm(dpmPopulated)))).unpack();
  assert.equal(decodedNewByOld.QUERY.CANONICAL_QUERY, fullQuery.CANONICAL_QUERY);
  assert.equal(decodedNewByOld.QUERY.QUERY_SHA256, fullQuery.QUERY_SHA256);
  assert.equal(decodedNewByOld.QUERY.RESULT_SHA256, fullQuery.RESULT_SHA256);
  assert.deepEqual(decodedNewByOld.QUERY.SCHEMA_NAMES, ['OMM.fbs']);
  assert.equal(decodedNewByOld.QUERY.WINDOW_START, '2026-12-21T00:00:00Z');
  assert.equal(decodedNewByOld.QUERY.WINDOW_END, '2026-12-21T23:59:59Z');

  // ---- e. Signed multi-page batch assembly, non-JSON canonical query, and adversarial rejections.
  const { publicKey, privateKey } = crypto.generateKeyPairSync('ed25519');

  const encodeUnsignedDpm = (manifestObj) => {
    const clone = decodeDpm(encodeDpm(manifestObj));
    clone.PROVIDER_SIGNATURE = [];
    clone.SIGNATURE_TYPE = '';
    return encodeDpm(clone);
  };

  const signDpm = (manifestObj) => {
    const unsignedBytes = encodeUnsignedDpm(manifestObj);
    const sig = crypto.sign(null, unsignedBytes, privateKey);
    manifestObj.PROVIDER_SIGNATURE = Array.from(sig);
    manifestObj.SIGNATURE_TYPE = 'Ed25519';
    return encodeDpm(manifestObj);
  };

  /**
   * Build a deterministic size-prefixed shard buffer `[u32le len][payload]...`
   * from a slice of ordered records.
   */
  const buildShardBytes = (rows) => {
    const chunks = [];
    for (const row of rows) {
      const payload = Buffer.from(row, 'utf8');
      const len = Buffer.alloc(4);
      len.writeUInt32LE(payload.length, 0);
      chunks.push(len, payload);
    }
    return Buffer.concat(chunks);
  };

  const countShardFrames = (shardBytes) => {
    let offset = 0;
    const rows = [];
    while (offset < shardBytes.length) {
      assert.ok(offset + 4 <= shardBytes.length, 'truncated frame header');
      const len = shardBytes.readUInt32LE(offset);
      offset += 4;
      assert.ok(offset + len <= shardBytes.length, 'truncated frame payload');
      rows.push(shardBytes.subarray(offset, offset + len).toString('utf8'));
      offset += len;
    }
    return rows;
  };

  const verifySingleWindowManifest = (manifestBytes, shardBytes, expectedPubKey) => {
    const m = decodeDpm(manifestBytes);
    const sig = Buffer.from(m.PROVIDER_SIGNATURE ?? []);
    if (sig.length === 0 || m.SIGNATURE_TYPE !== 'Ed25519') {
      throw new Error('UNSIGNED_DPM: missing Ed25519 provider signature');
    }
    const unsignedBytes = encodeUnsignedDpm(m);
    if (!crypto.verify(null, unsignedBytes, expectedPubKey, sig)) {
      throw new Error('BAD_SIGNATURE: DPM provider signature failed verification');
    }
    const q = m.QUERY;
    if (!q) throw new Error('MISSING_QUERY: DPMQueryBinding required');
    const rawQuery = (q.CANONICAL_QUERY ?? '').trim();
    if (!rawQuery || rawQuery.startsWith('{') || rawQuery.startsWith('[')) {
      throw new Error('JSON_QUERY_FORBIDDEN: CANONICAL_QUERY must be non-JSON canonical query text');
    }
    const recomputedCanonical = buildCanonicalQueryFromTyped(q);
    if (rawQuery !== recomputedCanonical) {
      throw new Error(`CANONICAL_QUERY_MISMATCH: expected "${recomputedCanonical}", got "${rawQuery}"`);
    }
    const recomputedQuerySha = sha256Hex(recomputedCanonical);
    if (q.QUERY_SHA256 !== recomputedQuerySha) {
      throw new Error(`QUERY_SHA256_MISMATCH: expected ${recomputedQuerySha}, got ${q.QUERY_SHA256}`);
    }
    const actualShardSha = sha256Hex(shardBytes);
    if (q.RESULT_SHA256 !== actualShardSha) {
      throw new Error(`RESULT_SHA256_MISMATCH: shard bytes do not match signed RESULT_SHA256`);
    }
    const rw = q.RECORD_WINDOW;
    if (!rw) {
      throw new Error('MISSING_RECORD_WINDOW: signed DPMRecordWindow is required on staged reader');
    }
    const rows = countShardFrames(shardBytes);
    const actualCount = BigInt(rows.length);
    if (rw.REQUESTED_LIMIT > 0n && actualCount > rw.REQUESTED_LIMIT) {
      throw new Error(`WINDOW_LIMIT_EXCEEDED: shard has ${actualCount} > limit ${rw.REQUESTED_LIMIT}`);
    }
    if (rw.RECORD_OFFSET + actualCount > rw.TOTAL_RECORD_COUNT) {
      throw new Error(`WINDOW_OUT_OF_RANGE: offset ${rw.RECORD_OFFSET} + count ${actualCount} > total ${rw.TOTAL_RECORD_COUNT}`);
    }
    const isShortWindow = rw.REQUESTED_LIMIT > 0n && actualCount < rw.REQUESTED_LIMIT;
    if (isShortWindow && rw.RECORD_OFFSET + actualCount !== rw.TOTAL_RECORD_COUNT) {
      throw new Error('PREMATURE_SHORT_WINDOW: short window only permitted at end of batch');
    }
    return { manifest: m, query: q, window: rw, rows };
  };

  /**
   * Assemble and strictly verify a complete multi-page batch against one
   * expected publication selector & snapshot identity.
   */
  const verifyMultiPageBatch = (pages, expectedPubKey) => {
    if (!pages.length) throw new Error('EMPTY_BATCH: no windows supplied');
    const assembled = [];
    let expectedOffset = 0n;
    let totalExpected = null;
    let snapshotAnchor = null;

    for (let i = 0; i < pages.length; i += 1) {
      const verified = verifySingleWindowManifest(pages[i].manifestBytes, pages[i].shardBytes, expectedPubKey);
      const { query, window: rw, rows } = verified;
      const snapKey = [
        (query.SCHEMA_NAMES ?? []).join(','),
        (query.PROVIDER_IDS ?? []).join(','),
        (query.SOURCE_NAMES ?? []).join(','),
        (query.BATCH_IDS ?? []).join(','),
        query.PUBLICATION_CUTOFF.toString(10),
        query.PUBLICATION_SOURCE_CUTOFF.toString(10),
        (query.PUBLICATION_SOURCE_SEQUENCES ?? []).map((s) => s.toString(10)).join(','),
        query.EPOCH_DAY ?? '',
        String(query.HAS_NORAD_CAT_ID),
        String(query.NORAD_CAT_ID),
        query.OBJECT_TYPE ?? '',
        query.OPS_STATUS_CODE ?? '',
        String(query.ACTIVE_PAYLOADS),
        String(query.CA_READY_RESIDENT_SET),
        String(query.ORDER_BY_CID),
        rw.TOTAL_RECORD_COUNT.toString(10),
      ].join('|');

      if (snapshotAnchor === null) {
        snapshotAnchor = snapKey;
        totalExpected = rw.TOTAL_RECORD_COUNT;
      } else if (snapKey !== snapshotAnchor) {
        throw new Error(`SNAPSHOT_MISMATCH: page ${i} binds a different snapshot or selection than page 0`);
      }

      if (rw.RECORD_OFFSET !== expectedOffset) {
        throw new Error(`NON_CONTIGUOUS_WINDOW: page ${i} offset=${rw.RECORD_OFFSET}, expected=${expectedOffset}`);
      }
      assembled.push(...rows);
      expectedOffset += BigInt(rows.length);
    }

    if (expectedOffset !== totalExpected) {
      throw new Error(`INCOMPLETE_BATCH: assembled ${expectedOffset} rows, signed TOTAL_RECORD_COUNT=${totalExpected}`);
    }
    return assembled;
  };

  // Construct 250-record ordered dataset across 3 pages: 100 + 100 + 50 (short final window)
  const TOTAL = 250;
  const LIMIT = 100;
  const allRows = Array.from({ length: TOTAL }, (_, idx) => `OMM-ROW-${String(idx).padStart(4, '0')}`);

  const buildSignedPage = (offset, sliceRows, overrides = {}) => {
    const shardBytes = buildShardBytes(sliceRows);
    const q = makeBinding({
      RESULT_SHA256: sha256Hex(shardBytes),
      SCHEMA_NAMES: ['OMM.fbs'],
      PROVIDER_IDS: ['12D3KooWProviderA'],
      SOURCE_NAMES: ['celestrak-gp'],
      BATCH_IDS: ['batch-2026-12-21-snap1'],
      WINDOW_START: '2026-12-21T00:00:00Z',
      WINDOW_END: '2026-12-21T12:00:00Z',
      RECORD_WINDOW: T(D.DPMRecordWindowT, {
        RECORD_OFFSET: BigInt(offset),
        REQUESTED_LIMIT: BigInt(LIMIT),
        TOTAL_RECORD_COUNT: BigInt(TOTAL),
      }),
      PUBLICATION_CUTOFF: 5001n,
      PUBLICATION_SOURCE_CUTOFF: 701n,
      PUBLICATION_SOURCE_SEQUENCES: [700n, 701n],
      EPOCH_DAY: '2026-12-21',
      OBJECT_TYPE: 'PAYLOAD',
      OPS_STATUS_CODE: 'OPERATIONAL',
      ACTIVE_PAYLOADS: true,
      ALLOW_LARGE_RESULT_SET: true,
      ORDER_BY_CID: true,
      ...overrides,
    });
    const m = T(D.DPMT, {
      VERSION: '1.0.13',
      DATASET_ID: 'ds:celestrak:gp',
      UPDATE_ID: `upd-snap1-off-${offset}`,
      FILE_ID: `provider-a:gp:OMM.fbs:snap1:off-${offset}`,
      PROVIDER_PEER_ID: '12D3KooWProviderA',
      PUBLISH_TIMESTAMP: '2026-12-21T12:05:00Z',
      ASSETS: [
        T(D.DPMAssetT, {
          ASSET_KIND: D.publicationAssetKind.DATA_SHARD,
          TRANSPORT_KIND: D.dpmTransportKind.CONTENT_ADDRESS,
          CID: `bafkrei-page-${offset}`,
          FILE_NAME: `page-${offset}.fbshard`,
          FILE_ID: `provider-a:gp:OMM.fbs:snap1:off-${offset}`,
          BYTE_LENGTH: BigInt(shardBytes.length),
          BYTE_SHA256: sha256Hex(shardBytes),
          DATA_ROOT: sha256Hex(shardBytes),
          SCHEMA_NAME: 'OMM.fbs',
        }),
      ],
      QUERY: q,
    });
    return { manifestBytes: signDpm(m), shardBytes, query: q };
  };

  const page0 = buildSignedPage(0, allRows.slice(0, 100));
  const page1 = buildSignedPage(100, allRows.slice(100, 200));
  const page2 = buildSignedPage(200, allRows.slice(200, 250)); // short final window (50 < 100)

  // Verify happy path: full batch + short final window in exact absolute order
  const assembled = verifyMultiPageBatch([page0, page1, page2], publicKey);
  assert.equal(assembled.length, TOTAL);
  assert.deepEqual(assembled, allRows, 'multi-page batch preserves exact absolute row ordering 0..249');
  assert.notEqual(page0.query.QUERY_SHA256, page1.query.QUERY_SHA256, 'distinct pages have distinct QUERY_SHA256');
  assert.notEqual(page1.query.QUERY_SHA256, page2.query.QUERY_SHA256, 'short final window has distinct QUERY_SHA256');
  assert.ok(page0.query.CANONICAL_QUERY.includes('offset=0&'), 'page 0 binds explicit offset=0');
  assert.ok(page2.query.CANONICAL_QUERY.includes('offset=200&'), 'short final window binds offset=200');
  assert.ok(page2.query.CANONICAL_QUERY.endsWith('totalRecordCount=250'), 'canonical query binds totalRecordCount=250');

  // Verify JSON canonical query is refused even if signed
  const jsonManifestObj = decodeDpm(page0.manifestBytes);
  jsonManifestObj.QUERY.CANONICAL_QUERY = '{"schemaName":"OMM.fbs","offset":0,"limit":100}';
  jsonManifestObj.QUERY.QUERY_SHA256 = sha256Hex(jsonManifestObj.QUERY.CANONICAL_QUERY);
  const jsonSignedBytes = signDpm(jsonManifestObj);
  assert.throws(
    () => verifySingleWindowManifest(jsonSignedBytes, page0.shardBytes, publicKey),
    /JSON_QUERY_FORBIDDEN/,
    'JSON CANONICAL_QUERY is refused',
  );

  // Verify adversarial rejection 1: reordered pages [page0, page2, page1]
  assert.throws(
    () => verifyMultiPageBatch([page0, page2, page1], publicKey),
    /NON_CONTIGUOUS_WINDOW/,
    'reordered pages rejected',
  );

  // Verify adversarial rejection 2: omitted middle page [page0, page2]
  assert.throws(
    () => verifyMultiPageBatch([page0, page2], publicKey),
    /NON_CONTIGUOUS_WINDOW/,
    'omitted middle page rejected',
  );

  // Verify adversarial rejection 3: omitted short final page [page0, page1]
  assert.throws(
    () => verifyMultiPageBatch([page0, page1], publicKey),
    /INCOMPLETE_BATCH/,
    'omitted short final page rejected',
  );

  // Verify adversarial rejection 4: substituted shard bytes in page 1
  assert.throws(
    () => verifyMultiPageBatch([page0, { manifestBytes: page1.manifestBytes, shardBytes: page0.shardBytes }, page2], publicKey),
    /RESULT_SHA256_MISMATCH/,
    'substituted shard bytes rejected',
  );

  // Verify adversarial rejection 5: substituted signed page manifest (page 0 replayed at slot 1)
  assert.throws(
    () => verifyMultiPageBatch([page0, page0, page2], publicKey),
    /NON_CONTIGUOUS_WINDOW/,
    'duplicated/substituted signed page manifest rejected',
  );

  // Verify adversarial rejection 6: substituted publication snapshot (same selector & window, different cutoff/sequences)
  const page1OtherSnapshot = buildSignedPage(100, allRows.slice(100, 200), {
    PUBLICATION_CUTOFF: 5002n,
    PUBLICATION_SOURCE_CUTOFF: 702n,
    PUBLICATION_SOURCE_SEQUENCES: [700n, 701n, 702n],
  });
  assert.notEqual(
    page1OtherSnapshot.query.CANONICAL_QUERY,
    page1.query.CANONICAL_QUERY,
    'different publication snapshot yields distinct CANONICAL_QUERY',
  );
  assert.notEqual(
    page1OtherSnapshot.query.QUERY_SHA256,
    page1.query.QUERY_SHA256,
    'different publication snapshot yields distinct QUERY_SHA256',
  );
  assert.throws(
    () => verifyMultiPageBatch([page0, page1OtherSnapshot, page2], publicKey),
    /SNAPSHOT_MISMATCH/,
    'substituted publication snapshot rejected',
  );

  // Verify adversarial rejection 7: post-signing tampered TOTAL_RECORD_COUNT / PUBLICATION_CUTOFF
  const tamperedObj = decodeDpm(page2.manifestBytes);
  tamperedObj.QUERY.RECORD_WINDOW.TOTAL_RECORD_COUNT = 249n;
  const tamperedBytes = encodeDpm(tamperedObj);
  assert.throws(
    () => verifySingleWindowManifest(tamperedBytes, page2.shardBytes, publicKey),
    /BAD_SIGNATURE/,
    'post-signing tampered TOTAL_RECORD_COUNT rejected by Ed25519 signature check',
  );

  console.log(
    `PASS dpm-query-window (#2111, #2151): $DPM ${wasVer}->${nowVer}, ` +
    `${unchanged} untouched schemas byte-identical, JS<->C++<->Go<->JS wire + dropped-field controls + ` +
    `flatc JSON + 1.370.0<->1.371.0 cross-release compat + Ed25519 3-page batch (100+100+50=250) & 8 rejection vectors OK`,
  );
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
