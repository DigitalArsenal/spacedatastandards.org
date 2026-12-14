#!/usr/bin/env node
// One E2E for stack #2363 ($DSR, new standard, wide record type 332) and #2370 ($LKS.STATUS_TIME).
//   a. IDL vs origin/main: under schema/ only DSR (new), LKS (one appended field) and REC (include + wide ordinal 332)
//      change; DSR has exactly its tables and enums; the ordinal contract appends DSR=332 and nothing else; no enum
//      type shadows the field that uses it.
//   b. The two first users, from captured upstream bytes (scripts/e2e/fixtures/skydex, .../dsn-now-proxy):
//      Skydex (GitHub trees listing at a commit, 2026-12-14) and DSN Now (dsn.xml + config.xml with their HTTP
//      validators, 2026-12-14T20:12:47Z). Every upstream fact has a named DSR field or a stated reason it is not
//      carried; counts, revisions and times are derived from the captures, never typed in. Each served
//      SCHEMA_CODE is a real standard and SCHEMA_VERSION is its main.fbs header version.
//   c. DSN Now $LKS: each signal's record carries STATUS_TIME = the snapshot time, equal to its dish's
//      $SEN.STATUS_TIME; LINK_START_TIME stays empty because the snapshot does not state when a link began.
//   d. JS -> C++ -> Go -> JS byte-exact parity for DSR (fully populated, Skydex, DSN Now) and LKS (fully populated,
//      DSN Now signals).
//   e. $REC carries DSR as wide record type 332 (value NONE, EXTENDED_VALUE = the DSR root bytes); required
//      SOURCE_ID and SCHEMA_CODE are enforced; the origin/main JS reads new LKS buffers' existing fields unchanged;
//      fbjson describes every DSR field and LKS.STATUS_TIME.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { allArms, closure, cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const fixtures = path.join(root, 'scripts/e2e/fixtures');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-dsr-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const BASE = process.env.SDS_E2E_BASE || 'origin/main';
const camel = (s) => s.toLowerCase().replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}${f.required ? '!' : ''}`;
const enumSig = (e) => [e.base, ...e.members.map((x) => `${x.name}=${x.value}`)];

const DSR_TABLES = {
  DSRServedType: ['SCHEMA_CODE:string=!', 'SCHEMA_VERSION:string=', 'HAS_UPSTREAM_RECORD_COUNT:bool=false', 'UPSTREAM_RECORD_COUNT:uint64=',
    'UPSTREAM_UPDATED_AT_MS:int64=', 'SOURCE_URL:string=', 'REVISION_KIND:dsrRevisionKind=UNSPECIFIED', 'REVISION:string='],
  DSR: ['SOURCE_ID:string=!', 'NAME:string=', 'PROVIDER:string=', 'BASE_URL:string=', 'DESCRIPTION:string=',
    'LICENSE:string=', 'LICENSE_URL:string=', 'ATTRIBUTION:string=', 'TERMS_URL:string=', 'SERVED_TYPES:[DSRServedType]=',
    'REVISION_KIND:dsrRevisionKind=UNSPECIFIED', 'REVISION:string=', 'ETAG:string=', 'LAST_MODIFIED:string=',
    'UPSTREAM_UPDATED_AT_MS:int64=', 'LAST_CHECKED_AT_MS:int64=', 'REFRESH_CADENCE_S:uint32=', 'STATUS:dsrStatus=UNSPECIFIED',
    'LAST_ERROR:string=', 'LAST_ERROR_AT_MS:int64=', 'RATE_LIMIT_PER_MIN:uint32=', 'MAX_RECORDS_PER_RESPONSE:uint32=', 'LISTING_ID:string='],
};
const DSR_ENUMS = {
  dsrRevisionKind: ['byte', 'UNSPECIFIED=0', 'GIT_COMMIT=1', 'GIT_TREE=2', 'ETAG=3', 'LAST_MODIFIED=4', 'PAYLOAD_TIMESTAMP=5'],
  dsrStatus: ['byte', 'UNSPECIFIED=0', 'OK=1', 'DEGRADED=2', 'DOWN=3'],
};
const LKS_TAIL = ['STATUS_TIME:string='];

const diffPath = (a, b, at = '') => {
  if (Object.is(a, b)) return null;
  if (typeof a === 'bigint' || typeof b === 'bigint') return a === b ? null : `${at || '.'}: ${String(a)} != ${String(b)}`;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return `${at || '.'}: ${String(a)} != ${String(b)}`;
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const d = diffPath(a[k], b[k], `${at}.${k}`);
    if (d) return d;
  }
  return null;
};
// Elements of a flat XML document: tag, attributes, text of a leaf, and the open elements above it.
const elements = (xml) => {
  const out = [];
  const stack = [];
  for (const m of xml.matchAll(/<(\/?)([A-Za-z]+)((?:\s+[A-Za-z]+="[^"]*")*)\s*(\/?)>([^<]*)/g)) {
    const [, close, tag, rawAttrs, selfClose, text] = m;
    if (close) { stack.pop(); continue; }
    const attrs = Object.fromEntries([...rawAttrs.matchAll(/([A-Za-z]+)="([^"]*)"/g)].map((a) => [a[1], a[2]]));
    const el = { tag, attrs, text: text.trim(), parents: [...stack] };
    out.push(el);
    if (!selfClose) stack.push(el);
  }
  return out;
};
const headerVersion = (code) => fs.readFileSync(path.join(schemaRoot, code, 'main.fbs'), 'utf8').match(/^\/\/ Version: (\S+)$/m)[1];

try {
  // ---- a. IDL vs the base
  const changed = run('git', ['-C', root, 'diff', '--name-only', BASE, '--', 'schema']).trim().split('\n').filter(Boolean);
  const untracked = run('git', ['-C', root, 'ls-files', '--others', '--exclude-standard', '--', 'schema']).trim().split('\n').filter(Boolean);
  assert.deepEqual([...new Set([...changed, ...untracked])].sort(),
    ['schema/DSR/main.fbs', 'schema/LKS/main.fbs', 'schema/REC/RECORDTYPE_ORDINALS.json', 'schema/REC/main.fbs'], 'only DSR, LKS and REC change');
  const before = path.join(tmp, 'before');
  fs.mkdirSync(before);
  run('sh', ['-c', `git -C "${root}" archive ${BASE} schema lib/js/LKS | tar -x -C "${before}"`]);
  assert.ok(!fs.existsSync(path.join(before, 'schema/DSR')), 'DSR is new');

  const dsrModel = parseIdl(schemaRoot, 'DSR');
  assert.equal(dsrModel.root, 'DSR');
  assert.match(fs.readFileSync(path.join(schemaRoot, 'DSR/main.fbs'), 'utf8'), /^file_identifier "\$DSR";$/m);
  assert.deepEqual([...dsrModel.tables.keys()].sort(), Object.keys(DSR_TABLES).sort(), 'DSR tables');
  for (const [name, sig] of Object.entries(DSR_TABLES)) assert.deepEqual(dsrModel.tables.get(name).fields.map(fieldSig), sig, `${name} fields`);
  assert.deepEqual([...dsrModel.enums.keys()].sort(), Object.keys(DSR_ENUMS).sort(), 'DSR enums');
  for (const [name, sig] of Object.entries(DSR_ENUMS)) assert.deepEqual(enumSig(dsrModel.enums.get(name)), sig, `${name} members`);
  for (const t of dsrModel.tables.values()) for (const f of t.fields) {
    if (dsrModel.enums.has(f.elem)) assert.notEqual(camel(f.name).toLowerCase(), f.elem.toLowerCase(), `${t.name}.${f.name}: enum shadow`);
  }
  // No other standard already defines these type names (REC compiles every standard into one namespace).
  const recModel = parseIdl(schemaRoot, 'REC');
  for (const name of [...Object.keys(DSR_TABLES), ...Object.keys(DSR_ENUMS)]) {
    const owners = fs.readdirSync(schemaRoot).filter((code) => code !== 'DSR' && fs.existsSync(path.join(schemaRoot, code, 'main.fbs'))
      && new RegExp(`\\b(table|enum|struct|union)\\s+${name}\\b`).test(fs.readFileSync(path.join(schemaRoot, code, 'main.fbs'), 'utf8')));
    assert.deepEqual(owners, [], `${name} is defined only by DSR`);
  }
  const ext = recModel.enums.get('RecordTypeExtended');
  const extBefore = parseIdl(path.join(before, 'schema'), 'REC').enums.get('RecordTypeExtended');
  assert.deepEqual(ext.members.slice(0, extBefore.members.length), extBefore.members, 'existing wide ordinals unchanged');
  assert.deepEqual(ext.members.slice(extBefore.members.length), [{ name: 'DSR', value: 332 }], 'DSR appended as wide ordinal 332');
  assert.deepEqual(recModel.unions.get('RecordType'), parseIdl(path.join(before, 'schema'), 'REC').unions.get('RecordType'), 'union RecordType unchanged');
  const ordinals = JSON.parse(fs.readFileSync(path.join(schemaRoot, 'REC/RECORDTYPE_ORDINALS.json'), 'utf8'));
  const ordinalsBefore = JSON.parse(fs.readFileSync(path.join(before, 'schema/REC/RECORDTYPE_ORDINALS.json'), 'utf8'));
  assert.deepEqual(ordinals, { ...ordinalsBefore, extended_ordinals: { ...ordinalsBefore.extended_ordinals, DSR: 332 } }, 'ordinal contract appends DSR=332 only');

  const lksModel = parseIdl(schemaRoot, 'LKS');
  const lksBefore = parseIdl(path.join(before, 'schema'), 'LKS');
  const lksNow = lksModel.tables.get('LKS').fields.map(fieldSig);
  const lksWas = lksBefore.tables.get('LKS').fields.map(fieldSig);
  assert.deepEqual(lksNow.slice(0, lksWas.length), lksWas, 'LKS: existing fields untouched');
  assert.deepEqual(lksNow.slice(lksWas.length), LKS_TAIL, 'LKS: exact additive tail');
  for (const [n, e] of lksBefore.enums) assert.deepEqual(enumSig(lksModel.enums.get(n)), enumSig(e), `LKS: ${n} unchanged`);
  assert.deepEqual([...lksModel.enums.keys()].sort(), [...lksBefore.enums.keys()].sort(), 'LKS: no new types');

  // ---- b. The two first users
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const M = {};
  for (const code of ['DSR', 'LKS', 'SEN', 'REC']) M[code] = await import(pathToFileURL(path.join(root, `lib/js/${code}/main.js`)));
  const T = (cls, v) => Object.assign(new cls(), v);
  const { dsrRevisionKind: kind, dsrStatus: health } = M.DSR;
  const served = (code, v) => T(M.DSR.DSRServedTypeT, { SCHEMA_CODE: code, SCHEMA_VERSION: headerVersion(code), ...v });

  // Skydex: one GitHub trees listing at one commit. Findings are findings/<id>.md (not _template.md); follow-ups are
  // findings/followups/<parent>/<slug>.md and ride inside their parent's $ADF (ADF.FOLLOW_UPS), so they are not records.
  const sky = JSON.parse(fs.readFileSync(path.join(fixtures, 'skydex/tree.json'), 'utf8'));
  assert.equal(sky.truncated, false, 'Skydex listing is complete');
  const skyPaths = sky.entries.filter((e) => typeof e === 'string');
  const findings = skyPaths.filter((p) => /^findings\/[^/]+\.md$/.test(p) && p !== 'findings/_template.md');
  const followUps = skyPaths.filter((p) => /^findings\/followups\/[^/]+\/[^/]+\.md$/.test(p));
  const findingsTree = sky.entries.find((e) => e.path === 'findings' && e.type === 'tree').sha;
  assert.ok(findings.length > 1000 && followUps.length > 380, `Skydex counts from the listing (${findings.length} findings, ${followUps.length} follow-ups)`);
  const followUpParents = new Set(followUps.map((p) => p.split('/')[2]));
  const findingIds = new Set(findings.map((p) => p.slice('findings/'.length, -3)));
  const orphans = [...followUpParents].filter((id) => !findingIds.has(id));
  assert.deepEqual(orphans, [], 'every follow-up has a parent finding, so it is part of an $ADF record and not a record of its own');
  const skyCheckedAt = Date.parse(sky.capturedAt);
  const skydex = T(M.DSR.DSRT, {
    SOURCE_ID: 'skydex', NAME: 'Skydex', PROVIDER: 'skydex contributors (macrogrants/skydex)',
    BASE_URL: 'https://github.com/macrogrants/skydex',
    // README, first line: "An open, PR-first ledger for astronomical findings of any kind".
    DESCRIPTION: 'An open, PR-first ledger for astronomical findings of any kind.',
    LICENSE: 'CC-BY-4.0', LICENSE_URL: 'https://creativecommons.org/licenses/by/4.0/',
    ATTRIBUTION: 'skydex contributors, https://github.com/macrogrants/skydex, CC BY 4.0',
    TERMS_URL: 'https://github.com/macrogrants/skydex/blob/main/LICENSE',
    SERVED_TYPES: [
      served('ADF', {
        HAS_UPSTREAM_RECORD_COUNT: true, UPSTREAM_RECORD_COUNT: BigInt(findings.length), UPSTREAM_UPDATED_AT_MS: BigInt(Date.parse(sky.commit.date)),
        SOURCE_URL: 'https://github.com/macrogrants/skydex/tree/main/findings', REVISION_KIND: kind.GIT_TREE, REVISION: findingsTree,
      }),
      // Projections of the findings: how many a commit yields is known only after translating every finding.
      ...['SBD', 'CSO', 'EXO'].map((code) => served(code, { UPSTREAM_UPDATED_AT_MS: BigInt(Date.parse(sky.commit.date)) })),
    ],
    REVISION_KIND: kind.GIT_COMMIT, REVISION: sky.commit.sha, ETAG: sky.etag, LAST_MODIFIED: sky.lastModified,
    UPSTREAM_UPDATED_AT_MS: BigInt(Date.parse(sky.commit.date)), LAST_CHECKED_AT_MS: BigInt(skyCheckedAt), REFRESH_CADENCE_S: 300,
    STATUS: health.OK, RATE_LIMIT_PER_MIN: 1, MAX_RECORDS_PER_RESPONSE: 1000,
  });
  const SKYDEX_HOME = {
    'commit.sha': 'DSR.REVISION (GIT_COMMIT)', 'commit.tree': 'not carried: the root tree adds nothing to the commit SHA',
    'commit.date': 'DSR.UPSTREAM_UPDATED_AT_MS / DSRServedType.UPSTREAM_UPDATED_AT_MS', 'findings tree': 'ADF DSRServedType.REVISION (GIT_TREE)',
    'findings count': 'ADF DSRServedType.UPSTREAM_RECORD_COUNT', 'follow-ups count': 'not a record count: follow-ups ride in ADF.FOLLOW_UPS',
    etag: 'DSR.ETAG', lastModified: 'DSR.LAST_MODIFIED', capturedAt: 'DSR.LAST_CHECKED_AT_MS',
    'LICENSE-CONTENT': 'DSR.LICENSE / LICENSE_URL (covers every served record)', 'LICENSE-CODE': 'not carried: covers scripts and code, which the proxy does not serve',
  };
  const skyFacts = ['commit.sha', 'commit.tree', 'commit.date', 'findings tree', 'findings count', 'follow-ups count', 'etag', 'lastModified', 'capturedAt', ...Object.keys(sky.licenseFiles)];
  assert.deepEqual(skyFacts.filter((k) => !SKYDEX_HOME[k]), [], 'every Skydex fact has a home');
  assert.match(sky.commit.sha, /^[0-9a-f]{40}$/);
  assert.match(findingsTree, /^[0-9a-f]{40}$/);

  // DSN Now: one live snapshot (dsn.xml) and the static configuration (config.xml), with each response's validators.
  const dsnDir = path.join(fixtures, 'dsn-now-proxy');
  const headers = JSON.parse(fs.readFileSync(path.join(dsnDir, 'headers.json'), 'utf8'));
  const DSN_URL = 'https://eyes.nasa.gov/dsn/data/dsn.xml';
  const CONFIG_URL = 'https://eyes.nasa.gov/dsn/config.xml';
  const live = elements(fs.readFileSync(path.join(dsnDir, 'dsn.xml'), 'utf8'));
  const config = elements(fs.readFileSync(path.join(dsnDir, 'config.xml'), 'utf8'));
  const stamp = live.find((e) => e.tag === 'timestamp').text;
  assert.match(stamp, /^\d{13}$/, 'dsn.xml <timestamp> is epoch ms');
  const asOf = new Date(Number(stamp)).toISOString();
  const dishes = live.filter((e) => e.tag === 'dish');
  const signals = live.filter((e) => e.tag === 'upSignal' || e.tag === 'downSignal');
  const targets = live.filter((e) => e.tag === 'target' && Number(e.attrs.rtlt) >= 0);
  const spacecraft = new Set(signals.map((s) => s.attrs.spacecraft));
  const sites = config.filter((e) => e.tag === 'site');
  const cdishes = config.filter((e) => e.tag === 'dish');
  const cfgStamp = BigInt(Date.parse(headers[CONFIG_URL].lastModified));
  const fromConfig = { UPSTREAM_UPDATED_AT_MS: cfgStamp, SOURCE_URL: CONFIG_URL, REVISION_KIND: kind.ETAG, REVISION: headers[CONFIG_URL].etag };
  const count = (n) => ({ HAS_UPSTREAM_RECORD_COUNT: true, UPSTREAM_RECORD_COUNT: BigInt(n) });
  const dsnNow = T(M.DSR.DSRT, {
    SOURCE_ID: 'dsn-now', NAME: 'DSN Now', PROVIDER: 'NASA Jet Propulsion Laboratory', BASE_URL: DSN_URL,
    DESCRIPTION: 'Live activity of the NASA Deep Space Network antennas at Goldstone, Madrid and Canberra: pointing, links and target range.',
    // DSN Now states no terms: LICENSE and TERMS_URL stay empty (unknown terms, never a grant).
    ATTRIBUTION: 'NASA/JPL-Caltech',
    SERVED_TYPES: [
      served('SEN', { ...count(dishes.length), UPSTREAM_UPDATED_AT_MS: BigInt(stamp) }),
      served('LKS', { ...count(signals.length), UPSTREAM_UPDATED_AT_MS: BigInt(stamp) }),
      served('TDM', { ...count(targets.length), UPSTREAM_UPDATED_AT_MS: BigInt(stamp) }),
      served('CAT', { ...count(spacecraft.size), UPSTREAM_UPDATED_AT_MS: BigInt(stamp) }),
      served('SIT', { ...count(sites.length), ...fromConfig }),
      served('GST', { ...count(cdishes.length), ...fromConfig }),
    ],
    REVISION_KIND: kind.PAYLOAD_TIMESTAMP, REVISION: stamp, ETAG: headers[DSN_URL].etag, LAST_MODIFIED: headers[DSN_URL].lastModified,
    UPSTREAM_UPDATED_AT_MS: BigInt(stamp), LAST_CHECKED_AT_MS: BigInt(Date.parse(headers.capturedAt)), REFRESH_CADENCE_S: 5,
    STATUS: health.OK, RATE_LIMIT_PER_MIN: 12, MAX_RECORDS_PER_RESPONSE: 1000,
  });
  const DSN_HOME = {
    'dsn.xml timestamp': 'DSR.REVISION (PAYLOAD_TIMESTAMP) / UPSTREAM_UPDATED_AT_MS', 'dsn.xml etag': 'DSR.ETAG', 'dsn.xml lastModified': 'DSR.LAST_MODIFIED',
    'dsn.xml cacheControl': 'not carried: a transport hint of eyes.nasa.gov, not a fact of the source', 'dsn.xml contentType': 'not carried: transport',
    'config.xml etag': 'SIT/GST DSRServedType.REVISION (ETAG)', 'config.xml lastModified': 'SIT/GST DSRServedType.UPSTREAM_UPDATED_AT_MS',
    'config.xml cacheControl': 'not carried: transport', 'config.xml contentType': 'not carried: transport',
    'dish count': 'SEN count', 'signal count': 'LKS count', 'target count': 'TDM count', 'spacecraft count': 'CAT count',
    'site count': 'SIT count', 'config dish count': 'GST count', 'terms': 'none stated: LICENSE and TERMS_URL empty', 'attribution': 'DSR.ATTRIBUTION',
  };
  const dsnFacts = [
    ...['dsn.xml', 'config.xml'].flatMap((doc) => Object.keys(headers[doc === 'dsn.xml' ? DSN_URL : CONFIG_URL]).map((k) => `${doc} ${k}`)),
    'dsn.xml timestamp', 'dish count', 'signal count', 'target count', 'spacecraft count', 'site count', 'config dish count', 'terms', 'attribution',
  ];
  assert.deepEqual(dsnFacts.filter((k) => !DSN_HOME[k]), [], 'every DSN Now fact has a home');
  // The file is written after the snapshot it carries (2 s later in this capture): Last-Modified is when the file
  // changed, not when the antennas were in that state, so the payload timestamp is a revision kind of its own.
  const writeLag = new Date(headers[DSN_URL].lastModified).getTime() - Number(stamp);
  assert.ok(writeLag > -1000 && writeLag < 5000, `dsn.xml Last-Modified trails its <timestamp> by less than one cadence (${writeLag} ms)`);
  assert.notEqual(Date.parse(headers[DSN_URL].lastModified), Math.floor(Number(stamp) / 1000) * 1000, 'Last-Modified is not the snapshot time');

  for (const dsr of [skydex, dsnNow]) {
    for (const st of dsr.SERVED_TYPES) {
      assert.ok(fs.existsSync(path.join(schemaRoot, st.SCHEMA_CODE, 'main.fbs')), `${dsr.SOURCE_ID}: ${st.SCHEMA_CODE} is a standard`);
      assert.match(st.SCHEMA_VERSION, /^\d+\.\d+\.\d+$/);
      assert.ok(st.UPSTREAM_UPDATED_AT_MS > 0n && st.UPSTREAM_UPDATED_AT_MS <= dsr.LAST_CHECKED_AT_MS, `${dsr.SOURCE_ID}/${st.SCHEMA_CODE}: updated before checked`);
      if (!st.HAS_UPSTREAM_RECORD_COUNT) assert.equal(st.UPSTREAM_RECORD_COUNT, 0n);
    }
    assert.equal(new Set(dsr.SERVED_TYPES.map((s) => s.SCHEMA_CODE)).size, dsr.SERVED_TYPES.length, `${dsr.SOURCE_ID}: one entry per type`);
  }

  // ---- c. DSN Now $LKS with STATUS_TIME
  const site = new Map(sites.map((e) => [e.attrs.name, e.attrs]));
  const siteOf = new Map(cdishes.map((e) => [e.attrs.name, site.get(e.parents.at(-1).attrs.name)]));
  const sen = new Map(dishes.map((d) => [d.attrs.name, T(M.SEN.SENT, { ID: d.attrs.name, STATUS_TIME: asOf })]));
  const links = signals.map((s, i) => {
    const dish = s.parents.at(-1).attrs.name;
    const up = s.tag === 'upSignal';
    return T(M.LKS.LKST, {
      ID: `${dish}/${s.attrs.spacecraft}/${i}`, LINK_TYPE: up ? M.LKS.linkCategory.UPLINK : M.LKS.linkCategory.DOWNLINK,
      LINK_STATE: s.attrs.active === 'true' ? M.LKS.linkCondition.ESTABLISHED : M.LKS.linkCondition.TERMINATED, BAND: s.attrs.band,
      END_POINT1_NAME: dish, END_POINT1_LAT: Number(siteOf.get(dish).latitude), END_POINT1_LON: Number(siteOf.get(dish).longitude), END_POINT2_NAME: s.attrs.spacecraft,
      ...(up ? { SIGNAL_TYPE1_TO2: M.LKS.linkSignalContent[s.attrs.signalType.toUpperCase()] } : { SIGNAL_TYPE2_TO1: M.LKS.linkSignalContent[s.attrs.signalType.toUpperCase()] }),
      STATUS_TIME: asOf,
    });
  });
  assert.equal(links.length, Number(dsnNow.SERVED_TYPES.find((s) => s.SCHEMA_CODE === 'LKS').UPSTREAM_RECORD_COUNT), 'one $LKS per signal, as counted in the DSR');
  for (const l of links) {
    assert.equal(l.STATUS_TIME, sen.get(l.END_POINT1_NAME).STATUS_TIME, `${l.ID}: STATUS_TIME joins its dish's $SEN`);
    assert.equal(Date.parse(l.STATUS_TIME), Number(dsnNow.REVISION), `${l.ID}: STATUS_TIME is the snapshot the DSR names`);
    assert.equal(l.LINK_START_TIME, null, `${l.ID}: the snapshot does not state when the link began`);
  }

  // ---- d. JS -> C++ -> Go -> JS wire parity
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'FlatBuffers C++ headers present');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsdsr\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
  const codec = (code, mod = M[code]) => ({
    encode: (o) => { const b = new fb.Builder(1024); mod[code][`finish${code}Buffer`](b, o.pack(b)); return Buffer.from(b.asUint8Array()); },
    decode: (bytes) => mod[code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(bytes))).unpack(),
  });
  const models = { DSR: dsrModel, LKS: lksModel };
  const wireParity = (code, objects) => {
    const { encode, decode } = codec(code);
    const model = models[code];
    const dir = path.join(tmp, `wire-${code}`);
    fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const visited = new Set();
    const messages = [['populated', populate(model, M[code], code, visited)], ...objects.map((o, i) => [`real${i}`, decode(encode(o))])];
    assert.deepEqual([...visited].sort(), closure(model, code).sort(), `${code}: every reachable table populated`);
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
    fs.writeFileSync(path.join(tmp, `run${code}/main.go`), `package main\nimport (\n "os"\n p "sdsdsr/go${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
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
  };
  wireParity('DSR', [skydex, dsnNow]);
  wireParity('LKS', links.filter((l) => l.END_POINT1_NAME === links[0].END_POINT1_NAME));

  // ---- e. $REC, required fields, the base JS, fbjson
  const dsrBytes = [skydex, dsnNow].map((o) => codec('DSR').encode(o));
  for (const b of dsrBytes) assert.equal(b.subarray(4, 8).toString('latin1'), '$DSR', 'file identifier $DSR');
  assert.equal(M.REC.RecordTypeExtended.DSR, 332);
  const rec = codec('REC').decode(codec('REC').encode(T(M.REC.RECT, {
    RECORDS: dsrBytes.map((b) => T(M.REC.RecordT, { standard: 'DSR', EXTENDED_TYPE: M.REC.RecordTypeExtended.DSR, EXTENDED_VALUE: [...b] })),
  })));
  rec.RECORDS.forEach((row, i) => {
    assert.equal(row.standard, 'DSR');
    assert.equal(row.value_type, M.REC.RecordType.NONE, 'wide records leave the union NONE');
    assert.equal(row.EXTENDED_TYPE, 332);
    assert.equal(Buffer.compare(Buffer.from(row.EXTENDED_VALUE), dsrBytes[i]), 0, 'EXTENDED_VALUE is the DSR root bytes');
    assert.equal(diffPath(codec('DSR').decode(Buffer.from(row.EXTENDED_VALUE)), codec('DSR').decode(dsrBytes[i])), null);
  });
  assert.throws(() => codec('DSR').encode(T(M.DSR.DSRT, { NAME: 'no id' })), /must be set/, 'DSR.SOURCE_ID is required');
  assert.throws(() => codec('DSR').encode(T(M.DSR.DSRT, { SOURCE_ID: 'x', SERVED_TYPES: [T(M.DSR.DSRServedTypeT, { SCHEMA_VERSION: '1' })] })), /must be set/, 'DSRServedType.SCHEMA_CODE is required');
  const blank = codec('DSR').decode(codec('DSR').encode(T(M.DSR.DSRT, { SOURCE_ID: 'blank' })));
  assert.equal(blank.STATUS, health.UNSPECIFIED);
  assert.equal(blank.REVISION_KIND, kind.UNSPECIFIED);
  assert.equal(blank.LICENSE, null, 'unstated terms read as absent, not as a grant');
  const OLD = await import(pathToFileURL(path.join(before, 'lib/js/LKS/main.js')));
  for (const sample of links.slice(0, 3)) {
    const bytes = codec('LKS').encode(sample);
    const oldReads = OLD.LKS.getRootAsLKS(new fb.ByteBuffer(new Uint8Array(bytes))).unpack();
    const { STATUS_TIME, ...existing } = codec('LKS').decode(bytes);
    assert.equal(diffPath({ ...oldReads }, existing), null, 'LKS: base JS reads the existing fields unchanged');
  }
  const describes = (code, table, name) => {
    const fbjson = JSON.parse(fs.readFileSync(path.join(root, `lib/fbjson/${code}/main.fb.schema.json`), 'utf8'));
    return fbjson.definitions?.[table]?.properties?.[name]?.description?.trim();
  };
  for (const [table, sigs] of Object.entries(DSR_TABLES)) for (const sig of sigs) {
    assert.ok(describes('DSR', table, sig.split(':')[0]), `${table}.${sig.split(':')[0]} has an fbjson description`);
  }
  assert.ok(describes('LKS', 'LKS', 'STATUS_TIME'), 'LKS.STATUS_TIME has an fbjson description');

  console.log(`DATA-SOURCE-RECORD E2E PASS (Skydex ${sky.commit.sha.slice(0, 12)}: ${findings.length} ADF, ${followUps.length} follow-ups inside them; `
    + `DSN Now ${asOf}: ${dishes.length} SEN, ${signals.length} LKS with STATUS_TIME, ${targets.length} TDM, ${spacecraft.size} CAT, ${sites.length} SIT, ${cdishes.length} GST; DSR wide ordinal 332)`);
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
