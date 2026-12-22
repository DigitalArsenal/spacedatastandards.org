#!/usr/bin/env node
// Space weather that was not given reads as NaN, never as a number (stack #3421).
//
// PCFSpaceWeather, PCFSolarIndices and PRWAtmosphereRequest used to fill 150 / 15 / 3 (or 0)
// into an omitted field. Proves, in JavaScript and in C++ on the same bytes:
//   a. a new object and an omitted field are NaN;
//   b. real values survive, including the old defaults (150, 15, 4, 3) and 0;
//   c. the append-only guard still refuses any other change to $PRW.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as flatbuffers from 'flatbuffers';
import * as PCF from '../../lib/js/PCF/main.js';
import * as PRW from '../../lib/js/PRW/main.js';
import { assertPrwAppendOnly } from '../checkPrwAppendOnly.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-space-weather-'));
const WEATHER = ['F107', 'F107_AVERAGE', 'AP_INDEX', 'KP_INDEX'];
const SOLAR = ['S10', 'S10_CENTRED_81', 'M10', 'M10_CENTRED_81', 'Y10', 'Y10_CENTRED_81', 'DTC_K'];
const ATMOSPHERE = ['F107', 'F107_AVERAGE', 'AP_INDEX'];
const CASES = [
  ['PCFSpaceWeather', PCF, WEATHER, [150, 150, 15, 3]],
  ['PCFSolarIndices', PCF, SOLAR, [0, 0, 0, 0, 0, 0, 0]],
  ['PRWAtmosphereRequest', PRW, ATMOSPHERE, [150, 150, 4]],
];

// Tables with a required EPOCH get one; it is not what this test is about.
const withEpoch = (ns, table) => {
  if ('EPOCH' in table) table.EPOCH = new ns.TIMInstantT();
  return table;
};
const pack = (table) => {
  const builder = new flatbuffers.Builder(256);
  builder.finish(table.pack(builder));
  return builder.asUint8Array().slice();
};
// Really absent from the wire: only the required EPOCH is written. (JavaScript's builder writes a
// NaN out even when NaN is the default, so packing an empty object would not test omission.)
const packOmitted = (ns, name) => {
  const builder = new flatbuffers.Builder(256);
  const table = ns[name];
  const epoch = table.addEpoch && new ns.TIMInstantT().pack(builder);
  table[`start${name}`](builder);
  if (epoch) table.addEpoch(builder, epoch);
  builder.finish(table[`end${name}`](builder));
  return builder.asUint8Array().slice();
};
const read = (ns, name, bytes) => ns[name][`getRootAs${name}`](new flatbuffers.ByteBuffer(bytes)).unpack();

try {
  const files = [];
  for (const [name, ns, fields, values] of CASES) {
    const empty = withEpoch(ns, new ns[`${name}T`]());
    for (const field of fields) assert.ok(Number.isNaN(empty[field]), `new ${name}T().${field} is not given`);
    const omitted = packOmitted(ns, name);
    for (const field of fields) assert.ok(Number.isNaN(read(ns, name, pack(empty))[field]), `${name}.${field} left empty reads NaN`);
    for (const field of fields) assert.ok(Number.isNaN(read(ns, name, omitted)[field]), `${name}.${field} omitted reads NaN`);

    const full = withEpoch(ns, new ns[`${name}T`]());
    fields.forEach((field, i) => { full[field] = values[i]; });
    const given = pack(full);
    fields.forEach((field, i) => assert.equal(read(ns, name, given)[field], values[i], `${name}.${field} survives`));

    for (const [kind, bytes] of [['omitted', omitted], ['given', given]]) {
      const file = path.join(tmp, `${name}.${kind}`);
      fs.writeFileSync(file, bytes);
      files.push({ name, fields, values, kind, file });
    }
  }

  const checks = files.map(({ name, fields, values, kind, file }) => `  { auto b = load("${file}"); auto t = flatbuffers::GetRoot<${name}>(b.data());\n${
    fields.map((f, i) => `    CHECK(${kind === 'omitted' ? `std::isnan(t->${f}())` : `t->${f}() == ${values[i]}`}, "${name}.${f} ${kind}");`).join('\n')} }`);
  fs.writeFileSync(path.join(tmp, 'read.cpp'), `#include <cmath>\n#include <cstdio>\n#include <cstdlib>\n#include <fstream>\n#include <iterator>\n#include <vector>
#include "PRW/main_generated.h"
#define CHECK(ok, what) if (!(ok)) { std::fprintf(stderr, "FAIL C++ %s\\n", what); return 1; }
static std::vector<char> load(const char* p) { std::ifstream f(p, std::ios::binary); return {std::istreambuf_iterator<char>(f), {}}; }
int main() {\n${checks.join('\n')}\n  return 0;\n}\n`);
  const include = process.env.FLATBUFFERS_INCLUDE;
  assert.ok(include, 'set FLATBUFFERS_INCLUDE to the FlatBuffers C++ include directory');
  execFileSync(process.env.CXX || 'c++', ['-std=c++17', '-I', path.join(root, 'lib/cpp'), '-I', include, 'read.cpp', '-o', 'read'], { cwd: tmp, stdio: 'inherit' });
  execFileSync(path.join(tmp, 'read'), { stdio: 'inherit' });

  const idl = fs.readFileSync(path.join(root, 'schema/PRW/main.fbs'), 'utf8');
  assert.throws(() => assertPrwAppendOnly(idl, idl.replace('CENTER_NAIF_ID:int = 399', 'CENTER_NAIF_ID:int = 398')), /changed/);
  assert.throws(() => assertPrwAppendOnly(idl, idl.replace('AP_INDEX:double = nan', 'AP_INDEX:double = 4')), /changed/);

  console.log(`PASS space weather not given: ${CASES.reduce((n, c) => n + c[2].length, 0)} fields, JavaScript and C++`);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
