#!/usr/bin/env node
// One E2E for $AGP, the antenna gain pattern record (stack #1484, step 1 of #1483; owner 2026-11-30: "we should be
// using NEC-2"):
//   a. the IDL: file identifier "$AGP", root AGP, wide ordinal 307 (appended last, nothing moved), no type name shared
//      with another standard, no NaN default, no reserved or shadowing name, and every scalar, string and enum field of
//      the root ahead of its nested fields;
//   b. two records built from the printed patterns of the NEC-2 User's Guide Example 3 (a vertical half-wave antenna
//      over a perfect ground and over a finite ground; scripts/e2e/fixtures/nec2-guide-example3-patterns.json holds the
//      guide's printed numbers) and read back field by field through the generated accessors, each grid value against
//      the printed row of its own cone and clock angle; both signatures are made and verified as the IDL states them;
//   c. JS -> C++ -> Go -> JS: the guide records and a record with every field of every reachable table populated are
//      byte-equal after every leg;
//   d. flatc JSON <-> binary: the keys are the IDL's names, capitalization included, and the record survives;
//   e. $REC carries it as a wide record (EXTENDED_TYPE 307);
//   f. fbjson: the root type is AGP and both tables are defined.
//
// The guide's Example 1 has no RP card and prints no radiation pattern, so the pattern is Example 3's.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { FlatcRunner } from 'flatc-wasm';
import { closure, cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';
import { loadSchemaInput } from '../schemaGraph.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const schemaRoot = path.join(root, 'schema');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-agp-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const camel = (s) => s.toLowerCase().replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
const LIBC_MACROS = new Set(['DOMAIN', 'TIME_UTC', 'BYTE_ORDER', 'MIN', 'MAX', 'BIG_ENDIAN', 'LITTLE_ENDIAN']);
const ORDINAL = 307;

try {
  // ---- a. The IDL.
  const rawIdl = fs.readFileSync(path.join(schemaRoot, 'AGP/main.fbs'), 'utf8');
  assert.match(rawIdl, /file_identifier "\$AGP";/);
  assert.match(rawIdl, /root_type AGP;/);
  assert.ok(!/=\s*[-+]?nan\b/i.test(rawIdl), 'no NaN default');
  const ordinals = JSON.parse(fs.readFileSync(path.join(schemaRoot, 'REC/RECORDTYPE_ORDINALS.json'), 'utf8'));
  assert.equal(ordinals.extended_ordinals.AGP, ORDINAL, 'AGP holds wide ordinal 307');
  assert.equal(ordinals.ordinals.AGP, undefined, 'AGP is not in the frozen union');
  for (const [name, n] of Object.entries(ordinals.extended_ordinals)) assert.ok(name === 'AGP' || n < ORDINAL, `${name} keeps its ordinal below AGP`);
  run('node', [path.join(root, 'scripts/checkRecordTypeOrdinals.mjs')], root);

  const model = parseIdl(schemaRoot, 'AGP');
  assert.equal(model.root, 'AGP');
  assert.equal(model.unsupported.size, 0, 'no struct or fixed array');
  const own = [...rawIdl.matchAll(/^(?:table|enum|struct|union)\s+(\w+)/gm)].map((m) => m[1]);
  assert.deepEqual(own.sort(), ['AGP', 'AGPGrid', 'agpGainKind', 'agpGround', 'agpSense']);
  for (const code of fs.readdirSync(schemaRoot)) {
    const file = path.join(schemaRoot, code, 'main.fbs');
    if (code === 'AGP' || !fs.existsSync(file)) continue;
    const text = fs.readFileSync(file, 'utf8');
    for (const m of text.matchAll(/^(?:table|enum|struct|union)\s+(\w+)/gm)) {
      assert.ok(!own.some((n) => n.toLowerCase() === m[1].toLowerCase()), `${code} already declares ${m[1]}`);
    }
    assert.ok(!text.includes('file_identifier "$AGP"'), `${code} already uses the $AGP identifier`);
  }
  for (const name of own) {
    const e = model.enums.get(name);
    if (e) assert.ok(!e.members.some((m) => LIBC_MACROS.has(m.name.toUpperCase())), `${name}: no reserved member`);
    const t = model.tables.get(name);
    for (const f of t?.fields ?? []) {
      assert.ok(!LIBC_MACROS.has(f.name), `${name}.${f.name}: no libc macro`);
      if (model.enums.has(f.elem)) assert.notEqual(camel(f.name).toLowerCase(), f.elem.toLowerCase(), `${name}.${f.name} shadows its enum`);
    }
  }
  const rootFields = model.tables.get('AGP').fields;
  const nested = (f) => f.vector || model.tables.has(f.elem);
  const firstNested = rootFields.findIndex(nested);
  assert.deepEqual(rootFields.slice(firstNested).filter((f) => !nested(f)).map((f) => f.name), [], 'no scalar after the first nested field');
  assert.deepEqual(rootFields.slice(firstNested).map((f) => f.name), ['GRIDS', 'PROVENANCE', 'SIGNATURE', 'CANONICAL_JSON_SIGNATURE']);

  // ---- b. The guide's printed patterns, built and read back field by field.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const [M, REC] = await Promise.all([
    import(pathToFileURL(path.join(root, 'lib/js/AGP/main.js'))),
    import(pathToFileURL(path.join(root, 'lib/js/REC/main.js'))),
  ]);
  const T = (cls, v) => Object.assign(new cls(), v);
  const guide = JSON.parse(fs.readFileSync(path.join(here, 'fixtures/nec2-guide-example3-patterns.json'), 'utf8'));
  const SENSE = { '': M.agpSense.UNSPECIFIED, LINEAR: M.agpSense.LINEAR, RIGHT: M.agpSense.RIGHT, LEFT: M.agpSense.LEFT };
  const GROUND = { perfect: M.agpGround.PERFECT, 'finite, reflection coefficient': M.agpGround.FINITE_REFLECTION_COEFFICIENT };
  const FRAME = 'NEC-2 model axes: +Z is up along the wire (cone angle = THETA), the ground is the plane Z = 0, +X is PHI = 0';
  const { publicKey, privateKey } = crypto.generateKeyPairSync('ed25519');
  const flatc = await FlatcRunner.init();
  const schemaInput = await loadSchemaInput('AGP');
  const sized = (bytes) => { const out = new Uint8Array(4 + bytes.length); new DataView(out.buffer).setUint32(0, bytes.length, true); out.set(bytes, 4); return out; };
  const toJson = (bytes) => JSON.parse(flatc.generateJSON(schemaInput, { path: '/AGP.bin', data: sized(bytes) }, { strictJson: true }));
  const unsignedJson = (bytes) => { const j = toJson(bytes); delete j.SIGNATURE; delete j.CANONICAL_JSON_SIGNATURE; return Buffer.from(JSON.stringify(j)); };
  const encode = (o) => { const b = new fb.Builder(8192); M.AGP.finishAGPBuffer(b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
  const rootOf = (bytes) => M.AGP.getRootAsAGP(new fb.ByteBuffer(new Uint8Array(bytes)));
  // The signature payloads are views into the buffer, so they are zeroed and filled where they lie.
  const zeroed = (bytes) => { const copy = new Uint8Array(bytes); const r = M.AGP.getRootAsAGP(new fb.ByteBuffer(copy)); r.signatureArray().fill(0); r.canonicalJsonSignatureArray().fill(0); return copy; };
  const sign = (o) => {
    const bytes = new Uint8Array(encode(o));
    const r = M.AGP.getRootAsAGP(new fb.ByteBuffer(bytes));
    const wire = crypto.sign(null, Buffer.from(sized(bytes)), privateKey);
    const json = crypto.sign(null, unsignedJson(bytes), privateKey);
    r.signatureArray().set(wire);
    r.canonicalJsonSignatureArray().set(json);
    return Buffer.from(bytes);
  };

  const num = (text) => { const v = Number(text); assert.ok(Number.isFinite(v), `the guide prints a number: ${text}`); return v; };
  const built = [];
  for (const [k, printed] of guide.patterns.entries()) {
    const cone = [...new Set(printed.rows.map((r) => num(r[0])))].sort((a, b) => a - b);
    const clock = [...new Set(printed.rows.map((r) => num(r[1])))].sort((a, b) => a - b);
    assert.deepEqual([cone.length, clock.length, printed.rows.length], [10, 2, 20], 'ten THETA by two PHI angles');
    // NEC prints THETA fastest; the record is row-major by cone angle.
    const column = (c, read = num) => {
      const out = new Array(cone.length * clock.length);
      for (const r of printed.rows) out[cone.indexOf(num(r[0])) * clock.length + clock.indexOf(num(r[1]))] = read(r[c]);
      assert.ok(!out.includes(undefined), 'the printed rows fill the grid');
      return out;
    };
    const total = column(4);
    const peak = total.indexOf(Math.max(...total));
    const grid = T(M.AGPGridT, {
      FREQUENCY_MHZ: num(guide.frequencyMHz),
      CONE_ANGLES_DEG: cone,
      CLOCK_ANGLES_DEG: clock,
      GAIN_KIND: M.agpGainKind.POWER,
      TOTAL_GAIN_DBI: total,
      VERTICAL_GAIN_DBI: column(2),
      HORIZONTAL_GAIN_DBI: column(3),
      AXIAL_RATIO: column(5),
      TILT_DEG: column(6),
      SENSE: column(7, (word) => SENSE[word]),
      PEAK_GAIN_DBI: total[peak],
      PEAK_CONE_DEG: cone[Math.floor(peak / clock.length)],
      PEAK_CLOCK_DEG: clock[peak % clock.length],
      AVERAGE_POWER_GAIN: num(printed.average.powerGain),
      AVERAGE_SOLID_ANGLE_SR: num(printed.average.solidAngleOverPi) * Math.PI,
      RADIATION_EFFICIENCY: num(printed.power.efficiencyPercent) / 100,
      INPUT_RESISTANCE_OHM: num(printed.input.resistanceOhm),
      INPUT_REACTANCE_OHM: num(printed.input.reactanceOhm),
    });
    const record = T(M.AGPT, {
      AGP_ID: `agp-nec2-guide-example3-${k + 1}`,
      NAME: `Vertical half-wave antenna over a ${printed.ground} ground`,
      FRAME_DESCRIPTION: FRAME,
      SOLVER: 'NEC-2',
      DECK: `${printed.cards.join('\n')}\n`,
      SEGMENT_COUNT: guide.segments,
      GROUND: GROUND[printed.ground],
      GROUND_RELATIVE_PERMITTIVITY: printed.relativePermittivity ? num(printed.relativePermittivity) : 0,
      GROUND_CONDUCTIVITY_S_PER_M: printed.conductivitySPerM ? num(printed.conductivitySPerM) : 0,
      COMPUTED_AT: 1796083200000n,
      PRODUCER_ID: 'sds-e2e-agp',
      GRIDS: [grid],
      PROVENANCE: T(M.RFLProvenanceT, {
        METHOD: M.rflMethod.MODELED,
        SOURCE: "NEC-2 User's Guide, Example 3, as printed",
        CITATION: guide.source,
        LICENSE: 'Public domain (United States Government work, 1981)',
      }),
      SIGNATURE: new Array(64).fill(0),
      CANONICAL_JSON_SIGNATURE: new Array(64).fill(0),
    });
    const bytes = sign(record);
    built.push({ printed, record, bytes, cone, clock });

    // Read back through the accessors, each value against the printed row of its own angles.
    const r = rootOf(bytes);
    assert.ok(M.AGP.bufferHasIdentifier(new fb.ByteBuffer(new Uint8Array(bytes))), 'the $AGP identifier');
    assert.equal(r.AGP_ID(), `agp-nec2-guide-example3-${k + 1}`);
    assert.equal(r.NAME(), `Vertical half-wave antenna over a ${printed.ground} ground`);
    assert.equal(r.FRAME_DESCRIPTION(), FRAME);
    assert.equal(r.SOLVER(), 'NEC-2');
    assert.deepEqual(r.DECK().trimEnd().split('\n'), printed.cards);
    assert.equal(r.GEOMETRY_REFERENCE(), null, 'the deck is carried, so no geometry reference');
    assert.equal(r.SEGMENT_COUNT(), 9);
    assert.equal(r.GROUND(), k === 0 ? M.agpGround.PERFECT : M.agpGround.FINITE_REFLECTION_COEFFICIENT);
    assert.deepEqual([r.GROUND_RELATIVE_PERMITTIVITY(), r.GROUND_CONDUCTIVITY_S_PER_M()], k === 0 ? [0, 0] : [6, 1e-3]);
    assert.deepEqual([r.FACILITY(), r.MEASUREMENT_REFERENCE()], [null, null], 'a solved record names no range');
    assert.equal(r.COMPUTED_AT(), 1796083200000n);
    assert.equal(r.PRODUCER_ID(), 'sds-e2e-agp');
    const p = r.PROVENANCE();
    assert.equal(p.METHOD(), M.rflMethod.MODELED, 'solved');
    assert.equal(p.SOURCE(), "NEC-2 User's Guide, Example 3, as printed");
    assert.equal(p.CITATION(), guide.source);
    assert.equal(p.LICENSE(), 'Public domain (United States Government work, 1981)');
    assert.equal(r.gridsLength(), 1, 'one grid: one frequency');
    const g = r.GRIDS(0);
    assert.equal(g.FREQUENCY_MHZ(), 30);
    assert.equal(g.GAIN_KIND(), M.agpGainKind.POWER);
    assert.deepEqual([g.coneAnglesDegLength(), g.clockAnglesDegLength()], [10, 2]);
    assert.deepEqual([...g.coneAnglesDegArray()], [0, 10, 20, 30, 40, 50, 60, 70, 80, 90]);
    assert.deepEqual([...g.clockAnglesDegArray()], [0, 90]);
    for (const name of ['totalGainDbi', 'verticalGainDbi', 'horizontalGainDbi', 'axialRatio', 'tiltDeg', 'sense']) assert.equal(g[`${name}Length`](), 20, `${name} is dense`);
    for (const name of ['majorAxisGainDbi', 'minorAxisGainDbi', 'coPolarGainDbi', 'crossPolarGainDbi']) assert.equal(g[`${name}Length`](), 0, `${name} was not printed`);
    assert.equal(g.CO_POLARIZATION(), M.rfPolarization.UNKNOWN);
    for (const row of printed.rows) {
      const i = g.coneAnglesDegArray().indexOf(num(row[0])) * 2 + g.clockAnglesDegArray().indexOf(num(row[1]));
      assert.deepEqual(
        [g.VERTICAL_GAIN_DBI(i), g.HORIZONTAL_GAIN_DBI(i), g.TOTAL_GAIN_DBI(i), g.AXIAL_RATIO(i), g.TILT_DEG(i), g.SENSE(i)],
        [num(row[2]), num(row[3]), num(row[4]), num(row[5]), num(row[6]), SENSE[row[7]]],
        `THETA ${row[0]} PHI ${row[1]}`,
      );
    }
    assert.ok(g.HORIZONTAL_GAIN_DBI(5) <= -999 && g.TOTAL_GAIN_DBI(0) <= -999, "NEC's printed floor marks no radiation");
    assert.deepEqual([g.SENSE(0), g.SENSE(18)], [M.agpSense.UNSPECIFIED, M.agpSense.LINEAR], 'no field on the axis, linear at the horizon');
    // The printed peak: 8.52 at the horizon over the perfect ground, 1.54 at THETA 70 over the finite ground.
    assert.deepEqual([g.PEAK_GAIN_DBI(), g.PEAK_CONE_DEG(), g.PEAK_CLOCK_DEG()], k === 0 ? [8.52, 90, 0] : [1.54, 70, 0]);
    assert.equal(g.AVERAGE_POWER_GAIN(), k === 0 ? 2.02793 : 0.720699);
    assert.equal(g.AVERAGE_SOLID_ANGLE_SR(), Math.PI / 2);
    assert.equal(g.RADIATION_EFFICIENCY(), 1);
    assert.deepEqual([g.INPUT_RESISTANCE_OHM(), g.INPUT_REACTANCE_OHM()], k === 0 ? [106.437, 9.90578] : [111.117, 11.0075]);
    assert.deepEqual([g.TOTAL_EFFICIENCY(), g.REFERENCE_IMPEDANCE_OHM()], [0, 0], 'the guide prints no reference impedance: not stated');
    // Both signatures, verified as the IDL states them; a changed gain breaks both.
    assert.deepEqual([r.signatureLength(), r.canonicalJsonSignatureLength()], [64, 64]);
    const verify = (candidate) => [
      crypto.verify(null, Buffer.from(sized(zeroed(candidate))), publicKey, Buffer.from(rootOf(candidate).signatureArray())),
      crypto.verify(null, unsignedJson(candidate), publicKey, Buffer.from(rootOf(candidate).canonicalJsonSignatureArray())),
    ];
    assert.deepEqual(verify(bytes), [true, true], 'both signatures verify');
    const changed = T(M.AGPT, rootOf(bytes).unpack());
    changed.GRIDS[0].TOTAL_GAIN_DBI[19] += 0.01;
    assert.deepEqual(verify(encode(changed)), [false, false], 'a changed gain fails both signatures');
  }

  // ---- c. JS -> C++ -> Go -> JS.
  const visited = new Set();
  const populated = populate(model, M, 'AGP', visited);
  const tables = closure(model, 'AGP');
  assert.deepEqual([...visited].sort(), [...tables].sort(), 'every reachable table populated');
  assert.ok(tables.includes('AGPGrid') && tables.includes('RFLProvenance'));
  for (const f of model.tables.get('AGPGrid').fields) {
    const v = populated.GRIDS[0][f.name];
    assert.ok(f.vector ? v.length > 0 : v !== undefined && v !== null, `the populated grid carries ${f.name}`);
  }
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsagp\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
  const dir = path.join(tmp, 'wire-AGP');
  fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
  const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
  const messages = [['populated', encode(populated)], ['perfect', built[0].bytes], ['finite', built[1].bytes]];
  for (const [name, bytes] of messages) fs.writeFileSync(file(name, 'js'), bytes);
  fs.writeFileSync(path.join(dir, 'copy.cpp'), cppCopySource({ model, root: 'AGP', include: 'AGP/main_generated.h', populated: tables }));
  run('tar', ['-xzf', path.join(root, 'dist/AGP/AGP.cpp.tar.gz'), '-C', path.join(dir, 'cpp')]);
  run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
  run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);
  const goDir = path.join(tmp, 'goAGP');
  run('cp', ['-R', path.join(root, 'lib/go/AGP'), goDir]);
  run('chmod', ['-R', 'u+w', goDir]);
  fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goCopySource({ model, root: 'AGP', pkg: 'AGP', populated: tables }));
  fs.mkdirSync(path.join(tmp, 'runAGP'));
  fs.writeFileSync(path.join(tmp, 'runAGP/main.go'), 'package main\nimport (\n "os"\n p "sdsagp/goAGP"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n');
  run('go', ['run', '-mod=mod', './runAGP', ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);
  const sizes = [];
  for (const [name, bytes] of messages) {
    const first = rootOf(bytes).unpack();
    if (name === 'populated') assert.deepStrictEqual(first, populated, 'JS changed a populated field');
    for (const leg of ['cpp', 'go']) {
      const back = rootOf(fs.readFileSync(file(name, leg))).unpack();
      assert.deepStrictEqual(back, first, `${name}: the ${leg} leg changed a field`);
      assert.equal(Buffer.compare(encode(back), encode(first)), 0, `${name}: the ${leg} leg re-encodes to the JS bytes`);
    }
    sizes.push(`${name} ${bytes.length} B`);
  }

  // ---- d. flatc JSON <-> binary, with the IDL's names.
  const names = (table) => new Set(model.tables.get(table).fields.map((f) => f.name));
  const json = toJson(built[1].bytes);
  for (const key of Object.keys(json)) assert.ok(names('AGP').has(key), `JSON key ${key} is an AGP field as the IDL writes it`);
  for (const key of Object.keys(json.GRIDS[0])) assert.ok(names('AGPGrid').has(key), `JSON key ${key} is an AGPGrid field as the IDL writes it`);
  for (const key of ['AGP_ID', 'FRAME_DESCRIPTION', 'GROUND', 'GRIDS', 'PROVENANCE', 'SIGNATURE']) assert.ok(key in json, `JSON carries ${key}`);
  for (const key of ['FREQUENCY_MHZ', 'CONE_ANGLES_DEG', 'CLOCK_ANGLES_DEG', 'TOTAL_GAIN_DBI', 'VERTICAL_GAIN_DBI', 'SENSE', 'AVERAGE_POWER_GAIN', 'INPUT_RESISTANCE_OHM']) assert.ok(key in json.GRIDS[0], `JSON carries GRIDS.${key}`);
  assert.equal(json.GROUND, 'FINITE_REFLECTION_COEFFICIENT');
  assert.equal(json.GRIDS[0].SENSE[18], 'LINEAR');
  const fromJson = flatc.generateBinary(schemaInput, JSON.stringify(json)).subarray(4);
  assert.ok(M.AGP.bufferHasIdentifier(new fb.ByteBuffer(fromJson)), 'the binary made from JSON has the $AGP identifier');
  // flatc writes a double in JSON to 12 significant digits, so pi / 2 steradians comes back within 1e-11 of itself;
  // every printed value of the guide comes back exactly.
  const viaJson = rootOf(fromJson).unpack();
  const direct = rootOf(built[1].bytes).unpack();
  assert.ok(Math.abs(viaJson.GRIDS[0].AVERAGE_SOLID_ANGLE_SR / direct.GRIDS[0].AVERAGE_SOLID_ANGLE_SR - 1) < 1e-11, 'the solid angle survives JSON to 12 digits');
  viaJson.GRIDS[0].AVERAGE_SOLID_ANGLE_SR = direct.GRIDS[0].AVERAGE_SOLID_ANGLE_SR;
  assert.deepStrictEqual(viaJson, direct, 'JSON <-> binary keeps every field');

  // ---- e. $REC carries it as a wide record.
  const recBuilder = new fb.Builder(8192);
  REC.REC.finishRECBuffer(recBuilder, T(REC.RECT, {
    version: 'agp-e2e',
    RECORDS: [T(REC.RecordT, { value_type: REC.RecordType.NONE, standard: 'AGP', EXTENDED_TYPE: REC.RecordTypeExtended.AGP, EXTENDED_VALUE: [...built[0].bytes] })],
  }).pack(recBuilder));
  const rec = REC.REC.getRootAsREC(new fb.ByteBuffer(recBuilder.asUint8Array())).unpack();
  assert.deepEqual([rec.RECORDS.length, rec.RECORDS[0].value_type, rec.RECORDS[0].standard, rec.RECORDS[0].EXTENDED_TYPE], [1, REC.RecordType.NONE, 'AGP', ORDINAL]);
  const inner = new Uint8Array(rec.RECORDS[0].EXTENDED_VALUE);
  assert.ok(M.AGP.bufferHasIdentifier(new fb.ByteBuffer(inner)));
  assert.equal(Buffer.compare(Buffer.from(inner), built[0].bytes), 0, 'the record inside $REC is the signed record, byte for byte');

  // ---- f. fbjson.
  const fbjson = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/AGP/main.fb.schema.json'), 'utf8'));
  assert.equal(fbjson['x-flatbuffer-root-type'], 'AGP');
  const fbjsonText = JSON.stringify(fbjson);
  for (const key of ['AGPGrid', 'TOTAL_GAIN_DBI', 'FRAME_DESCRIPTION', 'AVERAGE_POWER_GAIN']) assert.ok(fbjsonText.includes(`"${key}"`), `fbjson defines ${key}`);

  console.log(`PASS: $AGP (wide ordinal ${ORDINAL}): IDL rules; the NEC-2 User's Guide Example 3 patterns over a perfect and a finite ground built and read back field by field (2 records, 40 printed rows, 6 printed columns each), both signatures verified; JS -> C++ -> Go -> JS byte-equal (${sizes.join(', ')}); flatc JSON <-> binary with IDL names; $REC wide dispatch; fbjson.`);
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
