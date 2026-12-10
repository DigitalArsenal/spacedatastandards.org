#!/usr/bin/env node
// One E2E for $SCA, the small-body close approach (stack #1560: asteroids that pass the Earth and the Moon, from
// JPL's SBDB Close-Approach Data API and JPL Scout), and the two fields appended to $SBD (ORBIT_ID, CONDITION_CODE):
//   a. the IDL: file identifier "$SCA", root SCA, wide ordinal 326 (appended last, nothing moved), no type name shared
//      with another standard, no reserved or shadowing name, PROVENANCE the only nested field and the last; $SBD's two
//      new fields come after PROVENANCE, so no existing slot moved;
//   b. records built from real JPL responses saved 2026-12-02 (scripts/e2e/fixtures/jpl-cad-2026-12-02-*.json,
//      jpl-scout-2026-12-02-head.json) and read back field by field through the generated accessors: every Earth
//      approach within 1 LD from 2026-11-25 to 2026-12-10, (99942) Apophis's 2029 Earth and Moon approaches, and two
//      unconfirmed Scout candidates; a record written without a field reads its stated default;
//   c. JS -> C++ -> Go -> JS: the JPL records and a record with every field of every reachable table populated are
//      byte-equal after every leg; the same for a populated $SBD (the appended fields included);
//   d. flatc JSON <-> binary: the keys are the IDL's names and the record survives;
//   e. $REC carries it as a wide record (EXTENDED_TYPE 326);
//   f. fbjson: the root type is SCA.
//
// Units as the IDL states them: CAD gives distances in au (IAU 2012 B2: 149,597,870.7 km), speeds in km/s, the time
// of close approach as a TDB Julian date and a TDB calendar date, and t_sigma_f as the 3-sigma uncertainty of that
// time in [d_]hh:mm ("< 00:01" below one minute). The candidates' Scout caDist is in lunar distances; this E2E converts
// it at 384,400 km per LD only to have a value to carry (the producing module states its own conversion).
import assert from 'node:assert/strict';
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
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-sca-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const camel = (s) => s.toLowerCase().replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
const LIBC_MACROS = new Set(['DOMAIN', 'TIME_UTC', 'BYTE_ORDER', 'MIN', 'MAX', 'BIG_ENDIAN', 'LITTLE_ENDIAN']);
const ORDINAL = 326;
const AU_KM = 149597870.7;
const LD_KM = 384400;
const NAIF = { Earth: 399, Moon: 301 };

