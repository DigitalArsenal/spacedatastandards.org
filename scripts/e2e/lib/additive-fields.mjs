// Shared checks for an additive change to one standard's IDL (SDN stack #3398 family).
//   a. every field of each changed table is unchanged and in place against the last release, and exactly the listed
//      fields are appended, last; each changed enum only gains the listed members, last; no type is added or removed;
//   b. a record with every new field set goes JSON -> binary -> JSON through flatc and comes back equal;
//   c. a record without the new fields leaves each new field unset (flatc omits a default; the IDL default is asserted in a.);
//   d. the previous release's schema reads the new bytes with every old field unchanged;
//   e. every JSON key is an UPPER_SNAKE IDL field name.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { FlatcRunner } from 'flatc-wasm';

const strip = (t) => t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');
const declared = (text, table) => {
  const body = strip(text).match(new RegExp(`\\btable\\s+${table}\\s*\\{([^}]*)\\}`))?.[1];
  assert.ok(body, `schema declares ${table}`);
  return body.split(';').map((f) => f.trim()).filter(Boolean).map((f) => {
    const m = f.match(/^(\w+)\s*:\s*(\[?\w+\]?)\s*(?:=\s*([^()]+?))?\s*(?:\(([^)]*)\))?$/s);
    assert.ok(m, `cannot parse ${table} field "${f}"`);
    return `${m[1]}:${m[2]}=${m[3] ?? ''}(${m[4] ?? ''})`;
  });
};
const members = (text, en) => {
  const body = strip(text).match(new RegExp(`\\benum\\s+${en}\\s*:\\s*\\w+\\s*(?:\\([^)]*\\))?\\s*\\{([^}]*)\\}`))?.[1];
  assert.ok(body, `schema declares enum ${en}`);
  return body.split(',').map((x) => x.trim()).filter(Boolean);
};
const typeNames = (text) => [...strip(text).matchAll(/^\s*(?:table|struct|enum|union)\s+(\w+)/gm)].map((m) => m[1]);
// The value `v` as the previous schema shows it: only the keys it knows.
const onlyKeysOf = (old, v) => (Array.isArray(old) ? old.map((x, i) => onlyKeysOf(x, v[i])) : old && typeof old === 'object' ? Object.fromEntries(Object.keys(old).map((k) => [k, onlyKeysOf(old[k], v[k])])) : v);
const NAN = /([:[,]\s*)-?nan\b/g;
const git = (root, args) => execFileSync('git', ['-C', root, ...args], { encoding: 'utf8', maxBuffer: 1 << 26 });

/**
 * o.root: checkout root. o.prior: git ref of the last release. o.code: standard code.
 * o.newTypes: names of types the change adds (default none). o.tables: table -> exact appended declarations. o.enums: enum -> exact appended members.
 * o.later: what later releases append after that, as exactly: { tables: table -> declarations, types: names }.
 * o.full: JSON of a record with every new field set. o.bare: JSON of a record with none of them.
 * o.oldReads: field -> value the previous schema shows for a new enum member (its number). o.newFields(json) / o.defaultsOf(json): pick the new fields from a decoded record. o.defaults: their values when unset.
 */
export async function checkAdditive(o) {
  const { root, prior, code } = o;
  const now = fs.readFileSync(path.join(root, 'schema', code, 'main.fbs'), 'utf8');
  const was = git(root, ['show', `${prior}:schema/${code}/main.fbs`]);
  let appended = 0;
  for (const [table, add] of Object.entries(o.tables)) {
    const w = declared(was, table), n = declared(now, table);
    assert.deepEqual(n.slice(0, w.length), w, `${table}: every released slot unchanged, in place`);
    assert.deepEqual(n.slice(w.length), [...add, ...(o.later?.tables[table] ?? [])], `${table}: exactly the new fields appended, last`);
    for (const d of add) assert.match(d.split(':')[0], /^[A-Z][A-Z0-9_]*$/, `${table}.${d}: UPPER_SNAKE_CASE`);
    appended += add.length;
  }
  for (const [en, add] of Object.entries(o.enums)) {
    const w = members(was, en), n = members(now, en);
    assert.deepEqual(n.slice(0, w.length), w, `${en}: every released member unchanged, in place`);
    assert.deepEqual(n.slice(w.length), add, `${en}: exactly the new members appended, last`);
  }
  assert.match(now, new RegExp(`^file_identifier "\\$${code}";$`, 'm'), `${code}: file identifier unchanged`);
  const added = o.newTypes ?? [], later = o.later?.types ?? [];
  assert.deepEqual(typeNames(now).filter((t) => later.includes(t)), later, `${code}: exactly the types of later releases`);
  assert.deepEqual(typeNames(now).filter((t) => !added.includes(t) && !later.includes(t)), typeNames(was), `${code}: no type removed or reordered`);
  assert.deepEqual(typeNames(now).filter((t) => added.includes(t)), added, `${code}: exactly the listed types added`);
  for (const t of added) assert.ok(!typeNames(was).includes(t), `${code}: ${t} is new`);

  const filesOf = (get) => {
    const files = {}, seen = new Set();
    const visit = (c) => {
      if (seen.has(c)) return;
      seen.add(c);
      const text = get(c);
      files[`/schema/${c}/main.fbs`] = text;
      for (const m of text.matchAll(/^include "\.\.\/(\w+)\/main\.fbs";$/gm)) visit(m[1]);
    };
    visit(code);
    return { entry: `/schema/${code}/main.fbs`, files };
  };
  const nowIn = filesOf((c) => fs.readFileSync(path.join(root, 'schema', c, 'main.fbs'), 'utf8'));
  const wasIn = filesOf((c) => git(root, ['show', `${prior}:schema/${c}/main.fbs`]));
  const flatc = await FlatcRunner.init();
  const toBin = (schema, json) => flatc.generateBinary(schema, typeof json === 'string' ? json : JSON.stringify(json));
  const toJson = (schema, bin) => JSON.parse(flatc.generateJSON(schema, { path: `/${code}.bin`, data: bin }, { strictJson: true }).replace(NAN, '$1"NaN"'));

  const known = new Set(Object.values(nowIn.files).flatMap((t) => [...strip(t).matchAll(/^\s*([A-Z][A-Z0-9_]*)\s*:/gm)].map((m) => m[1])));
  let keys = 0;
  const walk = (v) => {
    if (Array.isArray(v)) return v.forEach(walk);
    if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) { assert.ok(known.has(k) && k === k.toUpperCase(), `JSON key ${k} is an IDL field name`); keys += 1; walk(x); }
  };

  const fullBin = toBin(nowIn, o.full);
  const back = toJson(nowIn, fullBin);
  walk(back);
  assert.deepStrictEqual(o.newFields(back), o.newFields(o.full), 'every new field survives JSON -> binary -> JSON');
  assert.deepStrictEqual(toJson(nowIn, toBin(nowIn, back)), back, 'the decoded record re-encodes to the same record');
  const bareBack = toJson(nowIn, toBin(nowIn, o.bare));
  walk(bareBack);
  assert.deepStrictEqual(o.defaultsOf(bareBack), o.defaults, 'an unset new field reads its IDL default');
  const old = toJson(wasIn, fullBin);
  let oldKeys = 0;
  for (const [k, v] of Object.entries(old)) {
    if (o.oldReads && k in o.oldReads) { assert.deepStrictEqual(v, o.oldReads[k], `${prior} reads the new enum member ${k} as its number`); oldKeys += 1; continue; }
    assert.deepStrictEqual(v, onlyKeysOf(v, back[k]), `${prior} reads ${k} unchanged`); oldKeys += 1; }
  return { appended, keys, oldKeys };
}
