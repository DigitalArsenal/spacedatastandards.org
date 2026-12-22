#!/usr/bin/env node
// $ROC states an engine's exhaust with its sources, and $PFT is a trail that any clock time draws directly (#153).
//
// Proves, in JavaScript and in C++ on the same bytes:
//   a. an exhaust figure of 0 is data, one that is not stated is NaN, and its source survives;
//   b. the fields of STAGE and ENGINE from before this change keep their wire slots, in both directions;
//   c. the closed rule of $PFT, evaluated in both languages, gives the same puff at the same clock time, read forward,
//      backward or by jumps, without a break where the rise ends;
//   d. a trail without wind says so, and matter that stays has no end;
//   e. a $PFT travels in a $REC under its wide ordinal.
// C++ is skipped, and said to be, only when no compiler is installed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as flatbuffers from 'flatbuffers';
import * as PFT from '../../lib/js/PFT/main.js';
import * as REC from '../../lib/js/REC/main.js';
import * as ROC from '../../lib/js/ROC/main.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-pft-'));

const make = (Type, fields) => {
  const table = new Type();
  for (const [name, value] of Object.entries(fields)) {
    assert.ok(name in table, `${Type.name}.${name} exists`);
    table[name] = value;
  }
  return table;
};
const pack = (module, code, table) => {
  const builder = new flatbuffers.Builder(1024);
  module[code][`finish${code}Buffer`](builder, table.pack(builder));
  return builder.asUint8Array().slice();
};
const read = (module, code, bytes) => module[code][`getRootAs${code}`](new flatbuffers.ByteBuffer(bytes)).unpack();

// ── $ROC ───────────────────────────────────────────────────────────────────
const NUMBERS = ['THRUST_SEA_LEVEL_N', 'THRUST_VACUUM_N', 'SPECIFIC_IMPULSE_SEA_LEVEL_S', 'SPECIFIC_IMPULSE_VACUUM_S', 'NOZZLE_EXIT_DIAMETER_M',
  'NOZZLE_EXIT_PRESSURE_PA', 'EXHAUST_EXIT_TEMPERATURE_K', 'EXHAUST_SPECIFIC_HEAT_RATIO', 'EXHAUST_HEAT_RELEASE_J_PER_KG',
  'SOOT_MASS_FRACTION', 'ALUMINA_MASS_FRACTION', 'WATER_MASS_FRACTION', 'WATER_AFTERBURNED_MASS_FRACTION'];
const engine = { ENGINE_NAME: 'Example', TYPE: ROC.ENGINE_TYPE.LIQUID, THRUST: 845000, COUNT: 9, SPECIFIC_IMPULSE_VACUUM_S: 312, ALUMINA_MASS_FRACTION: 0, OXIDIZER: 'LOX', FUEL: 'RP-1' };
const source = { FIELDS: ['ALUMINA_MASS_FRACTION'], BASIS: ROC.rocFigureBasis.PUBLISHED, CITATION: 'Example user guide, table 1', URL: 'https://example.org/guide.pdf', NOTES: null };
const rocBytes = pack(ROC, 'ROC', make(ROC.ROCT, { NAME: 'Example', STAGES: [make(ROC.STAGET, {
  STAGE_NUMBER: 1, FUEL_TYPE: 'RP-1', THRUST: 7607000, BURN_DURATION: 158, DRY_MASS_KG: 22200,
  ENGINES: [make(ROC.ENGINET, { ...engine, FIGURE_SOURCES: [make(ROC.ROCFigureSourceT, source)] })],
})] }));

