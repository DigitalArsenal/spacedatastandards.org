#!/usr/bin/env node
// One E2E for the planning records $PLN (space plan) and $MSR (measure result), DigitalArsenal/spacedatanetwork-stack#3195
// for the planning mode (#3194, JP 3-14 Chapter IV):
//   a. the IDL against the 1.350.0 release (40ce5bb62c3), 1.353.0 for $MSR PROVIDERS: nothing existing changed, $REC only appended its two wide
//      ordinals (MSR 338, PLN 339); the new schemas follow the naming rules (code-prefixed tables, UPPER_SNAKE fields,
//      enums starting UNSPECIFIED = 0, no MIN/MAX, no enum shadowing a field, unknown doubles NaN) and reuse
//      GJNGeometry (AREA), tmxPropagatorKind (PROPAGATOR) and XRCArtifact (INPUTS) instead of copies of them;
//   b. one notional plan (three phases with two capability levels each, two tasks, two variants, one degraded case,
//      one decision point) and six results of its measures, plus a fully populated record of each standard, are
//      byte-equal after JS -> C++ -> Go -> JS; every reference in them resolves in the plan, and each result names the
//      plan revision's CID among its inputs; unset reads as NOTIONAL, NaN and UNSPECIFIED; copies that drop a field
//      are caught;
//   c. flatc JSON: every key is the IDL's UPPER_SNAKE field name, and JSON -> binary gives back the same records;
//   d. across releases: the 1.350.0 bindings read a $REC carrying the new wide records beside a released record;
//   e. fbjson defines every field.
// Weather and comparison additions (stack #3258, #3259, #3260): $ACW windows carry a cloud fraction and a usable verdict and the
// result its weather products; $PLN has two measure kinds and four thresholds; $MSR a weather source and comparison fields; $MLC is
// a new record. Parts a and d check them against 1.355.0; $ACW and $MLC round-trip JS -> C++ -> Go -> JS.
// 1.350.1 (DigitalArsenal/spacedatanetwork-stack#3222): $MSR names its providers with PROVIDERS, a list of MSRProvider
// (ID, NORAD_CAT_ID, SHARE); PROVIDER_NORAD_CAT_IDS is deprecated in place. Part a checks that change against 1.353.0 (the
// last release before it) and part d reads the new bytes with the 1.353.0 $MSR bindings; the plan and the other
// standards are checked as before.
// The plan and results are wire-test values for a notional setting, not computed figures; the NORAD numbers are in
// the 80000s, which no cataloged object uses.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { FlatcRunner } from 'flatc-wasm';
import { closure, cppCopySource, goCopySource, kindOf, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const RELEASE = '40ce5bb62c3'; // 1.350.0, the last release before these standards
const PRIOR = '09ec2f0a4'; // 1.355.0, the last release before the weather, comparison and $MLC additions (DigitalArsenal/spacedatanetwork-stack#3258, #3259, #3260)
const REQUEST_RECORDS = ['CTE', 'SPE', 'SSR', 'TLN', 'CSA', 'ADJ', 'DVA', 'OPS', 'ORD', 'WRS']; // added later: 1.357.0 to 1.359.0 (DigitalArsenal/spacedatanetwork-stack#3196, #3197, #3299; scripts/e2e/plan-requests-records.mjs and csa-records.mjs check them) and 1.360.0 (#3319; scripts/e2e/p2p-ops-records.mjs)
const WIDE = { MSR: 338, PLN: 339, MLC: 340 };
const INCLUDES = { PLN: ['GJN'], MSR: ['RFL', 'TMX', 'XRC'], MLC: ['MSR', 'XRC'] }; // $MSR includes $RFL from 1.361.0 (OUTAGE_CAUSES, stack #3304)
const RFL_NEEDS = ['RFL', 'RFB', 'LKS', 'TIM'];
const NEEDS = { MSR: [...RFL_NEEDS, 'TMX', 'XRC'], MLC: ['MSR', ...RFL_NEEDS, 'TMX', 'XRC'] }; // includes flatc needs to read a record, transitively
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-plan-measure-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const camel = (s) => s.toLowerCase().replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
const T = (C, o) => Object.assign(new C(), o);
const plain = (o) => JSON.parse(JSON.stringify(o, (k, v) => (typeof v === 'number' && Number.isNaN(v) ? 'NaN' : v)));
/** CIDv1, raw codec, SHA-256, base32 multibase: the identity $XRC uses for referenced bytes. */
const cidOf = (bytes) => {
  const id = Buffer.concat([Buffer.from([0x01, 0x55, 0x12, 0x20]), crypto.createHash('sha256').update(bytes).digest()]);
  const alphabet = 'abcdefghijklmnopqrstuvwxyz234567';
  let bits = 0, value = 0, out = 'b';
  for (const byte of id) {
    value = (value << 8) | byte; bits += 8;
    while (bits >= 5) { out += alphabet[(value >>> (bits - 5)) & 31]; bits -= 5; }
  }
  return bits > 0 ? out + alphabet[(value << (5 - bits)) & 31] : out;
};

try {
  // ---- a. The IDL.
  const before = path.join(tmp, 'before');
  fs.mkdirSync(before);
  run('sh', ['-c', `git -C "${root}" archive ${RELEASE} lib/js/BUS lib/js/REC | tar -x -C "${before}"`]);
  const prior = path.join(tmp, 'prior');
  fs.mkdirSync(prior);
  run('sh', ['-c', `git -C "${root}" archive ${PRIOR} schema lib/js/MSR lib/js/PLN lib/js/CVP | tar -x -C "${prior}"`]);
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const added = ['MLC', 'MSR', 'PLN'];
  const dirs = fs.readdirSync(schemaRoot).filter((d) => !REQUEST_RECORDS.includes(d)).sort();
  assert.deepEqual(dirs, [...fs.readdirSync(path.join(prior, 'schema')), 'MLC'].sort(), 'only $MLC is added since 1.355.0');
  let unchanged = 0;
  for (const dir of dirs.filter((d) => !['MLC', 'MSR', 'PLN', 'ACW', 'REC', 'SPC', 'SBM', 'RFL', 'SIT', 'ION', 'ARM', 'COT', 'DMG', 'EWR', 'FCS', 'MSL', 'PRS', 'RFE', 'RPC', 'SCN', 'SRM', 'WKS', 'WPN', 'CVG'].includes(d))) {
    assert.equal(fs.readFileSync(path.join(schemaRoot, dir, 'main.fbs'), 'utf8'), fs.readFileSync(path.join(prior, 'schema', dir, 'main.fbs'), 'utf8'), `$${dir} is unchanged`);
    unchanged += 1;
  }
  const recNow = parseIdl(schemaRoot, 'REC');
  const wide = (m) => m.enums.get('RecordTypeExtended').members.map((x) => `${x.name}=${x.value}`).filter((x) => !REQUEST_RECORDS.includes(x.split('=')[0]));
  assert.ok(['MSR=338', 'PLN=339', 'MLC=340'].every((x) => wide(recNow).includes(x)), 'wide ordinals: MSR 338, PLN 339, MLC 340');
  const recWas = parseIdl(path.join(prior, 'schema'), 'REC');
  assert.deepEqual(recNow.unions.get('RecordType').arms, recWas.unions.get('RecordType').arms, 'union RecordType is untouched');
  assert.deepEqual(wide(recNow).slice(0, wide(recWas).length), wide(recWas), 'wide ordinals: the released ones are untouched');
  assert.deepEqual(wide(recNow).slice(wide(recWas).length), ['MLC=340'], 'wide ordinals: only MLC appended');
  const ordinals = JSON.parse(fs.readFileSync(path.join(schemaRoot, 'REC/RECORDTYPE_ORDINALS.json'), 'utf8')).extended_ordinals;
  for (const [code, n] of Object.entries(WIDE)) assert.equal(ordinals[code], n, `the ordinal contract records ${code}`);

  // The changes against 1.355.0: append only.
  const declaredOf = (file, table) => {
    const body = fs.readFileSync(file, 'utf8').replace(/\/\/[^\n]*/g, '').match(new RegExp(`\\btable\\s+${table}\\s*\\{([^}]*)\\}`))?.[1];
    assert.ok(body, `${file} declares ${table}`);
    return body.split(';').map((f) => f.trim()).filter(Boolean).map((f) => {
      const m = f.match(/^(\w+)\s*:\s*(\[?\w+\]?)\s*(?:=\s*([^()]+?))?\s*(?:\(([^)]*)\))?$/s);
      assert.ok(m, `cannot parse ${table} field "${f}"`);
      return { name: m[1], type: m[2], def: m[3] ?? null, attrs: m[4] ?? '' };
    });
  };
  const msrWas = declaredOf(path.join(prior, 'schema/MSR/main.fbs'), 'MSR'), msrNow = declaredOf(path.join(schemaRoot, 'MSR/main.fbs'), 'MSR');
  assert.deepEqual(msrNow, [...msrWas, { name: 'WEATHER_SOURCE', type: 'msrWeatherSource', def: 'UNSPECIFIED', attrs: '' }, { name: 'BASELINE_VARIANT_ID', type: 'string', def: null, attrs: '' },
    { name: 'VALUE_DELTA', type: 'double', def: 'nan', attrs: '' }, { name: 'LONGEST_GAP_DELTA_S', type: 'double', def: 'nan', attrs: '' }, { name: 'RANK', type: 'uint', def: null, attrs: '' },
    { name: 'MIN_IN_VIEW', type: 'int', def: '-1', attrs: '' }, ...['GDOP_MAX', 'PDOP_MAX', 'HDOP_MAX', 'VDOP_MAX', 'GDOP_MEAN', 'PDOP_MEAN', 'HDOP_MEAN', 'VDOP_MEAN', 'NO_FIX_S'].map((name) => ({ name, type: 'double', def: 'nan', attrs: '' })),
    { name: 'AREA_PART', type: 'msrAreaPart', def: 'UNSPECIFIED', attrs: '' }, { name: 'POINT_COUNT', type: 'int', def: '-1', attrs: '' },
    { name: 'SPACE_WEATHER_SOURCES', type: '[msrSpaceWeatherSource]', def: null, attrs: '' }, { name: 'OUTAGE_CAUSES', type: '[MSROutageCause]', def: null, attrs: '' },
    { name: 'GAPS', type: '[MSRGap]', def: null, attrs: '' }, { name: 'GAP_COUNT_OVER_THRESHOLD', type: 'int', def: '-1', attrs: '' }],
    '$MSR: every slot unchanged, WEATHER_SOURCE, BASELINE_VARIANT_ID, VALUE_DELTA, LONGEST_GAP_DELTA_S and RANK appended, then the DOP figures and AREA_PART, POINT_COUNT (#3298), '
    + 'then SPACE_WEATHER_SOURCES and OUTAGE_CAUSES (#3304; scripts/e2e/space-weather-link-records.mjs checks them), then GAPS and GAP_COUNT_OVER_THRESHOLD last '
    + '(#3344; scripts/e2e/plan-side-gaps-records.mjs checks them)');
  assert.deepEqual(msrNow.find((f) => f.name === 'PROVIDER_NORAD_CAT_IDS'), { name: 'PROVIDER_NORAD_CAT_IDS', type: '[uint]', def: null, attrs: 'deprecated' }, 'the retired slot keeps its type');
  const appended = (file, table, extra) => {
    const was = declaredOf(path.join(prior, 'schema', file), table), now = declaredOf(path.join(schemaRoot, file), table);
    assert.deepEqual(now.slice(0, was.length), was, `${table}: every released slot unchanged`);
    assert.deepEqual(now.slice(was.length).map((f) => f.name), extra, `${table}: only ${extra.join(', ')} appended, last`);
  };
  appended('PLN/main.fbs', 'PLNTask', ['MOP_MAX_CLOUD_FRACTION', 'MOP_MIN_LINK_MARGIN_DB', 'MOP_MIN_SUN_ELEVATION_DEG', 'MOP_MAX_OFF_NADIR_DEG', 'MOP_MAX_PDOP',
    'SET_SIDE', 'MOP_GAP_THRESHOLD_S']); // the last two: #3343, #3344 (scripts/e2e/plan-side-gaps-records.mjs)
  appended('ACW/main.fbs', 'ACWAccessWindow', ['CLOUD_FRACTION', 'USABLE', 'UNUSABLE_REASONS']);
  appended('ACW/main.fbs', 'ACWResult', ['WEATHER']);
  const kindsWas = parseIdl(path.join(prior, 'schema'), 'PLN').enums.get('plnMeasureKind').members, kindsNow = parseIdl(schemaRoot, 'PLN').enums.get('plnMeasureKind').members;
  assert.deepEqual(kindsNow.slice(0, kindsWas.length), kindsWas, 'plnMeasureKind: released values untouched');
  assert.deepEqual(kindsNow.slice(kindsWas.length), [{ name: 'PERCENT_USABLE_ACCESS_TIME', value: 2 }, { name: 'PERCENT_PATH_AVAILABILITY', value: 3 }, { name: 'PERCENT_TIME_DOP_UNDER_LIMIT', value: 4 }], 'plnMeasureKind: three kinds appended');
  const termsWas = parseIdl(path.join(prior, 'schema'), 'RFL').enums.get('rflBudgetTerm').members, termsNow = parseIdl(schemaRoot, 'RFL').enums.get('rflBudgetTerm').members;
  assert.deepEqual(termsNow.slice(0, termsWas.length), termsWas, 'rflBudgetTerm: released values untouched');
  assert.deepEqual(termsNow.slice(termsWas.length).map((m) => m.name), ['JAMMER_TO_SIGNAL'], 'rflBudgetTerm: JAMMER_TO_SIGNAL appended last');
  assert.deepEqual(parseIdl(schemaRoot, 'MSR').enums.get('msrAreaPart').members, [{ name: 'UNSPECIFIED', value: 0 }, { name: 'INSIDE_DENIAL', value: 1 }, { name: 'OUTSIDE_DENIAL', value: 2 }], 'msrAreaPart');
  assert.deepEqual(declaredOf(path.join(schemaRoot, 'MSR/main.fbs'), 'MSRProvider'), [
    { name: 'ID', type: 'string', def: null, attrs: 'required' }, { name: 'NORAD_CAT_ID', type: 'uint', def: null, attrs: '' }, { name: 'SHARE', type: 'double', def: 'nan', attrs: '' },
  ], 'MSRProvider: ID (required), NORAD_CAT_ID, SHARE (unknown is NaN)');

  const models = {};
  for (const code of added) {
    const text = fs.readFileSync(path.join(schemaRoot, code, 'main.fbs'), 'utf8');
    assert.match(text, new RegExp(`^root_type ${code};$`, 'm'), `${code}: root type`);
    assert.match(text, new RegExp(`^file_identifier "\\$${code}";$`, 'm'), `${code}: file identifier`);
    assert.deepEqual([...text.matchAll(/^include "\.\.\/(\w+)\/main\.fbs";$/gm)].map((m) => m[1]), INCLUDES[code], `${code}: includes only ${INCLUDES[code].join(', ')}`);
    const model = models[code] = parseIdl(schemaRoot, code);
    const own = (name) => name.startsWith(code) || name.startsWith(code.toLowerCase());
    const fieldCamel = new Set();
    for (const [name, t] of model.tables) {
      if (!own(name)) continue;
      const seen = new Set();
      for (const f of t.fields) {
        assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `${name}.${f.name}: UPPER_SNAKE_CASE`);
        assert.ok(!seen.has(f.name), `${name}.${f.name}: unique`);
        seen.add(f.name); fieldCamel.add(camel(f.name));
        assert.ok(!model.tables.has(f.name), `${name}.${f.name}: not named like a table`);
        if (['double', 'float'].includes(f.elem) && !f.vector) assert.equal(f.def, 'nan', `${name}.${f.name}: unknown is NaN, never zero`);
      }
    }
    const ownTables = [...model.tables.keys()].filter((n) => !parseIdlTables(INCLUDES[code]).has(n));
    for (const name of ownTables) assert.ok(name.startsWith(code), `${name}: table names carry the standard's code`);
    for (const [name, e] of model.enums) {
      if (!own(name)) continue;
      assert.ok(name.startsWith(code.toLowerCase()), `${name}: enum names carry the standard's code`);
      assert.deepEqual(e.members[0], { name: 'UNSPECIFIED', value: 0 }, `${name}: UNSPECIFIED = 0 first`);
      e.members.forEach((m, i) => assert.equal(m.value, i, `${name}.${m.name}: values are dense and in order`));
      for (const m of e.members) assert.ok(!/^(MIN|MAX)$/i.test(m.name), `${name}.${m.name} is not reserved`);
      assert.ok(!fieldCamel.has(name) && !fieldCamel.has(name.toLowerCase()), `enum ${name} cannot shadow a field`);
    }
  }
  const field = (code, table, name) => models[code].tables.get(table).fields.find((f) => f.name === name);
  assert.equal(field('PLN', 'PLNTask', 'AREA').elem, 'GJNGeometry', 'AREA is the GeoJSON geometry of $GJN');
  assert.equal(field('MSR', 'MSR', 'PROPAGATOR').elem, 'tmxPropagatorKind', 'PROPAGATOR reuses tmxPropagatorKind');
  assert.equal(field('MSR', 'MSR', 'INPUTS').elem, 'XRCArtifact', 'INPUTS reuse the $XRC artifact reference');
  assert.equal(field('PLN', 'PLN', 'NOTIONAL').def, 'true', 'a plan is notional unless stated');
  assert.equal(field('PLN', 'PLNTask', 'MOP_MIN_COUNT').def, '-1', 'an unstated count is -1');

  // ---- b. One plan and six results, JS -> C++ -> Go -> JS.
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const lib = Object.fromEntries(await Promise.all(added.map(async (c) => [c, await import(pathToFileURL(path.join(root, `lib/js/${c}/main.js`)))])));
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsplan\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
  let leg = 0;
  const encode = (code, o) => { const b = new fb.Builder(4096); lib[code][code][`finish${code}Buffer`](b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
  const decode = (code, bytes) => lib[code][code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(bytes))).unpack();
  /** Copy `messages` ([name, record]) of one standard through C++ and Go. A drop removes one line of a copy to prove the check bites. */
  const wire = (code, messages, { cppDrop = null, goDrop = null } = {}) => {
    const model = models[code];
    const tag = `${code}${leg++}`;
    const dir = path.join(tmp, tag); fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, l) => path.join(dir, `${name}.${l}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(code, o));
    const copyTables = closure(model, code);
    let cppSource = cppCopySource({ model, root: code, include: `${code}/main_generated.h`, populated: copyTables });
    let goSource = goCopySource({ model, root: code, pkg: code, populated: copyTables });
    if (cppDrop) { assert.ok(cppSource.includes(cppDrop), `the C++ control applies: ${cppDrop}`); cppSource = cppSource.replace(cppDrop, ''); }
    if (goDrop) { assert.ok(goSource.includes(goDrop), `the Go control applies: ${goDrop}`); goSource = goSource.replace(goDrop, ''); }
    run('tar', ['-xzf', path.join(root, `dist/${code}/${code}.cpp.tar.gz`), '-C', path.join(dir, 'cpp')]);
    fs.writeFileSync(path.join(dir, 'copy.cpp'), cppSource);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);
    const goDir = path.join(tmp, `go${tag}`);
    run('cp', ['-R', path.join(root, 'lib/go', code), goDir]); run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goSource);
    fs.mkdirSync(path.join(tmp, `run${tag}`));
    fs.writeFileSync(path.join(tmp, `run${tag}/main.go`), `package main\nimport (\n "os"\n p "sdsplan/go${tag}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
    run('go', ['run', '-mod=mod', `./run${tag}`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);
    const back = {};
    for (const [name, o] of messages) {
      const js = fs.readFileSync(file(name, 'js'));
      const first = decode(code, js);
      assert.deepStrictEqual(first, o, `${name}: JS changed a field`);
      back[name] = { js, first, cpp: decode(code, fs.readFileSync(file(name, 'cpp'))), go: decode(code, fs.readFileSync(file(name, 'go'))) };
      if (!cppDrop && !goDrop) {
        for (const l of ['cpp', 'go']) {
          assert.deepStrictEqual(back[name][l], first, `${name}: ${l} changed a field`);
          assert.equal(Buffer.compare(encode(code, back[name][l]), js), 0, `${name}: the ${l} leg re-encodes to the JS bytes`);
        }
      }
    }
    return back;
  };
  // Every table and field populated. GJNGeometry nests itself (GEOMETRIES), so it is built one level deep by hand.
  const populatedOf = (code) => {
    const model = models[code];
    const cut = { ...model, tables: new Map(model.tables) };
    if (cut.tables.has('GJNGeometry')) {
      const g = cut.tables.get('GJNGeometry');
      cut.tables.set('GJNGeometry', { ...g, fields: g.fields.filter((f) => f.name !== 'GEOMETRIES') });
    }
    const visited = new Set();
    const seed = { n: 1 };
    const o = populate(cut, lib[code], code, visited, seed);
    if (code === 'PLN') for (const task of o.TASKS) task.AREA.GEOMETRIES = [populate(cut, lib.PLN, 'GJNGeometry', visited, seed)];
    assert.deepEqual([...visited].sort(), closure(model, code).sort(), `${code}: every table and field populated`);
    return o;
  };

  const P = lib.PLN, R = lib.MSR;
  const hours = (h) => new Date(Date.UTC(2026, 11, 21) + h * 3600e3).toISOString().replace('.000Z', 'Z');
  const point = T(P.GJNGeometryT, { TYPE: P.GJNGeometryType.POINT, POINT: T(P.GJNPositionT, { LONGITUDE: 124, LATITUDE: 18 }) });
  const level = (capability, task, min) => T(P.PLNCapabilityLevelT, { CAPABILITY: capability, TASK_ID: task, MIN_ESSENTIAL_LEVEL: min });
  const task = (o) => T(P.PLNTaskT, { OBJECTIVE: 'Support command and control of a maritime task group at 18 N, 124 E', AREA: point,
    MOP_KIND: P.plnMeasureKind.PERCENT_TIME_IN_VIEW, MOP_BLOCK_S: 86400, MOP_MASK_DEG: 10, ...o });
  const plan = T(P.PLNT, {
    ID: 'tide-watch', NAME: 'TIDE WATCH', NOTIONAL: true, OBJECTIVE: 'Space support to a notional maritime task group east of Luzon',
    START_TIME: hours(0), STOP_TIME: hours(72), SCENARIO_ID: 'tide-watch-base', SCENARIO_CID: cidOf(Buffer.from('notional base $SCN')),
    PHASES: [1, 2, 3].map((n) => T(P.PLNPhaseT, { NAME: `Phase ${n}`, START_TIME: hours(24 * (n - 1)), STOP_TIME: hours(24 * n),
      LEVELS: [level(P.plnCapability.SATCOM, 'satcom-wgs', 100), level(P.plnCapability.PNT, 'pnt-gps', 95)] })),
    TASKS: [
      task({ ID: 'satcom-wgs', TASK_TEXT: 'Provide uninterrupted military satellite communications', GROUP_IDS: ['WGS'], MOP_MIN_COUNT: 1, MOP_REQUIRED: 100,
        MOP_TEXT: 'Percent of each 24 hours with at least one WGS satellite above 10 degrees', MOE_TEXT: 'The task group keeps beyond-line-of-sight command and control' }),
      task({ ID: 'pnt-gps', TASK_TEXT: 'Provide positioning, navigation and timing', GROUP_IDS: ['GPS-OPS'], MOP_MIN_COUNT: 6, MOP_REQUIRED: 95,
        MOP_TEXT: 'Percent of each 24 hours with at least six GPS satellites above 10 degrees', MOE_TEXT: 'The task group navigates and times its networks without GPS outages' }),
      task({ ID: 'imint-usable', TASK_TEXT: 'Collect optical imagery of the area', GROUP_IDS: ['EO'], MOP_KIND: P.plnMeasureKind.PERCENT_USABLE_ACCESS_TIME, MOP_MIN_COUNT: 1, MOP_REQUIRED: 60,
        MOP_MAX_CLOUD_FRACTION: 0.3, MOP_MIN_SUN_ELEVATION_DEG: 15, MOP_MAX_OFF_NADIR_DEG: 35,
        MOP_TEXT: 'Percent of each 24 hours with a usable optical access to the area', MOE_TEXT: 'The task group has current imagery of the area' }),
      task({ ID: 'path-ka', TASK_TEXT: 'Keep a Ka-band path closed', GROUP_IDS: ['WGS'], MOP_KIND: P.plnMeasureKind.PERCENT_PATH_AVAILABILITY, MOP_MIN_COUNT: 1, MOP_REQUIRED: 99,
        MOP_MIN_LINK_MARGIN_DB: 3, MOP_TEXT: 'Percent of each 24 hours with the Ka-band path closed at 3 dB margin', MOE_TEXT: 'The task group keeps its Ka-band path' }),
    ],
    VARIANTS: [
      T(P.PLNVariantT, { ID: 'coa-a', NAME: 'COA A', SCENARIO_ID: 'tide-watch-coa-a', SCENARIO_CID: cidOf(Buffer.from('notional COA A $SCN')),
        DECISION_POINTS: [T(P.PLNDecisionPointT, { EPOCH: hours(36), DECISION: 'Commit the relay of COA A or hold for COA B', TRIGGER: 'SATCOM below its minimum essential level in Phase 2' })] }),
      T(P.PLNVariantT, { ID: 'coa-b', NAME: 'COA B', SCENARIO_ID: 'tide-watch-coa-b', SCENARIO_CID: cidOf(Buffer.from('notional COA B $SCN')) }),
    ],
    DEGRADATIONS: [T(P.PLNDegradationT, { ID: 'loss-wgs-high', NAME: 'Loss of the highest WGS satellite', KIND: P.plnDegradationKind.REMOVE_ENTITY, NORAD_CAT_ID: 81003 })],
  });
  const planBytes = encode('PLN', plan);
  const planCid = cidOf(planBytes);
  const inputs = [
    T(R.XRCArtifactT, { STANDARD: 'PLN', CID: planCid, AVAILABLE_AT: '2026-12-20T05:00:00Z' }),
    T(R.XRCArtifactT, { STANDARD: 'OMM', CID: cidOf(Buffer.from('notional $OMM shard')), AVAILABLE_AT: '2026-12-20T04:12:00Z', BASIS: R.xrcBasis.OBSERVED }),
  ];
  const computed = { BASIS: R.msrBasis.COMPUTED, METHOD_ID: 'percent_time_in_view', IMPLEMENTATION_ID: 'org.sdn.analysis.access', IMPLEMENTATION_VERSION: '0.0.0-e2e',
    PROPAGATOR: R.tmxPropagatorKind.SGP4, STEP_S: 30, INPUTS: inputs, COMPUTED_AT: '2026-12-20T05:01:00Z' };
  const result = (o) => T(R.MSRT, { PLAN_ID: 'tide-watch', TASK_ID: 'satcom-wgs', ...o });
  const provider = (ID, NORAD_CAT_ID, SHARE) => T(R.MSRProviderT, { ID, NORAD_CAT_ID, SHARE });
  const block = (n) => ({ START_TIME: hours(24 * (n - 1)), STOP_TIME: hours(24 * n) });
  const results = [
    ['r1', result({ ...block(1), ...computed, VALUE: 100, LONGEST_GAP_S: 0, PROVIDERS: [provider('wgs-81003', 81003, 0.5), provider('wgs-81001', 81001, 0.375), provider('wgs-81002', 81002, 0.125)] })],
    ['r2', result({ ...block(2), ...computed, VALUE: 100, LONGEST_GAP_S: 0, PROVIDERS: [provider('wgs-81003', 81003, 0.625), provider('wgs-81001', 81001, 0.5)] })],
    ['r3', result({ ...block(3), ...computed, VALUE: 97.5, LONGEST_GAP_S: 2160, PROVIDERS: [provider('wgs-81003', 81003, 0.75), provider('wgs-81001', 81001, 0.25)] })],
    ['r4', result({ ...block(1), ...computed, DEGRADATION_IDS: ['loss-wgs-high'], VALUE: 81.25, LONGEST_GAP_S: 16200, PROVIDERS: [provider('wgs-81001', 81001, 0.75), provider('wgs-81002', 81002, 0.25)] })],
    ['r5', result({ ...block(1), TASK_ID: 'pnt-gps', VARIANT_ID: 'coa-a', BASIS: R.msrBasis.REASONED, VALUE: 100, INPUTS: [inputs[0]], COMPUTED_AT: '2026-12-20T05:02:00Z' })],
    // Owned satellites of a new Walker have no NORAD number: they are named by the ID the run used.
    ['r7', result({ ...block(1), ...computed, VARIANT_ID: 'coa-a', VALUE: 100, LONGEST_GAP_S: 0,
      PROVIDERS: [provider('walker-03', 0, 0.5), provider('walker-07', 0, 0.3125), provider('wgs-81003', 81003, 0.1875)] })],
    // Weather source, a comparison row against the plan itself (baseline ""), and one against a variant.
    ['r8', result({ ...block(1), ...computed, TASK_ID: 'imint-usable', VARIANT_ID: 'coa-a', WEATHER_SOURCE: R.msrWeatherSource.WXF_FIELD, VALUE: 55, LONGEST_GAP_S: 7200,
      BASELINE_VARIANT_ID: '', VALUE_DELTA: -5, LONGEST_GAP_DELTA_S: 1800, RANK: 2 })],
    ['r9', result({ ...block(1), ...computed, TASK_ID: 'path-ka', VARIANT_ID: 'coa-b', WEATHER_SOURCE: R.msrWeatherSource.ITU_STATISTICAL, VALUE: 99.5, LONGEST_GAP_S: 0,
      BASELINE_VARIANT_ID: 'coa-a', VALUE_DELTA: 0.25, LONGEST_GAP_DELTA_S: -60, RANK: 1 })],
    ['r6', result({ ...block(2), VARIANT_ID: 'coa-b', DEGRADATION_IDS: ['loss-wgs-high'], BASIS: R.msrBasis.ASSUMED, VALUE: 90, INPUTS: [inputs[0]] })],
  ];
  const plnBack = wire('PLN', [['plan', plan], ['populated', populatedOf('PLN')]]);
  const msrBack = wire('MSR', [...results, ['populated', populatedOf('MSR')]]);
  assert.equal(Buffer.compare(plnBack.plan.js, planBytes), 0, 'the plan bytes are the ones the results cite');

  // DOP under a jammer (stack #3298): a task of the new kind, the jammer's $CVP named by an ADD_JAMMER degradation, and three rows of
  // one block: unpartitioned, inside the denial area and outside it. J/S is the metric of the interference zone.
  const Cv = await import(pathToFileURL(path.join(root, 'lib/js/CVP/main.js')));
  const zone = T(Cv.CVPT, { COVERAGE_ID: 'gps-jammer-zone', VERTEX_LONGITUDE_DEG: [124, 125, 125], VERTEX_LATITUDE_DEG: [18, 18, 19], RING_OFFSETS: [0], RING_POLYGON_INDEXES: [0], RING_ROLES: [Cv.cvpRingRole.OUTER], CONTRIBUTING_EMITTERS: [T(Cv.CVPEmitterRefT, { EMITTER_ID: 'jammer-1' })], PROVENANCE: T(Cv.CVPProvenanceT, { SOURCE: 'notional' }), GEOMETRY_KIND: Cv.cvpGeometryKind.INTERFERENCE_ZONE, METRIC: Cv.rflBudgetTerm.JAMMER_TO_SIGNAL, METRIC_UNITS: 'dB',
    THRESHOLD_VALUE: 10, THRESHOLD_UNITS: 'dB', THRESHOLD_COMPARISON: Cv.rflComparison.GREATER_THAN_OR_EQUAL });
  const zoneBytes = (() => { const bb = new fb.Builder(1024); Cv.CVP.finishCVPBuffer(bb, zone.pack(bb)); return Buffer.from(bb.asUint8Array()); })();
  const zoneBack = Cv.CVP.getRootAsCVP(new fb.ByteBuffer(new Uint8Array(zoneBytes))).unpack();
  assert.deepEqual([zoneBack.METRIC, zoneBack.METRIC_UNITS, zoneBack.THRESHOLD_VALUE, zoneBack.THRESHOLD_COMPARISON], [Cv.rflBudgetTerm.JAMMER_TO_SIGNAL, 'dB', 10, Cv.rflComparison.GREATER_THAN_OR_EQUAL], 'a $CVP states its metric as J/S in dB');
  const dopPlan = T(P.PLNT, { ID: 'dop-watch', NAME: 'DOP WATCH', NOTIONAL: true, OBJECTIVE: 'GPS precision over a notional area under a jammer', START_TIME: hours(0), STOP_TIME: hours(24),
    TASKS: [task({ ID: 'pnt-dop', TASK_TEXT: 'Keep a GPS fix of PDOP 6 or better', GROUP_IDS: ['GPS-OPS'], MOP_KIND: P.plnMeasureKind.PERCENT_TIME_DOP_UNDER_LIMIT, MOP_MIN_COUNT: 4, MOP_REQUIRED: 95, MOP_MAX_PDOP: 6,
      MOP_TEXT: 'Percent of each 24 hours with at least four GPS satellites above 10 degrees and PDOP at most 6' })],
    DEGRADATIONS: [T(P.PLNDegradationT, { ID: 'jam', NAME: 'GPS jammer', KIND: P.plnDegradationKind.ADD_JAMMER, RECORD_STANDARD: 'CVP', RECORD_CID: cidOf(zoneBytes) })] });
  const dopRow = (o) => T(R.MSRT, { PLAN_ID: 'dop-watch', TASK_ID: 'pnt-dop', ...block(1), ...computed, METHOD_ID: 'percent_time_dop_under_limit', ...o });
  const dopRows = [
    ['d0', dopRow({ VALUE: 99, LONGEST_GAP_S: 600, MIN_IN_VIEW: 7, GDOP_MAX: 3.1, PDOP_MAX: 2.8, HDOP_MAX: 1.6, VDOP_MAX: 2.3, GDOP_MEAN: 2.2, PDOP_MEAN: 1.9, HDOP_MEAN: 1.1, VDOP_MEAN: 1.5, NO_FIX_S: 0, POINT_COUNT: 120 })],
    ['d1', dopRow({ DEGRADATION_IDS: ['jam'], AREA_PART: R.msrAreaPart.INSIDE_DENIAL, VALUE: 0, LONGEST_GAP_S: 86400, MIN_IN_VIEW: 0, NO_FIX_S: 86400, POINT_COUNT: 18 })],
    ['d2', dopRow({ DEGRADATION_IDS: ['jam'], AREA_PART: R.msrAreaPart.OUTSIDE_DENIAL, VALUE: 98.5, LONGEST_GAP_S: 900, MIN_IN_VIEW: 6, PDOP_MAX: 3.4, PDOP_MEAN: 2.0, POINT_COUNT: 102,
      BASELINE_VARIANT_ID: '', VALUE_DELTA: -0.5, LONGEST_GAP_DELTA_S: 300, RANK: 1 })],
  ];
  const dopPlanBack = wire('PLN', [['dopplan', dopPlan]]);
  const dopBack = wire('MSR', dopRows);
  for (const l of ['first', 'cpp', 'go']) {
    const pl = dopPlanBack.dopplan[l];
    assert.deepEqual([pl.TASKS[0].MOP_KIND, pl.TASKS[0].MOP_MAX_PDOP, pl.TASKS[0].MOP_MIN_COUNT, pl.DEGRADATIONS[0].KIND, pl.DEGRADATIONS[0].RECORD_STANDARD, pl.DEGRADATIONS[0].RECORD_CID],
      [P.plnMeasureKind.PERCENT_TIME_DOP_UNDER_LIMIT, 6, 4, P.plnDegradationKind.ADD_JAMMER, 'CVP', cidOf(zoneBytes)], `${l}: the DOP task and the jammer's $CVP reference`);
    assert.deepEqual([dopBack.d1[l].AREA_PART, dopBack.d2[l].AREA_PART, dopBack.d0[l].AREA_PART], [R.msrAreaPart.INSIDE_DENIAL, R.msrAreaPart.OUTSIDE_DENIAL, R.msrAreaPart.UNSPECIFIED], `${l}: area parts`);
    assert.deepEqual([dopBack.d0[l].PDOP_MAX, dopBack.d0[l].VDOP_MEAN, dopBack.d0[l].MIN_IN_VIEW, dopBack.d0[l].NO_FIX_S, dopBack.d0[l].POINT_COUNT], [2.8, 1.5, 7, 0, 120], `${l}: DOP figures; an explicit 0 is data`);
    assert.ok(Number.isNaN(dopBack.d1[l].PDOP_MAX) && Number.isNaN(dopBack.d1[l].GDOP_MEAN), `${l}: a figure not stated reads NaN, never zero`);
  }
  const plain1 = decode('MSR', encode('MSR', T(R.MSRT, { PLAN_ID: 'p', TASK_ID: 't' })));
  assert.deepEqual([plain1.MIN_IN_VIEW, plain1.POINT_COUNT, plain1.AREA_PART], [-1, -1, R.msrAreaPart.UNSPECIFIED], 'a row that states no DOP reads -1, -1 and unpartitioned');
  assert.ok([plain1.GDOP_MAX, plain1.PDOP_MEAN, plain1.NO_FIX_S].every(Number.isNaN), 'and no DOP figure');
  assert.ok(dopRows.every(([, r]) => r.INPUTS.length > 0), 'every row cites its inputs');

  // What the records say, read from the Go leg: the plan's shape, and every reference resolves.
  const got = plnBack.plan.go;
  assert.equal(got.PHASES.length, 3, 'three phases');
  for (const phase of got.PHASES) assert.equal(phase.LEVELS.length, 2, `${phase.NAME}: two capability levels`);
  assert.deepEqual([got.TASKS.length, got.VARIANTS.length, got.DEGRADATIONS.length, got.VARIANTS.flatMap((v) => v.DECISION_POINTS).length], [4, 2, 1, 1],
    'four tasks, two variants, one degraded case, one decision point');
  const ids = (list) => new Set(list.map((x) => x.ID));
  const taskIds = ids(got.TASKS), variantIds = ids(got.VARIANTS), degradationIds = ids(got.DEGRADATIONS);
  for (const phase of got.PHASES) for (const l of phase.LEVELS) assert.ok(taskIds.has(l.TASK_ID), `${phase.NAME}: level names task ${l.TASK_ID}`);
  assert.equal(new Set([...taskIds, ...variantIds, ...degradationIds]).size, 7, 'task, variant and degradation IDs are unique within the plan');
  const bases = new Set();
  for (const [name] of results) {
    const r = msrBack[name].go;
    assert.equal(r.PLAN_ID, got.ID, `${name}: names the plan`);
    assert.ok(taskIds.has(r.TASK_ID), `${name}: task ${r.TASK_ID} is in the plan`);
    assert.ok(r.VARIANT_ID === null || variantIds.has(r.VARIANT_ID), `${name}: variant ${r.VARIANT_ID} is in the plan`);
    for (const d of r.DEGRADATION_IDS) assert.ok(degradationIds.has(d), `${name}: degradation ${d} is in the plan`);
    assert.ok(r.INPUTS.some((x) => x.STANDARD === 'PLN' && x.CID === planCid), `${name}: the plan revision is among its inputs`);
    assert.ok(Date.parse(r.START_TIME) >= Date.parse(got.START_TIME) && (Date.parse(r.START_TIME) - Date.parse(got.START_TIME)) % (got.TASKS[0].MOP_BLOCK_S * 1e3) === 0,
      `${name}: its block is laid from the plan's start`);
    if (r.BASIS !== R.msrBasis.COMPUTED) assert.ok(r.PROPAGATOR === R.tmxPropagatorKind.UNSPECIFIED && Number.isNaN(r.STEP_S), `${name}: a value that is not computed states no propagator or step`);
    bases.add(r.BASIS);
  }
  // Providers: each has an ID, a share in [0, 1], listed highest share first; the Walker members have no NORAD number and still read by ID.
  let providers = 0;
  for (const [name, o] of results) {
    const list = msrBack[name].go.PROVIDERS;
    assert.equal(list.length, o.PROVIDERS.length, `${name}: providers survive C++ and Go`);
    list.forEach((x, i) => {
      assert.ok(x.ID.length > 0 && x.SHARE >= 0 && x.SHARE <= 1, `${name}: provider ${x.ID} has an ID and a share in [0, 1]`);
      if (i) assert.ok(list[i - 1].SHARE >= x.SHARE, `${name}: providers are listed by share, highest first`);
      providers += 1;
    });
  }
  const walker = msrBack.r7.go.PROVIDERS;
  assert.deepEqual(walker.map((x) => [x.ID, x.NORAD_CAT_ID, x.SHARE]), [['walker-03', 0, 0.5], ['walker-07', 0, 0.3125], ['wgs-81003', 81003, 0.1875]], 'owned providers read by ID and share; 0 is no NORAD number');
  const noShare = decode('MSR', encode('MSR', T(R.MSRT, { PLAN_ID: 'p', TASK_ID: 't', PROVIDERS: [T(R.MSRProviderT, { ID: 'x' })] }))).PROVIDERS[0];
  assert.ok(Number.isNaN(noShare.SHARE), 'a provider that states no share reads NaN, never zero');
  assert.equal(decode('MSR', encode('MSR', T(R.MSRT, { PLAN_ID: 'p', TASK_ID: 't', PROVIDERS: [provider('x', 0, 0)] }))).PROVIDERS[0].SHARE, 0, 'a share of zero is data');
  assert.equal(R.MSR.prototype.PROVIDER_NORAD_CAT_IDS, undefined, 'the deprecated slot has no accessor');
  // Weather and comparison: a plain row is no comparison (absent baseline, NaN deltas, rank 0); "" is the plan itself, present and distinct.
  assert.equal(msrBack.r1.go.BASELINE_VARIANT_ID, null, 'a plain row states no baseline');
  assert.ok(Number.isNaN(msrBack.r1.go.VALUE_DELTA) && Number.isNaN(msrBack.r1.go.LONGEST_GAP_DELTA_S) && msrBack.r1.go.RANK === 0 && msrBack.r1.go.WEATHER_SOURCE === R.msrWeatherSource.UNSPECIFIED, 'and no deltas, no rank, no weather source');
  assert.deepEqual([msrBack.r8.go.BASELINE_VARIANT_ID, msrBack.r8.go.VALUE_DELTA, msrBack.r8.go.LONGEST_GAP_DELTA_S, msrBack.r8.go.RANK, msrBack.r8.go.WEATHER_SOURCE], ['', -5, 1800, 2, R.msrWeatherSource.WXF_FIELD], 'a comparison row against the plan itself keeps its empty baseline through C++ and Go');
  assert.deepEqual([msrBack.r9.go.BASELINE_VARIANT_ID, msrBack.r9.go.RANK, msrBack.r9.go.WEATHER_SOURCE], ['coa-a', 1, R.msrWeatherSource.ITU_STATISTICAL], 'a comparison row against a variant');
  for (const n of ['r8', 'r9']) assert.ok(msrBack[n].go.BASELINE_VARIANT_ID === '' || variantIds.has(msrBack[n].go.BASELINE_VARIANT_ID), `${n}: its baseline is the plan or a variant of it`);
  assert.deepEqual(got.TASKS.filter((t) => t.MOP_MAX_CLOUD_FRACTION === 0.3).map((t) => [t.MOP_KIND, t.MOP_MIN_SUN_ELEVATION_DEG, t.MOP_MAX_OFF_NADIR_DEG]), [[P.plnMeasureKind.PERCENT_USABLE_ACCESS_TIME, 15, 35]], 'the usable-access task keeps its thresholds');
  assert.equal(got.TASKS.find((t) => t.ID === 'path-ka').MOP_MIN_LINK_MARGIN_DB, 3, 'the path task keeps its link margin');
  assert.deepEqual([...bases].sort(), [R.msrBasis.COMPUTED, R.msrBasis.REASONED, R.msrBasis.ASSUMED].sort(), 'the results cover every basis');
  assert.deepEqual(new Set(results.map(([n]) => msrBack[n].go.VARIANT_ID ?? '')), new Set(['', 'coa-a', 'coa-b']), 'the plan itself and both variants are measured');
  // Unset reads as stated in the IDL: a plan is notional, a value unknown, a basis unstated.
  const b = new fb.Builder(64);
  const id = b.createString('bare');
  P.PLN.startPLN(b); P.PLN.addId(b, id); b.finish(P.PLN.endPLN(b), '$PLN');
  assert.equal(P.PLN.getRootAsPLN(new fb.ByteBuffer(b.asUint8Array())).NOTIONAL(), true, 'a plan that does not state NOTIONAL reads notional');
  assert.equal(decode('PLN', encode('PLN', T(P.PLNT, { ID: 'real', NOTIONAL: false }))).NOTIONAL, false, 'and false only when stated');
  const bareResult = decode('MSR', encode('MSR', T(R.MSRT, { PLAN_ID: 'p', TASK_ID: 't' })));
  assert.ok(Number.isNaN(bareResult.VALUE) && Number.isNaN(bareResult.LONGEST_GAP_S) && bareResult.BASIS === R.msrBasis.UNSPECIFIED
    && bareResult.PROPAGATOR === R.tmxPropagatorKind.UNSPECIFIED, 'an unset result reads NaN and UNSPECIFIED');
  const bareTask = new P.PLNTaskT();
  assert.ok(bareTask.MOP_MIN_COUNT === -1 && Number.isNaN(bareTask.MOP_MASK_DEG) && bareTask.MOP_KIND === P.plnMeasureKind.UNSPECIFIED, 'an unset task states no measure');
  assert.ok([bareTask.MOP_MAX_CLOUD_FRACTION, bareTask.MOP_MIN_LINK_MARGIN_DB, bareTask.MOP_MIN_SUN_ELEVATION_DEG, bareTask.MOP_MAX_OFF_NADIR_DEG].every(Number.isNaN), 'and no thresholds');
  assert.equal(decode('MSR', encode('MSR', T(R.MSRT, { PLAN_ID: 'p', TASK_ID: 't', VALUE: 0 }))).VALUE, 0, 'zero is data');

  // $ACW windows with a cloud fraction and a verdict, and the weather product they used.
  models.ACW = parseIdl(schemaRoot, 'ACW');
  lib.ACW = await import(pathToFileURL(path.join(root, 'lib/js/ACW/main.js')));
  const A = lib.ACW;
  const window = (o) => T(A.ACWAccessWindowT, { STATION_ID: 'sensor-1', START_JULIAN_DATE_TT: 2461000.5, END_JULIAN_DATE_TT: 2461000.51, MAX_ELEVATION_RAD: 1.2, SAMPLE_COUNT: 10, ...o });
  const acw = T(A.ACWT, { RESULT: T(A.ACWResultT, { STATUS: A.acwResultStatus.OK, WINDOWS: [
    window({ CLOUD_FRACTION: 0.12, USABLE: A.acwUsability.USABLE }),
    window({ CLOUD_FRACTION: 0.82, USABLE: A.acwUsability.NOT_USABLE, UNUSABLE_REASONS: [A.acwUnusableReason.CLOUD, A.acwUnusableReason.OFF_NADIR] }),
    window({}),
  ], WEATHER: [T(A.ACWWeatherSourceT, { WXF_CID: cidOf(Buffer.from('notional $WXF cloud field')), MODEL_ID: 'notional-model', VARIABLE: A.wxfVariable.TotalCloudCover,
    VALID_TIME_MS: 1797811200000n, INIT_TIME_MS: 1797796800000n, LEAD_HOURS: 4, MODEL_CLASS: A.wxfModelClass.Analysis, CLOUD_THRESHOLD: 0.3 })] }) });
  const acwBack = wire('ACW', [['acw', acw]]).acw;
  const [w0, w1, w2] = acwBack.go.RESULT.WINDOWS;
  assert.deepEqual([w0.USABLE, w1.USABLE, w1.UNUSABLE_REASONS, w1.CLOUD_FRACTION], [A.acwUsability.USABLE, A.acwUsability.NOT_USABLE, [A.acwUnusableReason.CLOUD, A.acwUnusableReason.OFF_NADIR], 0.82], 'windows keep verdict, reasons and cloud fraction through C++ and Go');
  assert.ok(Number.isNaN(w2.CLOUD_FRACTION) && w2.USABLE === A.acwUsability.UNKNOWN && w2.UNUSABLE_REASONS.length === 0, 'an unevaluated window reads NaN and UNKNOWN, never usable');
  assert.deepEqual([acwBack.go.RESULT.WEATHER[0].MODEL_CLASS, acwBack.go.RESULT.WEATHER[0].VARIABLE, acwBack.go.RESULT.WEATHER[0].CLOUD_THRESHOLD], [A.wxfModelClass.Analysis, A.wxfVariable.TotalCloudCover, 0.3], 'the weather product survives');

  // $MLC: a result with each kind of figure, one of them unknown.
  const L = lib.MLC;
  const figure = (KIND, VALUE, UNIT, o = {}) => T(L.MLCFigureT, { KIND, VALUE, UNIT, BASIS: L.msrBasis.COMPUTED, METHOD_ID: 'rocket-equation', IMPLEMENTATION_ID: 'org.sdn.analysis.maneuver',
    IMPLEMENTATION_VERSION: '0.0.0-e2e', INPUTS: [T(L.XRCArtifactT, { ...inputs[1] })], ...o });
  const units = { DELTA_V_M_S: 'm/s', PROPELLANT_KG: 'kg', PROPELLANT_REMAINING_AFTER_KG: 'kg', PERCENT_OF_REMAINING_PROPELLANT: '%', LIFETIME_BEFORE_S: 's', LIFETIME_AFTER_S: 's',
    LIFETIME_CHANGE_S: 's', PERCENT_OF_DESIGN_LIFE: '%', MIN_BATTERY_WH: 'Wh', MIN_STATE_OF_CHARGE_PERCENT: '%', UNMET_LOAD_WH: 'Wh' };
  const kinds = Object.entries(L.mlcFigureKind).filter(([k]) => units[k]);
  assert.equal(kinds.length, 11, 'every kind but UNSPECIFIED has a unit');
  const mlc = T(L.MLCT, { MPL_ID: 'mpl-1', OBJECT_ID: 'walker-03', NORAD_CAT_ID: 0, PLAN_ID: 'tide-watch', START_TIME: hours(0), STOP_TIME: hours(24), PROPELLANT_REMAINING_BEFORE_KG: 20, DESIGN_LIFE_S: 4.7e8,
    REMAINING_DESIGN_LIFE_S: 2.4e8, STATION_KEEPING_DELTA_V_M_S_PER_YEAR: 2, DRAG_AREA_M2: 4, DRAG_COEFFICIENT: 2.2, PPS_ID: 'pps-1', COMPUTED_AT: '2026-12-20T05:03:00Z',
    FIGURES: kinds.map(([k, v], i) => (k === 'LIFETIME_AFTER_S' ? figure(v, NaN, units[k], { BASIS: L.msrBasis.ASSUMED, METHOD_ID: null, IMPLEMENTATION_ID: null, IMPLEMENTATION_VERSION: null, INPUTS: [] }) : figure(v, 10.5 + i, units[k]))) });
  const mlcBack = wire('MLC', [['mlc', mlc], ['populated', populatedOf('MLC')]]);
  assert.deepEqual(mlcBack.mlc.go.FIGURES.map((f) => [f.KIND, f.UNIT]), kinds.map(([k, v]) => [v, units[k]]), 'every figure keeps its kind and unit');
  const unknown = mlcBack.mlc.go.FIGURES.find((f) => f.KIND === L.mlcFigureKind.LIFETIME_AFTER_S);
  assert.ok(Number.isNaN(unknown.VALUE) && unknown.BASIS === L.msrBasis.ASSUMED, 'an unknown figure reads NaN with its basis');
  assert.ok(mlcBack.mlc.go.FIGURES.filter((f) => f !== unknown).every((f) => f.METHOD_ID && f.IMPLEMENTATION_ID && f.INPUTS.length === 1), 'every computed figure keeps its method, implementation and inputs');
  assert.ok(Number.isNaN(decode('MLC', encode('MLC', T(L.MLCT, { MPL_ID: 'm' }))).DRAG_AREA_M2), 'an unset request value reads NaN');

  // Controls: a copy that drops one field loses it, and the comparison catches it.
  const cppDropped = wire('MSR', [results[3]], { cppDrop: 'if (s->DEGRADATION_IDS()) x.add_DEGRADATION_IDS(v_DEGRADATION_IDS);' });
  assert.equal(cppDropped.r4.cpp.DEGRADATION_IDS.length, 0, 'a C++ copy without DEGRADATION_IDS reads undegraded');
  assert.notDeepStrictEqual(cppDropped.r4.cpp, cppDropped.r4.first, 'and the comparison catches it');
  const goDropped = wire('PLN', [['plan', plan]], { goDrop: '  PLNTaskAddMOP_MASK_DEG(b, s.MOP_MASK_DEG())' });
  assert.ok(Number.isNaN(goDropped.plan.go.TASKS[0].MOP_MASK_DEG), 'a Go copy without MOP_MASK_DEG reads NaN');
  assert.notDeepStrictEqual(goDropped.plan.go, goDropped.plan.first, 'and the comparison catches it');

  // ---- c. flatc JSON keys and JSON -> binary.
  const flatc = await FlatcRunner.init();
  let keys = 0;
  for (const [code, name, o] of [['PLN', 'plan', plan], ['MSR', 'r9', results.find(([n]) => n === 'r9')[1]], ['MLC', 'mlc', mlc]]) {
    const files = {};
    for (const c of [code, ...(NEEDS[code] ?? INCLUDES[code])]) files[`/schema/${c}/main.fbs`] = fs.readFileSync(path.join(schemaRoot, c, 'main.fbs'), 'utf8');
    const schemaInput = { entry: `/schema/${code}/main.fbs`, files };
    const bytes = encode(code, o);
    const sized = new Uint8Array(4 + bytes.length);
    new DataView(sized.buffer).setUint32(0, bytes.length, true);
    sized.set(bytes, 4);
    const text = flatc.generateJSON(schemaInput, { path: `/${code}.bin`, data: sized }, { strictJson: true });
    const known = new Set([...models[code].tables.values()].flatMap((t) => t.fields.map((f) => f.name)));
    const walk = (v) => {
      if (Array.isArray(v)) return v.forEach(walk);
      if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) { assert.ok(known.has(k) && k === k.toUpperCase(), `${code} JSON key ${k} is an IDL field name`); keys += 1; walk(x); }
    };
    // flatc writes an unknown double as the bare token nan; read it as a string to walk the keys.
    walk(JSON.parse(text.replace(/(:\s*)-?nan\b/g, '$1"NaN"')));
    const backBytes = flatc.generateBinary(schemaInput, text).subarray(4);
    assert.deepStrictEqual(decode(code, backBytes), decode(code, bytes), `${name}: JSON -> binary gives back the same record`);
  }

  // ---- d. Across releases, with the 1.350.0 bindings.
  const Old = {}, New = {};
  for (const c of ['BUS', 'REC']) {
    Old[c] = await import(pathToFileURL(path.join(before, `lib/js/${c}/main.js`)));
    New[c] = await import(pathToFileURL(path.join(root, `lib/js/${c}/main.js`)));
  }
  assert.equal(fs.existsSync(path.join(before, 'lib/js/PLN')), false, 'the 1.350.0 bindings predate $PLN');
  const wrote = (L, code, o) => { const w = new fb.Builder(1024); L[code][code][`finish${code}Buffer`](w, o.pack(w)); return Buffer.from(w.asUint8Array()); };
  const read = (L, code, bytes) => L[code][code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(bytes))).unpack();
  const wideRecord = (code, bytes) => T(New.REC.RecordT, { value_type: New.REC.RecordType.NONE, standard: code, EXTENDED_TYPE: New.REC.RecordTypeExtended[code], EXTENDED_VALUE: [...bytes] });
  const bus = T(New.BUS.BUST, { ID: 'notional-bus', NAME: 'Notional bus' });
  const rec = T(New.REC.RECT, { version: 'plan-measure-e2e', RECORDS: [
    T(New.REC.RecordT, { value_type: New.REC.RecordType.BUS, value: bus, standard: 'BUS' }),
    wideRecord('PLN', planBytes), ...results.map(([n]) => wideRecord('MSR', msrBack[n].js)), wideRecord('MLC', mlcBack.mlc.js),
  ] });
  const viaOld = read(Old, 'REC', wrote(New, 'REC', rec));
  assert.deepStrictEqual(plain(viaOld.RECORDS.map((r) => [r.standard, r.value_type, r.EXTENDED_TYPE])),
    [['BUS', Old.REC.RecordType.BUS, 0], ['PLN', 0, 339], ...results.map(() => ['MSR', 0, 338]), ['MLC', 0, 340]], '1.350.0 reads each record\'s standard and ordinal');
  assert.deepStrictEqual([viaOld.RECORDS[0].value.ID, viaOld.RECORDS[0].value.NAME], [bus.ID, bus.NAME], '1.350.0 reads the released record beside them (it predates later $BUS fields)');
  assert.equal(Buffer.compare(Buffer.from(viaOld.RECORDS[1].EXTENDED_VALUE), planBytes), 0, '1.350.0 carries the $PLN bytes unchanged');
  assert.deepStrictEqual(decode('PLN', Buffer.from(viaOld.RECORDS[1].EXTENDED_VALUE)), plan, 'and this release reads them back as the same plan');
  results.forEach(([n], i) => assert.equal(Buffer.compare(Buffer.from(viaOld.RECORDS[2 + i].EXTENDED_VALUE), msrBack[n].js), 0, `1.350.0 carries ${n} unchanged`));

  // The 1.355.0 $MSR bindings read the new bytes: every value and provider is intact; they never knew the weather and comparison fields.
  const PriorMSR = await import(pathToFileURL(path.join(prior, 'lib/js/MSR/main.js')));
  for (const [n, o] of results) {
    const old = PriorMSR.MSR.getRootAsMSR(new fb.ByteBuffer(new Uint8Array(msrBack[n].js))).unpack();
    assert.deepStrictEqual([old.PLAN_ID, old.TASK_ID, old.VALUE, old.BASIS, old.INPUTS.length], [o.PLAN_ID, o.TASK_ID, o.VALUE, o.BASIS, o.INPUTS.length], `1.355.0 reads ${n}'s value and inputs`);
    assert.equal(old.PROVIDERS.length, o.PROVIDERS.length, `1.355.0 reads ${n}'s providers`);
  }

  // ---- e. fbjson.
  for (const code of added) {
    const definitions = JSON.parse(fs.readFileSync(path.join(root, `lib/fbjson/${code}/main.fb.schema.json`), 'utf8')).definitions;
    for (const [name, t] of models[code].tables) for (const f of t.fields) assert.ok(definitions[name]?.properties?.[f.name], `fbjson ${name} defines ${f.name}`);
  }

  const versions = added.map((c) => `$${c} ${fs.readFileSync(path.join(schemaRoot, c, 'main.fbs'), 'utf8').match(/^\/\/ Version: (\S+)$/m)[1]}`).join(', ');
  console.log(`PASS: ${versions} added (wide ordinals MSR 338, PLN 339, MLC 340), ${unchanged} standards byte-identical to 1.355.0, $MSR, $PLN and $ACW appended to only, $MLC added (wide ordinal 340), ${providers} providers with ids and shares (owned ones without a NORAD number); `
    + 'a notional plan (3 phases x 2 levels, 2 tasks, 2 variants, 1 degraded case, 1 decision point) and 7 results (computed, reasoned, assumed; '
    + 'plan, both variants, degraded) plus fully populated $PLN and $MSR are byte-equal JS -> C++ -> Go -> JS, every reference resolves and every '
    + `result cites the plan's CID; unset reads notional, NaN, UNSPECIFIED; dropped DEGRADATION_IDS (C++) and MOP_MASK_DEG (Go) caught; ${keys} JSON keys `
    + 'are IDL field names and JSON -> binary round-trips; 1.350.0 bindings read a $REC carrying the new wide records; fbjson defines every field');
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}

/** Table names the included standards define (they keep their own codes). */
function parseIdlTables(codes) {
  return new Set(codes.flatMap((c) => [...parseIdl(schemaRoot, c).tables.keys()]));
}
