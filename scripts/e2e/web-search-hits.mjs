#!/usr/bin/env node
// One E2E for stack #2451 ($WSH Web Search Hits, new standard, wide record type 334).
//   a. IDL vs origin/main: under schema/ only WSH (new) and REC (include + wide ordinal 334) change; WSH has exactly
//      its two tables and no enums; the ordinal contract appends WSH=334 and nothing else; the union is unchanged; no
//      other standard defines WSH or WSHHit.
//   b. The first user, from captured upstream bytes (scripts/e2e/fixtures/web-search, 2026-12-15): the DuckDuckGo
//      Instant Answer and Wikipedia search answers for "Strait of Hormuz" at limit 5, run through the ai-web-proxy
//      search mapping (closed-modules packages/ai-web-proxy/src/ai_web_proxy.cpp handle_search, ported below). Every
//      field of the route's JSON answer has a WSH field and comes back unchanged from the FlatBuffer; the provider
//      display names move to $DSR.NAME, joined by SOURCE_ID. Rank is the HITS order.
//   c. JS -> C++ -> Go -> JS byte-exact parity for WSH (fully populated, the captured answer, an answer with no hits).
//   d. $REC carries WSH as wide record type 334 (value NONE, EXTENDED_VALUE = the WSH root bytes); QUERY is required;
//      an unstated URL reads as absent; fbjson describes every WSH field.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { allArms, closure, cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const fixtures = path.join(root, 'scripts/e2e/fixtures/web-search');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-wsh-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const BASE = process.env.SDS_E2E_BASE || 'origin/main';
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}${f.required ? '!' : ''}`;

const WSH_TABLES = {
  WSHHit: ['TITLE:string=', 'URL:string=', 'SNIPPET:string=', 'SOURCE_ID:string='],
  WSH: ['QUERY:string=!', 'RETRIEVED_AT:string=', 'SOURCE_IDS:[string]=', 'HITS:[WSHHit]='],
};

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

// ---- The ai-web-proxy search mapping (handle_search and its helpers), ported byte for byte.
const UNRESERVED = /^[A-Za-z0-9\-_.~]$/;
const urlEncode = (s) => [...Buffer.from(s, 'utf8')].map((c) => (UNRESERVED.test(String.fromCharCode(c)) ? String.fromCharCode(c) : `%${c.toString(16).toUpperCase().padStart(2, '0')}`)).join('');
const stripHtml = (s) => {
  let out = '';
  let inTag = false;
  for (const c of s) {
    if (c === '<') { inTag = true; continue; }
    if (c === '>') { inTag = false; continue; }
    if (!inTag) out += c;
  }
  for (const [from, to] of [['&quot;', '"'], ['&amp;', '&'], ['&#039;', "'"], ['&#39;', "'"], ['&lt;', '<'], ['&gt;', '>'], ['&nbsp;', ' ']]) out = out.split(from).join(to);
  return out.replace(/\s+/gu, ' ');
};
const clipUtf8 = (s, max) => {
  const b = Buffer.from(s, 'utf8');
  if (b.length <= max) return s;
  let cut = max;
  while (cut > 0 && (b[cut] & 0xc0) === 0x80) --cut;
  return `${b.subarray(0, cut).toString('utf8')}...`;
};
// The route's JSON answer today, from the two upstream bodies.
const searchAnswer = (q, limit, ddgBody, wikiBody, fetchedAt) => {
  const results = [];
  const sources = [];
  const seen = [];
  const push = (title, url, snippet, source) => {
    if (results.length >= limit) return;
    if (!title || !snippet) return;
    if (url && seen.includes(url)) return;
    if (url) seen.push(url);
    results.push({ title: clipUtf8(title, 180), url, snippet: clipUtf8(snippet, 420), source });
  };
  const ddg = JSON.parse(ddgBody);
  sources.push('DuckDuckGo Instant Answer');
  if (ddg.AbstractText) push(ddg.Heading || q, ddg.AbstractURL ?? '', stripHtml(ddg.AbstractText), 'duckduckgo');
  for (const rel of ddg.RelatedTopics ?? []) {
    if (results.length >= Math.min(limit, 3)) break;
    if (!rel || typeof rel !== 'object' || !rel.Text) continue;
    const dash = rel.Text.indexOf(' - ');
    push(dash >= 0 ? rel.Text.slice(0, dash) : q, rel.FirstURL ?? '', stripHtml(rel.Text), 'duckduckgo');
  }
  const wiki = JSON.parse(wikiBody);
  sources.push('Wikipedia');
  for (const hit of wiki.query?.search ?? []) {
    if (results.length >= limit) break;
    if (!hit.title) continue;
    push(hit.title, `https://en.wikipedia.org/wiki/${urlEncode(hit.title.replaceAll(' ', '_'))}`, typeof hit.snippet === 'string' ? stripHtml(hit.snippet) : hit.title, 'wikipedia');
  }
  return { ok: true, query: q, fetchedAt, sources, results };
};

