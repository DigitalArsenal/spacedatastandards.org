#!/usr/bin/env node
// One E2E for #1912: Astronomical Discovery Finding ($ADF, wide ordinal 315).
//   a. IDL, wide ordinal (ADF=315), FlatSQL leading scalar/string/enum run,
//      no reserved MIN/MAX, no = nan defaults, no libc macro collisions, no enum shadow, fbjson root type.
//   b. JS -> C++ -> Go -> JS byte-exact wire round-trip for $ADF (both fully populated and real Skydex 2017 HT119).
//   c. Flatc JSON <-> binary round-trip verifying IDL-exact UPPER_SNAKE_CASE keys.
//   d. $REC wide-record dispatch (EXTENDED_TYPE = 315 for ADF).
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
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-adf-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, {
  cwd,
  encoding: 'utf8',
  stdio: ['ignore', 'pipe', 'pipe'],
  maxBuffer: 256 * 1024 * 1024,
});
const CXX = process.env.CXX || 'c++';
const camel = (s) => s.toLowerCase().replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
const LIBC_MACROS = new Set(['DOMAIN', 'TIME_UTC', 'BYTE_ORDER', 'MIN', 'MAX', 'BIG_ENDIAN', 'LITTLE_ENDIAN']);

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

try {
  // ---- a. Ordinals, IDL hygiene & FlatSQL leading-run verification.
  const ordinalsDoc = JSON.parse(fs.readFileSync(path.join(schemaRoot, 'REC/RECORDTYPE_ORDINALS.json'), 'utf8'));
  assert.equal(ordinalsDoc.union_capacity, 255);
  assert.equal(ordinalsDoc.member_count, 255);
  assert.equal(ordinalsDoc.frozen_through, 255);
  assert.equal(ordinalsDoc.extended_ordinals.ADF, 315, 'ADF must hold wide ordinal 315');
  assert.equal(ordinalsDoc.ordinals.ADF, undefined, 'ADF must not enter frozen union RecordType');

  const rawIdl = fs.readFileSync(path.join(schemaRoot, 'ADF/main.fbs'), 'utf8');
  assert.match(rawIdl, /file_identifier "\$ADF";/);
  assert.match(rawIdl, /root_type ADF;/);
  assert.ok(!/=\s*[-+]?nan\b/i.test(rawIdl), 'ADF: no = nan default');
  assert.ok(!/JSON/i.test(rawIdl), 'ADF: zero JSON fields in canonical FlatBuffer schema');

  const model = parseIdl(schemaRoot, 'ADF');
  assert.equal(model.root, 'ADF');
  assert.equal(model.unsupported.size, 0, 'ADF: no unsupported struct fields');
  for (const [enumName, e] of model.enums) {
    assert.ok(
      !e.members.some((m) => m.name.toUpperCase() === 'MIN' || m.name.toUpperCase() === 'MAX'),
      `ADF.${enumName}: no reserved MIN/MAX member`,
    );
  }
  for (const [tableName, t] of model.tables) {
    for (const f of t.fields) {
      assert.ok(!LIBC_MACROS.has(f.name), `ADF.${tableName}.${f.name}: no libc macro collision`);
      if (model.enums.has(f.elem)) {
        assert.notEqual(camel(f.name).toLowerCase(), f.elem.toLowerCase(), `ADF.${tableName}.${f.name}: enum shadow`);
      }
    }
  }

  const rootFields = model.tables.get('ADF').fields;
  const isNested = (f) => f.vector || model.tables.has(f.elem);
  const firstNestedIdx = rootFields.findIndex(isNested);
  assert.ok(firstNestedIdx >= 40, `ADF: expected >=40 leading scalar/string/enum fields, got ${firstNestedIdx}`);
  const trailingScalars = rootFields.slice(firstNestedIdx).filter((f) => !isNested(f)).map((f) => f.name);
  assert.deepEqual(trailingScalars, [], `ADF: no scalar/string/enum field after first nested field: ${trailingScalars.join(', ')}`);
  const leadingNames = new Set(rootFields.slice(0, firstNestedIdx).map((f) => f.name));
  for (const col of [
    'ID', 'NAME', 'SHORT_DESCRIPTION', 'CLAIM', 'CLAIM_KIND', 'LIFECYCLE_STATUS', 'KIND',
    'MOVING', 'KNOWN_HOST', 'BATCH_COUNT', 'VIEWER_KIND', 'RA_DEG', 'DEC_DEG', 'HAS_COORDS',
    'EPOCH_MJD', 'HAS_EPOCH_MJD', 'DISCOVERER', 'DISCOVERED_DATE', 'REGISTRY_NAME',
    'SOURCE_REPO', 'SOURCE_URL', 'PR_NUMBER', 'CONTENT_SHA256', 'PUBLISHED_AT_MS',
  ]) {
    assert.ok(leadingNames.has(col), `ADF: leading FlatSQL run must include ${col}`);
  }

  const fbjson = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/ADF/main.fb.schema.json'), 'utf8'));
  assert.equal(fbjson['x-flatbuffer-root-type'], 'ADF');

  // ---- b. JS -> C++ -> Go -> JS wire round-trip for $ADF.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const [ADF, REC] = await Promise.all([
    import(pathToFileURL(path.join(root, 'lib/js/ADF/main.js'))),
    import(pathToFileURL(path.join(root, 'lib/js/REC/main.js'))),
  ]);
  const T = (cls, v) => Object.assign(new cls(), v);

  const statedObj = T(ADF.ADFT, {
    ID: '2017-ht119',
    NAME: '2017 HT119',
    SHORT_DESCRIPTION: '~600 km dwarf planet candidate twice as far as Pluto',
    SUBTITLE: '5:2 resonant TNO · ~600 km dwarf planet candidate · 78.6 AU',
    CLAIM: 'Dwarf-planet candidate 2017 HT119 (JWLAA) discovered in Rubin DP2 at 78.6 AU and confirmed across a 12.3-year archival CFHT MegaCam and DECam arc (2013-2025).',
    CLAIM_KIND: ADF.adfClaimType.NEW_DISCOVERY,
    CLAIM_TYPE_TEXT: 'new discovery',
    LIFECYCLE_STATUS: ADF.adfStatus.DESIGNATED,
    STATUS_TEXT: 'designated',
    KIND: 'dwarf-planet-candidate',
    MOVING: true,
    KNOWN_HOST: false,
    BATCH_COUNT: 0,
    VIEWER_KIND: ADF.adfViewerKind.SOLAR_ORBIT,
    RA_DEG: 251.589,
    DEC_DEG: -32.005,
    HAS_COORDS: true,
    EPOCH_MJD: 60875.0,
    HAS_EPOCH_MJD: true,
    DISCOVERER: 'Joshua Wolk, Will DePue, Luke Farritor (@WoshuaJolk)',
    DISCOVERED_DATE: '2026-11-10',
    OBSERVED_BY: 'CFHT MegaCam, DECam, Vera C. Rubin Observatory',
    MEASURED_BY: 'Joshua Wolk',
    FOUND_BY: 'Joshua Wolk, Will DePue, Luke Farritor',
    SURVEY: 'Rubin DP2 + CFHT + DECam',
    DATA_RELEASE: 'DP2',
    USAGE_RULES: 'Public astronomical archive',
    KNOWN_CHECK_DATE: '2026-11-10',
    KNOWN_CHECK_RESULT: '0 known bodies in SkyBoT and MPChecker',
    REPORTED_TO: 'MPC designated 2017 HT119',
    REGISTRY_NAME: 'skydex',
    SOURCE_REPO: 'macrogrants/skydex',
    SOURCE_URL: 'https://skydex.org/2017-ht119',
    PREVIEW_URL: '',
    PR_NUMBER: 0,
    COMMIT_SHA: '0123456789abcdef0123456789abcdef01234567',
    CONTENT_SHA256: 'a'.repeat(64),
    PUBLISHED_AT_MS: 1794268800000n,
    REPRODUCE_COMMAND: 'python3 findings/code/2017-ht119/orbit_fit.py',
    REPRODUCE_REPO: '',
    DATA_INPUTS: 'CFHT MegaCam, DECam, Rubin DP2 astrometry',
    EVIDENCE: '12.3-year arc with 0.08 arcsec RMS residuals across 3 telescopes.',
    MEASURED: 'RA 251.589 deg, Dec -32.005 deg at MJD 60875.0.',
    INFERRED: 'a = 55.26 AU, e = 0.428, i = 12.19 deg, ~600 km diameter.',
    CONFIDENCE: 'High (designated by MPC).',
    LEFT_OUT: 'None.',
    OPEN_QUESTIONS: 'Albedo and rotational light curve.',
    CORRECTIONS: '',
    DISCOVERER_HANDLES: ['woshuajolk'],
    IDENTIFIERS: ['2017 HT119', 'JWLAA', 'AP3258', 'MGR-DP2-A'],
    KNOWN_CHECK_SOURCES: ['MPChecker', 'IMCCE SkyBoT', 'SIMBAD'],
    SUMMARY_ROWS: [
      T(ADF.ADFSummaryRowT, { LABEL: 'size', VALUE: '~600 km', DETAIL: '475-725 km (68%)' }),
      T(ADF.ADFSummaryRowT, { LABEL: 'orbit', VALUE: 'a 55.26 AU · e 0.428 · i 12.19 deg', DETAIL: '5:2 resonance' }),
    ],
    ORBIT: T(ADF.ADFHeliocentricOrbitT, {
      SEMI_MAJOR_AXIS_AU: 55.25734,
      ECCENTRICITY: 0.428401,
      INCLINATION_DEG: 12.18984,
      ASCENDING_NODE_DEG: 305.19336,
      ARG_OF_PERIHELION_DEG: 134.88248,
      MEAN_ANOMALY_DEG: 166.39731,
      MEAN_MOTION_DEG_DAY: 0.0023994906,
      HAS_MEAN_MOTION: true,
      EPOCH_JD: 2460868.23578,
      OBSERVATION_JDS: [2456391.11781, 2457083.85833, 2460868.6],
    }),
    VIEWER_DATA: T(ADF.ADFViewerDataT, {
      EXPORT_PILL: 'a = 55.26 AU · 78.6 AU now · ~600 km',
      PLOT_MODE: 'scatter',
      TITLE: '2017 HT119 astrometric arc',
      X_LABEL: 'Epoch (JD)',
      Y_LABEL: 'Residual (arcsec)',
      Y_SUFFIX: '"',
      LEGEND_POS: 'bottom-left',
      EQUAL_ASPECT: false,
      INVERT_X: false,
      INVERT_Y: false,
      X_MIN: 2456390.0,
      HAS_X_MIN: true,
      X_MAX: 2460880.0,
      HAS_X_MAX: true,
      Y_MIN: -0.5,
      HAS_Y_MIN: true,
      Y_MAX: 0.5,
      HAS_Y_MAX: true,
      X_REF: 2460868.23578,
      HAS_X_REF: true,
      Y_REF: 0.0,
      HAS_Y_REF: true,
      NIGHTS: [
        T(ADF.ADFObsNightT, { EPOCH_JD: 2456391.11781, IS_DISCOVERY: false, SITE_CODE: 'W84' }),
        T(ADF.ADFObsNightT, { EPOCH_JD: 2460868.6, IS_DISCOVERY: true, SITE_CODE: 'X05' }),
      ],
      SERIES: [
        T(ADF.ADFPlotSeriesT, {
          LABEL: 'CFHT/DECam/Rubin residuals',
          COLOR: '#1d4ed8',
          STYLE: 'points',
          X_VALUES: [2456391.11781, 2460868.6],
          Y_VALUES: [0.04, -0.02],
          Y_ERRORS: [0.05, 0.03],
        }),
      ],
      ANNOTATIONS: [
        T(ADF.ADFPlotAnnotationT, {
          X: 2460868.6,
          Y: -0.02,
          TEXT: 'Rubin X05 recovery',
          ALIGN: 'right',
          COLOR: '#1d4ed8',
        }),
      ],
      SURVEYS: ['cfht', 'decam', 'rubin'],
      MARKERS: [
        T(ADF.ADFSkyMarkerT, {
          LABEL: '2017 HT119 @ X05',
          RA_DEG: 251.589,
          DEC_DEG: -32.005,
          EPOCH_JD: 2460868.6,
          HAS_EPOCH_JD: true,
          COLOR: '#1d4ed8',
        }),
      ],
    }),
    IMAGES: [
      T(ADF.ADFMediaRefT, {
        ROLE: 'cutout_frame',
        PATH: 'findings/assets/2017-ht119/f01.webp',
        LABEL: 'CFHT MegaCam · 2013-04-08 14:49 UTC',
        SURVEY: 'cfht',
        FOV_ARCSEC: 40.0,
        HAS_FOV_ARCSEC: true,
        SCALE_LABEL: '',
      }),
    ],
    REPRODUCE_FILES: [
      T(ADF.ADFReproFileT, {
        PATH: 'findings/code/2017-ht119/orbit_fit.py',
        LABEL: 'Orbit fit and residual check',
        SHA256: 'b'.repeat(64),
        SIZE_BYTES: 4096n,
      }),
    ],
    VETTING_CHECKS: [
      T(ADF.ADFVettingCheckT, {
        CHECK_NAME: 'IMCCE SkyBoT',
        OUTCOME: ADF.adfCheckResult.CLEAR,
        DETAIL: "0 known Solar System bodies within 10' at MJD 60875.00",
      }),
    ],
    HARD_ERRORS: [],
    PROVENANCE: T(ADF.PVNT, {
      SOURCE_ID: 'macrogrants/skydex',
      SOURCE_KIND: ADF.pvnSourceKind.Reference,
      ORIGINATOR: 'Skydex Open Astronomical Discovery Index',
      PROVIDER_ID: 'skydex-source',
      PRODUCER: 'adf-discovery-schema.mjs',
      LICENSE_CLASS: ADF.pvnLicenseClass.Reproducible,
      LICENSE_ID: 'public-git-index',
      LINEAGE: 'findings/2017-ht119.md',
    }),
  });

  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'FlatBuffers C++ headers present');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsadf\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');

  const encode = (o) => {
    const b = new fb.Builder(4096);
    ADF.ADF.finishADFBuffer(b, o.pack(b));
    return Buffer.from(b.asUint8Array());
  };
  const decode = (f) => ADF.ADF.getRootAsADF(new fb.ByteBuffer(new Uint8Array(fs.readFileSync(f)))).unpack();

  const visited = new Set();
  const populated = populate(model, ADF, 'ADF', visited);
  assert.deepEqual([...visited].sort(), closure(model, 'ADF').sort(), 'ADF: every reachable table populated');

  const dir = path.join(tmp, 'wire-ADF');
  fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
  const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
  const messages = [['populated', populated], ['stated', statedObj]];
  for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(o));
  const adfBytes = fs.readFileSync(file('stated', 'js'));
  assert.ok(ADF.ADF.bufferHasIdentifier(new fb.ByteBuffer(adfBytes)), '$ADF file identifier present');

  const copyTables = closure(model, 'ADF');
  fs.writeFileSync(
    path.join(dir, 'copy.cpp'),
    '#include <cmath>\n#include <ctime>\n#undef DOMAIN\n#undef TIME_UTC\n#undef BYTE_ORDER\n'
      + cppCopySource({ model, root: 'ADF', include: 'ADF/main_generated.h', populated: copyTables }),
  );
  run('tar', ['-xzf', path.join(root, 'dist/ADF/ADF.cpp.tar.gz'), '-C', path.join(dir, 'cpp')]);
  run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
  run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);

  const goDir = path.join(tmp, 'goADF');
  run('cp', ['-R', path.join(root, 'lib/go/ADF'), goDir]);
  run('chmod', ['-R', 'u+w', goDir]);
  fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goCopySource({ model, root: 'ADF', pkg: 'ADF', populated: copyTables }));
  fs.mkdirSync(path.join(tmp, 'runADF'));
  fs.writeFileSync(
    path.join(tmp, 'runADF/main.go'),
    'package main\nimport (\n "os"\n p "sdsadf/goADF"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n',
  );
  run('go', ['run', '-mod=mod', './runADF', ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);

  for (const [name, o] of messages) {
    const bytes = fs.readFileSync(file(name, 'js'));
    const dJs = diffPath(decode(file(name, 'js')), o);
    assert.ok(dJs === null, `ADF ${name}: JS round-trip mismatch: ${dJs}`);
    for (const leg of ['cpp', 'go']) {
      const dLeg = diffPath(decode(file(name, leg)), o);
      assert.ok(dLeg === null, `ADF ${name}: ${leg} round-trip mismatch: ${dLeg}`);
      assert.equal(Buffer.compare(encode(decode(file(name, leg))), bytes), 0, `ADF ${name}: ${leg} re-encodes byte-identical to JS`);
    }
  }

  // ---- c. Flatc JSON <-> binary round-trip for $ADF.
  const flatc = await FlatcRunner.init();
  const pvnIdl = fs.readFileSync(path.join(schemaRoot, 'PVN/main.fbs'), 'utf8');
  const schemaInput = {
    entry: '/schema/ADF/main.fbs',
    files: {
      '/schema/ADF/main.fbs': rawIdl,
      '/schema/PVN/main.fbs': pvnIdl,
    },
  };
  const sized = new Uint8Array(4 + adfBytes.length);
  new DataView(sized.buffer).setUint32(0, adfBytes.length, true);
  sized.set(adfBytes, 4);
  const jsonText = flatc.generateJSON(schemaInput, { path: '/ADF.bin', data: sized }, { strictJson: true });
  const parsed = JSON.parse(jsonText);
  for (const key of Object.keys(parsed)) {
    assert.equal(key, key.toUpperCase(), `ADF JSON key ${key} must be UPPER_SNAKE_CASE`);
  }
  const backSized = flatc.generateBinary(schemaInput, jsonText);
  const backBare = backSized.subarray(4);
  assert.ok(ADF.ADF.bufferHasIdentifier(new fb.ByteBuffer(backBare)), 'ADF binary from JSON has $ADF');
  const dJson = diffPath(ADF.ADF.getRootAsADF(new fb.ByteBuffer(backBare)).unpack(), statedObj);
  assert.ok(dJson === null, `ADF JSON <-> binary round-trip mismatch: ${dJson}`);

  // ---- d. $REC wide-record dispatch (ADF=315).
  const recBuilder = new fb.Builder(16384);
  const recObj = T(REC.RECT, {
    version: 'adf-e2e',
    RECORDS: [
      T(REC.RecordT, {
        value_type: REC.RecordType.NONE,
        standard: 'ADF',
        EXTENDED_TYPE: REC.RecordTypeExtended.ADF,
        EXTENDED_VALUE: [...adfBytes],
      }),
    ],
  });
  REC.REC.finishRECBuffer(recBuilder, recObj.pack(recBuilder));
  const recBytes = recBuilder.asUint8Array();
  assert.ok(REC.REC.bufferHasIdentifier(new fb.ByteBuffer(recBytes)), '$REC identifier present');
  const recBack = REC.REC.getRootAsREC(new fb.ByteBuffer(recBytes)).unpack();
  assert.equal(recBack.RECORDS.length, 1);
  assert.equal(recBack.RECORDS[0].standard, 'ADF');
  assert.equal(recBack.RECORDS[0].EXTENDED_TYPE, 315);
  assert.equal(diffPath(ADF.ADF.getRootAsADF(new fb.ByteBuffer(new Uint8Array(recBack.RECORDS[0].EXTENDED_VALUE))).unpack(), statedObj), null);

  console.log('PASS: $ADF (315) — IDL/FlatSQL leading-run, JS<->C++<->Go wire parity, Flatc JSON<->binary, and $REC wide dispatch verified.');
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
