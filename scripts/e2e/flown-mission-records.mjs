#!/usr/bin/env node
// One E2E for the records a recreated flight is made of (stack #2052 $MLS, #2053 $PPE NAIF ids, #2054 $SCN references
// and branches, #2055 $VAM PARTS; owner 2026-12-11: flight recreation uses only SDN modules, SDS records and SDN
// addresses):
//   a. the IDL against v1.333.0: $MLS is new, a wide record type (RecordTypeExtended, never the frozen union), with
//      MLS, MLSMilestone and mlsMilestoneKind as stated here; PPE appends OBJECT_NAIF_ID and CENTER_NAIF_ID last;
//      SCNReference appends TRAJECTORY_CID .. BRANCH_EPOCH last; VAM appends PARTS last, with VAMPart and
//      visualAssetPartKind new; every other type the four records reach is unchanged; the wire guards pass;
//   b. existing buffers still decode: a fully populated $PPE, $SCN reference and $VAM written by the v1.333.0 JS read
//      back under the new JS with every released field intact and the appended fields at their defaults, and fully
//      populated new records read back under the v1.333.0 JS with every released field intact;
//   c. JS -> C++ -> Go -> JS: Artemis II as JPL Horizons publishes it, as an $MLS of its milestones, a $PPE naming the
//      craft and the Earth by NAIF id, a $VAM of the vehicle's parts, and one $SCN holding the recorded flight and a
//      what-if branch that leaves it at TLI, plus a fully populated record of each: unchanged by every leg and
//      re-encoded to the JS bytes; the scenario read back from the Go leg reloads the trajectory, milestones, model,
//      maneuver plan and propagator configuration from its CIDv1s; copies that drop a new slot are caught in C++ and Go;
//      the defaults and required fields hold;
//   d. flatc JSON <-> binary: every JSON key is the IDL's field name, enums travel by name;
//   e. $REC carries the $MLS through EXTENDED_TYPE.
// Stated values: JPL Horizons object -1024 (Artemis II, 2026-069A): the launch, the mission timeline with its mission
// elapsed times, and the trajectory span, retrieved 2026-12-11 from
// https://ssd.jpl.nasa.gov/api/horizons.api?format=text&COMMAND='-1024'&OBJ_DATA='YES'&MAKE_EPHEM='NO'
// at the precision published there (UTC; seconds or minutes). A milestone Horizons does not list is not written.
// Record ids, entity keys, site ids and glTF node names are this test's own.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import * as fb from 'flatbuffers';
import { FlatcRunner } from 'flatc-wasm';
import { allArms, closure, cppCopySource, goCopySource, kindOf, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-flown-mission-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const BASELINE = 'v1.333.0';
const HORIZONS = "https://ssd.jpl.nasa.gov/api/horizons.api?format=text&COMMAND='-1024'&OBJ_DATA='YES'&MAKE_EPHEM='NO'";
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}${f.required ? ' (required)' : ''}`;

const NEW = {
  TMLS: ['ID:string= (required)', 'NAME:string=', 'MISSION_ID:string=', 'T0_EPOCH:string=', 'REFERENCE_ID:string=', 'PPE_CID:string=',
    'PROVENANCE:PVN=', 'MILESTONES:[MLSMilestone]='],
  TMLSMilestone: ['ID:string= (required)', 'NAME:string=', 'KIND:mlsMilestoneKind=UNSPECIFIED', 'EPOCH:string=', 'END_EPOCH:string=',
    'ELAPSED_S:double=nan', 'BODY_NAIF_ID:int=', 'SITE_ID:string=', 'PARENT_ID:string=', 'RECORD_CID:string=', 'DESCRIPTION:string='],
  EmlsMilestoneKind: ['byte', 'UNSPECIFIED=0', 'LIFTOFF=1', 'STAGING=2', 'ORBIT_INSERTION=3', 'TLI=4', 'FLYBY=5', 'ENTRY_INTERFACE=6',
    'LANDING=7', 'SPLASHDOWN=8', 'OTHER=9'],
  TVAMPart: ['ID:string= (required)', 'NAME:string=', 'KIND:visualAssetPartKind=UNSPECIFIED', 'PARENT_PART_ID:string=', 'GLTF_NODE_NAME:string=',
    'STAGE_NUMBER:int=-1', 'CAT_OBJECT_ID:string=', 'ENTITY_ID:string=', 'SEPARATION_MILESTONE_ID:string='],
  EvisualAssetPartKind: ['byte', 'UNSPECIFIED=0', 'STAGE=1', 'BOOSTER=2', 'FAIRING=3', 'CAPSULE=4', 'OTHER=5'],
};
const APPENDS = {
  TPPE: ['OBJECT_NAIF_ID:int=', 'CENTER_NAIF_ID:int='],
  TSCNReference: ['TRAJECTORY_CID:string=', 'MODEL_CID:string=', 'MILESTONES_CID:string=', 'MANEUVER_PLAN_CID:string=',
    'PROPAGATOR_CONFIG_CID:string=', 'PARENT_REFERENCE_ID:string=', 'BRANCH_EPOCH:string='],
  TVAM: ['PARTS:[VAMPart]='],
};
// Where each appended table sits in its record, and how the record wraps it.
const HOST = { PPE: 'PPE', SCN: 'SCNReference', VAM: 'VAM' };

const T = (cls, v) => Object.assign(new cls(), v);
const imp = (code, base = root) => import(pathToFileURL(path.join(base, 'lib/js', code, 'main.js')));
const encodeWith = (Mod, code, o) => { const b = new fb.Builder(1024); Mod[code][`finish${code}Buffer`](b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
const readWith = (Mod, code, bytes) => Mod[code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(bytes))).unpack();
const is = (Mod, code, bytes) => Mod[code].bufferHasIdentifier(new fb.ByteBuffer(new Uint8Array(bytes)));
// Plain objects: unpack() returns class instances, which deepStrictEqual compares by prototype.
const plain = (v) => (Array.isArray(v) ? v.map(plain) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, plain(x)])) : v);
// The fields a model knows of a plain value, nested tables included (a union's arm is a released, unchanged type).
const restrict = (model, table, v) => {
  if (v === null) return null;
  const out = {};
  for (const f of model.tables.get(table).fields) {
    const kind = kindOf(model, f.elem);
    if (kind === 'union') { out[`${f.name}_type`] = v[`${f.name}_type`]; out[f.name] = v[f.name]; continue; }
    const x = v[f.name];
    out[f.name] = kind === 'table' && x !== null ? (f.vector ? x.map((e) => restrict(model, f.elem, e)) : restrict(model, f.elem, x)) : x;
  }
  return out;
};
// $SCN references hold a recursive geometry: the reference's own scalar, string and enum fields are what is populated.
const scalarsOnly = (model, table) => {
  const t = model.tables.get(table);
  const tables = new Map(model.tables);
  tables.set(table, { ...t, fields: t.fields.filter((f) => !['table', 'union'].includes(kindOf(model, f.elem))) });
  return { ...model, tables };
};
// CIDv1, raw codec, sha2-256, base32 lower: the SDN address of exact bytes.
const B32 = 'abcdefghijklmnopqrstuvwxyz234567';
const cid = (bytes) => {
  const raw = Buffer.concat([Buffer.from([0x01, 0x55, 0x12, 0x20]), createHash('sha256').update(bytes).digest()]);
  let out = 'b';
  let bits = 0;
  let value = 0;
  for (const byte of raw) {
    value = ((value & ((1 << bits) - 1)) << 8) | byte;
    bits += 8;
    while (bits >= 5) { out += B32[(value >>> (bits - 5)) & 31]; bits -= 5; }
  }
  return bits > 0 ? out + B32[(value << (5 - bits)) & 31] : out;
};

try {
  assert.equal(cid(Buffer.alloc(0)), 'bafkreihdwdcefgh4dqkjv67uzcmw7ojee6xedzdetojuzjevtenxquvyku', 'the CIDv1 of no bytes');

  // ---- a. The IDL, against the last release.
  const before = path.join(tmp, 'before');
  fs.mkdirSync(before);
  try { run('git', ['-C', root, 'rev-parse', '--verify', `${BASELINE}^{commit}`]); } catch { run('git', ['-C', root, 'fetch', '--no-tags', 'origin', 'tag', BASELINE]); }
  run('sh', ['-c', `git -C "${root}" archive ${BASELINE} schema lib/js/package.json lib/js/PPE lib/js/SCN lib/js/VAM | tar -x -C "${before}"`]);
  for (const guard of ['checkReservedEnumNames.mjs', 'checkRecordTypeOrdinals.mjs', 'checkSchemaCasing.js']) run(process.execPath, [path.join(root, 'scripts', guard)], root);
  const models = Object.fromEntries(['MLS', 'PPE', 'SCN', 'VAM'].map((code) => [code, parseIdl(schemaRoot, code)]));
  const kinds = (list) => {
    const out = new Map();
    for (const model of list) {
      for (const [n, x] of model.tables) out.set(`T${n}`, x.fields.map(fieldSig));
      for (const [n, e] of model.enums) out.set(`E${n}`, [e.base, ...e.members.map((m) => `${m.name}=${m.value}`)]);
    }
    return out;
  };
  const now = kinds(Object.values(models));
  const was = kinds(['PVN', 'PPE', 'SCN', 'VAM'].map((code) => parseIdl(path.join(before, 'schema'), code)));
  assert.ok(!fs.existsSync(path.join(before, 'schema/MLS')), `${BASELINE} has no $MLS`);
  for (const [key, signature] of Object.entries(NEW)) {
    assert.ok(!was.has(key), `${key} is new`);
    assert.deepEqual(now.get(key), signature, `${key}: as stated, in order`);
  }
  let unchanged = 0;
  for (const [key, signature] of was) {
    assert.ok(now.has(key), `${key} is kept`);
    if (APPENDS[key]) {
      assert.deepEqual(now.get(key).slice(0, signature.length), signature, `${key}: the released fields are untouched`);
      assert.deepEqual(now.get(key).slice(signature.length), APPENDS[key], `${key}: the addition, last`);
    } else {
      assert.deepEqual(now.get(key), signature, `${key} is unchanged`);
      unchanged += 1;
    }
  }
  assert.deepEqual([...now.keys()].filter((k) => !was.has(k)).sort(), Object.keys(NEW).sort(), 'only the stated types are new');
  const contract = JSON.parse(fs.readFileSync(path.join(schemaRoot, 'REC/RECORDTYPE_ORDINALS.json'), 'utf8'));
  const released = JSON.parse(fs.readFileSync(path.join(before, 'schema/REC/RECORDTYPE_ORDINALS.json'), 'utf8'));
  const wide = contract.extended_ordinals.MLS;
  assert.equal(wide, Math.max(...Object.values(released.extended_ordinals)) + 1, '$MLS takes the next wide ordinal');
  assert.deepEqual(contract.ordinals, released.ordinals, 'the frozen union is untouched');
  assert.deepEqual(Object.keys(contract.extended_ordinals).filter((k) => !(k in released.extended_ordinals)), ['MLS'], 'only $MLS is appended');
  assert.match(fs.readFileSync(path.join(schemaRoot, 'MLS/main.fbs'), 'utf8'), /^root_type MLS;\s*file_identifier "\$MLS";/m);

  // ---- b. Existing buffers still decode, and new ones decode under the released JS.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const M = Object.fromEntries(await Promise.all(['MLS', 'PPE', 'SCN', 'VAM', 'MPL', 'PCF', 'REC'].map(async (code) => [code, await imp(code)])));
  const compat = [];
  for (const code of ['PPE', 'SCN', 'VAM']) {
    const O = await imp(code, before);
    const oldModel = parseIdl(path.join(before, 'schema'), code);
    const host = HOST[code];
    const fill = (model, Mod) => {
      const prune = code === 'SCN' ? scalarsOnly(model, host) : model;
      const v = populate(prune, Mod, host, new Set());
      return code === 'SCN' ? T(Mod.SCNT, { SCENARIO_ID: 'compat', REFERENCES: [v] }) : v;
    };
    const oldBytes = encodeWith(O, code, fill(oldModel, O));
    const viaOld = plain(readWith(O, code, oldBytes));
    const viaNew = plain(readWith(M[code], code, oldBytes));
    assert.deepStrictEqual(restrict(oldModel, code, viaNew), viaOld, `${code}: a ${BASELINE} buffer reads the same under the new JS`);
    const appended = APPENDS[`T${host}`].map((s) => s.split(':')[0]);
    const blank = plain(new M[code][`${host}T`]());
    const hostOf = (v) => (code === 'SCN' ? v.REFERENCES[0] : v);
    for (const name of appended) assert.deepStrictEqual(hostOf(viaNew)[name], blank[name], `${code}: ${name} reads its default from a ${BASELINE} buffer`);
    const newBytes = encodeWith(M[code], code, fill(models[code], M[code]));
    for (const name of appended) assert.notDeepStrictEqual(hostOf(plain(readWith(M[code], code, newBytes)))[name], blank[name], `${code}: ${name} is populated`);
    assert.deepStrictEqual(plain(readWith(O, code, newBytes)), restrict(oldModel, code, plain(readWith(M[code], code, newBytes))),
      `${code}: a new buffer reads its released fields under the ${BASELINE} JS`);
    compat.push(`${code} ${oldBytes.length}/${newBytes.length} B`);
  }

  // ---- c. JS -> C++ -> Go -> JS, stated and populated, and the scenario's reload.
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsflown\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
  const summary = [];
  const wire = (code, copyTables, messages, { cppDrop = null, goDrop = null } = {}) => {
    const model = models[code];
    const tag = cppDrop ? 'controlcpp' : goDrop ? 'controlgo' : 'wire';
    const dir = path.join(tmp, `${tag}-${code}`);
    fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encodeWith(M[code], code, o));
    let cppSource = '#include <cmath>\n#include <ctime>\n#undef DOMAIN\n#undef TIME_UTC\n#undef BYTE_ORDER\n'
      + cppCopySource({ model, root: code, include: `${code}/main_generated.h`, populated: copyTables });
    let goSource = goCopySource({ model, root: code, pkg: code, populated: copyTables });
    if (cppDrop) { assert.ok(cppSource.includes(cppDrop), `the C++ control applies: ${cppDrop}`); cppSource = cppSource.replace(cppDrop, ''); }
    if (goDrop) { assert.ok(goSource.includes(goDrop), `the Go control applies: ${goDrop}`); goSource = goSource.replace(goDrop, ''); }
    run('tar', ['-xzf', path.join(root, `dist/${code}/${code}.cpp.tar.gz`), '-C', path.join(dir, 'cpp')]);
    fs.writeFileSync(path.join(dir, 'copy.cpp'), cppSource);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);
    const goDir = path.join(tmp, `${tag}${code}`);
    run('cp', ['-R', path.join(root, 'lib/go', code), goDir]);
    run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goSource);
    fs.mkdirSync(path.join(tmp, `run${tag}${code}`));
    fs.writeFileSync(path.join(tmp, `run${tag}${code}/main.go`), `package main\nimport (\n "os"\n p "sdsflown/${tag}${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
    run('go', ['run', '-mod=mod', `./run${tag}${code}`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);
    const back = {};
    for (const [name, o] of messages) {
      const js = fs.readFileSync(file(name, 'js'));
      const first = readWith(M[code], code, js);
      back[name] = { js, cpp: readWith(M[code], code, fs.readFileSync(file(name, 'cpp'))), go: readWith(M[code], code, fs.readFileSync(file(name, 'go'))) };
      if (tag !== 'wire') continue;
      assert.deepStrictEqual(first, o, `${code} ${name}: JS changed a field`);
      for (const leg of ['cpp', 'go']) {
        assert.deepStrictEqual(back[name][leg], first, `${code} ${name}: ${leg} changed a field`);
        assert.equal(Buffer.compare(encodeWith(M[code], code, back[name][leg]), js), 0, `${code} ${name}: the ${leg} leg re-encodes to the JS bytes`);
      }
      summary.push(`${code} ${name} ${js.length} B`);
    }
    return back;
  };
  const filled = (code) => {
    const visited = new Set();
    const v = populate(models[code], M[code], code, visited);
    assert.deepEqual([...visited].sort(), [...new Set(closure(models[code], code))].sort(), `${code}: every reachable table populated`);
    return v;
  };

  // Artemis II, as JPL Horizons publishes it.
  const ppe = T(M.PPE.PPET, {
    OBJECT: T(M.PPE.CATT, { OBJECT_NAME: 'Artemis II', OBJECT_ID: '2026-069A' }),
    CENTER_NAME: 'EARTH',
    TIME_SYSTEM: M.PPE.timingStandard.TDB,
    START_TIME: '2026-04-02T01:59:00',
    STOP_TIME: '2026-04-10T23:51:00',
    EPHEMERIS_SOURCE: 'NASA/JSC navigation (concatenated), JPL Horizons -1024',
    OBJECT_NAIF_ID: -1024,
    CENTER_NAIF_ID: 399,
  });
  const ppeBytes = encodeWith(M.PPE, 'PPE', ppe);
  const K = M.MLS.mlsMilestoneKind;
  const milestone = (ID, KIND, NAME, EPOCH, ELAPSED_S, more = {}) => T(M.MLS.MLSMilestoneT, { ID, KIND, NAME, EPOCH, ELAPSED_S, ...more });
  const mls = T(M.MLS.MLST, {
    ID: 'mls-artemis-ii',
    NAME: 'Artemis II',
    MISSION_ID: 'artemis-ii',
    T0_EPOCH: '2026-04-01T22:35:12Z',
    REFERENCE_ID: 'artemis-ii',
    PPE_CID: cid(ppeBytes),
    PROVENANCE: T(M.MLS.PVNT, { ORIGINATOR: 'NASA/JPL Horizons', SOURCE_URL: HORIZONS, RETRIEVED_AT: '2026-12-11T00:00:00.000Z' }),
    MILESTONES: [
      milestone('liftoff', K.LIFTOFF, 'Launch April 1, 22:35:12 UTC', '2026-04-01T22:35:12Z', 0, { BODY_NAIF_ID: 399, SITE_ID: 'KSC-LC-39B' }),
      milestone('perigee-raise', K.OTHER, 'Perigee raise maneuver (2223 x 185 km)', '2026-04-01T23:25:02Z', 2990),
      milestone('apogee-raise', K.OTHER, 'Apogee raise maneuver  (70377 km)', '2026-04-02T00:23:09Z', 6477),
      milestone('icps-separation', K.STAGING, 'Orion/ICPS separation', '2026-04-02T01:59:30Z', 12258),
      milestone('tli', K.TLI, 'Start Translunar Injection burn (5m 55s)', '2026-04-02T23:49:00Z', 90840,
        { END_EPOCH: '2026-04-02T23:54:00Z', DESCRIPTION: 'End TLI (delta-v= 388 m/s)' }),
      milestone('lunar-flyby', K.FLYBY, 'Closest approach to Moon center (8282 km)', '2026-04-06T23:01:00Z', 433560, { BODY_NAIF_ID: 301 }),
      milestone('cm-sm-separation', K.STAGING, 'Orion 2 crew and service module separation', '2026-04-10T23:33:00Z', 781080),
      milestone('entry-interface', K.ENTRY_INTERFACE, 'Entry interface (122 km above Earth)', '2026-04-10T23:53:00Z', 782280, { BODY_NAIF_ID: 399 }),
      milestone('splashdown', K.SPLASHDOWN, 'Splashdown, Pacific Ocean, off Baja Cali.', '2026-04-11T00:07:00Z', 783120,
        { BODY_NAIF_ID: 399, SITE_ID: 'PACIFIC-OFF-BAJA-CALIFORNIA' }),
    ],
  });
  const mlsBytes = encodeWith(M.MLS, 'MLS', mls);
  const P = M.VAM.visualAssetPartKind;
  const part = (ID, KIND, NAME, PARENT_PART_ID, GLTF_NODE_NAME, more = {}) =>
    T(M.VAM.VAMPartT, { ID, KIND, NAME, PARENT_PART_ID, GLTF_NODE_NAME, ENTITY_ID: `nasa/artemis-ii/${ID}`, ...more });
  const vam = T(M.VAM.VAMT, {
    ID: 'vam-artemis-ii',
    ENTITY_ID: 'nasa/artemis-ii',
    ENTITY_KIND: 'launch-vehicle',
    PARTS: [
      part('crew-module', P.CAPSULE, 'Orion crew module', null, 'OrionCrewModule', { CAT_OBJECT_ID: '2026-069A' }),
      part('launch-abort-system', P.OTHER, 'Launch abort system', 'crew-module', 'LaunchAbortSystem'),
      part('service-module', P.OTHER, 'European Service Module', 'crew-module', 'EuropeanServiceModule', { SEPARATION_MILESTONE_ID: 'cm-sm-separation' }),
      ...[1, 2, 3].map((n) => part(`fairing-${n}`, P.FAIRING, `Service module fairing panel ${n}`, 'service-module', `Fairing${n}`)),
      part('icps', P.STAGE, 'Interim Cryogenic Propulsion Stage', 'service-module', 'ICPS', { STAGE_NUMBER: 2, SEPARATION_MILESTONE_ID: 'icps-separation' }),
      part('core-stage', P.STAGE, 'Core stage', 'icps', 'CoreStage', { STAGE_NUMBER: 1 }),
      ...['left', 'right'].map((side) => part(`booster-${side}`, P.BOOSTER, `Solid rocket booster, ${side}`, 'core-stage', `Booster_${side}`, { STAGE_NUMBER: 0 })),
    ],
  });
  const vamBytes = encodeWith(M.VAM, 'VAM', vam);
  const mplBytes = encodeWith(M.MPL, 'MPL', T(M.MPL.MPLT, { ID: 'mpl-artemis-ii-what-if-tli', PLANNER: 'analysis/maneuver' }));
  const pcfBytes = encodeWith(M.PCF, 'PCF', T(M.PCF.PCFT, { CONFIGURATION_ID: 'pcf-artemis-ii-what-if', PROFILE: 'FFM-1' }));
  const content = new Map([ppeBytes, mlsBytes, vamBytes, mplBytes, pcfBytes].map((bytes) => [cid(bytes), bytes]));
  const R = M.SCN.scenarioReferenceKind;
  const scn = T(M.SCN.SCNT, {
    SCENARIO_ID: 'artemis-ii-what-if-tli',
    EPOCH: '2026-04-02T23:49:00Z',
    START_EPOCH: '2026-04-01T22:35:12Z',
    STOP_EPOCH: '2026-04-11T00:07:00Z',
    FOCUSED_REFERENCE_ID: 'artemis-ii-what-if',
    REFERENCES: [
      T(M.SCN.SCNReferenceT, {
        REFERENCE_ID: 'artemis-ii', NAME: 'Artemis II', REFERENCE_KIND: R.SATELLITE, OBJECT_ID: '2026-069A',
        TRAJECTORY_CID: cid(ppeBytes), MODEL_CID: cid(vamBytes), MILESTONES_CID: cid(mlsBytes),
      }),
      T(M.SCN.SCNReferenceT, {
        REFERENCE_ID: 'artemis-ii-what-if', NAME: 'Artemis II, TLI what-if', REFERENCE_KIND: R.SATELLITE,
        MODEL_CID: cid(vamBytes), MANEUVER_PLAN_CID: cid(mplBytes), PROPAGATOR_CONFIG_CID: cid(pcfBytes),
        PARENT_REFERENCE_ID: 'artemis-ii', BRANCH_EPOCH: '2026-04-02T23:49:00Z',
      }),
    ],
  });
  const scnPopulated = T(M.SCN.SCNT, { SCENARIO_ID: 'populated', REFERENCES: [populate(scalarsOnly(models.SCN, 'SCNReference'), M.SCN, 'SCNReference', new Set())] });

  const legs = {
    MLS: wire('MLS', closure(models.MLS, 'MLS', { arms: allArms }), [['artemis-ii', mls], ['populated', filled('MLS')]]),
    PPE: wire('PPE', closure(models.PPE, 'PPE', { arms: allArms }), [['artemis-ii', ppe], ['populated', filled('PPE')]]),
    VAM: wire('VAM', closure(models.VAM, 'VAM', { arms: allArms }), [['artemis-ii', vam], ['populated', filled('VAM')]]),
    SCN: wire('SCN', ['SCN', 'SCNReference'], [['artemis-ii', scn], ['populated', scnPopulated]]),
  };
  for (const [code, bytes] of [['MLS', mlsBytes], ['PPE', ppeBytes], ['VAM', vamBytes]]) {
    assert.equal(Buffer.compare(legs[code]['artemis-ii'].js, bytes), 0, `${code}: the bytes the scenario names are the bytes on the wire`);
  }

  // The scenario as the Go leg wrote it reloads the flight and its branch from SDN addresses alone.
  const load = (address, code) => {
    const bytes = content.get(address);
    assert.ok(bytes, `${address} resolves`);
    assert.equal(cid(bytes), address, `${address} names its bytes`);
    assert.ok(is(M[code], code, bytes), `${address} is a $${code}`);
    return readWith(M[code], code, bytes);
  };
  const [flight, branch] = legs.SCN['artemis-ii'].go.REFERENCES;
  const trajectory = load(flight.TRAJECTORY_CID, 'PPE');
  assert.deepEqual([trajectory.OBJECT_NAIF_ID, trajectory.CENTER_NAIF_ID, trajectory.OBJECT.OBJECT_ID], [-1024, 399, flight.OBJECT_ID], 'the trajectory names the craft and the Earth');
  const timeline = load(flight.MILESTONES_CID, 'MLS');
  assert.equal(timeline.PPE_CID, flight.TRAJECTORY_CID, 'the milestones sit on the flight\'s trajectory');
  assert.equal(timeline.REFERENCE_ID, flight.REFERENCE_ID, 'the milestones name the flight they time');
  const milestoneIds = new Set(timeline.MILESTONES.map((m) => m.ID));
  const model = load(flight.MODEL_CID, 'VAM');
  const partIds = new Set(model.PARTS.map((p) => p.ID));
  const roots = model.PARTS.filter((p) => !p.PARENT_PART_ID);
  assert.deepEqual(roots.map((p) => [p.ID, p.KIND]), [['crew-module', P.CAPSULE]], 'one root, the capsule');
  for (const p of model.PARTS) {
    if (p.PARENT_PART_ID) assert.ok(partIds.has(p.PARENT_PART_ID), `${p.ID} hangs from a part of the model`);
    if (p.SEPARATION_MILESTONE_ID) assert.ok(milestoneIds.has(p.SEPARATION_MILESTONE_ID), `${p.ID} leaves at a milestone of the flight`);
  }
  assert.equal(branch.PARENT_REFERENCE_ID, flight.REFERENCE_ID, 'the branch names the recorded flight');
  assert.equal(branch.BRANCH_EPOCH, timeline.MILESTONES.find((m) => m.KIND === K.TLI).EPOCH, 'the branch leaves the flight at TLI');
  assert.equal(load(branch.MANEUVER_PLAN_CID, 'MPL').PLANNER, 'analysis/maneuver');
  assert.equal(load(branch.PROPAGATOR_CONFIG_CID, 'PCF').PROFILE, 'FFM-1');
  assert.equal(load(branch.MODEL_CID, 'VAM').ID, model.ID);
  assert.equal(branch.TRAJECTORY_CID, null, 'the branch is propagated, not recorded');

  // Controls: a copy that drops a new slot reads its default, and the comparison sees it.
  const cppControl = wire('PPE', closure(models.PPE, 'PPE', { arms: allArms }), [['artemis-ii', ppe]], { cppDrop: 'x.add_OBJECT_NAIF_ID(s->OBJECT_NAIF_ID());' });
  assert.equal(cppControl['artemis-ii'].cpp.OBJECT_NAIF_ID, 0, 'a C++ copy without OBJECT_NAIF_ID reads 0');
  assert.notDeepStrictEqual(cppControl['artemis-ii'].cpp, readWith(M.PPE, 'PPE', ppeBytes), 'and the comparison catches it');
  const goControl = wire('SCN', ['SCN', 'SCNReference'], [['artemis-ii', scn]], { goDrop: 'SCNReferenceAddPARENT_REFERENCE_ID(b, v_PARENT_REFERENCE_ID)' });
  assert.equal(goControl['artemis-ii'].go.REFERENCES[1].PARENT_REFERENCE_ID, null, 'a Go copy without PARENT_REFERENCE_ID reads null');
  assert.notDeepStrictEqual(goControl['artemis-ii'].go, readWith(M.SCN, 'SCN', legs.SCN['artemis-ii'].js), 'and the comparison catches it');

  // Defaults of an unstated milestone and part, and the required ids.
  const bare = M.MLS.MLS.getRootAsMLS(new fb.ByteBuffer(new Uint8Array(encodeWith(M.MLS, 'MLS', T(M.MLS.MLST, { ID: 'm', MILESTONES: [T(M.MLS.MLSMilestoneT, { ID: 'x' })] })))));
  const m0 = bare.MILESTONES(0);
  assert.deepEqual([m0.KIND(), Number.isNaN(m0.ELAPSED_S()), m0.BODY_NAIF_ID(), m0.END_EPOCH()], [K.UNSPECIFIED, true, 0, null], 'an unstated milestone: UNSPECIFIED, NaN, 0, null');
  const p0 = M.VAM.VAM.getRootAsVAM(new fb.ByteBuffer(new Uint8Array(encodeWith(M.VAM, 'VAM', T(M.VAM.VAMT, { ID: 'v', ENTITY_ID: 'e', PARTS: [T(M.VAM.VAMPartT, { ID: 'p' })] }))))).PARTS(0);
  assert.deepEqual([p0.KIND(), p0.STAGE_NUMBER(), p0.SEPARATION_MILESTONE_ID()], [P.UNSPECIFIED, -1, null], 'an unstated part: UNSPECIFIED, no stage, never leaves');
  const ppe0 = M.PPE.PPE.getRootAsPPE(new fb.ByteBuffer(new Uint8Array(encodeWith(M.PPE, 'PPE', T(M.PPE.PPET, { CENTER_NAME: 'EARTH' })))));
  assert.deepEqual([ppe0.OBJECT_NAIF_ID(), ppe0.CENTER_NAIF_ID()], [0, 0], 'NAIF ids default to 0, as in $OEM');
  assert.throws(() => encodeWith(M.MLS, 'MLS', T(M.MLS.MLST, { NAME: 'no id' })), /must be set/, 'MLS.ID is required');
  assert.throws(() => encodeWith(M.MLS, 'MLS', T(M.MLS.MLST, { ID: 'm', MILESTONES: [T(M.MLS.MLSMilestoneT, { NAME: 'no id' })] })), /must be set/, 'MLSMilestone.ID is required');
  assert.throws(() => encodeWith(M.VAM, 'VAM', T(M.VAM.VAMT, { ID: 'v', ENTITY_ID: 'e', PARTS: [T(M.VAM.VAMPartT, { NAME: 'no id' })] })), /must be set/, 'VAMPart.ID is required');

  // ---- d. flatc JSON <-> binary.
  const flatc = await FlatcRunner.init();
  const schemaFiles = (code) => {
    const files = {};
    const visit = (rel) => {
      if (files[rel]) return;
      files[rel] = fs.readFileSync(path.join(root, rel), 'utf8');
      for (const m of files[rel].matchAll(/^\s*include\s+"([^"]+)"\s*;/gm)) visit(path.posix.normalize(path.posix.join(path.posix.dirname(rel), m[1])));
    };
    visit(`/schema/${code}/main.fbs`);
    return files;
  };
  const keysAreIdl = (model, table, obj, at) => {
    const fields = new Map(model.tables.get(table).fields.map((f) => [f.name, f]));
    for (const [k, v] of Object.entries(obj)) {
      const f = fields.get(k);
      assert.ok(f || (k.endsWith('_type') && fields.has(k.slice(0, -5))), `${at}.${k} is a field of ${table}, in its IDL spelling`);
      if (f && kindOf(model, f.elem) === 'table') (f.vector ? v : [v]).forEach((e, i) => keysAreIdl(model, f.elem, e, `${at}.${k}[${i}]`));
    }
  };
  const json = {};
  for (const code of ['MLS', 'PPE', 'SCN', 'VAM']) {
    const bytes = legs[code]['artemis-ii'].js;
    const sized = new Uint8Array(4 + bytes.length);
    new DataView(sized.buffer).setUint32(0, bytes.length, true);
    sized.set(bytes, 4);
    const schemaInput = { entry: `/schema/${code}/main.fbs`, files: schemaFiles(code) };
    const text = flatc.generateJSON(schemaInput, { path: `/${code}.bin`, data: sized }, { strictJson: true });
    json[code] = JSON.parse(text);
    keysAreIdl(models[code], code, json[code], code);
    const back = flatc.generateBinary(schemaInput, text).subarray(4);
    assert.ok(is(M[code], code, back), `${code}: flatc writes the file identifier`);
    assert.deepStrictEqual(readWith(M[code], code, back), readWith(M[code], code, bytes), `${code}: JSON -> binary keeps every field`);
  }
  const tliJson = json.MLS.MILESTONES.find((m) => m.ID === 'tli');
  assert.deepEqual([json.MLS.MILESTONES[0].KIND, json.MLS.MILESTONES[0].ELAPSED_S, tliJson.KIND, tliJson.END_EPOCH, json.MLS.PPE_CID],
    ['LIFTOFF', 0, 'TLI', '2026-04-02T23:54:00Z', cid(ppeBytes)], '$MLS JSON');
  assert.deepEqual([json.PPE.OBJECT_NAIF_ID, json.PPE.CENTER_NAIF_ID], [-1024, 399], '$PPE JSON');
  assert.deepEqual([json.SCN.REFERENCES[0].MILESTONES_CID, json.SCN.REFERENCES[1].PARENT_REFERENCE_ID, json.SCN.REFERENCES[1].BRANCH_EPOCH,
    json.SCN.REFERENCES[1].REFERENCE_KIND], [cid(mlsBytes), 'artemis-ii', '2026-04-02T23:49:00Z', 'SATELLITE'], '$SCN JSON');
  const boosterJson = json.VAM.PARTS.find((p) => p.ID === 'booster-left');
  const capsuleJson = json.VAM.PARTS.find((p) => p.ID === 'crew-module');
  assert.deepEqual([boosterJson.KIND, boosterJson.STAGE_NUMBER, capsuleJson.KIND, 'STAGE_NUMBER' in capsuleJson], ['BOOSTER', 0, 'CAPSULE', false], '$VAM JSON');

  // ---- e. $REC carries the $MLS as a wide record.
  const REC = M.REC;
  assert.equal(REC.RecordTypeExtended.MLS, wide, '$REC JS numbers $MLS as the contract does');
  const recBuilder = new fb.Builder(4096);
  REC.REC.finishRECBuffer(recBuilder, T(REC.RECT, {
    version: 'flown-mission-e2e',
    RECORDS: [T(REC.RecordT, { value_type: REC.RecordType.NONE, standard: 'MLS', EXTENDED_TYPE: REC.RecordTypeExtended.MLS, EXTENDED_VALUE: [...mlsBytes] })],
  }).pack(recBuilder));
  const recBack = REC.REC.getRootAsREC(new fb.ByteBuffer(recBuilder.asUint8Array())).unpack();
  assert.deepEqual([recBack.RECORDS.length, recBack.RECORDS[0].value_type, recBack.RECORDS[0].standard, recBack.RECORDS[0].EXTENDED_TYPE],
    [1, REC.RecordType.NONE, 'MLS', wide], '$REC wide dispatch');
  assert.deepStrictEqual(readWith(M.MLS, 'MLS', Buffer.from(recBack.RECORDS[0].EXTENDED_VALUE)), mls, 'the $MLS inside the $REC');

  const version = (code) => fs.readFileSync(path.join(schemaRoot, code, 'main.fbs'), 'utf8').match(/^\/\/ Version: (\S+)$/m)[1];
  console.log(`PASS: $MLS ${version('MLS')} (wide ordinal ${wide}), $PPE ${version('PPE')}, $SCN ${version('SCN')}, $VAM ${version('VAM')}: `
    + `IDL against ${BASELINE} (${Object.keys(NEW).length} new types, ${Object.keys(APPENDS).length} appended tables, ${unchanged} other types unchanged); `
    + `released <-> new JS both ways: ${compat.join(', ')}; byte-equal JS -> C++ -> Go -> JS: ${summary.join(', ')}; `
    + 'the scenario reloads flight, milestones, model, plan and configuration from its CIDs; dropped slots caught in C++ and Go; '
    + 'defaults and required ids hold; flatc JSON keys are the IDL\'s; $REC wide dispatch');
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
