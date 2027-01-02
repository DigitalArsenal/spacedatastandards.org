// The checks that every append-only release of many standards gets, whatever it adds.
//
//   a. IDL against the prior release, all standards: no table field, enum member, union arm or struct is removed,
//      moved or retyped, and the release adds exactly what `added` lists;
//   b. the cases together set every new field, and generated records together carry every member of every new or
//      longer enum; all go JS -> C++ -> Go -> JS through the generated bindings and encode to the same bytes again;
//      a copy that drops one field is caught, in C++ and in Go;
//   c. a record without the new fields, or with the new tables empty, reads their IDL defaults in every language;
//   d. JSON keys are the IDL names, and JSON -> binary gives the same record (flatc's own JSON prints 12 decimals, and 6 of a float);
//   e. the prior bindings read the new bytes with every old field unchanged, and the new bindings read theirs;
//   f. the published JSON schemas carry every new field and member.
//
// openWave() gives an E2E what it needs to write its records, and checkWave() checks them. A later release may append
// after this one: that the release adds nothing else is then no longer asked, as the later release's own E2E does.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile, execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import * as flatbuffers from 'flatbuffers';
import { FlatcRunner } from 'flatc-wasm';
import { FlatSQL } from 'flatsql';
import { binarySchema, frame, query, result } from '../../flatsql-binary.mjs';
import { loadSchemaInput } from '../../schemaGraph.mjs';
import { allArms, closure, completeWithDefaults, cppCopySource, goCopySource, kindOf, parseIdl, populate } from './idl-wire.mjs';

const started = Date.now();
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const schemaRoot = path.join(root, 'schema');
const RUNTIME = 'v25.12.19+incompatible';

// ---- How an E2E writes down what its release adds: a table or enum -> its declarations after the last released one.
export const doubles = (...names) => names.map((n) => `${n}:double=nan`);
export const floats = (...names) => names.map((n) => `${n}:float=nan`);
export const strings = (...names) => names.map((n) => `${n}:string`);
export const members = (first, ...names) => names.map((n, i) => `${n}=${first + i}`);
export const near = (a, b, relative, message) => assert.ok(Math.abs(a - b) <= relative * Math.abs(b), `${message}: ${a} against ${b}`);

/**
 * The bindings and the IDL of the standards in `added` (code -> type -> declarations), and what makes records of them.
 * `hidden` names, by code, union fields that the records leave unset: { REC: { Record: ['value'] } }. Without it the
 * copy programs would hold every standard there is. It also names released struct fields, which the copy programs do
 * not carry: { MOR: { MOR: ['WINDOWS'] } }. A record that sets one all the same fails the round trip.
 */
export async function openWave({ added, hidden = {} }) {
  const codes = Object.keys(added);
  const M = Object.fromEntries(await Promise.all(codes.map(async (c) => [c, await import(`../../../lib/js/${c}/main.js`)])));
  const models = Object.fromEntries(codes.map((c) => [c, parseIdl(schemaRoot, c)]));
  for (const [code, tables] of Object.entries(hidden)) for (const [name, fields] of Object.entries(tables)) {
    const table = models[code].tables.get(name);
    for (const f of fields) assert.ok(['union', 'struct'].includes(kindOf(models[code], table.fields.find((x) => x.name === f).elem)), `${name}.${f}`);
    table.fields = table.fields.filter((f) => !fields.includes(f.name));
  }
  /** Refuses a name the binding does not have, and rounds a float field to 32 bits. */
  const make = (code, table, fields = {}) => {
    const t = new M[code][`${table}T`]();
    const declared = new Map(models[code].tables.get(table).fields.map((f) => [f.name, f]));
    for (const [k, v] of Object.entries(fields)) {
      assert.ok(declared.has(k) && k in t, `${table}.${k} is a field`);
      t[k] = declared.get(k).elem === 'float' ? (Array.isArray(v) ? v.map(Math.fround) : Math.fround(v)) : v;
    }
    return t;
  };
  const each = (code, table, keys, rows) => rows.map((row) => make(code, table, Object.fromEntries(keys.map((k, i) => [k, row[i]]))));
  const encode = (code, record, L = M[code]) => {
    const b = new flatbuffers.Builder(1024);
    L[code][`finish${code}Buffer`](b, record.pack(b));
    return b.asUint8Array().slice();
  };
  const decode = (code, bytes, L = M[code]) => L[code][`getRootAs${code}`](new flatbuffers.ByteBuffer(new Uint8Array(bytes))).unpack();
  return { added, hidden, codes, M, models, make, each, encode, decode };
}