// ── $PFT ───────────────────────────────────────────────────────────────────
const M = PFT.pftMatter;
const EPOCH = '2026-01-01T00:00:00Z';
const puff = {
  RELEASE_TIME_S: 40, LATITUDE_DEG: 28.6, LONGITUDE_DEG: -80.6, ALTITUDE_M: 5000, SHAPE: PFT.pftReleaseShape.LINE, STAGE_NUMBER: 1,
  RELEASED_MASS_KG: 1500, AXIS_E_M: 30, AXIS_N_M: 40, AXIS_U_M: 90, INITIAL_RADIUS_M: 6, GROWTH_EXPONENT: 3, GROWTH_COEFFICIENT: 90,
  STABILITY_PER_S: 0.0115, RISE_END_S: Math.PI / 0.0115, ENTRAINMENT: 0.2, DIFFUSIVITY_H_M2_PER_S: 10, DIFFUSIVITY_V_M2_PER_S: 10,
  EXPANSION_H_M_PER_S: 0.5, WIND_KNOWN: true, RISE_WIND_E_M_PER_S: 8, RISE_WIND_N_M_PER_S: -3, WIND_E_M_PER_S: 11, WIND_N_M_PER_S: -4,
  SHEAR_E_PER_S: 0.004, SHEAR_N_PER_S: -0.001, VISIBLE_UNTIL_S: 900, RISE_DISPERSION: 0.7, RELEASE_DURATION_S: 4,
};
const soot = { MATTER: M.SOOT, MASS_KG: 0.4, EXTINCTION_AREA_M2: 4000 };
const water = { MATTER: M.CONDENSED_WATER, MASS_KG: 60, EXTINCTION_AREA_M2: 49000, SETTLING_M_PER_S: 0.0005, ONSET_S: 2, PEAK_S: 6, END_S: 70, DECAY_EXPONENT: 1.4 };
const still = { ...puff, RELEASE_TIME_S: 0, SHAPE: PFT.pftReleaseShape.BALL, GROWTH_EXPONENT: 4, AXIS_E_M: 0, AXIS_N_M: 0, AXIS_U_M: 0, RISE_DISPERSION: 0, RELEASE_DURATION_S: 0, STABILITY_PER_S: 0, RISE_END_S: 200,
  WIND_KNOWN: false, RISE_WIND_E_M_PER_S: 0, RISE_WIND_N_M_PER_S: 0, WIND_E_M_PER_S: 0, WIND_N_M_PER_S: 0, SHEAR_E_PER_S: 0, SHEAR_N_PER_S: 0 };
const loaded = (fields) => make(PFT.PFTPuffT, { ...fields, LOADS: [soot, water].map((l) => make(PFT.PFTLoadT, l)) });
const trail = make(PFT.PFTT, {
  TRAIL_ID: 'example:trail', SOURCE_KIND: PFT.pftSourceKind.LAUNCH_EXHAUST, EPOCH, PUFFS: [loaded(still), loaded(puff)], VISIBLE_OPTICAL_DEPTH: 0.02,
  ASSUMPTIONS: [make(PFT.PFTAssumptionT, { SUBJECT: 'visible depth', STATEMENT: 'Counts as gone from sight.', VALUE: 0.02 })],
  MISSING_INPUTS: [make(PFT.PFTMissingInputT, { INPUT: PFT.pftInput.WIND, FROM_ALTITUDE_M: 0, TO_ALTITUDE_M: 100, NOTE: 'No wind near the ground.' })],
});
const pftBytes = pack(PFT, 'PFT', trail);

// The rule in the header of schema/PFT/main.fbs, for a clock time t in s after EPOCH: the state and optical depth.
const state = (p, t) => {
  const age = t - p.RELEASE_TIME_S, D = p.RELEASE_DURATION_S;
  const q = D > 0 ? Math.min(1, Math.max(0, age / D + 0.5)) : age < 0 ? 0 : 1;
  if (q === 0) return null;
  const a = Math.max(0, age);
  const N = p.STABILITY_PER_S, n = p.GROWTH_EXPONENT, b = Math.min(a, p.RISE_END_S);
  const s = N === 0 ? b * b / 2 : 2 * Math.sin(N * b / 2) ** 2 / N ** 2;
  const R = (p.INITIAL_RADIUS_M ** n + p.GROWTH_COEFFICIENT * s) ** (1 / n);
  const h = Math.sqrt(R * R / 4 + 2 * p.DIFFUSIVITY_H_M2_PER_S * a + (p.EXPANSION_H_M_PER_S * a) ** 2);
  const v = Math.sqrt(R * R / 4 + 2 * p.DIFFUSIVITY_V_M2_PER_S * a);
  const U = Math.sqrt(p.AXIS_U_M ** 2 + 3 * p.RISE_DISPERSION * (R * R - p.INITIAL_RADIUS_M ** 2) / p.ENTRAINMENT);
  const C = p.LOADS.reduce((sum, l) => sum + l.EXTINCTION_AREA_M2 * (a < l.ONSET_S ? 0 : a < l.PEAK_S ? (a - l.ONSET_S) / (l.PEAK_S - l.ONSET_S)
    : l.END_S === Infinity ? 1 : a >= l.END_S ? 0 : ((l.END_S - a) / (l.END_S - l.PEAK_S)) ** l.DECAY_EXPONENT), 0);
  return [p.RISE_WIND_E_M_PER_S * b + p.WIND_E_M_PER_S * (a - b), p.RISE_WIND_N_M_PER_S * b + p.WIND_N_M_PER_S * (a - b), (R - p.INITIAL_RADIUS_M) / p.ENTRAINMENT,
    h, v, p.AXIS_E_M + p.SHEAR_E_PER_S * U * a, p.AXIS_N_M + p.SHEAR_N_PER_S * U * a, U, q * C, q];
};

