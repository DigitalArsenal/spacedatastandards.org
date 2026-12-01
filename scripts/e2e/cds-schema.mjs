#!/usr/bin/env node
// One E2E for the $CDS (constellation design) standard (stack #1486):
//   a. IDL rules: CDS is a wide record type (RecordTypeExtended, never the frozen
//      union), file_identifier "$CDS", root_type CDS, no reserved MIN/MAX member,
//      no libc macro collision, no enum/field shadow, fbjson root type = CDS.
//   b. JS -> C++ -> Go -> JS byte-exact wire round trip of every reachable table
//      (populated) and of a stated request: a DESIGN search for T = 5 to 100,
//      fold 2, Walker Delta and Star plus the explicit 66/6/11 polar streets of
//      coverage, and a result carrying a design with its certificate.
//   c. flatc JSON <-> binary round trip with IDL-exact UPPER_SNAKE_CASE keys.
//   d. $REC wide-record dispatch through EXTENDED_TYPE.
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
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-cds-e2e-'));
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
  // ---- a. IDL and ordinals.
  const ordinalsDoc = JSON.parse(fs.readFileSync(path.join(schemaRoot, 'REC/RECORDTYPE_ORDINALS.json'), 'utf8'));
  const wide = ordinalsDoc.extended_ordinals.CDS;
  assert.ok(Number.isInteger(wide) && wide >= 256, 'CDS holds a wide ordinal');
  assert.equal(ordinalsDoc.ordinals.CDS, undefined, 'CDS must not enter the frozen union RecordType');

  const rawIdl = fs.readFileSync(path.join(schemaRoot, 'CDS/main.fbs'), 'utf8');
  assert.match(rawIdl, /file_identifier "\$CDS";/);
  assert.match(rawIdl, /root_type CDS;/);
  assert.ok(!/=\s*[-+]?nan\b/i.test(rawIdl), 'CDS: no = nan default');

  const model = parseIdl(schemaRoot, 'CDS');
  assert.equal(model.root, 'CDS');
  assert.equal(model.unsupported.size, 0, 'CDS: no unsupported struct fields');
  for (const [enumName, e] of model.enums) {
    assert.ok(
      !e.members.some((m) => m.name.toUpperCase() === 'MIN' || m.name.toUpperCase() === 'MAX'),
      `CDS.${enumName}: no reserved MIN/MAX member`,
    );
  }
  for (const [tableName, t] of model.tables) {
    for (const f of t.fields) {
      assert.ok(!LIBC_MACROS.has(f.name), `CDS.${tableName}.${f.name}: no libc macro collision`);
      if (model.enums.has(f.elem)) {
        assert.notEqual(camel(f.name).toLowerCase(), f.elem.toLowerCase(), `CDS.${tableName}.${f.name}: enum shadow`);
      }
    }
  }
  const fbjson = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/CDS/main.fb.schema.json'), 'utf8'));
  assert.equal(fbjson['x-flatbuffer-root-type'], 'CDS');

  // ---- b. JS -> C++ -> Go -> JS wire round trip.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const [CDS, REC] = await Promise.all([
    import(pathToFileURL(path.join(root, 'lib/js/CDS/main.js'))),
    import(pathToFileURL(path.join(root, 'lib/js/REC/main.js'))),
  ]);
  const T = (cls, v) => Object.assign(new cls(), v);

  // Polar streets of coverage, 6 planes of 11: co-rotating planes 31.402 deg apart,
  // adjacent planes phased by half the in-plane spacing (GMV/ESA ISSFD 1999 Table 3).
  const raan = [];
  const argLat = [];
  for (let q = 0; q < 6; ++q) {
    for (let j = 0; j < 11; ++j) {
      // Printed to 4 decimals: flatc's JSON writes doubles to 12 decimals, so the
      // JSON round trip is exact only for numbers that short.
      raan.push(Number((q * 31.402).toFixed(4)));
      argLat.push(Number(((360 * j) / 11 + (q * 180) / 11).toFixed(4)));
    }
  }
  const body = T(CDS.CDSBodyT, { NAME: 'Earth', RADIUS_M: 6378137, GM_M3_S2: 3.986004418e14, SPIN_RATE_RAD_S: 7.2921159e-5 });
  const request = T(CDS.CDST, {
    ENVELOPE_KIND: CDS.cdsEnvelopeKind.REQUEST,
    REQUEST: T(CDS.CDSRequestT, {
      METHOD: CDS.cdsEntryPoint.DESIGN,
      BODY: body,
      GOAL: T(CDS.CDSGoalT, { FOLD: 2, REGION_KIND: CDS.cdsRegionKind.GLOBAL, MIN_LATITUDE_DEG: -90, MAX_LATITUDE_DEG: 90 }),
      SENSOR: T(CDS.CDSSensorT, { MIN_ELEVATION_DEG: 10, HAS_MIN_ELEVATION: true, NADIR_HALF_ANGLE_DEG: 0, HAS_NADIR_HALF_ANGLE: false }),
      PATTERN: null,
      SEARCH: T(CDS.CDSSearchT, {
        MIN_SATELLITES: 5,
        MAX_SATELLITES: 100,
        PATTERN_KINDS: [CDS.cdsPatternKind.WALKER_DELTA, CDS.cdsPatternKind.WALKER_STAR],
        EXPLICIT_PATTERNS: [T(CDS.CDSPatternT, {
          KIND: CDS.cdsPatternKind.EXPLICIT, SATELLITES: 66, PLANES: 0, PHASING: 0, INCLINATION_DEG: 90,
          RAAN_DEG: raan, ARGUMENT_OF_LATITUDE_DEG: argLat,
        })],
        MIN_INCLINATION_DEG: 0,
        MAX_INCLINATION_DEG: 90,
        MIN_ALTITUDE_M: 400000,
        MAX_ALTITUDE_M: 2000000,
        HAS_ALTITUDE_RANGE: true,
      }),
      MIN_SEPARATION_DEG: 0.001,
      TOLERANCE_DEG: 0.001,
    }),
    RESULT: null,
  });
  const design = T(CDS.CDSDesignT, {
    PATTERN: T(CDS.CDSPatternT, {
      KIND: CDS.cdsPatternKind.WALKER_DELTA, SATELLITES: 10, PLANES: 5, PHASING: 2, INCLINATION_DEG: 57.107,
      RAAN_DEG: [], ARGUMENT_OF_LATITUDE_DEG: [],
    }),
    FOLD: 1,
    RMAX_DEG: 52.2315,
    RMAX_LOWER_DEG: 52.2313,
    REPEAT_SPAN_DEG: 36,
    WORST_PHASE_DEG: 18,
    WORST_TIME_SEC: 1650.5,
    HAS_WORST_TIME: true,
    WORST_LATITUDE_DEG: 12.5,
    WORST_RIGHT_ASCENSION_DEG: -36,
    WORST_LONGITUDE_DEG: -42.9,
    DMIN_DEG: 46.62,
    COLLIDING: false,
    ALTITUDE_M: 8.1e6,
    HAS_ALTITUDE: true,
    PERIOD_SEC: 2.0e4,
    BOUND_SATELLITES: 9,
    BOUND_KIND: CDS.cdsBoundKind.FEJES_TOTH,
    GAP: 1,
    EVALUATIONS: 2021n,
  });
  const result = T(CDS.CDST, {
    ENVELOPE_KIND: CDS.cdsEnvelopeKind.RESULT,
    REQUEST: null,
    RESULT: T(CDS.CDSResultT, {
      STATUS: CDS.cdsResultState.ANSWERED,
      MESSAGE: null,
      EVALUATED: null,
      COUNTS: [T(CDS.CDSSatelliteCountT, {
        SATELLITES: 10,
        BEST: design,
        SEARCH_LOWER_BOUND_DEG: 52.2305,
        PATTERNS_SEARCHED: 36,
        PATTERNS_COLLIDING: 6,
        BETTER_COLLIDING: [],
        FEASIBLE: true,
      })],
    }),
  });

  const encode = (o) => {
    const b = new fb.Builder(4096);
    CDS.CDS.finishCDSBuffer(b, o.pack(b));
    return Buffer.from(b.asUint8Array());
  };
  const decode = (f) => CDS.CDS.getRootAsCDS(new fb.ByteBuffer(new Uint8Array(fs.readFileSync(f)))).unpack();

  const visited = new Set();
  const populated = populate(model, CDS, 'CDS', visited);
  assert.deepEqual([...visited].sort(), closure(model, 'CDS').sort(), 'CDS: every reachable table populated');

  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'FlatBuffers C++ headers present');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdscds\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');

  const dir = path.join(tmp, 'wire-CDS');
  fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
  const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
  const messages = [['populated', populated], ['request', request], ['result', result]];
  for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(o));
  const jsBytes = fs.readFileSync(file('request', 'js'));
  assert.ok(CDS.CDS.bufferHasIdentifier(new fb.ByteBuffer(jsBytes)), '$CDS file identifier present');

  const copyTables = closure(model, 'CDS');
  fs.writeFileSync(
    path.join(dir, 'copy.cpp'),
    '#include <cmath>\n#include <ctime>\n#undef DOMAIN\n#undef TIME_UTC\n#undef BYTE_ORDER\n'
      + cppCopySource({ model, root: 'CDS', include: 'CDS/main_generated.h', populated: copyTables }),
  );
  run('tar', ['-xzf', path.join(root, 'dist/CDS/CDS.cpp.tar.gz'), '-C', path.join(dir, 'cpp')]);
  run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
  run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);

  const goDir = path.join(tmp, 'goCDS');
  run('cp', ['-R', path.join(root, 'lib/go/CDS'), goDir]);
  run('chmod', ['-R', 'u+w', goDir]);
  fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goCopySource({ model, root: 'CDS', pkg: 'CDS', populated: copyTables }));
  fs.mkdirSync(path.join(tmp, 'runCDS'));
  fs.writeFileSync(
    path.join(tmp, 'runCDS/main.go'),
    'package main\nimport (\n "os"\n p "sdscds/goCDS"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n',
  );
  run('go', ['run', '-mod=mod', './runCDS', ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);

  for (const [name, o] of messages) {
    const bytes = fs.readFileSync(file(name, 'js'));
    const dJs = diffPath(decode(file(name, 'js')), o);
    assert.ok(dJs === null, `CDS ${name}: JS round-trip mismatch: ${dJs}`);
    for (const leg of ['cpp', 'go']) {
      const dLeg = diffPath(decode(file(name, leg)), o);
      assert.ok(dLeg === null, `CDS ${name}: ${leg} round-trip mismatch: ${dLeg}`);
      assert.equal(Buffer.compare(encode(decode(file(name, leg))), bytes), 0, `CDS ${name}: ${leg} re-encodes byte-identical to JS`);
    }
  }

  // ---- c. flatc JSON <-> binary round trip with UPPER_SNAKE_CASE keys.
  const flatc = await FlatcRunner.init();
  const schemaInput = {
    entry: '/schema/CDS/main.fbs',
    files: { '/schema/CDS/main.fbs': rawIdl },
  };
  const sizedBytes = new Uint8Array(4 + jsBytes.length);
  new DataView(sizedBytes.buffer).setUint32(0, jsBytes.length, true);
  sizedBytes.set(jsBytes, 4);
  const jsonText = flatc.generateJSON(schemaInput, { path: '/CDS.bin', data: sizedBytes }, { strictJson: true });
  const parsedJson = JSON.parse(jsonText);
  const keys = (v) => (v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => (Array.isArray(v) ? keys(x) : [k, ...keys(x)])) : []);
  for (const key of keys(parsedJson)) {
    assert.equal(key, key.toUpperCase(), `CDS JSON key ${key} must be UPPER_SNAKE_CASE`);
  }
  const backSized = flatc.generateBinary(schemaInput, jsonText);
  const backBare = backSized.subarray(4);
  assert.ok(CDS.CDS.bufferHasIdentifier(new fb.ByteBuffer(backBare)), 'CDS binary from JSON has $CDS identifier');
  const dJson = diffPath(CDS.CDS.getRootAsCDS(new fb.ByteBuffer(backBare)).unpack(), request);
  assert.ok(dJson === null, `CDS JSON <-> binary round-trip mismatch: ${dJson}`);

  // ---- d. $REC wide-record dispatch.
  const recBuilder = new fb.Builder(8192);
  const recObj = T(REC.RECT, {
    version: 'cds-e2e',
    RECORDS: [
      T(REC.RecordT, {
        value_type: REC.RecordType.NONE,
        standard: 'CDS',
        EXTENDED_TYPE: REC.RecordTypeExtended.CDS,
        EXTENDED_VALUE: [...jsBytes],
      }),
    ],
  });
  REC.REC.finishRECBuffer(recBuilder, recObj.pack(recBuilder));
  const recBytes = recBuilder.asUint8Array();
  assert.ok(REC.REC.bufferHasIdentifier(new fb.ByteBuffer(recBytes)), '$REC identifier present');
  const recBack = REC.REC.getRootAsREC(new fb.ByteBuffer(recBytes)).unpack();
  assert.equal(recBack.RECORDS.length, 1);
  assert.equal(recBack.RECORDS[0].value_type, REC.RecordType.NONE);
  assert.equal(recBack.RECORDS[0].standard, 'CDS');
  assert.equal(recBack.RECORDS[0].EXTENDED_TYPE, wide);
  const innerBB = new fb.ByteBuffer(new Uint8Array(recBack.RECORDS[0].EXTENDED_VALUE));
  assert.ok(CDS.CDS.bufferHasIdentifier(innerBB));
  const dRec = diffPath(CDS.CDS.getRootAsCDS(innerBB).unpack(), request);
  assert.ok(dRec === null, `$REC wide dispatch mismatch: ${dRec}`);

  console.log(`PASS: $CDS (wide ordinal ${wide}) IDL rules, JS<->C++<->Go wire parity, flatc JSON<->binary, and $REC wide dispatch verified.`);
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
