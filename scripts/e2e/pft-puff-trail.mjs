#!/usr/bin/env node
// $ROC states an engine's exhaust with its sources, and $PFT is a trail that any clock time draws directly (#153).
//
// Proves, in JavaScript and in C++ on the same bytes:
//   a. an exhaust figure of 0 is data, one that is not stated is NaN, and its source survives;
//   b. the fields of STAGE and ENGINE from before this change keep their wire slots, in both directions;
//   c. the closed rule of $PFT, evaluated in both languages, gives the same puff at the same clock time and Earth-fixed
//      place, read forward, backward or by jumps, without a break where the rise ends, for a source that climbs, stands
//      still or descends;
//   d. a trail without wind says so, matter that stays has no end, and a number that is not stated reads as NaN;
//   f. the record in JSON form is JSON, with what is not stated and an end that never comes left out, and reads back;
//   e. a $PFT travels in a $REC under its wide ordinal.
// C++ is skipped, and said to be, only when no compiler is installed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as flatbuffers from 'flatbuffers';
import { FlatcRunner } from 'flatc-wasm';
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
  EXPANSION_H_M_PER_S: 0.5, WIND_BASIS: PFT.pftWindBasis.GIVEN, RISE_WIND_E_M_PER_S: 8, RISE_WIND_N_M_PER_S: -3, WIND_E_M_PER_S: 11, WIND_N_M_PER_S: -4,
  SHEAR_E_PER_S: 0.004, SHEAR_N_PER_S: -0.001, VISIBLE_UNTIL_S: 900, RISE_DISPERSION: 0.7, RELEASE_DURATION_S: 4,
};
const soot = { MATTER: M.SOOT, MASS_KG: 0.4, EXTINCTION_AREA_M2: 4000, SETTLING_M_PER_S: 0 };
const water = { MATTER: M.LIQUID_WATER, MASS_KG: 60, EXTINCTION_AREA_M2: 49000, SETTLING_M_PER_S: 0.0005, ONSET_S: 2, PEAK_S: 6, END_S: 70, DECAY_EXPONENT: 1.4 };
const still = { ...puff, RELEASE_TIME_S: 0, SHAPE: PFT.pftReleaseShape.BALL, GROWTH_EXPONENT: 4, AXIS_E_M: 0, AXIS_N_M: 0, AXIS_U_M: 0, RISE_DISPERSION: 0, RELEASE_DURATION_S: NaN, STABILITY_PER_S: 0, RISE_END_S: 200,
  WIND_BASIS: PFT.pftWindBasis.NONE, RISE_WIND_E_M_PER_S: 0, RISE_WIND_N_M_PER_S: 0, WIND_E_M_PER_S: 0, WIND_N_M_PER_S: 0, SHEAR_E_PER_S: 0, SHEAR_N_PER_S: 0 };
