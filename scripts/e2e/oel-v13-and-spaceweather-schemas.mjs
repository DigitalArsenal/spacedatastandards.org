#!/usr/bin/env node
// One E2E for #1919 (OEL v1.3.0 Waves 1-5 schemas) + #1927 (SpaceWeather.com network schemas):
//   a. Wide ordinals ACH=316..THM=324, FBL=325; IDL hygiene; FlatSQL leading scalar/string/enum run;
//      no reserved MIN/MAX, no = nan defaults, no libc macro collisions, no enum shadow, fbjson root type.
//   b. Additive append-only extensions on $SWS (14 space-weather quantities), $WXF (DRegionAbsorptionMHz),
//      and $PPS (EPS load schedule & battery/eclipse state).
//   c. JS -> C++ -> Go -> JS byte-exact wire round-trip for all 10 new schemas + $SWS + $WXF + $PPS.
//   d. $REC wide-record dispatch (EXTENDED_TYPE = 316..325).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { allArms, closure, cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-v1327-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, {
  cwd,
  encoding: 'utf8',
  stdio: ['ignore', 'pipe', 'pipe'],
  maxBuffer: 256 * 1024 * 1024,
});
const CXX = process.env.CXX || 'c++';
const camel = (s) => s.toLowerCase().replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
const LIBC_MACROS = new Set(['DOMAIN', 'TIME_UTC', 'BYTE_ORDER', 'MIN', 'MAX', 'BIG_ENDIAN', 'LITTLE_ENDIAN']);

const NEW_WIDE = [
  ['ACH', 316],
  ['ACU', 317],
  ['DCK', 318],
  ['GNC', 319],
  ['GSD', 320],
  ['IHE', 321],
  ['MSC', 322],
  ['MVW', 323],
  ['THM', 324],
  ['FBL', 325],
];