try {
  // ---- a. The IDL.
  const rawIdl = fs.readFileSync(path.join(schemaRoot, 'SCA/main.fbs'), 'utf8');
  assert.match(rawIdl, /file_identifier "\$SCA";/);
  assert.match(rawIdl, /root_type SCA;/);
  const ordinals = JSON.parse(fs.readFileSync(path.join(schemaRoot, 'REC/RECORDTYPE_ORDINALS.json'), 'utf8'));
  assert.equal(ordinals.extended_ordinals.SCA, ORDINAL, 'SCA holds wide ordinal 326');
  assert.equal(ordinals.ordinals.SCA, undefined, 'SCA is not in the frozen union');
  for (const [name, n] of Object.entries(ordinals.extended_ordinals)) assert.ok(name === 'SCA' || n < ORDINAL, `${name} keeps its ordinal below SCA`);
  run('node', [path.join(root, 'scripts/checkRecordTypeOrdinals.mjs')], root);

  const model = parseIdl(schemaRoot, 'SCA');
  assert.equal(model.root, 'SCA');
  assert.equal(model.unsupported.size, 0, 'no struct or fixed array');
  const own = [...rawIdl.matchAll(/^(?:table|enum|struct|union)\s+(\w+)/gm)].map((m) => m[1]);
  assert.deepEqual(own, ['SCA']);
  for (const code of fs.readdirSync(schemaRoot)) {
    const file = path.join(schemaRoot, code, 'main.fbs');
    if (code === 'SCA' || !fs.existsSync(file)) continue;
    const text = fs.readFileSync(file, 'utf8');
    for (const m of text.matchAll(/^(?:table|enum|struct|union)\s+(\w+)/gm)) assert.ok(m[1].toLowerCase() !== 'sca', `${code} already declares ${m[1]}`);
    assert.ok(!text.includes('file_identifier "$SCA"'), `${code} already uses the $SCA identifier`);
  }
  const rootFields = model.tables.get('SCA').fields;
  for (const f of rootFields) {
    assert.ok(!LIBC_MACROS.has(f.name), `SCA.${f.name}: no libc macro`);
    if (model.enums.has(f.elem)) assert.notEqual(camel(f.name).toLowerCase(), f.elem.toLowerCase(), `SCA.${f.name} shadows its enum`);
  }
  const nested = (f) => f.vector || model.tables.has(f.elem);
  assert.deepEqual(rootFields.filter(nested).map((f) => f.name), ['PROVENANCE']);
  assert.equal(rootFields.at(-1).name, 'PROVENANCE', 'PROVENANCE is the last field');
  const sbdModel = parseIdl(schemaRoot, 'SBD');
  const sbdNames = sbdModel.tables.get('SBD').fields.map((f) => f.name);
  assert.deepEqual(sbdNames.slice(-3), ['PROVENANCE', 'ORBIT_ID', 'CONDITION_CODE'], '$SBD: the two fields appended after PROVENANCE');
  assert.equal(sbdNames.length, 33, '$SBD: 31 fields as 1.247.0 had them, then the two appended');

  // ---- b. Real JPL responses, built and read back field by field.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const [M, SBDM, REC] = await Promise.all([
    import(pathToFileURL(path.join(root, 'lib/js/SCA/main.js'))),
    import(pathToFileURL(path.join(root, 'lib/js/SBD/main.js'))),
    import(pathToFileURL(path.join(root, 'lib/js/REC/main.js'))),
  ]);
  const T = (cls, v) => Object.assign(new cls(), v);
  const fixture = (name) => JSON.parse(fs.readFileSync(path.join(here, 'fixtures', name), 'utf8'));
  const flatc = await FlatcRunner.init();
  const schemaInput = await loadSchemaInput('SCA');
  const sized = (bytes) => { const out = new Uint8Array(4 + bytes.length); new DataView(out.buffer).setUint32(0, bytes.length, true); out.set(bytes, 4); return out; };
  // flatc writes NaN as a bare nan (not JSON); it is read here as null for the key checks, and the text goes back to
  // flatc as it was written.
  const jsonText = (bytes) => flatc.generateJSON(schemaInput, { path: '/SCA.bin', data: sized(bytes) }, { strictJson: true });
  const toJson = (bytes) => JSON.parse(jsonText(bytes).replace(/:\s*-?nan\b/g, ': null'));
  const encode = (o) => { const b = new fb.Builder(1024); M.SCA.finishSCABuffer(b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
  const rootOf = (bytes) => M.SCA.getRootAsSCA(new fb.ByteBuffer(new Uint8Array(bytes)));
  const MONTHS = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
  const iso = (cd) => { const m = /^(\d{4})-(\w{3})-(\d{2}) (\d{2}:\d{2})$/.exec(cd); assert.ok(m, cd); return `${m[1]}-${String(MONTHS[m[2]]).padStart(2, '0')}-${m[3]}T${m[4]}`; };
  const sigma = (text) => {
    if (text === '< 00:01') return [60, true];
    const m = /^(?:(\d+)_)?(\d{2}):(\d{2})$/.exec(text);
    assert.ok(m, `t_sigma_f ${text}`);
    return [((Number(m[1] ?? 0) * 24 + Number(m[2])) * 60 + Number(m[3])) * 60, false];
  };
  const provenance = (url, retrieved) => T(M.PVNT, {
    SOURCE_ID: 'jpl-sbdb-cad', SOURCE_KIND: M.pvnSourceKind.Ephemeris, ORIGINATOR: 'NASA/JPL Solar System Dynamics', PROVIDER_ID: 'sds-e2e-sca',
    PRODUCER: 'sds-e2e-sca', LICENSE_CLASS: M.pvnLicenseClass.Reproducible, LICENSE_ID: 'nasa-jpl-public', LINEAGE: 'jpl-sbdb', SOURCE_URL: url,
    SOURCE_VERSION: 'cad.api 1.5', RETRIEVED_AT: retrieved,
  });
  const cadRecords = (response, url) => {
    assert.equal(response.signature.source, 'NASA/JPL SBDB Close Approach Data API');
    const col = Object.fromEntries(response.fields.map((f, i) => [f, i]));
    return response.data.map((row) => {
      const [s, bound] = sigma(row[col.t_sigma_f]);
      const des = row[col.des];
      const body = row[col.body] ?? 'Earth';
      const value = (f) => (row[col[f]] == null ? NaN : Number(row[col[f]]));
      return { row, record: T(M.SCAT, {
        DESIGNATION: des, NUMBER: /^\d+$/.test(des) ? Number(des) : 0, FULL_NAME: row[col.fullname].trim(), ORBIT_ID: row[col.orbit_id],
        BODY: body, BODY_NAIF_ID: NAIF[body], TIME_SYSTEM: 'TDB', TCA: iso(row[col.cd]), TCA_JD: Number(row[col.jd]),
        TCA_UNCERTAINTY_3SIGMA: s, TCA_UNCERTAINTY_IS_BOUND: bound,
        NOMINAL_DISTANCE: value('dist') * AU_KM, MIN_DISTANCE: value('dist_min') * AU_KM, MAX_DISTANCE: value('dist_max') * AU_KM,
        RELATIVE_VELOCITY: value('v_rel'), V_INFINITY: value('v_inf'), ABSOLUTE_MAGNITUDE: value('h'),
        DIAMETER: value('diameter'), DIAMETER_SIGMA: value('diameter_sigma'),
        PROVENANCE: provenance(url, '2026-12-02T03:06:49.000Z'),
      }) };
    });
  };
  const earth = cadRecords(fixture('jpl-cad-2026-12-02-earth-1ld.json'), 'https://ssd-api.jpl.nasa.gov/cad.api?dist-max=1LD&date-min=2026-11-25&date-max=2026-12-10&body=Earth&fullname=true&diameter=true');
  const apophis = cadRecords(fixture('jpl-cad-2026-12-02-apophis-2029.json'), 'https://ssd-api.jpl.nasa.gov/cad.api?des=99942&date-min=2029-01-01&date-max=2029-12-31&body=ALL&fullname=true&diameter=true');
  assert.deepEqual(earth.map((e) => e.row[0]), ['2026 WJ4', '2026 WZ4'], 'the two Earth approaches within 1 LD in the window');
  assert.deepEqual(apophis.map((e) => e.row[10]), ['Earth', 'Moon']);
  const scout = fixture('jpl-scout-2026-12-02-head.json');
  assert.equal(scout.signature.source, 'NASA/JPL Scout API');
  const candidates = scout.data.map((c) => ({ c, record: T(M.SCAT, {
    DESIGNATION: c.objectName, UNCONFIRMED: true, BODY: 'Earth', BODY_NAIF_ID: 399,
    MIN_DISTANCE: Number(c.caDist) * LD_KM, V_INFINITY: c.vInf == null ? NaN : Number(c.vInf), ABSOLUTE_MAGNITUDE: Number(c.H),
    OBSERVATION_COUNT: c.nObs, NEO_SCORE: Number(c.neoScore), PHA_SCORE: Number(c.phaScore), IMPACT_RATING: c.rating == null ? -1 : Number(c.rating),
    SOLUTION_EPOCH: `${c.lastRun.replace(' ', 'T')}Z`,
    PROVENANCE: T(M.PVNT, { SOURCE_ID: 'jpl-scout', ORIGINATOR: 'NASA/JPL CNEOS', LICENSE_CLASS: M.pvnLicenseClass.Reproducible, SOURCE_URL: 'https://ssd-api.jpl.nasa.gov/scout.api' }),
  }) }));
  const near = (a, b, what) => assert.ok(Number.isNaN(b) ? Number.isNaN(a) : a === b, `${what}: ${a} != ${b}`);
  const built = [];
  for (const { row, record } of [...earth, ...apophis]) {
    const bytes = encode(record);
    built.push([`${row[0]} ${record.BODY}`, bytes]);
    assert.ok(M.SCA.bufferHasIdentifier(new fb.ByteBuffer(new Uint8Array(bytes))), 'the $SCA identifier');
    const r = rootOf(bytes);
    const f = (name) => row[(apophis.some((a) => a.row === row) ? fixture('jpl-cad-2026-12-02-apophis-2029.json') : fixture('jpl-cad-2026-12-02-earth-1ld.json')).fields.indexOf(name)];
    assert.equal(r.DESIGNATION(), f('des'));
    assert.equal(r.FULL_NAME(), f('fullname').trim());
    assert.equal(r.ORBIT_ID(), f('orbit_id'));
    assert.equal(r.UNCONFIRMED(), false);
    assert.equal(r.TIME_SYSTEM(), 'TDB');
    assert.equal(r.TCA_JD(), Number(f('jd')), 'the source Julian date, exactly');
    assert.equal(r.TCA().slice(0, 16), iso(f('cd')));
    near(r.NOMINAL_DISTANCE() / AU_KM, Number(f('dist')), 'dist');
    assert.ok(r.MIN_DISTANCE() <= r.NOMINAL_DISTANCE() && r.NOMINAL_DISTANCE() <= r.MAX_DISTANCE(), 'the 3-sigma interval holds the nominal distance');
    assert.equal(r.RELATIVE_VELOCITY(), Number(f('v_rel')));
    assert.equal(r.V_INFINITY(), Number(f('v_inf')));
    assert.equal(r.ABSOLUTE_MAGNITUDE(), Number(f('h')));
    assert.equal(r.PROVENANCE().ORIGINATOR(), 'NASA/JPL Solar System Dynamics');
    assert.equal(r.PROVENANCE().LICENSE_CLASS(), M.pvnLicenseClass.Reproducible);
    assert.deepEqual([r.OBSERVATION_COUNT(), r.IMPACT_RATING(), r.SOLUTION_EPOCH()], [0, -1, null], 'candidate fields unwritten read their defaults');
    assert.ok(Number.isNaN(r.NEO_SCORE()) && Number.isNaN(r.ORBIT_ARC()), 'unwritten doubles read NaN');
  }
  {
    const wz4 = rootOf(built[1][1]);
    assert.equal(wz4.DESIGNATION(), '2026 WZ4');
    assert.deepEqual([wz4.NUMBER(), wz4.BODY(), wz4.BODY_NAIF_ID()], [0, 'Earth', 399]);
    assert.deepEqual([wz4.TCA_UNCERTAINTY_3SIGMA(), wz4.TCA_UNCERTAINTY_IS_BOUND()], [5280, false], 't_sigma_f 01:28 is 5,280 s');
    assert.ok(Number.isNaN(wz4.DIAMETER()), 'CAD gives no diameter: NaN');
    const ap = rootOf(built[2][1]);
    assert.deepEqual([ap.NUMBER(), ap.FULL_NAME(), ap.TCA_UNCERTAINTY_3SIGMA(), ap.TCA_UNCERTAINTY_IS_BOUND()], [99942, '99942 Apophis (2004 MN4)', 60, true]);
    assert.deepEqual([ap.DIAMETER(), ap.DIAMETER_SIGMA()], [0.34, 0.04]);
    assert.ok(Math.abs(ap.NOMINAL_DISTANCE() - 38011) < 1, `Apophis passes 38,011 km from the Earth's centre on 2029-04-13 (${ap.NOMINAL_DISTANCE()})`);
    const moon = rootOf(built[3][1]);
    assert.deepEqual([moon.BODY(), moon.BODY_NAIF_ID()], ['Moon', 301]);
  }
  for (const { c, record } of candidates) {
    const bytes = encode(record);
    built.push([c.objectName, bytes]);
    const r = rootOf(bytes);
    assert.deepEqual([r.DESIGNATION(), r.UNCONFIRMED(), r.TCA(), r.NUMBER()], [c.objectName, true, null, 0]);
    assert.ok(Number.isNaN(r.TCA_JD()) && Number.isNaN(r.NOMINAL_DISTANCE()) && Number.isNaN(r.MAX_DISTANCE()), 'a candidate has no time and no nominal distance');
    assert.equal(r.MIN_DISTANCE(), Number(c.caDist) * LD_KM);
    assert.deepEqual([r.OBSERVATION_COUNT(), r.NEO_SCORE(), r.PHA_SCORE(), r.IMPACT_RATING()], [c.nObs, c.neoScore, c.phaScore, c.rating]);
    if (c.vInf == null) assert.ok(Number.isNaN(r.V_INFINITY()), 'Scout gives no vInf: NaN');
  }
  // A record with nothing written reads every stated default.
  const empty = rootOf(encode(new M.SCAT()));
  assert.deepEqual([empty.NUMBER(), empty.UNCONFIRMED(), empty.BODY_NAIF_ID(), empty.TCA_UNCERTAINTY_IS_BOUND(), empty.IMPACT_RATING(), empty.OBSERVATION_COUNT()], [0, false, 0, false, -1, 0]);
  for (const n of ['TCA_JD', 'TCA_UNCERTAINTY_3SIGMA', 'NOMINAL_DISTANCE', 'MIN_DISTANCE', 'MAX_DISTANCE', 'RELATIVE_VELOCITY', 'V_INFINITY', 'ABSOLUTE_MAGNITUDE', 'DIAMETER', 'DIAMETER_SIGMA', 'ORBIT_ARC', 'NEO_SCORE', 'PHA_SCORE']) {
    assert.ok(Number.isNaN(empty[n]()), `${n} defaults to NaN`);
  }
  // $SBD: a record without the appended fields reads ORBIT_ID null and CONDITION_CODE -1; with them, their values.
  const sbdEncode = (o) => { const b = new fb.Builder(512); SBDM.SBD.finishSBDBuffer(b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
  const sbdOld = SBDM.SBD.getRootAsSBD(new fb.ByteBuffer(new Uint8Array(sbdEncode(T(SBDM.SBDT, { DESIGNATION: '2026 WZ4' })))));
  assert.deepEqual([sbdOld.ORBIT_ID(), sbdOld.CONDITION_CODE()], [null, -1]);
  const sbdNew = SBDM.SBD.getRootAsSBD(new fb.ByteBuffer(new Uint8Array(sbdEncode(T(SBDM.SBDT, { DESIGNATION: '2026 WZ4', ORBIT_ID: '2', CONDITION_CODE: 7 })))));
  assert.deepEqual([sbdNew.DESIGNATION(), sbdNew.ORBIT_ID(), sbdNew.CONDITION_CODE()], ['2026 WZ4', '2', 7]);

  // ---- c. JS -> C++ -> Go -> JS, for $SCA and $SBD.
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdssca\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
  const sizes = [];
  const wire = (code, m, Mod, messages, rootOfCode, encodeCode, populated) => {
    const dir = path.join(tmp, `wire-${code}`);
    fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const tables = closure(m, code);
    const file = (name, leg) => path.join(dir, `${name.replace(/\W/g, '_')}.${leg}.fb`);
    for (const [name, bytes] of messages) fs.writeFileSync(file(name, 'js'), bytes);
    fs.writeFileSync(path.join(dir, 'copy.cpp'), cppCopySource({ model: m, root: code, include: `${code}/main_generated.h`, populated: tables }));
    run('tar', ['-xzf', path.join(root, `dist/${code}/${code}.cpp.tar.gz`), '-C', path.join(dir, 'cpp')]);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);
    const goDir = path.join(tmp, `go${code}`);
    run('cp', ['-R', path.join(root, `lib/go/${code}`), goDir]);
    run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goCopySource({ model: m, root: code, pkg: code, populated: tables }));
    fs.mkdirSync(path.join(tmp, `run${code}`));
    fs.writeFileSync(path.join(tmp, `run${code}/main.go`), `package main\nimport (\n "os"\n p "sdssca/go${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
    run('go', ['run', '-mod=mod', `./run${code}`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);
    for (const [name, bytes] of messages) {
      const first = rootOfCode(bytes).unpack();
      if (name === 'populated') assert.deepStrictEqual(first, populated, `${code}: JS changed a populated field`);
      for (const leg of ['cpp', 'go']) {
        const back = rootOfCode(fs.readFileSync(file(name, leg))).unpack();
        assert.deepStrictEqual(back, first, `${code} ${name}: the ${leg} leg changed a field`);
        assert.equal(Buffer.compare(encodeCode(back), encodeCode(first)), 0, `${code} ${name}: the ${leg} leg re-encodes to the JS bytes`);
      }
      sizes.push(`${code} ${name} ${bytes.length} B`);
    }
  };
  {
    const visited = new Set();
    const populated = populate(model, M, 'SCA', visited);
    assert.deepEqual([...visited].sort(), closure(model, 'SCA').sort(), 'every reachable table populated');
    wire('SCA', model, M, [['populated', encode(populated)], ...built], rootOf, encode, populated);
  }
  {
    const visited = new Set();
    const populated = populate(sbdModel, SBDM, 'SBD', visited);
    assert.ok(populated.ORBIT_ID && populated.CONDITION_CODE !== undefined, 'the populated $SBD carries the appended fields');
    const sbdRoot = (bytes) => SBDM.SBD.getRootAsSBD(new fb.ByteBuffer(new Uint8Array(bytes)));
    wire('SBD', sbdModel, SBDM, [['populated', sbdEncode(populated)]], sbdRoot, sbdEncode, populated);
  }

  // ---- d. flatc JSON <-> binary, with the IDL's names.
  const names = new Set(rootFields.map((f) => f.name));
  for (const [label, bytes] of [built[2], built.at(-1)]) {
    const json = toJson(bytes);
    for (const key of Object.keys(json)) assert.ok(names.has(key), `${label}: JSON key ${key} is an SCA field as the IDL writes it`);
    assert.ok(/:\s*nan\b/.test(jsonText(bytes)), `${label}: flatc writes an unset NaN field as nan`);
    const fromJson = flatc.generateBinary(schemaInput, jsonText(bytes)).subarray(4);
    assert.ok(M.SCA.bufferHasIdentifier(new fb.ByteBuffer(fromJson)), 'the binary made from JSON has the $SCA identifier');
    const viaJson = rootOf(fromJson).unpack();
    const direct = rootOf(bytes).unpack();
    // flatc writes a double in JSON to 12 significant digits, and NaN as nan, which reads back NaN.
    for (const [k, v] of Object.entries(direct)) {
      if (typeof v === 'number' && !Number.isInteger(v) && Number.isFinite(v)) {
        assert.ok(Math.abs(viaJson[k] / v - 1) < 1e-11, `${label}: ${k} survives JSON to 12 digits`);
        viaJson[k] = v;
      }
    }
    assert.deepStrictEqual(viaJson, direct, `${label}: JSON <-> binary keeps every field`);
  }
  assert.equal(toJson(built[2][1]).DESIGNATION, '99942');

  // ---- e. $REC carries it as a wide record.
  const recBuilder = new fb.Builder(4096);
  REC.REC.finishRECBuffer(recBuilder, T(REC.RECT, {
    version: 'sca-e2e',
    RECORDS: [T(REC.RecordT, { value_type: REC.RecordType.NONE, standard: 'SCA', EXTENDED_TYPE: REC.RecordTypeExtended.SCA, EXTENDED_VALUE: [...built[2][1]] })],
  }).pack(recBuilder));
  const rec = REC.REC.getRootAsREC(new fb.ByteBuffer(recBuilder.asUint8Array())).unpack();
  assert.deepEqual([rec.RECORDS.length, rec.RECORDS[0].value_type, rec.RECORDS[0].standard, rec.RECORDS[0].EXTENDED_TYPE], [1, REC.RecordType.NONE, 'SCA', ORDINAL]);
  assert.equal(Buffer.compare(Buffer.from(rec.RECORDS[0].EXTENDED_VALUE), built[2][1]), 0, 'the record inside $REC, byte for byte');

  // ---- f. fbjson.
  const fbjson = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/SCA/main.fb.schema.json'), 'utf8'));
  assert.equal(fbjson['x-flatbuffer-root-type'], 'SCA');
  const fbjsonText = JSON.stringify(fbjson);
  for (const key of ['TCA_UNCERTAINTY_3SIGMA', 'NOMINAL_DISTANCE', 'UNCONFIRMED', 'PROVENANCE']) assert.ok(fbjsonText.includes(`"${key}"`), `fbjson defines ${key}`);
  const sbdFbjson = JSON.stringify(JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/SBD/main.fb.schema.json'), 'utf8')));
  for (const key of ['ORBIT_ID', 'CONDITION_CODE']) assert.ok(sbdFbjson.includes(`"${key}"`), `SBD fbjson defines ${key}`);

  console.log(`PASS: $SCA (wide ordinal ${ORDINAL}) and $SBD ORBIT_ID / CONDITION_CODE: IDL rules; real JPL CAD approaches (2 Earth within 1 LD, 2026-11-25 to 2026-12-10; Apophis 2029 Earth and Moon) and 2 Scout candidates built and read back field by field; defaults; JS -> C++ -> Go -> JS byte-equal (${sizes.join(', ')}); flatc JSON <-> binary with IDL names; $REC wide dispatch; fbjson.`);
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
