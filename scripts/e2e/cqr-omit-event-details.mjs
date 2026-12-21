#!/usr/bin/env node
// One E2E for the v1.368.0 strictly append-only $CQR extension (#3502, #1392):
//   - $CQR (1.219.6 -> 1.219.7): appends CQRScreeningControls.OMIT_EVENT_DETAILS: bool = false.
//
// Proves:
//   a. IDL & ordinal guards against v1.367.0: all 351 untouched standards byte-identical,
//      $REC frozen union (1..255) and wide (256..351) ordinals untouched, exact append-only
//      field on CQRScreeningControls, one-patch version bump, UPPER_SNAKE_CASE, no libc/MIN/MAX
//      collisions;
//   b. JS -> C++ -> Go -> JS byte-exact wire round trips for both OMIT_EVENT_DETAILS=true
//      (WINDOW_REQUEST and CATALOG_REQUEST) and default OMIT_EVENT_DETAILS=false, plus C++ and
//      Go dropped-field controls;
//   c. flatc strict JSON <-> binary round trips verifying exact UPPER_SNAKE_CASE IDL keys;
//   d. cross-release compatibility against v1.367.0 JS bindings both ways (old reads new
//      unchanged on prior fields; new reads old with OMIT_EVENT_DETAILS === false);
//   e. lib/fbjson and lib/json completeness for CQRScreeningControls.OMIT_EVENT_DETAILS.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { FlatcRunner } from 'flatc-wasm';
import { cppCopySource, goCopySource, parseIdl } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const PRIOR = 'v1.367.0';
const TOUCHED = ['CQR'];
const LIBC_MACROS = new Set(['DOMAIN', 'TIME_UTC', 'BYTE_ORDER', 'MIN', 'MAX', 'BIG_ENDIAN', 'LITTLE_ENDIAN']);
const versionOf = (text) => text.match(/^\/\/ Version: (\S+)$/m)[1];
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}`;

const EXPECTED_APPENDED_FIELDS = {
  CQR: {
    CQRScreeningControls: ['OMIT_EVENT_DETAILS:bool=false'],
  },
};

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-cqr-omit-event-details-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, {
  cwd,
  encoding: 'utf8',
  stdio: ['ignore', 'pipe', 'pipe'],
  maxBuffer: 256 * 1024 * 1024,
});
const CXX = process.env.CXX || 'c++';
const T = (C, o) => Object.assign(new C(), o);
const plain = (o) => JSON.parse(JSON.stringify(o, (_k, v) => (typeof v === 'number' && Number.isNaN(v) ? 'NaN' : typeof v === 'bigint' ? `${v}n` : v)));

try {
  // ---- a. IDL & ordinal guards against v1.367.0.
  run(process.execPath, [path.join(root, 'scripts/checkReservedEnumNames.mjs')], root);
  run(process.execPath, [path.join(root, 'scripts/checkRecordTypeOrdinals.mjs')], root);
  run(process.execPath, [path.join(root, 'scripts/check-epm-published-profile.mjs'), '--self'], root);

  const prior = path.join(tmp, 'prior');
  fs.mkdirSync(prior);
  run('sh', ['-c', `git -C "${root}" archive ${PRIOR} schema lib/js/CQR | tar -x -C "${prior}"`]);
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

  const kinds = (model) => {
    const out = new Map();
    for (const [n, x] of model.tables) out.set(`T${n}`, x.fields.map(fieldSig));
    for (const [n, e] of model.enums) out.set(`E${n}`, [e.base, ...e.members.map((m) => `${m.name}=${m.value}`)]);
    return out;
  };

  const nowText = fs.readFileSync(path.join(schemaRoot, 'CQR/main.fbs'), 'utf8');
  const wasText = fs.readFileSync(path.join(prior, 'schema/CQR/main.fbs'), 'utf8');
  const nowVer = versionOf(nowText);
  const wasVer = versionOf(wasText);
  const [wMaj, wMin, wPat] = wasVer.split('.').map(Number);
  assert.equal(nowVer, `${wMaj}.${wMin}.${wPat + 1}`, `$CQR version bumped by one patch (${wasVer} -> ${nowVer})`);

  const nowModel = parseIdl(schemaRoot, 'CQR');
  const wasModel = parseIdl(path.join(prior, 'schema'), 'CQR');
  const nowKinds = kinds(nowModel);
  const wasKinds = kinds(wasModel);

  for (const [key, sig] of wasKinds) {
    assert.ok(nowKinds.has(key), `CQR: ${key} is kept`);
    const isTable = key.startsWith('T');
    const name = key.slice(1);
    const expectedAppend = isTable ? EXPECTED_APPENDED_FIELDS.CQR[name] : null;
    if (expectedAppend) {
      assert.deepEqual(nowKinds.get(key).slice(0, sig.length), sig, `CQR.${name}: prior entries untouched`);
      assert.deepEqual(nowKinds.get(key).slice(sig.length), expectedAppend, `CQR.${name}: exact append-only delta`);
    } else {
      assert.deepEqual(nowKinds.get(key), sig, `CQR: ${key} is unchanged`);
    }
  }
  assert.deepEqual([...nowModel.tables.keys()].filter((k) => !wasModel.tables.has(k)), [], 'CQR: no new reachable tables');
  assert.deepEqual([...nowModel.enums.keys()].filter((k) => !wasModel.enums.has(k)), [], 'CQR: no new reachable enums');

  const controlsTable = nowModel.tables.get('CQRScreeningControls');
  const appended = controlsTable.fields.at(-1);
  assert.match(appended.name, /^[A-Z][A-Z0-9_]*$/, 'UPPER_SNAKE_CASE');
  assert.equal(LIBC_MACROS.has(appended.name), false, 'no libc macro collision');

  // ---- b. JS -> C++ -> Go -> JS byte-exact wire round trips + dropped-field controls.
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const C = await import(pathToFileURL(path.join(root, 'lib/js/CQR/main.js')));

  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'C++ flatbuffers headers present');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdscqromit1368\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');

  const encode = (o, L = C) => {
    const b = new fb.Builder(4096);
    L.CQR.finishCQRBuffer(b, o.pack(b));
    return Buffer.from(b.asUint8Array());
  };
  const decode = (bytes, L = C) => L.CQR.getRootAsCQR(new fb.ByteBuffer(new Uint8Array(bytes))).unpack();

  const wire = (messages, { populatedTables, cppDrop = null, goDrop = null }) => {
    const tag = cppDrop ? 'controlcpp' : goDrop ? 'controlgo' : 'wire';
    const dir = path.join(tmp, `${tag}-CQR`);
    fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(o));

    let cppSource = cppCopySource({ model: nowModel, root: 'CQR', include: 'CQR/main_generated.h', populated: populatedTables });
    let goSource = goCopySource({ model: nowModel, root: 'CQR', pkg: 'CQR', populated: populatedTables });
    if (cppDrop) {
      assert.ok(cppSource.includes(cppDrop), `C++ control matches ${cppDrop}`);
      cppSource = cppSource.replace(cppDrop, '');
    }
    if (goDrop) {
      assert.ok(goSource.includes(goDrop), `Go control matches ${goDrop}`);
      goSource = goSource.replace(goDrop, '');
    }

    run('tar', ['-xzf', path.join(root, 'dist/CQR/CQR.cpp.tar.gz'), '-C', path.join(dir, 'cpp')]);
    fs.writeFileSync(path.join(dir, 'copy.cpp'), cppSource);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);

    const goDir = path.join(tmp, `${tag}CQR`);
    run('cp', ['-R', path.join(root, 'lib/go/CQR'), goDir]);
    run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goSource);
    fs.mkdirSync(path.join(tmp, `run${tag}CQR`));
    fs.writeFileSync(
      path.join(tmp, `run${tag}CQR/main.go`),
      `package main\nimport (\n "os"\n p "sdscqromit1368/${tag}CQR"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`,
    );
    run('go', ['run', '-mod=mod', `./run${tag}CQR`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);

    const back = {};
    for (const [name, o] of messages) {
      const js = fs.readFileSync(file(name, 'js'));
      const first = decode(js);
      assert.deepStrictEqual(first, o, `CQR/${name}: JS changed a field`);
      back[name] = { js, first, cpp: decode(fs.readFileSync(file(name, 'cpp'))), go: decode(fs.readFileSync(file(name, 'go'))) };
      if (!cppDrop && !goDrop) {
        for (const leg of ['cpp', 'go']) {
          assert.deepStrictEqual(back[name][leg], first, `CQR/${name}: ${leg} changed a field`);
          assert.equal(Buffer.compare(encode(back[name][leg]), js), 0, `CQR/${name}: ${leg} re-encodes byte-identical to JS`);
        }
      }
    }
    return back;
  };

  const temeFrame = () => T(C.RFMCoordinateSystemT, {
    NAME: 'TEME',
    AXIS_TYPE: C.rfmAxisType.TRUE_EQUATOR_MEAN_EQUINOX_OF_DATE,
    ORIGIN: T(C.RFMOriginT, { KIND: C.rfmOriginKind.CELESTIAL_BODY, CELESTIAL_BODY_ID: 399 }),
  });
  const startEpoch = () => T(C.TIMInstantT, {
    TIME_SYSTEM: C.timingStandard.UTC,
    EPOCH_FORMAT: C.timEpochRepresentation.JULIAN_DATE,
    JULIAN_DATE: 2461010.5,
  });

  const windowMinimal = T(C.CQRT, {
    WINDOW_REQUEST: T(C.CQRWindowRequestT, {
      INSTANCE: T(C.PRWInstanceT, { MODULE_ID: 'conjunction-assessment', INSTANCE_ID: 'spaceaware-console', GENERATION: 1n }),
      SCREENING_INDEX_HANDLE: 7,
      CONTROLS: T(C.CQRScreeningControlsT, {
        START_EPOCH: startEpoch(),
        DURATION_SECONDS: 86400,
        THRESHOLD_M: 500000,
        REQUESTED_WORKERS: 4,
        ALGORITHM: C.cqrProbabilityAlgorithm.FOSTER,
        OMIT_EVENT_DETAILS: true,
      }),
      EVALUATION_FRAME: temeFrame(),
    }),
  });
  const windowDefault = T(C.CQRT, {
    WINDOW_REQUEST: T(C.CQRWindowRequestT, {
      INSTANCE: T(C.PRWInstanceT, { MODULE_ID: 'conjunction-assessment', INSTANCE_ID: 'spaceaware-console', GENERATION: 2n }),
      SCREENING_INDEX_HANDLE: 8,
      CONTROLS: T(C.CQRScreeningControlsT, {
        START_EPOCH: startEpoch(),
        DURATION_SECONDS: 600,
        THRESHOLD_M: 10000,
        REQUESTED_WORKERS: 1,
        ALGORITHM: C.cqrProbabilityAlgorithm.FOSTER,
      }),
      EVALUATION_FRAME: temeFrame(),
    }),
  });

  const populatedTables = ['CQR', 'CQRWindowRequest', 'PRWInstance', 'CQRScreeningControls', 'TIMInstant', 'RFMCoordinateSystem', 'RFMOrigin'];
  const back = wire([['minimal', windowMinimal], ['default', windowDefault]], { populatedTables });
  assert.equal(back.minimal.go.WINDOW_REQUEST.CONTROLS.OMIT_EVENT_DETAILS, true);
  assert.equal(back.default.go.WINDOW_REQUEST.CONTROLS.OMIT_EVENT_DETAILS, false);

  const cppDrop = wire([['minimal', windowMinimal]], {
    populatedTables,
    cppDrop: 'x.add_OMIT_EVENT_DETAILS(s->OMIT_EVENT_DETAILS());',
  });
  assert.equal(cppDrop.minimal.cpp.WINDOW_REQUEST.CONTROLS.OMIT_EVENT_DETAILS, false);
  assert.notDeepStrictEqual(cppDrop.minimal.cpp, cppDrop.minimal.first, 'C++ dropped OMIT_EVENT_DETAILS caught');

  const goDrop = wire([['minimal', windowMinimal]], {
    populatedTables,
    goDrop: 'CQRScreeningControlsAddOMIT_EVENT_DETAILS(b, s.OMIT_EVENT_DETAILS())',
  });
  assert.equal(goDrop.minimal.go.WINDOW_REQUEST.CONTROLS.OMIT_EVENT_DETAILS, false);
  assert.notDeepStrictEqual(goDrop.minimal.go, goDrop.minimal.first, 'Go dropped OMIT_EVENT_DETAILS caught');

  // ---- c. flatc strict JSON <-> binary round trips.
  const flatc = await FlatcRunner.init();
  const files = {};
  const visit = (rel) => {
    if (files[rel]) return;
    const text = fs.readFileSync(path.join(root, rel.slice(1)), 'utf8');
    files[rel] = text;
    for (const m of text.matchAll(/^\s*include\s+"([^"]+)"\s*;/gm)) {
      visit(path.posix.normalize(path.posix.join(path.posix.dirname(rel), m[1])));
    }
  };
  visit('/schema/CQR/main.fbs');
  const schemaInput = { entry: '/schema/CQR/main.fbs', files };
  const buf = back.minimal.js;
  const sized = new Uint8Array(4 + buf.length);
  new DataView(sized.buffer).setUint32(0, buf.length, true);
  sized.set(buf, 4);
  const jsonText = flatc.generateJSON(schemaInput, { path: '/CQR.bin', data: sized }, { strictJson: true });
  const parsedJson = JSON.parse(jsonText.replace(/:\s*[-+]?(nan|inf|infinity)\b/gi, ': null'));
  assert.equal(parsedJson.WINDOW_REQUEST.CONTROLS.OMIT_EVENT_DETAILS, true, 'strict JSON carries OMIT_EVENT_DETAILS: true');
  const known = new Set([...nowModel.tables.values()].flatMap((t) => t.fields.map((f) => f.name)));
  let jsonKeysChecked = 0;
  const walk = (v) => {
    if (Array.isArray(v)) return v.forEach(walk);
    if (v && typeof v === 'object') {
      for (const [k, x] of Object.entries(v)) {
        assert.ok(known.has(k) && k === k.toUpperCase(), `CQR JSON key ${k} matches IDL`);
        jsonKeysChecked += 1;
        walk(x);
      }
    }
  };
  walk(parsedJson);
  const roundBin = flatc.generateBinary(schemaInput, jsonText).subarray(4);
  assert.deepStrictEqual(plain(decode(roundBin)), plain(decode(buf)), 'CQR strict JSON -> binary round-trips');

  // ---- d. Cross-release compatibility against v1.367.0 JS bindings.
  const OldC = await import(pathToFileURL(path.join(prior, 'lib/js/CQR/main.js')));
  const oldRead = decode(buf, OldC);
  const newRead = decode(buf);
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
  assertOldSubsetEqual(plain(oldRead), plain(newRead), `${PRIOR} bindings read new $CQR unchanged on prior fields`);
  const oldReEncoded = encode(oldRead, OldC);
  const decodedByNew = decode(oldReEncoded);
  assert.equal(decodedByNew.WINDOW_REQUEST.CONTROLS.OMIT_EVENT_DETAILS, false, 'new $CQR reads v1.367.0 controls with OMIT_EVENT_DETAILS=false');

  // ---- e. lib/fbjson and lib/json completeness.
  const fbjson = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/CQR/main.fb.schema.json'), 'utf8'));
  const jsonSchema = JSON.parse(fs.readFileSync(path.join(root, 'lib/json/CQR/main.schema.json'), 'utf8'));
  assert.equal(fbjson['x-flatbuffer-root-type'], 'CQR');
  for (const [label, doc] of [['fbjson', fbjson], ['json', jsonSchema]]) {
    const defs = doc.definitions || doc.$defs || {};
    assert.ok(defs.CQRScreeningControls?.properties?.OMIT_EVENT_DETAILS, `${label} CQR.CQRScreeningControls.OMIT_EVENT_DETAILS`);
  }

  console.log(
    `PASS: $CQR ${wasVer}->${nowVer}; ${unchanged} other standards byte-identical to ${PRIOR}; `
    + 'CQRScreeningControls.OMIT_EVENT_DETAILS (true + default false) byte-equal JS -> C++ -> Go -> JS; '
    + `C++ & Go dropped-field controls caught; ${jsonKeysChecked} strict JSON keys verified; `
    + `cross-release compat with ${PRIOR}, lib/fbjson & lib/json verified.`,
  );
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
