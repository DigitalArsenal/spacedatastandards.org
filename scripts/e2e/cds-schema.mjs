#!/usr/bin/env node
// One E2E for the $CDS (constellation design) standard (stack #1486, #1508, #1506):
//   a. IDL rules: CDS is a wide record type (RecordTypeExtended, never the frozen
//      union), file_identifier "$CDS", root_type CDS, no reserved MIN/MAX member,
//      no libc macro collision, no enum/field shadow, fbjson root type = CDS.
//   b. JS -> C++ -> Go -> JS byte-exact wire round trip of every reachable table
//      (populated) and of a stated request: a DESIGN search for T = 5 to 100,
//      fold 2, Walker Delta and Star plus the explicit 66/6/11 polar streets of
//      coverage, and a result carrying a design with its certificate; and
//      the elliptical additions (#1508): Draim's tetrahedral 48 h constellation
//      as an ELLIPTICAL pattern of four $OMM element sets on the WGS 84
//      ellipsoid with a minimum-elevation goal, its family search over
//      inclination, eccentricity and period, and a result carrying the look
//      angle and the family's certified upper bound; $SCV's coverage-grid
//      elevation mask (SCVCoverageGrid.MIN_ELEVATION_DEG) that checks it; and
//      every tied worst point (#1506): CDSDesign.WORST_POINTS with each
//      point's distinct geometry and WORST_GEOMETRIES.
//   c. flatc JSON <-> binary round trip with IDL-exact UPPER_SNAKE_CASE keys.
//   d. $REC wide-record dispatch through EXTENDED_TYPE.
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
  const [CDS, REC, OMM, SCV] = await Promise.all([
    import(pathToFileURL(path.join(root, 'lib/js/CDS/main.js'))),
    import(pathToFileURL(path.join(root, 'lib/js/REC/main.js'))),
    import(pathToFileURL(path.join(root, 'lib/js/OMM/main.js'))),
    import(pathToFileURL(path.join(root, 'lib/js/SCV/main.js'))),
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
    // Two tied worst points, one geometry (mirror images in the equator).
    WORST_POINTS: [
      T(CDS.CDSWorstPointT, { VALUE_DEG: 52.2314, PHASE_DEG: 18, TIME_SEC: 1650.5, HAS_TIME: true,
        LATITUDE_DEG: 12.5, RIGHT_ASCENSION_DEG: -36, LONGITUDE_DEG: -42.9, GEOMETRY: 0 }),
      T(CDS.CDSWorstPointT, { VALUE_DEG: 52.2314, PHASE_DEG: 0, TIME_SEC: 0, HAS_TIME: true,
        LATITUDE_DEG: -12.5, RIGHT_ASCENSION_DEG: 0, LONGITUDE_DEG: 0, GEOMETRY: 0 }),
    ],
    WORST_GEOMETRIES: 1,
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

  // Draim, US 4,854,527 Table I: 48 h, i 33 deg, e 0.28; RAAN 0/90/180/270,
  // argument of perigee -90/+90/-90/+90 (as 270/90), mean anomaly 0/270/180/90.
  const draim = [[0, 270, 0], [90, 90, 270], [180, 270, 180], [270, 90, 90]].map(([node, perigee, mean], k) =>
    T(OMM.OMMT, {
      OBJECT_NAME: `DRAIM S${k + 1}`,
      EPOCH: '2026-12-01T00:00:00.000000Z',
      MEAN_MOTION: 0.5,
      ECCENTRICITY: 0.28,
      INCLINATION: 33,
      RA_OF_ASC_NODE: node,
      ARG_OF_PERICENTER: perigee,
      MEAN_ANOMALY: mean,
    }));
  const ellipticalPattern = () => T(CDS.CDSPatternT, {
    KIND: CDS.cdsPatternKind.ELLIPTICAL, SATELLITES: 4, PLANES: 0, PHASING: 0, INCLINATION_DEG: 0,
    RAAN_DEG: [], ARGUMENT_OF_LATITUDE_DEG: [], ORBITS: draim,
  });
  const wgs84 = T(CDS.CDSBodyT, {
    NAME: 'Earth', RADIUS_M: 6378137, GM_M3_S2: 3.986004418e14, SPIN_RATE_RAD_S: 7.2921159e-5,
    // J2 to 12 decimals: flatc's JSON writes doubles to 12 decimals.
    POLAR_RADIUS_M: 6356752.3142, J2: 0.001082629989,
  });
  const elevationGoal = () => T(CDS.CDSGoalT, {
    FOLD: 1, REGION_KIND: CDS.cdsRegionKind.GLOBAL, MIN_LATITUDE_DEG: -90, MAX_LATITUDE_DEG: 90,
    MIN_ELEVATION_DEG: 0, HAS_MIN_ELEVATION: true,
  });
  const ellipticalEvaluate = T(CDS.CDST, {
    ENVELOPE_KIND: CDS.cdsEnvelopeKind.REQUEST,
    REQUEST: T(CDS.CDSRequestT, {
      METHOD: CDS.cdsEntryPoint.EVALUATE,
      BODY: wgs84,
      GOAL: elevationGoal(),
      SENSOR: null,
      PATTERN: ellipticalPattern(),
      SEARCH: null,
      MIN_SEPARATION_DEG: 0.001,
      TOLERANCE_DEG: 0.001,
      PROPAGATION: CDS.cdsPropagation.J2_SECULAR,
      DURATION_SEC: 864000,
    }),
    RESULT: null,
  });
  const familyDesign = T(CDS.CDST, {
    ENVELOPE_KIND: CDS.cdsEnvelopeKind.REQUEST,
    REQUEST: T(CDS.CDSRequestT, {
      METHOD: CDS.cdsEntryPoint.DESIGN,
      BODY: wgs84,
      GOAL: elevationGoal(),
      SENSOR: null,
      PATTERN: null,
      SEARCH: T(CDS.CDSSearchT, {
        MIN_SATELLITES: 0, MAX_SATELLITES: 0, PATTERN_KINDS: [], EXPLICIT_PATTERNS: [],
        MIN_INCLINATION_DEG: 0, MAX_INCLINATION_DEG: 90,
        MIN_ALTITUDE_M: 0, MAX_ALTITUDE_M: 0, HAS_ALTITUDE_RANGE: false,
        ELLIPTICAL_FAMILY: ellipticalPattern(),
        MIN_ECCENTRICITY: 0, MAX_ECCENTRICITY: 0.5, MIN_PERIOD_SEC: 97200, MAX_PERIOD_SEC: 97200,
      }),
      MIN_SEPARATION_DEG: 0.001,
      TOLERANCE_DEG: 0.01,
      PROPAGATION: CDS.cdsPropagation.TWO_BODY,
      DURATION_SEC: 0,
    }),
    RESULT: null,
  });
  const lookDesign = T(CDS.CDSDesignT, {
    PATTERN: ellipticalPattern(),
    FOLD: 1,
    WORST_TIME_SEC: 112952.25,
    HAS_WORST_TIME: true,
    WORST_LATITUDE_DEG: -51.849,
    WORST_RIGHT_ASCENSION_DEG: 98.173,
    WORST_LONGITUDE_DEG: -0.5,
    PERIOD_SEC: 172800,
    EVALUATIONS: 1699056n,
    LOOK_ANGLE_DEG: 2.3108,
    LOOK_ANGLE_LOWER_DEG: 2.3098,
    HAS_LOOK_ANGLE: true,
    MEETS_GOAL: true,
    WORST_POINTS: [T(CDS.CDSWorstPointT, { VALUE_DEG: 2.3108, PHASE_DEG: 0, TIME_SEC: 112952.25, HAS_TIME: true,
      LATITUDE_DEG: -51.849, RIGHT_ASCENSION_DEG: 98.173, LONGITUDE_DEG: -0.5, GEOMETRY: 0 })],
    WORST_GEOMETRIES: 1,
  });
  const familyResult = T(CDS.CDST, {
    ENVELOPE_KIND: CDS.cdsEnvelopeKind.RESULT,
    REQUEST: null,
    RESULT: T(CDS.CDSResultT, {
      STATUS: CDS.cdsResultState.ANSWERED,
      MESSAGE: null,
      EVALUATED: null,
      COUNTS: [T(CDS.CDSSatelliteCountT, {
        SATELLITES: 4,
        BEST: lookDesign,
        PATTERNS_SEARCHED: 1,
        BETTER_COLLIDING: [],
        FEASIBLE: true,
        SEARCH_UPPER_BOUND_DEG: 2.3205,
      })],
    }),
  });
  // Defaults keep the circular meaning: no look angle, two-body, a sphere.
  {
    const b = new fb.Builder(256);
    CDS.CDS.finishCDSBuffer(b, T(CDS.CDST, { ENVELOPE_KIND: CDS.cdsEnvelopeKind.RESULT, REQUEST: null,
      RESULT: T(CDS.CDSResultT, { STATUS: 0, MESSAGE: null, EVALUATED: T(CDS.CDSDesignT, { PATTERN: null }), COUNTS: [] }) }).pack(b));
    const back = CDS.CDS.getRootAsCDS(new fb.ByteBuffer(b.asUint8Array())).unpack();
    assert.equal(back.RESULT.EVALUATED.HAS_LOOK_ANGLE, false);
    assert.equal(back.RESULT.EVALUATED.MEETS_GOAL, false);
    assert.deepEqual(back.RESULT.EVALUATED.WORST_POINTS, []);
    assert.equal(back.RESULT.EVALUATED.WORST_GEOMETRIES, 0);
    assert.equal(new CDS.CDSRequestT().PROPAGATION, CDS.cdsPropagation.TWO_BODY);
    assert.equal(new CDS.CDSBodyT().POLAR_RADIUS_M, 0);
    assert.equal(new CDS.CDSGoalT().HAS_MIN_ELEVATION, false);
    // The coverage grid's elevation mask that checks a look angle in $SCV: zero is the horizon.
    assert.equal(new SCV.SCVCoverageGridT().MIN_ELEVATION_DEG, 0);
    const g = new fb.Builder(128);
    g.finish(T(SCV.SCVCoverageGridT, { MIN_ELEVATION_DEG: 2.4108 }).pack(g));
    const gBack = SCV.SCVCoverageGrid.getRootAsSCVCoverageGrid(new fb.ByteBuffer(g.asUint8Array())).unpack();
    assert.equal(gBack.MIN_ELEVATION_DEG, 2.4108);
  }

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
  const messages = [['populated', populated], ['request', request], ['result', result],
    ['elliptical', ellipticalEvaluate], ['family', familyDesign], ['family-result', familyResult]];
  for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(o));
  const jsBytes = fs.readFileSync(file('request', 'js'));
  assert.ok(CDS.CDS.bufferHasIdentifier(new fb.ByteBuffer(jsBytes)), '$CDS file identifier present');

  // Every arm of every union the copy can meet ($OMM's REFERENCE_FRAME).
  const copyTables = closure(model, 'CDS', { arms: allArms });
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
  // The schema and every schema it includes ($OMM and its own includes).
  const files = {};
  const addSchema = (code) => {
    const key = `/schema/${code}/main.fbs`;
    if (files[key]) return;
    files[key] = fs.readFileSync(path.join(schemaRoot, code, 'main.fbs'), 'utf8');
    for (const m of files[key].matchAll(/^include "\.\.\/([A-Z0-9]+)\/main\.fbs";/gm)) addSchema(m[1]);
  };
  addSchema('CDS');
  assert.ok(files['/schema/OMM/main.fbs'], 'CDS includes $OMM');
  const schemaInput = { entry: '/schema/CDS/main.fbs', files };
  const keys = (v) => (v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => (Array.isArray(v) ? keys(x) : [k, ...keys(x)])) : []);
  for (const [name, o] of [['request', request], ['elliptical', ellipticalEvaluate], ['family', familyDesign]]) {
    const bytes = fs.readFileSync(file(name, 'js'));
    const sizedBytes = new Uint8Array(4 + bytes.length);
    new DataView(sizedBytes.buffer).setUint32(0, bytes.length, true);
    sizedBytes.set(bytes, 4);
    const jsonText = flatc.generateJSON(schemaInput, { path: '/CDS.bin', data: sizedBytes }, { strictJson: true });
    for (const key of keys(JSON.parse(jsonText))) {
      assert.equal(key, key.toUpperCase(), `CDS ${name} JSON key ${key} must be UPPER_SNAKE_CASE`);
    }
    const backBare = flatc.generateBinary(schemaInput, jsonText).subarray(4);
    assert.ok(CDS.CDS.bufferHasIdentifier(new fb.ByteBuffer(backBare)), `CDS ${name} binary from JSON has $CDS identifier`);
    const dJson = diffPath(CDS.CDS.getRootAsCDS(new fb.ByteBuffer(backBare)).unpack(), o);
    assert.ok(dJson === null, `CDS ${name} JSON <-> binary round-trip mismatch: ${dJson}`);
  }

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