// A stage on its way down to land: the head of the piece is under its tail, also once the rise has drawn it out.
const descending = { ...puff, RELEASE_TIME_S: 480, ALTITUDE_M: 1500, AXIS_E_M: -20, AXIS_N_M: 10, AXIS_U_M: -110 };
// A ball that is fed for 8 s and drawn out by its rise: it stays a ball, there whole from the start.
const fed = { ...still, RELEASE_TIME_S: 4, RISE_DISPERSION: 0.4, RELEASE_DURATION_S: 8 };
const loaded = (fields) => make(PFT.PFTPuffT, { ...fields, LOADS: [soot, water].map((l) => make(PFT.PFTLoadT, l)) });
const trail = make(PFT.PFTT, {
  TRAIL_ID: 'example:trail', SOURCE_KIND: PFT.pftSourceKind.LAUNCH_EXHAUST, EPOCH, PUFFS: [loaded(still), loaded(puff), loaded(descending), loaded(fed)],
  CONSTITUENTS: [M.SOOT, M.LIQUID_WATER, M.WATER_ICE].map((MATTER) => make(PFT.PFTConstituentT, { MATTER, SOURCE: 'Example' })), VISIBLE_OPTICAL_DEPTH: 0.02,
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
  const U = (p.AXIS_U_M < 0 ? -1 : 1) * Math.sqrt(p.AXIS_U_M ** 2 + 3 * p.RISE_DISPERSION * (R * R - p.INITIAL_RADIUS_M ** 2) / p.ENTRAINMENT);
  const C = p.LOADS.reduce((sum, l) => sum + l.EXTINCTION_AREA_M2 * (a < l.ONSET_S ? 0 : a < l.PEAK_S ? (a - l.ONSET_S) / (l.PEAK_S - l.ONSET_S)
    : l.END_S === Infinity ? 1 : a >= l.END_S ? 0 : ((l.END_S - a) / (l.END_S - l.PEAK_S)) ** l.DECAY_EXPONENT), 0);
  const east = p.RISE_WIND_E_M_PER_S * b + p.WIND_E_M_PER_S * (a - b), north = p.RISE_WIND_N_M_PER_S * b + p.WIND_N_M_PER_S * (a - b), up = (R - p.INITIAL_RADIUS_M) / p.ENTRAINMENT;
  const A = [p.AXIS_E_M + p.SHEAR_E_PER_S * U * a, p.AXIS_N_M + p.SHEAR_N_PER_S * U * a, U];
  return [east, north, up, h, v, ...A, q * C, q, p.SHAPE === PFT.pftReleaseShape.LINE ? q : 1, ...place(p, east, north, up, A)];
};
// Centre and axis in Earth-fixed coordinates: along a circle about the centre of curvature under the release place.
const K = 0.00669437999014;
const place = (p, east, north, up, A) => {
  const lat = p.LATITUDE_DEG * Math.PI / 180, lon = p.LONGITUDE_DEG * Math.PI / 180, H = p.ALTITUDE_M;
  const Z = [Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat)], E = [-Math.sin(lon), Math.cos(lon), 0];
  const N = [-Math.sin(lat) * Math.cos(lon), -Math.sin(lat) * Math.sin(lon), Math.cos(lat)];
  const flat = 1 - K * Math.sin(lat) ** 2, P = 6378137 / Math.sqrt(flat), X = [(P + H) * Z[0], (P + H) * Z[1], (P * (1 - K) + H) * Z[2]];
  const D = Math.hypot(east, north), [e, n] = D > 0 ? [east / D, north / D] : [1, 0];
  const c = e * e / (P + H) + n * n / (P * (1 - K) / flat + H), w = D * c;
  const along = A[0] * e + A[1] * n, aside = A[1] * e - A[0] * n, vectors = [0, 1, 2].map((i) => {
    const F = e * E[i] + n * N[i], S = e * N[i] - n * E[i], ahead = F * Math.cos(w) - Z[i] * Math.sin(w), zenith = Z[i] * Math.cos(w) + F * Math.sin(w);
    return [X[i] + (F * Math.sin(w) - 2 * Z[i] * Math.sin(w / 2) ** 2) / c + zenith * up, ahead * along + S * aside + zenith * A[2]];
  });
  return [...vectors.map((x) => x[0]), ...vectors.map((x) => x[1])];
};
// Height above WGS 84 of an Earth-fixed place, m.
const heightOf = ([x, y, z]) => {
  const r = Math.hypot(x, y);
  let lat = Math.atan2(z, r * (1 - K)), height = 0;
  for (let k = 0; k < 20; k += 1) {
    const P = 6378137 / Math.sqrt(1 - K * Math.sin(lat) ** 2);
    height = r * Math.cos(lat) + z * Math.sin(lat) - 6378137 ** 2 / P;
    lat = Math.atan2(z, r * (1 - K * P / (P + height)));
  }
  return height;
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
  assert.equal(record.PUFFS[0].WIND_BASIS, PFT.pftWindBasis.NONE);
  assert.ok(Number.isNaN(record.PUFFS[0].RELEASE_DURATION_S), 'released at once');
  assert.equal(record.MISSING_INPUTS[0].INPUT, PFT.pftInput.WIND);
  assert.equal(record.PUFFS[0].LOADS[0].END_S, Infinity);
  assert.ok(Number.isNaN(new PFT.PFTLoadT().EXTINCTION_AREA_M2) && Number.isNaN(new PFT.PFTT().VALID_AGE_S));
  const blank = new PFT.PFTPuffT(), notNumbers = { SHAPE: 0, STAGE_NUMBER: 0, WIND_BASIS: 0 };
  for (const [name, value] of Object.entries(blank)) if (name !== 'LOADS') assert.ok(name in notNumbers ? value === 0 : Number.isNaN(value), `${name} is not stated`);
  const clock = [-5, 0, 3, 39.9, 41, 46, 80, 110, 200, 313, 314, 479, 481, 600, 1000, 3040];
  const forward = clock.map((t) => record.PUFFS.map((p) => state(p, t)));
  const backward = [...clock].reverse().map((t) => record.PUFFS.map((p) => state(p, t))).reverse();
  const jumps = clock.map((_, i) => (i * 7) % clock.length);
  assert.deepEqual(backward, forward);
  for (const i of jumps) assert.deepEqual(record.PUFFS.map((p) => state(p, clock[i])), forward[i]);
  assert.equal(forward[0][0], null);
  const middle = record.PUFFS[1], half = state(middle, middle.RELEASE_TIME_S - middle.RELEASE_DURATION_S / 4);
  assert.ok(middle.RELEASE_DURATION_S > 0 && Math.abs(half[9] - 0.25) < 1e-9 && state(middle, middle.RELEASE_TIME_S - middle.RELEASE_DURATION_S) === null, 'a quarter is out a quarter of the time before the middle');
  // SHAPE decides what part of the axis is there: the line's share, and all of the ball, though it is drawn out.
  const [rising, ball] = [state(record.PUFFS[1], 40), state(record.PUFFS[3], 5)];
  assert.ok(rising[9] === 0.5 && rising[10] === 0.5 && ball[7] > 0 && ball[9] === 0.625 && ball[10] === 1);
  // Down stays down, and grows: the head is nearer to the ground than the tail in Earth-fixed coordinates.
  const ends = (x) => [1, -1].map((k) => heightOf([11, 12, 13].map((i) => x[i] + k * x[i + 3])));
  for (const [i, way] of [[1, 1], [2, -1]]) for (const x of [state(record.PUFFS[i], record.PUFFS[i].RELEASE_TIME_S), forward.at(-1)[i]]) {
    const [head, tail] = ends(x);
    assert.ok(way * (head - tail) >= 2 * Math.abs(record.PUFFS[i].AXIS_U_M) - 1, `puff ${i}: head ${head} m, tail ${tail} m`);
  }
  // The drift keeps the height, but for the difference of WGS 84 from a circle: 33 km on, within 1 m of the rise.
  const far = forward.at(-1)[1];
  assert.ok(Math.hypot(far[0], far[1]) > 30_000 && Math.abs(heightOf(far.slice(11, 14)) - puff.ALTITUDE_M - far[2]) < 1, `${heightOf(far.slice(11, 14))} m`);
  assert.ok(forward.at(-1)[1][8] === soot.EXTINCTION_AREA_M2, 'the water is gone and the soot is not');
  for (const p of record.PUFFS) {
    const t = p.RELEASE_TIME_S + p.RISE_END_S, [x, y] = [state(p, t - 1e-6), state(p, t + 1e-6)];
    x.forEach((v, i) => assert.ok(Math.abs(v - y[i]) < 1e-3, `value ${i} breaks where the rise ends`));
  }

  // f. What an object of this schema holds, as JSON: NaN and an infinite end are left out.
  const json = JSON.stringify(record, (key, value) => (value === null || (typeof value === 'number' && !Number.isFinite(value)) ? undefined : value));
  const flatc = await FlatcRunner.init(), io = flatc.Module.FS;
  const mount = (code) => {
    const text = fs.readFileSync(path.join(root, `schema/${code}/main.fbs`), 'utf8');
    io.mkdirTree(`/s/${code}`);
    io.writeFile(`/s/${code}/main.fbs`, text);
    for (const [, other] of text.matchAll(/^include "\.\.\/(\w+)\/main\.fbs"/gm)) if (!io.analyzePath(`/s/${other}/main.fbs`).exists) mount(other);
  };
  mount('PFT');
  io.writeFile('/a.json', json);
  const parsed = flatc.runCommand(['-b', '-o', '/', '/s/PFT/main.fbs', '/a.json']);
  assert.equal(parsed.code, 0, parsed.stderr);
  assert.deepEqual(read(PFT, 'PFT', new Uint8Array(io.readFile('/a.bin'))), record, 'the JSON form reads back as the same record');
  assert.ok(!('END_S' in JSON.parse(json).PUFFS[0].LOADS[0]) && !('RELEASE_DURATION_S' in JSON.parse(json).PUFFS[0]));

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
    double U = (p->AXIS_U_M() < 0 ? -1 : 1) * std::sqrt(p->AXIS_U_M() * p->AXIS_U_M() + 3 * p->RISE_DISPERSION() * (R * R - p->INITIAL_RADIUS_M() * p->INITIAL_RADIUS_M()) / p->ENTRAINMENT());
    for (auto l : *p->LOADS()) C += l->EXTINCTION_AREA_M2() * (a < l->ONSET_S() ? 0 : a < l->PEAK_S() ? (a - l->ONSET_S()) / (l->PEAK_S() - l->ONSET_S())
      : std::isinf(l->END_S()) ? 1 : a >= l->END_S() ? 0 : std::pow((l->END_S() - a) / (l->END_S() - l->PEAK_S()), l->DECAY_EXPONENT()));
    double east = p->RISE_WIND_E_M_PER_S() * b1 + p->WIND_E_M_PER_S() * (a - b1), north = p->RISE_WIND_N_M_PER_S() * b1 + p->WIND_N_M_PER_S() * (a - b1);
    double up = (R - p->INITIAL_RADIUS_M()) / p->ENTRAINMENT(), A[] = {p->AXIS_E_M() + p->SHEAR_E_PER_S() * U * a, p->AXIS_N_M() + p->SHEAR_N_PER_S() * U * a, U};
    for (double v : {east, north, up, h, w, A[0], A[1], A[2], q * C, q, p->SHAPE() == pftReleaseShape_LINE ? q : 1.0}) std::printf("%.17g ", v);
    const double kRad = std::acos(-1.0) / 180, k = 0.00669437999014, lat = p->LATITUDE_DEG() * kRad, lon = p->LONGITUDE_DEG() * kRad, H = p->ALTITUDE_M();
    const double Z[] = {std::cos(lat) * std::cos(lon), std::cos(lat) * std::sin(lon), std::sin(lat)}, E[] = {-std::sin(lon), std::cos(lon), 0};
    const double N_[] = {-std::sin(lat) * std::cos(lon), -std::sin(lat) * std::sin(lon), std::cos(lat)};
    const double flat = 1 - k * std::pow(std::sin(lat), 2), P = 6378137 / std::sqrt(flat), M = P * (1 - k) / flat;
    const double X[] = {(P + H) * Z[0], (P + H) * Z[1], (P * (1 - k) + H) * Z[2]};
    const double D1 = std::hypot(east, north), e = D1 > 0 ? east / D1 : 1, n1 = D1 > 0 ? north / D1 : 0, c = e * e / (P + H) + n1 * n1 / (M + H), turn = D1 * c;
    double centre[3], axis[3];
    for (int i = 0; i < 3; ++i) {
      const double F = e * E[i] + n1 * N_[i], S = -n1 * E[i] + e * N_[i];
      const double ahead = F * std::cos(turn) - Z[i] * std::sin(turn), zenith = Z[i] * std::cos(turn) + F * std::sin(turn);
      centre[i] = X[i] + (F * std::sin(turn) - Z[i] * (1 - std::cos(turn))) / c + zenith * up;
      axis[i] = ahead * (e * A[0] + n1 * A[1]) + S * (e * A[1] - n1 * A[0]) + zenith * A[2];
    }
    std::printf("%.17g %.17g %.17g %.17g %.17g %.17g\\n", centre[0], centre[1], centre[2], axis[0], axis[1], axis[2]);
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