try {
  // ---- a. IDL vs the base
  const changed = run('git', ['-C', root, 'diff', '--name-only', BASE, '--', 'schema']).trim().split('\n').filter(Boolean);
  const untracked = run('git', ['-C', root, 'ls-files', '--others', '--exclude-standard', '--', 'schema']).trim().split('\n').filter(Boolean);
  assert.deepEqual([...new Set([...changed, ...untracked])].sort(),
    ['schema/REC/RECORDTYPE_ORDINALS.json', 'schema/REC/main.fbs', 'schema/WSH/main.fbs'], 'only WSH and REC change');
  const before = path.join(tmp, 'before');
  fs.mkdirSync(before);
  run('sh', ['-c', `git -C "${root}" archive ${BASE} schema | tar -x -C "${before}"`]);
  assert.ok(!fs.existsSync(path.join(before, 'schema/WSH')), 'WSH is new');

  const wshModel = parseIdl(schemaRoot, 'WSH');
  assert.equal(wshModel.root, 'WSH');
  assert.match(fs.readFileSync(path.join(schemaRoot, 'WSH/main.fbs'), 'utf8'), /^file_identifier "\$WSH";$/m);
  assert.deepEqual([...wshModel.tables.keys()].sort(), Object.keys(WSH_TABLES).sort(), 'WSH tables');
  for (const [name, sig] of Object.entries(WSH_TABLES)) assert.deepEqual(wshModel.tables.get(name).fields.map(fieldSig), sig, `${name} fields`);
  assert.equal(wshModel.enums.size, 0, 'WSH declares no enums');
  for (const name of Object.keys(WSH_TABLES)) {
    const owners = fs.readdirSync(schemaRoot).filter((code) => code !== 'WSH' && fs.existsSync(path.join(schemaRoot, code, 'main.fbs'))
      && new RegExp(`\\b(table|enum|struct|union)\\s+${name}\\b`).test(fs.readFileSync(path.join(schemaRoot, code, 'main.fbs'), 'utf8')));
    assert.deepEqual(owners, [], `${name} is defined only by WSH`);
  }
  const recModel = parseIdl(schemaRoot, 'REC');
  const recBefore = parseIdl(path.join(before, 'schema'), 'REC');
  const ext = recModel.enums.get('RecordTypeExtended');
  const extBefore = recBefore.enums.get('RecordTypeExtended');
  assert.deepEqual(ext.members.slice(0, extBefore.members.length), extBefore.members, 'existing wide ordinals unchanged');
  assert.deepEqual(ext.members.slice(extBefore.members.length), [{ name: 'WSH', value: 334 }], 'WSH appended as wide ordinal 334');
  assert.deepEqual(recModel.unions.get('RecordType'), recBefore.unions.get('RecordType'), 'union RecordType unchanged');
  const ordinals = JSON.parse(fs.readFileSync(path.join(schemaRoot, 'REC/RECORDTYPE_ORDINALS.json'), 'utf8'));
  const ordinalsBefore = JSON.parse(fs.readFileSync(path.join(before, 'schema/REC/RECORDTYPE_ORDINALS.json'), 'utf8'));
  assert.deepEqual(ordinals, { ...ordinalsBefore, extended_ordinals: { ...ordinalsBefore.extended_ordinals, WSH: 334 } }, 'ordinal contract appends WSH=334 only');

  // ---- b. The first user: the ai-web-proxy search answer, from captured upstream bytes
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const M = {};
  for (const code of ['WSH', 'DSR', 'REC']) M[code] = await import(pathToFileURL(path.join(root, `lib/js/${code}/main.js`)));
  const T = (cls, v) => Object.assign(new cls(), v);
  const codec = (code, mod = M[code]) => ({
    encode: (o) => { const b = new fb.Builder(1024); mod[code][`finish${code}Buffer`](b, o.pack(b)); return Buffer.from(b.asUint8Array()); },
    decode: (bytes) => mod[code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(bytes))).unpack(),
  });

  const cap = JSON.parse(fs.readFileSync(path.join(fixtures, 'captures.json'), 'utf8'));
  for (const name of ['duckduckgo.json', 'wikipedia.json']) {
    assert.equal(cap[name].status, 200, `${name}: captured a 200`);
    assert.ok(cap[name].url.includes(`=${urlEncode(cap.query)}&`), `${name}: the module's request URL for the query`);
  }
  const retrievedAt = new Date(Date.parse(cap['duckduckgo.json'].date)).toISOString();
  assert.match(retrievedAt, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/, 'RETRIEVED_AT is RFC 3339 UTC with milliseconds');
  const json = searchAnswer(cap.query, cap.limit,
    fs.readFileSync(path.join(fixtures, 'duckduckgo.json'), 'utf8'), fs.readFileSync(path.join(fixtures, 'wikipedia.json'), 'utf8'), retrievedAt);
  assert.equal(json.results.length, cap.limit, 'the captured answer fills the limit');
  assert.deepEqual([...new Set(json.results.map((r) => r.source))], ['duckduckgo', 'wikipedia'], 'both providers return hits');
  assert.ok(json.results.some((r) => r.snippet.endsWith('...')), 'a shortened excerpt is in the capture');
  assert.ok(json.results.some((r) => r.title === cap.query), 'a hit whose title falls back to the query is in the capture');
  const abstractUrl = JSON.parse(fs.readFileSync(path.join(fixtures, 'duckduckgo.json'), 'utf8')).AbstractURL;
  assert.ok(JSON.parse(fs.readFileSync(path.join(fixtures, 'wikipedia.json'), 'utf8')).query.search
    .some((h) => `https://en.wikipedia.org/wiki/${urlEncode(h.title.replaceAll(' ', '_'))}` === abstractUrl), 'the capture repeats a URL across providers');

  // The providers, as the node names them in $DSR (display names leave the hit record).
  const providers = [
    T(M.DSR.DSRT, { SOURCE_ID: 'duckduckgo', NAME: 'DuckDuckGo Instant Answer', BASE_URL: 'https://api.duckduckgo.com/' }),
    T(M.DSR.DSRT, { SOURCE_ID: 'wikipedia', NAME: 'Wikipedia', BASE_URL: 'https://en.wikipedia.org/w/api.php' }),
  ];
  const byName = new Map(providers.map((p) => [p.NAME, p.SOURCE_ID]));
  const wsh = T(M.WSH.WSHT, {
    QUERY: json.query,
    RETRIEVED_AT: json.fetchedAt,
    SOURCE_IDS: json.sources.map((s) => byName.get(s)),
    HITS: json.results.map((r) => T(M.WSH.WSHHitT, { TITLE: r.title, URL: r.url, SNIPPET: r.snippet, SOURCE_ID: r.source })),
  });
  const wshBytes = codec('WSH').encode(wsh);
  assert.equal(wshBytes.subarray(4, 8).toString('latin1'), '$WSH', 'file identifier $WSH');
  const back = codec('WSH').decode(wshBytes);
  // Every field of the JSON answer comes back from the FlatBuffer.
  const byId = new Map(providers.map((p) => [p.SOURCE_ID, p]));
  const fromWsh = {
    ok: true,
    query: back.QUERY,
    fetchedAt: back.RETRIEVED_AT,
    sources: back.SOURCE_IDS.map((id) => byId.get(id).NAME),
    results: back.HITS.map((h) => ({ title: h.TITLE, url: h.URL ?? '', snippet: h.SNIPPET, source: h.SOURCE_ID })),
  };
  assert.equal(diffPath(fromWsh, json), null, 'the JSON answer is carried whole');
  for (const h of back.HITS) {
    assert.ok(back.SOURCE_IDS.includes(h.SOURCE_ID), `${h.TITLE}: SOURCE_ID is a provider that answered`);
    assert.ok(byId.has(h.SOURCE_ID), `${h.TITLE}: SOURCE_ID joins a $DSR`);
    assert.doesNotMatch(h.SNIPPET, /<[a-z/][^>]*>/i, `${h.TITLE}: SNIPPET is plain text`);
  }
  assert.equal(new Set(back.HITS.map((h) => h.URL).filter(Boolean)).size, back.HITS.filter((h) => h.URL).length, 'a URL appears once');

  // ---- c. JS -> C++ -> Go -> JS wire parity
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'FlatBuffers C++ headers present');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdswsh\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
  const noHits = T(M.WSH.WSHT, { QUERY: 'zzqxv no such thing', RETRIEVED_AT: retrievedAt, SOURCE_IDS: ['duckduckgo', 'wikipedia'], HITS: [] });
  {
    const code = 'WSH';
    const { encode, decode } = codec(code);
    const dir = path.join(tmp, `wire-${code}`);
    fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const visited = new Set();
    const messages = [['populated', populate(wshModel, M[code], code, visited)], ...[wsh, noHits].map((o, i) => [`real${i}`, decode(encode(o))])];
    assert.deepEqual([...visited].sort(), closure(wshModel, code).sort(), `${code}: every reachable table populated`);
    const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(o));
    const copyTables = closure(wshModel, code, { arms: allArms });
    fs.writeFileSync(path.join(dir, 'copy.cpp'), '#include <cmath>\n#include <ctime>\n#undef DOMAIN\n#undef TIME_UTC\n#undef BYTE_ORDER\n'
      + cppCopySource({ model: wshModel, root: code, include: `${code}/main_generated.h`, populated: copyTables }));
    run('tar', ['-xzf', path.join(root, `dist/${code}/${code}.cpp.tar.gz`), '-C', path.join(dir, 'cpp')]);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);
    const goDir = path.join(tmp, `go${code}`);
    run('cp', ['-R', path.join(root, 'lib/go', code), goDir]);
    run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goCopySource({ model: wshModel, root: code, pkg: code, populated: copyTables }));
    fs.mkdirSync(path.join(tmp, `run${code}`));
    fs.writeFileSync(path.join(tmp, `run${code}/main.go`), `package main\nimport (\n "os"\n p "sdswsh/go${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
    run('go', ['run', '-mod=mod', `./run${code}`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);
    for (const [name, o] of messages) {
      const bytes = fs.readFileSync(file(name, 'js'));
      assert.equal(diffPath(decode(bytes), o), null, `${code}/${name}: JS round trip`);
      for (const leg of ['cpp', 'go']) {
        const got = decode(fs.readFileSync(file(name, leg)));
        assert.equal(diffPath(got, o), null, `${code}/${name}: ${leg} altered a field`);
        assert.equal(Buffer.compare(encode(got), bytes), 0, `${code}/${name}: ${leg} bytes match JS`);
      }
    }
  }

  // ---- d. $REC, required fields, absent facts, fbjson
  assert.equal(M.REC.RecordTypeExtended.WSH, 334);
  const recBytes = [wshBytes, codec('WSH').encode(noHits)];
  const rec = codec('REC').decode(codec('REC').encode(T(M.REC.RECT, {
    RECORDS: recBytes.map((b) => T(M.REC.RecordT, { standard: 'WSH', EXTENDED_TYPE: M.REC.RecordTypeExtended.WSH, EXTENDED_VALUE: [...b] })),
  })));
  rec.RECORDS.forEach((row, i) => {
    assert.equal(row.standard, 'WSH');
    assert.equal(row.value_type, M.REC.RecordType.NONE, 'wide records leave the union NONE');
    assert.equal(row.EXTENDED_TYPE, 334);
    assert.equal(Buffer.compare(Buffer.from(row.EXTENDED_VALUE), recBytes[i]), 0, 'EXTENDED_VALUE is the WSH root bytes');
  });
  assert.throws(() => codec('WSH').encode(T(M.WSH.WSHT, { RETRIEVED_AT: retrievedAt })), /must be set/, 'WSH.QUERY is required');
  const bare = codec('WSH').decode(codec('WSH').encode(T(M.WSH.WSHT, { QUERY: 'q', HITS: [T(M.WSH.WSHHitT, { TITLE: 't', SNIPPET: 's', SOURCE_ID: 'duckduckgo' })] })));
  assert.equal(bare.HITS[0].URL, null, 'an unstated URL reads as absent');
  assert.deepEqual(bare.SOURCE_IDS, [], 'no providers stated reads as an empty list');
  const fbjson = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/WSH/main.fb.schema.json'), 'utf8'));
  for (const [table, sigs] of Object.entries(WSH_TABLES)) for (const sig of sigs) {
    const name = sig.split(':')[0];
    assert.ok(fbjson.definitions?.[table]?.properties?.[name]?.description?.trim(), `${table}.${name} has an fbjson description`);
  }

  console.log(`WEB-SEARCH-HITS E2E PASS ("${cap.query}" at ${retrievedAt}: ${back.HITS.length} hits from ${back.SOURCE_IDS.join(', ')}; `
    + `the JSON answer carried whole; JS/C++/Go byte parity; WSH wide ordinal 334)`);
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
