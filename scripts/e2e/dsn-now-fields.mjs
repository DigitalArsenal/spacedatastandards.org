#!/usr/bin/env node
// One E2E for stack #2302: DSN Now on SDS ($GST, $SEN, $LKS, $CAT additive; $TDM unchanged).
//   a. IDL vs origin/main: GST, SEN, LKS and CAT only append their exact new fields last; linkSignalContent is
//      the only new type; every other table and enum of the four closures and all of $TDM are unchanged.
//   b. A real DSN Now snapshot (scripts/e2e/fixtures/dsn-now/dsn.xml and config.xml, eyes.nasa.gov,
//      2026-12-14T15:32:55Z) maps EVERY dish, up/downSignal, target, site, config dish and spacecraft attribute
//      to a named SDS field: dish type/diameter to $GST, live dish state (activity, az/el, wind, MSPA/array/DDOR)
//      to $SEN, each signal to one $LKS, each spacecraft to a DSN-namespace $CAT, and upleg/downleg range and
//      RTLT to $TDM RANGE segments (PATH 1,2 / 2,1 in km, 1,2,1 in s). An unmapped attribute fails the run.
//   c. JS -> C++ -> Go -> JS byte-exact wire parity for those records and for fully populated GST/SEN/LKS/CAT.
//   d. Unset quantities read NaN; the origin/main JS reads new buffers' existing fields unchanged.
//   e. fbjson carries a description for every added field.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { allArms, closure, cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const fixtures = path.join(root, 'scripts/e2e/fixtures/dsn-now');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-dsn-now-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const BASE = process.env.SDS_E2E_BASE || 'origin/main';
const camel = (s) => s.toLowerCase().replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}`;

const APPENDS = {
  GST: ['ANTENNA_TYPE:string=', 'ANTENNA_DIAMETER_M:double=nan'],
  SEN: ['ACTIVITY:string=', 'AZIMUTH_DEG:double=nan', 'ELEVATION_DEG:double=nan', 'WIND_SPEED_KMH:double=nan', 'IS_MSPA:bool=false', 'IS_ARRAYED:bool=false', 'IS_DDOR:bool=false'],
  LKS: ['SIGNAL_TYPE1_TO2:linkSignalContent=UNSPECIFIED', 'SIGNAL_TYPE2_TO1:linkSignalContent=UNSPECIFIED', 'FREQUENCY1_TO2_HZ:double=nan', 'FREQUENCY2_TO1_HZ:double=nan', 'TRANSMIT_POWER1_TO2_KW:double=nan', 'RECEIVED_POWER2_TO1_DBM:double=nan'],
  CAT: ['CATALOG_SHORT_NAME:string='],
};
const NEW_ENUM = ['byte', 'UNSPECIFIED=0', 'NONE=1', 'CARRIER=2', 'DATA=3'];

const diffPath = (a, b, at = '') => {
  if (Object.is(a, b)) return null;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return `${at || '.'}: ${String(a)} != ${String(b)}`;
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const d = diffPath(a[k], b[k], `${at}.${k}`);
    if (d) return d;
  }
  return null;
};
// Elements of a flat XML document: tag, attributes, and the open elements above it.
const elements = (xml) => {
  const out = [];
  const stack = [];
  for (const m of xml.matchAll(/<(\/?)([A-Za-z]+)((?:\s+[A-Za-z]+="[^"]*")*)\s*(\/?)>/g)) {
    const [, close, tag, rawAttrs, selfClose] = m;
    if (close) { stack.pop(); continue; }
    const attrs = Object.fromEntries([...rawAttrs.matchAll(/([A-Za-z]+)="([^"]*)"/g)].map((a) => [a[1], a[2]]));
    const el = { tag, attrs, parents: [...stack] };
    out.push(el);
    if (!selfClose) stack.push(el);
  }
  return out;
};
const num = (s) => (s === '' || s === undefined ? NaN : Number(s));

try {
  // ---- a. IDL vs the base
  const before = path.join(tmp, 'before');
  fs.mkdirSync(before);
  run('sh', ['-c', `git -C "${root}" archive ${BASE} schema lib/js/GST lib/js/SEN lib/js/LKS lib/js/CAT | tar -x -C "${before}"`]);
  const kinds = (m) => {
    const out = new Map();
    for (const [n, t] of m.tables) out.set(`T${n}`, t.fields.map(fieldSig));
    for (const [n, e] of m.enums) out.set(`E${n}`, [e.base, ...e.members.map((x) => `${x.name}=${x.value}`)]);
    return out;
  };
  const models = {};
  for (const code of ['GST', 'SEN', 'LKS', 'CAT', 'TDM']) {
    const model = parseIdl(schemaRoot, code);
    models[code] = model;
    const now = kinds(model);
    const was = kinds(parseIdl(path.join(before, 'schema'), code));
    for (const [key, sig] of was) {
      assert.ok(now.has(key), `${code}: ${key} is kept`);
      const tail = APPENDS[key.slice(1)];
      if (key[0] === 'T' && tail && key.slice(1) === code) {
        assert.deepEqual(now.get(key).slice(0, sig.length), sig, `${code}: existing fields untouched`);
        assert.deepEqual(now.get(key).slice(sig.length), tail, `${code}: exact additive tail`);
      } else {
        assert.deepEqual(now.get(key), sig, `${code}: ${key} unchanged`);
      }
    }
    const added = [...now.keys()].filter((k) => !was.has(k));
    assert.deepEqual(added, code === 'LKS' ? ['ElinkSignalContent'] : [], `${code}: new types`);
    if (code === 'LKS') assert.deepEqual(now.get('ElinkSignalContent'), NEW_ENUM, 'linkSignalContent members');
    // Enum shadow on what this change adds (older shadows elsewhere in a closure, e.g. IDM.DATA_MODE, are not its to answer for).
    for (const f of model.tables.get(code).fields.filter((x) => (APPENDS[code] || []).some((s) => s.startsWith(`${x.name}:`)))) {
      if (model.enums.has(f.elem)) assert.notEqual(camel(f.name).toLowerCase(), f.elem.toLowerCase(), `${code}.${f.name}: enum shadow`);
    }
  }

  // ---- b. The DSN Now snapshot, attribute by attribute
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const M = {};
  for (const code of ['GST', 'SEN', 'LKS', 'CAT', 'TDM']) M[code] = await import(pathToFileURL(path.join(root, `lib/js/${code}/main.js`)));
  const T = (cls, v) => Object.assign(new cls(), v);
  const live = elements(fs.readFileSync(path.join(fixtures, 'dsn.xml'), 'utf8'));
  const config = elements(fs.readFileSync(path.join(fixtures, 'config.xml'), 'utf8'));
  // Each source attribute names the SDS field it lands in; a source attribute missing here fails below.
  const HOME = {
    'station.name': 'SEN.SITE_ID', 'station.friendlyName': 'not a record field: site display name of SEN.SITE_ID',
    'station.timeUTC': 'SEN.STATUS_TIME / LKS.LINK_START_TIME / TDMObservation.EPOCH', 'station.timeZoneOffset': 'not carried: display time zone',
    'dish.name': 'GST.STATION_ID / SEN.ID / LKS.END_POINT1_NAME / TDMSegment.PARTICIPANT_1',
    'dish.azimuthAngle': 'SEN.AZIMUTH_DEG', 'dish.elevationAngle': 'SEN.ELEVATION_DEG', 'dish.windSpeed': 'SEN.WIND_SPEED_KMH',
    'dish.isMSPA': 'SEN.IS_MSPA', 'dish.isArray': 'SEN.IS_ARRAYED', 'dish.isDDOR': 'SEN.IS_DDOR', 'dish.activity': 'SEN.ACTIVITY',
    'upSignal.active': 'LKS.LINK_STATE', 'upSignal.signalType': 'LKS.SIGNAL_TYPE1_TO2', 'upSignal.dataRate': 'LKS.DATA_RATE1_TO2',
    'upSignal.frequency': 'LKS.FREQUENCY1_TO2_HZ', 'upSignal.band': 'LKS.BAND', 'upSignal.power': 'LKS.TRANSMIT_POWER1_TO2_KW',
    'upSignal.spacecraft': 'LKS.END_POINT2_NAME = CAT.CATALOG_SHORT_NAME', 'upSignal.spacecraftID': 'CAT.CATALOG_OBJECT_ID',
    'downSignal.active': 'LKS.LINK_STATE', 'downSignal.signalType': 'LKS.SIGNAL_TYPE2_TO1', 'downSignal.dataRate': 'LKS.DATA_RATE2_TO1',
    'downSignal.frequency': 'LKS.FREQUENCY2_TO1_HZ', 'downSignal.band': 'LKS.BAND', 'downSignal.power': 'LKS.RECEIVED_POWER2_TO1_DBM',
    'downSignal.spacecraft': 'LKS.END_POINT2_NAME = CAT.CATALOG_SHORT_NAME', 'downSignal.spacecraftID': 'CAT.CATALOG_OBJECT_ID',
    'target.name': 'TDMSegment.PARTICIPANT_2', 'target.id': 'CAT.CATALOG_OBJECT_ID (negated)',
    'target.uplegRange': 'TDM RANGE, PATH 1,2, RANGE_UNITS km', 'target.downlegRange': 'TDM RANGE, PATH 2,1, RANGE_UNITS km',
    'target.rtlt': 'TDM RANGE, PATH 1,2,1, RANGE_UNITS s',
    'site.name': 'SEN.SITE_ID', 'site.friendlyName': 'not a record field: site display name of SEN.SITE_ID',
    'site.longitude': 'SEN.LONGITUDE / LKS.END_POINT1_LON', 'site.latitude': 'SEN.LATITUDE / LKS.END_POINT1_LAT',
    'cdish.name': 'GST.STATION_ID', 'cdish.friendlyName': 'GST.NAME / SEN.NAME', 'cdish.type': 'GST.ANTENNA_TYPE (+ ANTENNA_DIAMETER_M) / SEN.TYPE',
    'spacecraft.name': 'CAT.CATALOG_SHORT_NAME (case-insensitive join)', 'spacecraft.explorerName': 'not carried: NASA Eyes 3D asset key',
    'spacecraft.friendlyName': 'CAT.OBJECT_NAME', 'spacecraft.thumbnail': 'not carried: DSN Now UI flag',
  };
  const seen = new Set();
  for (const el of live) for (const a of Object.keys(el.attrs)) seen.add(`${el.tag}.${a}`);
  for (const el of config) for (const a of Object.keys(el.attrs)) seen.add(`${el.tag === 'dish' ? 'cdish' : el.tag}.${a}`);
  seen.delete('dsn'); seen.delete('config');
  const unmapped = [...seen].filter((k) => !HOME[k]);
  assert.deepEqual(unmapped, [], `every DSN Now attribute has a home: ${unmapped.join(', ')}`);

  const stations = live.filter((e) => e.tag === 'station');
  const sites = new Map(config.filter((e) => e.tag === 'site').map((e) => [e.attrs.name, e.attrs]));
  const cdish = new Map(config.filter((e) => e.tag === 'dish').map((e) => [e.attrs.name, { ...e.attrs, site: e.parents.at(-1).attrs.name }]));
  const craft = new Map(config.filter((e) => e.tag === 'spacecraft').map((e) => [e.attrs.name.toUpperCase(), e.attrs]));
  const asOf = new Date(Number(stations[0].attrs.timeUTC)).toISOString();
  const records = { GST: [], SEN: [], LKS: [], CAT: new Map(), TDM: [] };
  for (const dish of live.filter((e) => e.tag === 'dish')) {
    const d = dish.attrs;
    const c = cdish.get(d.name);
    const site = sites.get(c.site);
    records.GST.push(T(M.GST.GSTT, {
      STATION_ID: d.name, NAME: c.friendlyName, NETWORK: M.GST.gstNetwork.DSN,
      ANTENNA_TYPE: c.type, ANTENNA_DIAMETER_M: Number.parseFloat(c.type), SOURCE: 'https://eyes.nasa.gov/dsn/config.xml',
    }));
    records.SEN.push(T(M.SEN.SENT, {
      ID: d.name, NAME: c.friendlyName, TYPE: c.type, SITE_ID: c.site,
      LATITUDE: Number(site.latitude), LONGITUDE: Number(site.longitude), STATUS_TIME: asOf,
      ACTIVITY: d.activity, AZIMUTH_DEG: num(d.azimuthAngle), ELEVATION_DEG: num(d.elevationAngle), WIND_SPEED_KMH: num(d.windSpeed),
      IS_MSPA: d.isMSPA === 'true', IS_ARRAYED: d.isArray === 'true', IS_DDOR: d.isDDOR === 'true',
    }));
    const children = live.filter((e) => e.parents.at(-1) === dish);
    for (const [i, s] of children.filter((e) => e.tag.endsWith('Signal')).entries()) {
      const a = s.attrs;
      const up = s.tag === 'upSignal';
      const content = M.LKS.linkSignalContent[a.signalType.toUpperCase()];
      assert.notEqual(content, undefined, `signalType ${a.signalType} is a linkSignalContent member`);
      // DSN Now publishes 0 for an unstated frequency; 0 Hz is never a carrier, so it stays NaN.
      const hz = num(a.frequency) || NaN;
      records.LKS.push(T(M.LKS.LKST, {
        ID: `${d.name}/${a.spacecraft}/${i}`, LINK_NAME: `${d.name} ${up ? 'uplink' : 'downlink'} ${a.band} ${a.spacecraft}`,
        LINK_TYPE: up ? M.LKS.linkCategory.UPLINK : M.LKS.linkCategory.DOWNLINK,
        LINK_STATE: a.active === 'true' ? M.LKS.linkCondition.ESTABLISHED : M.LKS.linkCondition.TERMINATED,
        BAND: a.band, LINK_START_TIME: asOf,
        END_POINT1_NAME: d.name, END_POINT1_LAT: Number(site.latitude), END_POINT1_LON: Number(site.longitude), END_POINT2_NAME: a.spacecraft,
        ...(up
          ? { DATA_RATE1_TO2: num(a.dataRate) / 1e6, SIGNAL_TYPE1_TO2: content, FREQUENCY1_TO2_HZ: hz, TRANSMIT_POWER1_TO2_KW: num(a.power) }
          : { DATA_RATE2_TO1: num(a.dataRate) / 1e6, SIGNAL_TYPE2_TO1: content, FREQUENCY2_TO1_HZ: hz, RECEIVED_POWER2_TO1_DBM: num(a.power) }),
      }));
      const sc = craft.get(a.spacecraft);
      assert.ok(sc, `${a.spacecraft} is in config.xml's spacecraftMap`);
      records.CAT.set(a.spacecraft, T(M.CAT.CATT, {
        OBJECT_NAME: sc.friendlyName, CATALOG_URI: 'https://eyes.nasa.gov/dsn/data/dsn.xml#spacecraftID',
        CATALOG_OBJECT_ID: a.spacecraftID, CATALOG_SHORT_NAME: a.spacecraft,
      }));
    }
    for (const t of children.filter((e) => e.tag === 'target')) {
      const a = t.attrs;
      if (Number(a.rtlt) < 0) continue; // DSN Now's -1: no spacecraft target (maintenance, "DSN" id 99)
      if (records.CAT.has(a.name)) assert.equal(records.CAT.get(a.name).CATALOG_OBJECT_ID, `-${a.id}`, `${a.name}: target id is the negated spacecraftID`);
      const segment = (pathText, units, value, comment) => T(M.TDM.TDMSegmentT, {
        COMMENT: [comment], TIME_SYSTEM: 'UTC', PARTICIPANT_1: d.name, PARTICIPANT_2: a.name, MODE: 'SEQUENTIAL', PATH: pathText, RANGE_UNITS: units,
        DATA_TYPES: 'RANGE', OBSERVATIONS: [T(M.TDM.TDMObservationT, { KEYWORD: 'RANGE', EPOCH: asOf, VALUE: Number(value) })],
      });
      records.TDM.push(T(M.TDM.TDMT, {
        SEGMENTS: [
          segment('1,2', 'km', a.uplegRange, 'DSN Now uplegRange: one-way station-to-spacecraft range'),
          segment('2,1', 'km', a.downlegRange, 'DSN Now downlegRange: one-way spacecraft-to-station range'),
          segment('1,2,1', 's', a.rtlt, 'DSN Now rtlt: full round-trip light time, not half'),
        ],
      }));
    }
  }
  assert.ok(records.GST.length >= 12 && records.LKS.length > 0 && records.TDM.length > 0, 'snapshot produced records');
  const dss26 = records.SEN.find((s) => s.ID === 'DSS26');
  assert.equal(dss26.ACTIVITY, 'Spacecraft Telemetry, Tracking, and Command');
  assert.equal(records.GST.find((g) => g.STATION_ID === 'DSS63').ANTENNA_DIAMETER_M, 70);
  assert.equal(records.CAT.get('MRO').CATALOG_OBJECT_ID, '-74');
  assert.ok(Number.isNaN(records.SEN.find((s) => s.ID === 'DSS14').WIND_SPEED_KMH), 'empty windSpeed stays NaN');

  // ---- c. JS -> C++ -> Go -> JS wire parity
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'FlatBuffers C++ headers present');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsdsnnow\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
  const codec = (code) => ({
    encode: (o) => { const b = new fb.Builder(1024); M[code][code][`finish${code}Buffer`](b, o.pack(b)); return Buffer.from(b.asUint8Array()); },
    decode: (bytes) => M[code][code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(bytes))).unpack(),
  });
  const wireParity = (code, objects) => {
    const { encode, decode } = codec(code);
    const model = models[code];
    const dir = path.join(tmp, `wire-${code}`);
    fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const visited = new Set();
    const messages = [['populated', populate(model, M[code], code, visited)], ...objects.map((o, i) => [`dsn${i}`, decode(encode(o))])];
    if (code !== 'TDM') assert.deepEqual([...visited].sort(), closure(model, code).sort(), `${code}: every reachable table populated`);
    const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(o));
    const copyTables = closure(model, code, { arms: allArms });
    fs.writeFileSync(path.join(dir, 'copy.cpp'), '#include <cmath>\n#include <ctime>\n#undef DOMAIN\n#undef TIME_UTC\n#undef BYTE_ORDER\n'
      + cppCopySource({ model, root: code, include: `${code}/main_generated.h`, populated: copyTables }));
    run('tar', ['-xzf', path.join(root, `dist/${code}/${code}.cpp.tar.gz`), '-C', path.join(dir, 'cpp')]);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);
    const goDir = path.join(tmp, `go${code}`);
    run('cp', ['-R', path.join(root, 'lib/go', code), goDir]);
    run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goCopySource({ model, root: code, pkg: code, populated: copyTables }));
    fs.mkdirSync(path.join(tmp, `run${code}`));
    fs.writeFileSync(path.join(tmp, `run${code}/main.go`), `package main\nimport (\n "os"\n p "sdsdsnnow/go${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
    run('go', ['run', '-mod=mod', `./run${code}`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);
    for (const [name, o] of messages) {
      const bytes = fs.readFileSync(file(name, 'js'));
      assert.equal(diffPath(decode(bytes), o), null, `${code}/${name}: JS round trip`);
      for (const leg of ['cpp', 'go']) {
        const back = decode(fs.readFileSync(file(name, leg)));
        assert.equal(diffPath(back, o), null, `${code}/${name}: ${leg} altered a field`);
        assert.equal(Buffer.compare(encode(back), bytes), 0, `${code}/${name}: ${leg} bytes match JS`);
      }
    }
    return messages;
  };
  wireParity('GST', records.GST.slice(0, 3));
  wireParity('SEN', [dss26, records.SEN.find((s) => s.ID === 'DSS14')]);
  wireParity('LKS', records.LKS.filter((l) => l.END_POINT1_NAME === 'DSS26'));
  wireParity('CAT', [records.CAT.get('MRO'), records.CAT.get('JNO')]);
  wireParity('TDM', [records.TDM[0]]);

  // ---- d. NaN defaults and the base JS
  const lksBlank = codec('LKS').decode(codec('LKS').encode(new M.LKS.LKST()));
  for (const name of ['FREQUENCY1_TO2_HZ', 'FREQUENCY2_TO1_HZ', 'TRANSMIT_POWER1_TO2_KW', 'RECEIVED_POWER2_TO1_DBM']) assert.ok(Number.isNaN(lksBlank[name]), `unset LKS.${name} reads NaN`);
  assert.equal(lksBlank.SIGNAL_TYPE1_TO2, M.LKS.linkSignalContent.UNSPECIFIED);
  assert.ok(Number.isNaN(codec('GST').decode(codec('GST').encode(T(M.GST.GSTT, { STATION_ID: 'DSS99' }))).ANTENNA_DIAMETER_M), 'unset GST.ANTENNA_DIAMETER_M reads NaN');
  for (const [code, sample] of [['GST', records.GST[0]], ['SEN', dss26], ['LKS', records.LKS[0]], ['CAT', records.CAT.get('MRO')]]) {
    const OLD = await import(pathToFileURL(path.join(before, `lib/js/${code}/main.js`)));
    const oldReads = OLD[code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(codec(code).encode(sample)))).unpack();
    const existing = Object.fromEntries(Object.entries(codec(code).decode(codec(code).encode(sample))).filter(([k]) => !APPENDS[code].some((s) => s.startsWith(`${k}:`))));
    assert.equal(diffPath({ ...oldReads }, existing), null, `${code}: base JS reads the existing fields unchanged`);
  }

  // ---- e. fbjson descriptions
  for (const [code, tail] of Object.entries(APPENDS)) {
    const fbjson = JSON.parse(fs.readFileSync(path.join(root, `lib/fbjson/${code}/main.fb.schema.json`), 'utf8'));
    for (const sig of tail) {
      const name = sig.split(':')[0];
      assert.ok(fbjson.definitions?.[code]?.properties?.[name]?.description?.trim(), `${code}.${name} has an fbjson description`);
    }
  }

  console.log(`DSN-NOW-FIELDS E2E PASS (${records.GST.length} GST, ${records.SEN.length} SEN, ${records.LKS.length} LKS, ${records.CAT.size} CAT, ${records.TDM.length} TDM from DSN Now ${asOf})`);
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