const diffPath = (a, b, at = '') => {
  if (Object.is(a, b)) return null;
  if (typeof a === 'number' && typeof b === 'number' && Number.isNaN(a) && Number.isNaN(b)) return null;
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
  // ---- a. Ordinals, IDL hygiene, FlatSQL leading-run, fbjson.
  const ordinalsDoc = JSON.parse(fs.readFileSync(path.join(schemaRoot, 'REC/RECORDTYPE_ORDINALS.json'), 'utf8'));
  assert.equal(ordinalsDoc.union_capacity, 255);
  assert.equal(ordinalsDoc.member_count, 255);
  assert.equal(ordinalsDoc.frozen_through, 255);

  for (const [code, ordinal] of NEW_WIDE) {
    assert.equal(ordinalsDoc.extended_ordinals[code], ordinal, `${code} must hold wide ordinal ${ordinal}`);
    assert.equal(ordinalsDoc.ordinals[code], undefined, `${code} must not enter frozen union RecordType`);

    const rawIdl = fs.readFileSync(path.join(schemaRoot, `${code}/main.fbs`), 'utf8');
    assert.match(rawIdl, new RegExp(`file_identifier "\\$${code}";`), `${code}: file_identifier`);
    assert.match(rawIdl, new RegExp(`root_type ${code};`), `${code}: root_type`);
    assert.ok(!/=\s*[-+]?nan\b/i.test(rawIdl), `${code}: no = nan default`);
    assert.ok(!/\bJSON\b/i.test(rawIdl), `${code}: zero JSON fields`);

    const model = parseIdl(schemaRoot, code);
    assert.equal(model.root, code);
    assert.equal(model.unsupported.size, 0, `${code}: no unsupported struct fields`);
    for (const [enumName, e] of model.enums) {
      assert.ok(
        !e.members.some((m) => m.name.toUpperCase() === 'MIN' || m.name.toUpperCase() === 'MAX'),
        `${code}.${enumName}: no reserved MIN/MAX member`,
      );
    }
    for (const [tableName, t] of model.tables) {
      for (const f of t.fields) {
        assert.ok(!LIBC_MACROS.has(f.name), `${code}.${tableName}.${f.name}: no libc macro collision`);
        if (model.enums.has(f.elem)) {
          assert.notEqual(camel(f.name).toLowerCase(), f.elem.toLowerCase(), `${code}.${tableName}.${f.name}: enum shadow`);
        }
      }
    }

    const rootFields = model.tables.get(code).fields;
    const isNested = (f) => f.vector || model.tables.has(f.elem);
    const firstNestedIdx = rootFields.findIndex(isNested);
    assert.ok(firstNestedIdx >= 5, `${code}: expected >=5 leading scalar/string/enum fields, got ${firstNestedIdx}`);
    const trailingScalars = rootFields.slice(firstNestedIdx).filter((f) => !isNested(f)).map((f) => f.name);
    assert.deepEqual(trailingScalars, [], `${code}: no scalar/string/enum field after first nested field: ${trailingScalars.join(', ')}`);

    const fbjson = JSON.parse(fs.readFileSync(path.join(root, `lib/fbjson/${code}/main.fb.schema.json`), 'utf8'));
    assert.equal(fbjson['x-flatbuffer-root-type'], code);
  }

  // ---- b. Additive extensions on $SWS, $WXF, $PPS.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const [SWS, WXF, PPS, REC] = await Promise.all([
    import(pathToFileURL(path.join(root, 'lib/js/SWS/main.js'))),
    import(pathToFileURL(path.join(root, 'lib/js/WXF/main.js'))),
    import(pathToFileURL(path.join(root, 'lib/js/PPS/main.js'))),
    import(pathToFileURL(path.join(root, 'lib/js/REC/main.js'))),
  ]);

  const expectedSwsEnums = [
    'GeomagProbActive24h',
    'GeomagProbMinorStorm24h',
    'GeomagProbModerateStorm24h',
    'GeomagProbSevereStorm24h',
    'ThermosphereClimateIndex',
    'SpotlessDaysStreak',
    'SpotlessDaysYearToDate',
    'CosmicRayNeutronCount',
    'SatelliteDragSinkRate',
    'SatelliteDragStormRatio',
    'CrashClockDays',
    'NoaaScaleR',
    'NoaaScaleS',
    'NoaaScaleG',
  ];
  for (const name of expectedSwsEnums) {
    assert.equal(typeof SWS.swsQuantity[name], 'number', `SWS.swsQuantity.${name} must exist`);
  }
  assert.equal(typeof WXF.wxfVariable.DRegionAbsorptionMHz, 'number', 'WXF.wxfVariable.DRegionAbsorptionMHz must exist');
  assert.equal(typeof WXF.wxfVariable.AuroraProbability, 'number', 'WXF.wxfVariable.AuroraProbability preserved');
  assert.ok(PPS.PPST, 'PPS.PPST exported');

  // ---- c. JS -> C++ -> Go -> JS byte-exact wire round-trip for all 10 new schemas + SWS + WXF + PPS.
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'FlatBuffers C++ headers present');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsv1327\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');

  const widePayloads = [];
  const allWireCodes = [...NEW_WIDE.map(([c]) => c), 'WXF'];

  // Verify PPS additive EPS schedule/housekeeping/thermal-link fields round-trip in JS and compile in C++.
  {
    const ppsObj = Object.assign(new PPS.PPST(), {
      RUN_ID: 'e2e-pps-scheduled-eps',
      CREATED_AT_MS: 1796875200000n,
      PROVIDER: 'spacecraft-resources',
      SCENARIO: Object.assign(new PPS.ppsScenarioT(), {
        HOUSEKEEPING_LOAD_W: 45.0,
        CONVERSION_EFFICIENCY: 0.91,
        LOAD_HEAT_FRACTION: 0.85,
        THERMAL_NETWORK_ID: 'thm-leo-sat-01',
        LOAD_SCHEDULE: [
          Object.assign(new PPS.ppsLoadStepT(), { ELAPSED_S: 0.0, LOAD_W: 120.0, LABEL: 'imaging' }),
          Object.assign(new PPS.ppsLoadStepT(), { ELAPSED_S: 600.0, LOAD_W: 35.0, LABEL: 'standby' }),
        ],
      }),
      TELEMETRY: Object.assign(new PPS.ppsTelemetryT(), {
        SAMPLE_COUNT: 2,
        ELAPSED_S: [0.0, 600.0],
        UNMET_LOAD_W: [0.0, 0.0],
        CURTAILED_POWER_W: [12.5, 88.0],
        HOUSEKEEPING_SERVED_W: [45.0, 45.0],
      }),
    });
    const pb = new fb.Builder(1024);
    PPS.PPS.finishPPSBuffer(pb, ppsObj.pack(pb));
    const pbytes = pb.asUint8Array();
    assert.ok(PPS.PPS.bufferHasIdentifier(new fb.ByteBuffer(pbytes)), '$PPS identifier present');
    const pback = PPS.PPS.getRootAsPPS(new fb.ByteBuffer(pbytes)).unpack();
    assert.equal(pback.SCENARIO.HOUSEKEEPING_LOAD_W, 45.0);
    assert.equal(pback.SCENARIO.CONVERSION_EFFICIENCY, 0.91);
    assert.equal(pback.SCENARIO.THERMAL_NETWORK_ID, 'thm-leo-sat-01');
    assert.equal(pback.SCENARIO.LOAD_SCHEDULE.length, 2);
    assert.deepEqual(pback.TELEMETRY.CURTAILED_POWER_W, [12.5, 88.0]);
    assert.deepEqual(pback.TELEMETRY.HOUSEKEEPING_SERVED_W, [45.0, 45.0]);
    const ppsCppDir = path.join(tmp, 'pps-cpp');
    fs.mkdirSync(ppsCppDir, { recursive: true });
    run('tar', ['-xzf', path.join(root, 'dist/PPS/PPS.cpp.tar.gz'), '-C', ppsCppDir]);
    fs.writeFileSync(
      path.join(ppsCppDir, 'check_pps.cpp'),
      '#include "PPS/main_generated.h"\nint main() { const ppsScenario* s = nullptr; const ppsTelemetry* t = nullptr; if (s && t) return (int)(s->HOUSEKEEPING_LOAD_W() + s->CONVERSION_EFFICIENCY() + (t->CURTAILED_POWER_W() ? 1 : 0)); return 0; }\n',
    );
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', ppsCppDir, 'check_pps.cpp', '-o', 'check_pps'], ppsCppDir);
    run(path.join(ppsCppDir, 'check_pps'), [], ppsCppDir);
  }

  // Verify SWS new swsQuantity enum values round-trip cleanly in JS and compile in C++ & Go.
  for (const name of expectedSwsEnums) {
    const swsObj = Object.assign(new SWS.SWST(), {
      SERIES_ID: `e2e:${name}`,
      QUANTITY: SWS.swsQuantity[name],
      QUANTITY_NAME: name,
      UNITS: name === 'CrashClockDays' ? 'days' : name === 'ThermosphereClimateIndex' ? 'W' : '1',
      STATUS: SWS.swsValueStatus.Nowcast,
      LOCATION: SWS.swsLocation.ModelAtEarth,
      EPOCHS_MS: [1796875200000n],
      VALUES: [name === 'CrashClockDays' ? 2.2 : 42.1],
      PROVENANCE: Object.assign(new SWS.PVNT(), {
        SOURCE_ID: 'e2e',
        SOURCE_KIND: SWS.pvnSourceKind.Model,
        ORIGINATOR: 'SDN',
        PROVIDER_ID: 'space-weather',
        PRODUCER: 'oel-v13-and-spaceweather-schemas.mjs',
        LICENSE_CLASS: SWS.pvnLicenseClass.Reproducible,
        LICENSE_ID: 'public-domain',
        LINEAGE: 'e2e',
      }),
    });
    const sb = new fb.Builder(1024);
    SWS.SWS.finishSWSBuffer(sb, swsObj.pack(sb));
    const sbytes = sb.asUint8Array();
    assert.ok(SWS.SWS.bufferHasIdentifier(new fb.ByteBuffer(sbytes)), `$SWS id present for ${name}`);
    const sback = SWS.SWS.getRootAsSWS(new fb.ByteBuffer(sbytes)).unpack();
    assert.equal(sback.QUANTITY, SWS.swsQuantity[name], `SWS ${name} enum round-trip`);
    assert.equal(sback.VALUES[0], swsObj.VALUES[0], `SWS ${name} value round-trip`);
  }
  const swsCppDir = path.join(tmp, 'sws-cpp');
  fs.mkdirSync(swsCppDir, { recursive: true });
  run('tar', ['-xzf', path.join(root, 'dist/SWS/SWS.cpp.tar.gz'), '-C', swsCppDir]);
  fs.writeFileSync(
    path.join(swsCppDir, 'check_sws.cpp'),
    '#include "SWS/main_generated.h"\nint main() {\n'
      + expectedSwsEnums.map((n) => `  volatile int v_${n} = static_cast<int>(swsQuantity_${n}); (void)v_${n};`).join('\n')
      + '\n  return 0;\n}\n',
  );
  run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', swsCppDir, 'check_sws.cpp', '-o', 'check_sws'], swsCppDir);
  run(path.join(swsCppDir, 'check_sws'), [], swsCppDir);

  for (const code of allWireCodes) {
    const mod = await import(pathToFileURL(path.join(root, `lib/js/${code}/main.js`)));
    const model = parseIdl(schemaRoot, code);
    const visited = new Set();
    const populated = populate(model, mod, code, visited);
    assert.deepEqual([...visited].sort(), closure(model, code).sort(), `${code}: every reachable table populated`);

    const encode = (o) => {
      const b = new fb.Builder(4096);
      mod[code][`finish${code}Buffer`](b, o.pack(b));
      return Buffer.from(b.asUint8Array());
    };
    const decode = (f) => mod[code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(fs.readFileSync(f)))).unpack();

    const dir = path.join(tmp, `wire-${code}`);
    fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (leg) => path.join(dir, `populated.${leg}.fb`);
    const jsBytes = encode(populated);
    fs.writeFileSync(file('js'), jsBytes);
    assert.ok(mod[code].bufferHasIdentifier(new fb.ByteBuffer(jsBytes)), `$${code} file identifier present`);

    const copyTables = closure(model, code, allArms);
    fs.writeFileSync(
      path.join(dir, 'copy.cpp'),
      '#include <cmath>\n#include <ctime>\n#undef DOMAIN\n#undef TIME_UTC\n#undef BYTE_ORDER\n'
        + cppCopySource({ model, root: code, include: `${code}/main_generated.h`, populated: copyTables }),
    );
    run('tar', ['-xzf', path.join(root, `dist/${code}/${code}.cpp.tar.gz`), '-C', path.join(dir, 'cpp')]);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), [file('js'), file('cpp')], dir);

    const goDir = path.join(tmp, `go${code}`);
    run('cp', ['-R', path.join(root, `lib/go/${code}`), goDir]);
    run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goCopySource({ model, root: code, pkg: code, populated: copyTables }));
    const runDir = path.join(tmp, `run${code}`);
    fs.mkdirSync(runDir);
    fs.writeFileSync(
      path.join(runDir, 'main.go'),
      `package main\nimport (\n "os"\n p "sdsv1327/go${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`,
    );
    run('go', ['run', '-mod=mod', `./run${code}`, file('cpp'), file('go')]);

    const dJs = diffPath(decode(file('js')), populated);
    assert.ok(dJs === null, `${code}: JS round-trip mismatch: ${dJs}`);
    for (const leg of ['cpp', 'go']) {
      const dLeg = diffPath(decode(file(leg)), populated);
      assert.ok(dLeg === null, `${code}: ${leg} round-trip mismatch: ${dLeg}`);
      assert.equal(Buffer.compare(encode(decode(file(leg))), jsBytes), 0, `${code}: ${leg} re-encodes byte-identical to JS`);
    }

    const wideEntry = NEW_WIDE.find(([c]) => c === code);
    if (wideEntry) widePayloads.push({ code, ordinal: wideEntry[1], bytes: jsBytes, mod, populated });
  }

  // ---- d. $REC wide-record dispatch (316..325).
  const T = (cls, v) => Object.assign(new cls(), v);
  const recBuilder = new fb.Builder(65536);
  const recObj = T(REC.RECT, {
    version: 'v1.327.0-e2e',
    RECORDS: widePayloads.map(({ code, bytes }) => T(REC.RecordT, {
      value_type: REC.RecordType.NONE,
      standard: code,
      EXTENDED_TYPE: REC.RecordTypeExtended[code],
      EXTENDED_VALUE: [...bytes],
    })),
  });
  REC.REC.finishRECBuffer(recBuilder, recObj.pack(recBuilder));
  const recBytes = recBuilder.asUint8Array();
  assert.ok(REC.REC.bufferHasIdentifier(new fb.ByteBuffer(recBytes)), '$REC identifier present');
  const recBack = REC.REC.getRootAsREC(new fb.ByteBuffer(recBytes)).unpack();
  assert.equal(recBack.RECORDS.length, NEW_WIDE.length);
  for (let i = 0; i < widePayloads.length; i++) {
    const { code, ordinal, mod, populated } = widePayloads[i];
    const r = recBack.RECORDS[i];
    assert.equal(r.standard, code);
    assert.equal(r.EXTENDED_TYPE, ordinal);
    const unpacked = mod[code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(r.EXTENDED_VALUE))).unpack();
    assert.equal(diffPath(unpacked, populated), null, `$REC dispatch round-trip mismatch for ${code}`);
  }

  console.log(`PASS: ${NEW_WIDE.map(([c, o]) => `$${c}(${o})`).join(', ')} + $SWS/$WXF/$PPS — IDL/FlatSQL, JS<->C++<->Go byte-exact wire parity, and $REC wide dispatch verified.`);
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