try {
  // a, b.
  const stage = read(ROC, 'ROC', rocBytes).STAGES[0], back = stage.ENGINES[0];
  assert.equal(stage.DRY_MASS_KG, 22200);
  assert.ok(Number.isNaN(stage.PROPELLANT_MASS_KG));
  for (const [name, value] of Object.entries(engine)) assert.equal(back[name], value, name);
  for (const name of NUMBERS.filter((n) => !(n in engine))) assert.ok(Number.isNaN(back[name]), `${name} is not stated`);
  for (const [name, value] of Object.entries(source)) assert.deepEqual(back.FIGURE_SOURCES[0][name], value, name);
  assert.throws(() => pack(ROC, 'ROC', make(ROC.ROCT, { STAGES: [make(ROC.STAGET, { ENGINES: [make(ROC.ENGINET, { FIGURE_SOURCES: [new ROC.ROCFigureSourceT()] })] })] })), /must be set/, 'a source without a citation is refused');
  const empty = new ROC.ENGINET();
  assert.equal(empty.COUNT, -1);
  for (const name of NUMBERS) assert.ok(Number.isNaN(empty[name]), `${name} is not stated`);

  // An engine as a writer from before this change lays it out: name, type and thrust in slots 0 to 2.
  const builder = new flatbuffers.Builder(256);
  const name = builder.createString('Old');
  builder.startObject(3);
  builder.addFieldOffset(0, name, 0);
  builder.addFieldInt8(1, ROC.ENGINE_TYPE.SOLID, 0);
  builder.addFieldFloat64(2, 5e6, 0);
  builder.finish(builder.endObject());
  const oldBuffer = new flatbuffers.ByteBuffer(builder.asUint8Array().slice());
  const old = new ROC.ENGINE().__init(oldBuffer.readInt32(0), oldBuffer).unpack();
  assert.deepEqual([old.ENGINE_NAME, old.TYPE, old.THRUST, old.COUNT], ['Old', ROC.ENGINE_TYPE.SOLID, 5e6, -1]);
  // And what such a reader finds in the new bytes, at those slots.
  const rocket = ROC.ROC.getRootAsROC(new flatbuffers.ByteBuffer(rocBytes)), e = rocket.STAGES(0).ENGINES(0), s = rocket.STAGES(0);
  const slot = (t, i) => { const o = t.bb.__offset(t.bb_pos, 4 + 2 * i); assert.ok(o, `slot ${i}`); return t.bb_pos + o; };
  assert.equal(e.bb.__string(slot(e, 0)), 'Example');
  assert.equal(e.bb.readFloat64(slot(e, 2)), 845000);
  assert.equal(s.bb.readInt32(slot(s, 0)), 1);
  assert.equal(s.bb.__string(slot(s, 2)), 'RP-1');
  assert.deepEqual([s.bb.readFloat64(slot(s, 3)), s.bb.readFloat64(slot(s, 4))], [7607000, 158]);

  // c, d.
  const record = read(PFT, 'PFT', pftBytes);
  assert.equal(record.PUFFS[0].WIND_KNOWN, false);
  assert.equal(record.MISSING_INPUTS[0].INPUT, PFT.pftInput.WIND);
  assert.equal(record.PUFFS[0].LOADS[0].END_S, Infinity);
  assert.ok(Number.isNaN(new PFT.PFTLoadT().EXTINCTION_AREA_M2) && Number.isNaN(new PFT.PFTT().VALID_AGE_S));
  const clock = [-5, 0, 3, 39.9, 41, 46, 80, 110, 200, 313, 314, 1000, 3040];
  const forward = clock.map((t) => record.PUFFS.map((p) => state(p, t)));
  const backward = [...clock].reverse().map((t) => record.PUFFS.map((p) => state(p, t))).reverse();
  const jumps = clock.map((_, i) => (i * 5) % clock.length);
  assert.deepEqual(backward, forward);
  for (const i of jumps) assert.deepEqual(record.PUFFS.map((p) => state(p, clock[i])), forward[i]);
  assert.equal(forward[0][0], null);
  const middle = record.PUFFS[1], half = state(middle, middle.RELEASE_TIME_S - middle.RELEASE_DURATION_S / 4);
  assert.ok(middle.RELEASE_DURATION_S > 0 && Math.abs(half[9] - 0.25) < 1e-9 && state(middle, middle.RELEASE_TIME_S - middle.RELEASE_DURATION_S) === null, 'a quarter is out a quarter of the time before the middle');
  assert.ok(forward.at(-1)[1][8] === soot.EXTINCTION_AREA_M2, 'the water is gone and the soot is not');
  for (const p of record.PUFFS) {
    const t = p.RELEASE_TIME_S + p.RISE_END_S, [x, y] = [state(p, t - 1e-6), state(p, t + 1e-6)];
    x.forEach((v, i) => assert.ok(Math.abs(v - y[i]) < 1e-3, `value ${i} breaks where the rise ends`));
  }

  // e.
  const ordinal = REC.RecordTypeExtended.PFT;
  assert.equal(ordinal, JSON.parse(fs.readFileSync(path.join(root, 'schema/REC/RECORDTYPE_ORDINALS.json'), 'utf8')).extended_ordinals.PFT);
  const wrapped = read(REC, 'REC', pack(REC, 'REC', make(REC.RECT, { RECORDS: [make(REC.RecordT, { standard: 'PFT', EXTENDED_TYPE: ordinal, EXTENDED_VALUE: [...pftBytes] })] }))).RECORDS[0];
  assert.equal(wrapped.EXTENDED_TYPE, ordinal);
  assert.deepEqual(Uint8Array.from(wrapped.EXTENDED_VALUE), pftBytes);

  const compiler = [process.env.CXX, 'clang++', 'g++'].find((n) => n && spawnSync(n, ['--version']).status === 0);
  if (compiler) {
    const include = process.env.FLATBUFFERS_INCLUDE || process.env.FLATBUFFERS_INCLUDE_DIR || path.join(
      JSON.parse(execFileSync('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible'], { cwd: tmp, encoding: 'utf8' })).Dir, 'include');
    fs.writeFileSync(path.join(tmp, 'a.roc'), rocBytes);
    fs.writeFileSync(path.join(tmp, 'a.pft'), pftBytes);
    const head = `#include <cmath>
#include <cstdio>
#include <fstream>
#include <iterator>
#include <vector>
#define CHECK(ok) if (!(ok)) { std::fprintf(stderr, "FAIL C++ %s\\n", #ok); return 1; }
static std::vector<uint8_t> load(const char* p) { std::ifstream f(p, std::ios::binary); return {std::istreambuf_iterator<char>(f), {}}; }
`;
    const run = (file, code) => {
      fs.writeFileSync(path.join(tmp, `${file}.cpp`), head + code);
      execFileSync(compiler, ['-std=c++17', '-Wall', '-Werror', '-I', path.join(root, 'lib/cpp'), '-isystem', include, `${file}.cpp`, '-o', file], { cwd: tmp, stdio: 'inherit' });
      return execFileSync(path.join(tmp, file), { cwd: tmp, encoding: 'utf8' });
    };
    run('roc', `#include "ROC/main_generated.h"
int main() {
  auto b = load("a.roc"); flatbuffers::Verifier v(b.data(), b.size()); CHECK(VerifyROCBuffer(v));
  auto s = GetROC(b.data())->STAGES()->Get(0); auto e = s->ENGINES()->Get(0);
  CHECK(s->DRY_MASS_KG() == 22200 && std::isnan(s->PROPELLANT_MASS_KG()) && s->THRUST() == 7607000);
  CHECK(e->COUNT() == 9 && e->THRUST() == 845000 && e->SPECIFIC_IMPULSE_VACUUM_S() == 312 && e->ALUMINA_MASS_FRACTION() == 0);
${NUMBERS.filter((n) => !(n in engine)).map((n) => `  CHECK(std::isnan(e->${n}()));`).join('\n')}
  CHECK(e->FIGURE_SOURCES()->Get(0)->CITATION()->str() == "${source.CITATION}" && e->FIGURE_SOURCES()->Get(0)->BASIS() == rocFigureBasis_PUBLISHED);
}
`);
    const out = run('pft', `#include "PFT/main_generated.h"
int main() {
  auto b = load("a.pft"); flatbuffers::Verifier v(b.data(), b.size()); CHECK(VerifyPFTBuffer(v));
  for (double t : std::vector<double>{${clock.join(', ')}}) for (auto p : *GetPFT(b.data())->PUFFS()) {
    double a = t - p->RELEASE_TIME_S(), D = p->RELEASE_DURATION_S(), q = D > 0 ? std::fmin(1, std::fmax(0, a / D + 0.5)) : a < 0 ? 0 : 1;
    if (q == 0) { std::puts("null"); continue; }
    a = std::fmax(0, a);
    double N = p->STABILITY_PER_S(), n = p->GROWTH_EXPONENT(), b1 = std::fmin(a, p->RISE_END_S());
    double s = N == 0 ? b1 * b1 / 2 : 2 * std::pow(std::sin(N * b1 / 2), 2) / (N * N);
    double R = std::pow(std::pow(p->INITIAL_RADIUS_M(), n) + p->GROWTH_COEFFICIENT() * s, 1 / n);
    double h = std::sqrt(R * R / 4 + 2 * p->DIFFUSIVITY_H_M2_PER_S() * a + std::pow(p->EXPANSION_H_M_PER_S() * a, 2));
    double w = std::sqrt(R * R / 4 + 2 * p->DIFFUSIVITY_V_M2_PER_S() * a), C = 0;
    double U = std::sqrt(p->AXIS_U_M() * p->AXIS_U_M() + 3 * p->RISE_DISPERSION() * (R * R - p->INITIAL_RADIUS_M() * p->INITIAL_RADIUS_M()) / p->ENTRAINMENT());
    for (auto l : *p->LOADS()) C += l->EXTINCTION_AREA_M2() * (a < l->ONSET_S() ? 0 : a < l->PEAK_S() ? (a - l->ONSET_S()) / (l->PEAK_S() - l->ONSET_S())
      : std::isinf(l->END_S()) ? 1 : a >= l->END_S() ? 0 : std::pow((l->END_S() - a) / (l->END_S() - l->PEAK_S()), l->DECAY_EXPONENT()));
    std::printf("%.17g %.17g %.17g %.17g %.17g %.17g %.17g %.17g %.17g %.17g\\n", p->RISE_WIND_E_M_PER_S() * b1 + p->WIND_E_M_PER_S() * (a - b1),
      p->RISE_WIND_N_M_PER_S() * b1 + p->WIND_N_M_PER_S() * (a - b1), (R - p->INITIAL_RADIUS_M()) / p->ENTRAINMENT(), h, w,
      p->AXIS_E_M() + p->SHEAR_E_PER_S() * U * a, p->AXIS_N_M() + p->SHEAR_N_PER_S() * U * a, U, q * C, q);
  }
}
`).trim().split('\n');
    forward.flat().forEach((expected, i) => {
      if (!expected) return assert.equal(out[i], 'null');
      out[i].split(' ').map(Number).forEach((v, k) => assert.ok(Math.abs(v - expected[k]) <= 1e-9 * Math.max(1, Math.abs(v)), `C++ and JavaScript differ: puff ${i}, value ${k}`));
    });
  }
  console.log(`PASS exhaust source and puff trail: ${clock.length} clock times, JavaScript${compiler ? ` and C++ (${compiler})` : '; C++ SKIPPED, no compiler'}`);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