// ---- Helpers.
/** Waits for every promise, then throws the first failure: nothing still writes into tmp when it is removed. */
const settle = async (promises) => {
  const failed = (await Promise.allSettled(promises)).find((r) => r.status === 'rejected');
  if (failed) throw failed.reason;
};
const pool = (items, width, work) => {
  const queue = [...items];
  return settle(Array.from({ length: width }, async () => { while (queue.length) await work(queue.shift()); }));
};
/** A record as plain data. */
export const plain = (v) => (Array.isArray(v) ? v.map(plain) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([, x]) => typeof x !== 'function').map(([k, x]) => [k, plain(x)])) : v);
const same = (a, b, message) => assert.equal(Buffer.compare(Buffer.from(a), Buffer.from(b)), 0, message);
const signature = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}${f.def === null ? '' : `=${f.def}`}`;
const slots = (model) => new Map([
  ...[...model.tables].map(([n, t]) => [n, t.fields.map((f) => signature(f) + (f.required ? ' required' : ''))]),
  ...[...model.enums].map(([n, e]) => [n, e.members.map((m) => `${m.name}=${m.value}`)]),
  ...[...model.unions].map(([n, u]) => [n, u.arms.map((a) => `${a.name}:${a.type}`)]),
]);
/** The value the IDL gives a field nobody set. */
const idlDefault = (model, f) => {
  const kind = kindOf(model, f.elem);
  if (f.vector) return [];
  if (kind === 'string' || kind === 'table') return null;
  if (kind === 'enum') return f.def === null ? 0 : model.enums.get(f.elem).members.find((m) => m.name === f.def).value;
  if (f.elem === 'bool') return f.def === 'true';
  if (['ulong', 'long', 'uint64', 'int64'].includes(f.elem)) return BigInt(f.def ?? 0); // what JavaScript reads
  return f.def === null ? 0 : Number(f.def);
};
const isDefault = (model, f, v) => (f.vector ? v.length === 0 : Object.is(v, idlDefault(model, f)));
/** Calls visit(table, field, value) for every field of a record and of the tables in it. */
const walk = (model, table, record, visit) => {
  for (const f of model.tables.get(table).fields) {
    const v = record[f.name];
    visit(table, f, v);
    if (v !== null && kindOf(model, f.elem) === 'table') for (const x of f.vector ? v : [v]) walk(model, f.elem, x, visit);
  }
};
/** Every text a schema declares outside of its header lines. */
const body = (dir, code) => fs.readFileSync(path.join(dir, code, 'main.fbs'), 'utf8').split('END_HEADER').at(-1).trim();
const stripped = (dir, code) => body(dir, code).replace(/\/\/[^\n]*/g, '');
const version = (dir, code) => fs.readFileSync(path.join(dir, code, 'main.fbs'), 'utf8').match(/^\/\/ Version: (\d+)\.(\d+)\.(\d+)$/m)?.slice(1).map(Number);

/**
 * Checks the release. `release` and `prior` are versions such as '1.390.0'. `cases` is code -> name -> record, and
 * `required` gives, by code, the fields without which a record cannot be written. `unreferenced` lists enums that no
 * field has as its type. `control` is { code, name, field }: a new double or string that the case `name` sets, which the copy
 * that must be caught drops; a double in a table below the root also has { table, at }, where at(record) gives the
 * table's object. A standard listed in `added` with nothing carries what a standard it includes gains: its own file is
 * unchanged, and its cases are checked like the others. `together(read)` checks that the figures agree with each other, and `sql(ingest)` that
 * FlatSQL finds the records: ingest(code) resolves to a function that runs a statement and gives its rows.
 */
export async function checkWave(wave, { release, prior, cases, required = {}, unreferenced = [], control, together, sql }) {
  const { added, hidden, codes, M, models, make, encode, decode } = wave;
  assert.deepEqual(Object.keys(cases).sort(), [...codes].sort(), 'every changed standard has cases');
  const unreferencedEnums = new Set(unreferenced);
  // The latest release adds exactly what is listed. After a later one, only the listed slots are asked for.
  const latest = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version.split('+')[0] === release;
  const isNewField = (code, table, field) => Boolean(added[code][table]?.some((a) => a.startsWith(`${field}:`)));
  /** The smallest record of a standard, with none of the new fields. */
  const bare = (code) => make(code, code, required[code]);
  /** Whether a table is one that the release adds or extends, or can hold one of the standard's own at any depth. A
   *  released table with a required field is not entered: only a case can fill it. */
  const isAdded = (table) => Object.values(added).some((add) => table in add);
  const reaches = (code, table, seen = new Set()) => {
    if (isAdded(table)) return true;
    const { fields } = models[code].tables.get(table);
    if (seen.has(table) || fields.some((f) => f.required)) return false;
    seen.add(table);
    return fields.some((f) => kindOf(models[code], f.elem) === 'table' && (f.elem in added[code] || reaches(code, f.elem, seen)));
  };
  /** The bare record with every table that the release adds or extends present and empty. */
  const hollow = (code, table = code, above = []) => {
    const record = table === code ? bare(code) : make(code, table);
    for (const f of models[code].tables.get(table).fields) {
      if (kindOf(models[code], f.elem) !== 'table' || above.includes(f.elem) || !reaches(code, f.elem)) continue;
      const inner = hollow(code, f.elem, [...above, table]);
      record[f.name] = f.vector ? [inner] : inner;
    }
    return record;
  };
  /** Plain data without the hidden fields, which must be unset. */
  const seenPlain = (code, record) => {
    const names = new Set(Object.values(hidden[code] ?? {}).flat().flatMap((f) => [f, `${f}_type`]));
    const strip = (v) => (Array.isArray(v) ? v.map(strip) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([k, x]) => {
      if (names.has(k)) assert.ok(x === null || x === 0 || (Array.isArray(x) && x.length === 0), `${k} is unset`);
      return !names.has(k);
    }).map(([k, x]) => [k, strip(x)])) : v);
    return strip(plain(record));
  };

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-wave-'));
  const run = (cmd, args, cwd = tmp) => promisify(execFile)(cmd, args, { cwd, encoding: 'utf8', maxBuffer: 1 << 28 })
    .then((r) => r.stdout, (e) => { throw new Error(`${cmd} ${args.slice(0, 6).join(' ')}: ${String(e.stderr || e.message).slice(-3000)}`); });
  try {
    // ---- a. The IDL, every standard at once: $REC includes them all.
    const priorRoot = path.join(tmp, 'prior'), priorSchema = path.join(priorRoot, 'schema'), PRIOR = `v${prior}`;
    fs.mkdirSync(priorRoot);
    const released = new Set(execFileSync('git', ['-C', root, 'ls-tree', '--name-only', `${PRIOR}:schema`], { encoding: 'utf8' }).trim().split('\n'));
    const known = codes.filter((c) => released.has(c));
    execFileSync('git', ['-C', root, 'archive', '-o', path.join(tmp, 'prior.tar'), PRIOR, 'schema', ...known.map((c) => `lib/js/${c}`)]);
    execFileSync('tar', ['-xf', path.join(tmp, 'prior.tar'), '-C', priorRoot]);
    fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
    fs.writeFileSync(path.join(tmp, 'package.json'), '{"type":"module"}');

    const nowAll = parseIdl(schemaRoot, 'REC'), wasAll = parseIdl(priorSchema, 'REC');
    const now = slots(nowAll), was = slots(wasAll);
    for (const [name, old] of was) assert.deepEqual(now.get(name)?.slice(0, old.length), old, `${name}: every released slot is where it was, as it was`);
    for (const [name, e] of wasAll.enums) assert.equal(nowAll.enums.get(name).base, e.base, `${name}: same width on the wire`);
    const structs = (dir) => fs.readdirSync(dir).filter((c) => fs.existsSync(path.join(dir, c, 'main.fbs'))).flatMap((c) => [...stripped(dir, c).matchAll(/\bstruct\s+(\w+)[^{]*\{([^}]*)\}/g)].map((m) => [m[1], m[2].replace(/\s+/g, '')]));
    const structsNow = new Map(structs(schemaRoot));
    for (const [name, text] of structs(priorSchema)) assert.equal(structsNow.get(name), text, `struct ${name} is unchanged`);
    const roots = (dir, code) => [...stripped(dir, code).matchAll(/\b(root_type\s+\w+|file_identifier\s+"[^"]*")\s*;/g)].map((m) => m[1].replace(/\s+/g, ' '));
    const priorCodes = [...released].filter((c) => fs.existsSync(path.join(priorSchema, c, 'main.fbs')));
    for (const code of priorCodes) assert.deepEqual(roots(schemaRoot, code), roots(priorSchema, code), `$${code}: same root and file identifier`);

    const listed = new Map(codes.flatMap((code) => Object.entries(added[code])));
    if (latest) {
      for (const [name, all] of now) assert.deepEqual(all.slice(was.get(name)?.length ?? 0), listed.get(name) ?? [], `${name}: ${release} adds what is listed and nothing else`);
      for (const code of priorCodes) if (!codes.includes(code)) assert.equal(body(schemaRoot, code), body(priorSchema, code), `$${code}: not touched`);
    }

    const fieldNames = new Set([...nowAll.tables.values()].flatMap((t) => t.fields.map((f) => `${f.elem}/${f.name.replaceAll('_', '').toLowerCase()}`)));
    let fields = 0, tables = 0, enums = 0, memberCount = 0;
    for (const code of codes) {
      for (const [name, add] of Object.entries(added[code])) {
        const from = was.get(name)?.length ?? 0;
        assert.deepEqual(now.get(name)?.slice(from, from + add.length), add, `$${code} ${name}: the additions of ${release}, in order`);
        if (nowAll.enums.has(name)) { memberCount += add.length; enums += from ? 0 : 1; } else { fields += add.length; tables += from ? 0 : 1; }
        for (const f of nowAll.tables.get(name)?.fields.slice(from) ?? []) assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `${name}.${f.name}: UPPER_SNAKE_CASE`);
        if (!from && nowAll.enums.has(name)) assert.ok(!fieldNames.has(`${name}/${name.toLowerCase()}`), `${name}: no field of this type carries the enum's name`);
        if (nowAll.enums.has(name)) for (const m of nowAll.enums.get(name).members) assert.ok(!['MIN', 'MAX'].includes(m.name.toUpperCase()), `${name}.${m.name}: not reserved`);
      }
      const v = version(schemaRoot, code);
      if (!released.has(code)) {
        assert.ok(v, `$${code}: has a version`);
        assert.deepEqual(roots(schemaRoot, code), [`root_type ${code}`, `file_identifier "$${code}"`], `$${code}: root and file identifier`);
        continue;
      }
      if (Object.keys(added[code]).length === 0) {
        if (latest) assert.equal(body(schemaRoot, code), body(priorSchema, code), `$${code}: carries the additions and is not touched`);
        continue;
      }
      const w = version(priorSchema, code);
      assert.ok(v[0] === w[0] && (v[1] > w[1] || (v[1] === w[1] && v[2] > w[2])), `$${code}: version ${w.join('.')} -> ${v.join('.')}`);
    }

    // ---- The messages: the cases, a bare record, and generated records that step through every enum member.
    const messages = {};
    let generated = 0;
    for (const code of codes) {
      const model = models[code];
      messages[code] = [...Object.entries(cases[code]), ['bare', bare(code)], ['hollow', hollow(code)]];
      const set = new Set(), used = new Set();
      for (const record of Object.values(cases[code])) walk(model, code, record, (table, f, v) => { if (!isDefault(model, f, v)) set.add(`${table}.${f.name}`); });
      for (const [name, add] of Object.entries(added[code])) if (model.tables.has(name)) for (const a of add) {
        const at = `${name}.${a.split(':')[0]}`;
        assert.ok(set.has(at), `$${code}: a case sets ${at}`);
      }
      const own = Object.keys(added[code]).filter((n) => model.enums.has(n));
      const steps = Math.max(2, ...own.map((n) => model.enums.get(n).members.length));
      for (let step = 1; step <= steps; step += 1) { messages[code].push([`all${step}`, populate(model, M[code], code, new Set(), { n: step })]); generated += 1; }
      for (const [, record] of messages[code]) walk(model, code, record, (_t, f, v) => { if (own.includes(f.elem)) for (const x of f.vector ? v : [v]) used.add(`${f.elem}=${x}`); });
      for (const name of own) for (const m of model.enums.get(name).members) {
        assert.equal(M[code][name][m.name], m.value, `${name}.${m.name} in the binding`);
        if (!unreferencedEnums.has(name)) assert.ok(used.has(`${name}=${m.value}`), `$${code}: a record carries ${name}.${m.name}`);
      }
    }

    // ---- b. JS -> C++ -> Go -> JS. One C++ program per standard, one Go program for all.
    const go = JSON.parse(await run('go', ['mod', 'download', '-json', `github.com/google/flatbuffers@${RUNTIME}`]));
    const include = process.env.FLATBUFFERS_INCLUDE || path.join(go.Dir, 'include');
    assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'FlatBuffers C++ headers');
    const drop = (source, line) => { assert.match(source, line, `the control finds ${line}`); return source.replace(line, ''); };
    const jobs = [...codes.map((code) => ({ code, tag: code })), { code: control.code, tag: 'control', control: true }];
    const file = (tag, name, leg) => path.join(tmp, `${tag}.${name}.${leg}`);
    fs.writeFileSync(path.join(tmp, 'go.mod'), `module wave\n\ngo 1.21\n\nrequire github.com/google/flatbuffers ${RUNTIME}\n`);
    for (const job of jobs) {
      const model = models[job.code];
      const populated = closure(model, job.code, { arms: allArms });
      let cpp = cppCopySource({ model, root: job.code, include: `${job.code}/main_generated.h`, populated });
      let goSource = goCopySource({ model, root: job.code, pkg: job.code, populated });
      if (job.control) {
        cpp = drop(cpp, new RegExp(`(if \\(s->${control.field}\\(\\)\\) )?x\\.add_${control.field}\\([^;]*\\);`));
        goSource = drop(goSource, new RegExp(`${control.table ?? control.code}Add${control.field}\\(b, (s\\.${control.field}\\(\\)|\\w+)\\)`));
      }
      for (const [name, record] of messages[job.code]) fs.writeFileSync(file(job.tag, name, 'js'), encode(job.code, record));
      // The headers below define TIME_UTC, BYTE_ORDER and friends as macros, which hide fields of released standards.
      fs.writeFileSync(path.join(tmp, `${job.tag}.cpp`), `#include <cmath>\n#include <ctime>\n#include <flatbuffers/flatbuffers.h>\n#undef DOMAIN\n#undef TIME_UTC\n#undef BYTE_ORDER\n${cpp}`);
      fs.cpSync(path.join(root, 'lib/go', job.code), path.join(tmp, job.tag), { recursive: true });
      fs.writeFileSync(path.join(tmp, job.tag, 'wire_e2e.go'), goSource);
      // The control's Go copy reads the JS bytes, so that each language is caught by itself.
      fs.writeFileSync(path.join(tmp, `${job.tag}.pairs`), messages[job.code].flatMap(([n]) => [file(job.tag, n, job.control ? 'js' : 'cpp.fb'), file(job.tag, n, 'go.fb')]).join('\n'));
    }
    fs.mkdirSync(path.join(tmp, 'all'));
    fs.writeFileSync(path.join(tmp, 'all/main.go'), ['package main', 'import (', ' "os"', ' "strings"', ...jobs.map((j) => ` p${j.tag} "wave/${j.tag}"`), ')',
      'func pairs(tag string) []string { b, err := os.ReadFile(tag + ".pairs"); if err != nil { panic(err) }; return strings.Split(string(b), "\\n") }',
      'func main() {', ...jobs.map((j) => ` p${j.tag}.WireE2E(pairs("${j.tag}"))`), '}', ''].join('\n'));
    // The largest programs first, on at most half of the processors: the last one to finish sets the time.
    const bySize = jobs.map((j) => [fs.statSync(path.join(tmp, `${j.tag}.cpp`)).size, j]).sort((x, y) => y[0] - x[0]).map(([, j]) => j);
    await settle([
      run('go', ['build', '-mod=mod', '-o', 'copy-go', './all']),
      pool(bySize, Math.max(2, Math.floor(os.availableParallelism() / 2)), async ({ code, tag }) => {
        await run(process.env.CXX || 'c++', ['-std=c++17', '-O0', '-I', include, '-I', path.join(root, 'lib/cpp'), `${tag}.cpp`, '-o', `${tag}.copy`]);
        await run(path.join(tmp, `${tag}.copy`), messages[code].flatMap(([n]) => [file(tag, n, 'js'), file(tag, n, 'cpp.fb')]));
      }),
    ]);
    await run(path.join(tmp, 'copy-go'), []);

    let copies = 0;
    const wire = {};
    for (const code of codes) for (const [name, record] of messages[code]) {
      const js = fs.readFileSync(file(code, name, 'js'));
      assert.ok(M[code][code].bufferHasIdentifier(new flatbuffers.ByteBuffer(new Uint8Array(js))), `$${code} ${name}: file identifier`);
      assert.deepStrictEqual(decode(code, js), record, `$${code} ${name}: JavaScript reads back what it wrote`);
      for (const leg of ['cpp.fb', 'go.fb']) {
        const back = decode(code, fs.readFileSync(file(code, name, leg)));
        assert.deepStrictEqual(back, record, `$${code} ${name}: ${leg} has every field`);
        same(encode(code, back), js, `$${code} ${name}: ${leg} encodes to the same bytes`);
        copies += 1;
      }
      (wire[code] ??= {})[name] = js;
    }
    for (const leg of ['cpp.fb', 'go.fb']) {
      const back = decode(control.code, fs.readFileSync(file('control', control.name, leg)));
      const unset = (control.at?.(back) ?? back)[control.field];
      assert.ok(unset === null || Number.isNaN(unset));
      assert.throws(() => assert.deepStrictEqual(back, cases[control.code][control.name]), `a field dropped on the way through ${leg} is caught`);
    }

    // ---- c. What nobody stated reads as the IDL's default, in every language.
    let defaults = 0;
    for (const code of codes) for (const leg of ['js', 'cpp.fb', 'go.fb']) for (const name of ['bare', 'hollow']) {
      const model = models[code];
      walk(model, code, decode(code, fs.readFileSync(file(code, name, leg))), (table, f, v) => {
        // A required field is always stated.
        if (f.required || !isNewField(code, table, f.name) || (name === 'hollow' && kindOf(model, f.elem) === 'table')) return;
        assert.ok(isDefault(model, f, v), `$${code} ${table}.${f.name}: ${v} through ${leg} when not stated`);
        defaults += 1;
      });
    }
    assert.ok(defaults > 3 * fields, 'the defaults inside the new tables are read too');

    // ---- What the records mean together.
    await together((code, name) => decode(code, wire[code][name]), wire);

    // ---- d. JSON, and f. the published JSON schemas.
    const flatc = await FlatcRunner.init();
    let keys = 0;
    for (const code of codes) {
      const input = await loadSchemaInput(code);
      const names = new Set([...[...models[code].tables.values()].flatMap((t) => t.fields.map((f) => f.name)), ...Object.values(hidden[code] ?? {}).flat()]);
      for (const name of Object.keys(cases[code])) {
        const json = flatc.generateJSON(input, { path: `/${code}-${name}.bin`, data: new Uint8Array(wire[code][name]) }, { strictJson: true, sizePrefix: false });
        const check = (v) => {
          if (Array.isArray(v)) v.forEach(check);
          else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) { assert.ok(names.has(k) && (k === k.toUpperCase() || code === 'REC'), `$${code} ${name}: JSON key ${k} is the IDL name`); keys += 1; check(x); }
        };
        check(JSON.parse(json.replace(/([:[,]\s*)-?nan\b/g, '$1null')));
        const fromJson = (text) => seenPlain(code, decode(code, flatc.generateBinary(input, text, { sizePrefix: false })));
        const record = seenPlain(code, cases[code][name]);
        // JSON written by a program keeps every digit, those of a 64-bit integer too. flatc's own JSON prints 12 decimals of a double and 6 of a float.
        const stated = JSON.stringify(record, (_k, v) => (v === null || Number.isNaN(v) ? undefined : typeof v === 'bigint' ? JSON.rawJSON(String(v)) : v));
        assert.deepStrictEqual(fromJson(stated), record, `$${code} ${name}: JSON -> binary`);
        const decimals = (v, type) => (type === 'float' || type === 'float32' ? Math.fround(Number(v.toFixed(6))) : Number(v.toFixed(12)));
        const printed = (v, type) => {
          if (Array.isArray(v)) return v.map((x) => printed(x, type));
          if (typeof v === 'number') return ['float', 'float32', 'double', 'float64'].includes(type) ? decimals(v, type) : v;
          if (!v || typeof v !== 'object') return v;
          const table = models[code].tables.get(v.constructor.name.slice(0, -1)); // the object of table X is an XT
          return Object.fromEntries(table.fields.filter((f) => f.name in v).map((f) => [f.name, printed(v[f.name], f.elem)]));
        };
        assert.deepEqual(fromJson(json), printed(cases[code][name], code), `$${code} ${name}: binary -> JSON of flatc -> binary, to the decimals it prints`);
      }
      for (const at of [`lib/fbjson/${code}/main.fb.schema.json`, `lib/json/${code}/main.schema.json`]) {
        const { definitions } = JSON.parse(fs.readFileSync(path.join(root, at), 'utf8'));
        for (const [name, add] of Object.entries(added[code])) for (const a of add) {
          const [id] = a.split(/[:=]/);
          assert.ok(models[code].enums.has(name) ? definitions[name]?.enum?.includes(id) : definitions[name]?.properties?.[id], `${at}: ${name}.${id}`);
        }
      }
    }

    // ---- e. Across releases, both ways.
    const subset = (old, neu, at) => {
      if (Array.isArray(old)) { assert.equal(old.length, neu.length, at); old.forEach((x, i) => subset(x, neu[i], `${at}[${i}]`)); }
      else if (old && typeof old === 'object') for (const k of Object.keys(old)) subset(old[k], neu[k], `${at}.${k}`);
      else assert.ok(Object.is(old, neu), `${PRIOR} reads ${at} as ${old}, not ${neu}`);
    };
    let crossed = 0;
    for (const code of known) {
      const Old = await import(pathToFileURL(path.join(priorRoot, `lib/js/${code}/main.js`)));
      for (const [name] of messages[code]) {
        const old = decode(code, wire[code][name], Old);
        subset(plain(old), plain(decode(code, wire[code][name])), `$${code} ${name}`);
        crossed += 1;
        if (name.startsWith('all')) continue; // these carry unions, which completeWithDefaults leaves out
        assert.deepStrictEqual(seenPlain(code, decode(code, encode(code, old, Old))), completeWithDefaults(models[code], M[code], code, seenPlain(code, old)), `$${code} ${name}: a ${PRIOR} record reads with every new field at its default`);
      }
    }

    // ---- FlatSQL: the new fields are columns.
    const db = await FlatSQL.open({ root: path.join(tmp, 'flatsql') });
    await sql(async (code) => {
      await db.registerSchema({ name: code, fileIdentifier: `$${code}`, bfbs: binarySchema(flatc, await loadSchemaInput(code)) });
      for (const name of Object.keys(cases[code])) result(await db.ingest(code, frame(new Uint8Array(wire[code][name]))));
      return async (statement) => (await query(db, statement)).rows;
    });
    await db.close();

    const count = codes.reduce((n, c) => n + Object.keys(cases[c]).length, 0);
    console.log(`PASS SDS ${release}: ${was.size} types of ${PRIOR} keep every slot${latest ? ' and nothing unlisted is added' : ''}; ${codes.filter((c) => Object.keys(added[c]).length).length} standards (${codes.length - known.length} new) gain ${fields} fields, ${tables} tables, ${enums} enums and ${memberCount} members`);
    console.log(`  ${count} cases, ${2 * codes.length} empty and ${generated} generated records: ${copies} copies through C++ and Go encode to the same bytes; a dropped field is caught in both`);
    console.log(`  ${keys} JSON keys are IDL names; ${crossed} records read by the ${PRIOR} bindings; ${defaults} unstated fields read their defaults; ${((Date.now() - started) / 1000).toFixed(1)} s`);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}
