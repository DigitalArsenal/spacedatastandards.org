#!/usr/bin/env node
// $VWK, vehicle wakes (stack #4206). JavaScript writes one flight: a cloud punched through, a low pass over
// water and a hard turn. C++ reads the same bytes and works out, by the rule in the schema's header, the place,
// age and strength of points on every segment for a clock that runs forward, jumps back and stops. JavaScript
// works out the same from the record alone. Then: not stated is NaN or absent, a segment is small, and a $REC
// carries the record as wide record 359.
// The flight is made up.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as flatbuffers from 'flatbuffers';
import * as VWK from '../../lib/js/VWK/main.js';
import * as REC from '../../lib/js/REC/main.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const include = process.env.FLATBUFFERS_INCLUDE;
assert.ok(include, 'set FLATBUFFERS_INCLUDE to the FlatBuffers C++ include directory');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-vwk-'));
const make = (T, fields) => {
  const t = new T();
  for (const k of Object.keys(fields)) assert.ok(k in t, `${T.name}.${k}`);
  return Object.assign(t, fields);
};
const pack = (finish, record) => {
  const b = new flatbuffers.Builder(1024);
  finish(b, record.pack(b));
  return b.asUint8Array().slice();
};
const packVWK = (record) => pack(VWK.VWK.finishVWKBuffer, record);
const read = (bytes) => VWK.VWK.getRootAsVWK(new flatbuffers.ByteBuffer(bytes)).unpack();
const vector = (X, Y, Z) => make(VWK.PVSVectorT, { X, Y, Z });
const segment = (fields) => make(VWK.VWKSegmentT, fields);
const { vwkKind } = VWK;

const T0 = 851990437; // 2026-12-31T00:00:00 UTC, with 37 leap seconds
const SEA = 6378137;
const flight = make(VWK.VWKT, {
  SESSION_ID: 'flight-1', VEHICLE_ID: 'f16', SEQUENCE: 9007199254740993n, // a number no double can hold
  SEGMENTS: [
    // 500 m in 2 s through a cloud, climbing.
    segment({ KIND: vwkKind.CLOUD_PUNCH, START_EPOCH_TAI_S: T0 + 10, END_EPOCH_TAI_S: T0 + 12, START_POSITION_FIXED_M: vector(SEA + 2000, 0, 0), END_POSITION_FIXED_M: vector(SEA + 2300, 400, 0),
      START_ALTITUDE_AGL_M: 2000, END_ALTITUDE_AGL_M: 2300, SPEED_M_S: 250, RADIUS_M: 12.5, ENERGY_J: 2.5e6, DECAY_S: 90 }),
    // 1200 m in 5 s, 20 m above the sea.
    segment({ KIND: vwkKind.WATER_WAKE, START_EPOCH_TAI_S: T0 + 60, END_EPOCH_TAI_S: T0 + 65, START_POSITION_FIXED_M: vector(SEA + 20, 9000, 0), END_POSITION_FIXED_M: vector(SEA + 20, 9000, 1200),
      START_ALTITUDE_AGL_M: 20, END_ALTITUDE_AGL_M: 20, SPEED_M_S: 240, RADIUS_M: 8, ENERGY_J: 4e6, DECAY_S: 30 }),
    // A burst of vapor in an instant: the chord has no length, so the axis is stated.
    segment({ KIND: vwkKind.VAPOR_VORTEX, START_EPOCH_TAI_S: T0 + 80.25, END_EPOCH_TAI_S: T0 + 80.25, START_POSITION_FIXED_M: vector(SEA + 900, 9000, 5000), END_POSITION_FIXED_M: vector(SEA + 900, 9000, 5000), DIRECTION_FIXED: vector(0, 0.6, 0.8),
      SPEED_M_S: 325, RADIUS_M: 0.5, LOAD_FACTOR_G: 7.5, MACH: 0.96875, DECAY_S: 1.5 }),
  ] });

// The rule of the header.
const at = (s, u, t) => {
  const mix = (a, b) => a + u * (b - a);
  const age = t - mix(s.START_EPOCH_TAI_S, s.END_EPOCH_TAI_S);
  const place = ['X', 'Y', 'Z'].map((k) => mix(s.START_POSITION_FIXED_M[k], s.END_POSITION_FIXED_M[k]));
  return [...place, age, age < 0 ? 0 : Math.exp(-age / s.DECAY_S)];
};
const clock = [0, 9.5, 11, 12, 62.5, 80.25, 81.75, 102, 62.5, 11, 11, 0]; // forward, then back, then stopped
const shares = [0, 0.5, 1];

try {
  const bytes = packVWK(flight);
  fs.writeFileSync(path.join(tmp, 'flight'), bytes);
  assert.ok(VWK.VWK.bufferHasIdentifier(new flatbuffers.ByteBuffer(bytes)));
  const back = read(bytes);
  assert.deepEqual(back, flight, 'read back whole, NaN and null where not stated');
  assert.deepEqual(packVWK(back), bytes, 'written again, the same bytes');

  // What the fields say of the flight agrees with itself.
  for (const s of back.SEGMENTS.slice(0, 2)) {
    const length = Math.hypot(...['X', 'Y', 'Z'].map((k) => s.END_POSITION_FIXED_M[k] - s.START_POSITION_FIXED_M[k]));
    assert.equal(length / (s.END_EPOCH_TAI_S - s.START_EPOCH_TAI_S), s.SPEED_M_S);
    assert.equal(s.DIRECTION_FIXED, null, 'the axis of a chord is the chord');
  }

  // Not stated.
  const empty = read(packVWK(make(VWK.VWKT, { SESSION_ID: 's', SEGMENTS: [segment({})] })));
  assert.deepEqual([empty.CENTER_NAIF_ID, empty.SEQUENCE, empty.VEHICLE_ID], [399, 0n, null]);
  const { KIND, START_POSITION_FIXED_M, END_POSITION_FIXED_M, DIRECTION_FIXED, ...numbers } = empty.SEGMENTS[0];
  assert.equal(KIND, vwkKind.UNSPECIFIED);
  assert.deepEqual([START_POSITION_FIXED_M, END_POSITION_FIXED_M, DIRECTION_FIXED], [null, null, null]);
  assert.equal(Object.keys(numbers).length, 10);
  for (const [name, value] of Object.entries(numbers)) assert.ok(Number.isNaN(value), `${name}: not stated is NaN`);
  assert.deepEqual([0, 301].map((id) => read(packVWK(make(VWK.VWKT, { SESSION_ID: 's', CENTER_NAIF_ID: id }))).CENTER_NAIF_ID), [0, 301], 'a center that is stated stays, 0 too');
  assert.throws(() => packVWK(new VWK.VWKT()), 'a record without SESSION_ID is refused');

  // Long flights are many segments: what one more of them costs, all fields stated.
  const full = segment({ ...back.SEGMENTS[0], DIRECTION_FIXED: vector(0.6, 0.8, 0), LOAD_FACTOR_G: 1, MACH: 0.75 });
  const sized = (n) => packVWK(make(VWK.VWKT, { SESSION_ID: 's', SEGMENTS: Array(n).fill(full) })).length;
  const each = (sized(1001) - sized(1)) / 1000;
  assert.ok(each <= 136, `${each} bytes a segment`);

  fs.writeFileSync(path.join(tmp, 'read.cpp'), `#include <cmath>
#include <cstdio>
#include <fstream>
#include <iterator>
#include <vector>
#include "VWK/main_generated.h"
#define CHECK(ok) if (!(ok)) { std::fprintf(stderr, "FAIL C++ line %d: %s\\n", __LINE__, #ok); return 1; }
int main() {
  std::ifstream f("flight", std::ios::binary);
  const std::vector<char> b{std::istreambuf_iterator<char>(f), {}};
  flatbuffers::Verifier v(reinterpret_cast<const uint8_t*>(b.data()), b.size());
  CHECK(VerifyVWKBuffer(v));
  const VWK* w = GetVWK(b.data());
  CHECK(w->SESSION_ID()->str() == "flight-1" && w->VEHICLE_ID()->str() == "f16" && w->CENTER_NAIF_ID() == 399 && w->SEQUENCE() == 9007199254740993ull);
  CHECK(w->SEGMENTS()->size() == 3);
  const auto *cloud = w->SEGMENTS()->Get(0), *water = w->SEGMENTS()->Get(1), *vapor = w->SEGMENTS()->Get(2);
  CHECK(cloud->KIND() == vwkKind_CLOUD_PUNCH && water->KIND() == vwkKind_WATER_WAKE && vapor->KIND() == vwkKind_VAPOR_VORTEX);
  CHECK(cloud->START_ALTITUDE_AGL_M() == 2000 && cloud->END_ALTITUDE_AGL_M() == 2300 && cloud->RADIUS_M() == 12.5f && cloud->ENERGY_J() == 2.5e6f && !cloud->DIRECTION_FIXED());
  CHECK(std::isnan(cloud->LOAD_FACTOR_G()) && std::isnan(cloud->MACH()) && std::isnan(vapor->ENERGY_J()) && std::isnan(vapor->START_ALTITUDE_AGL_M()));
  CHECK(water->SPEED_M_S() == 240 && vapor->LOAD_FACTOR_G() == 7.5f && vapor->MACH() == 0.96875f && vapor->DIRECTION_FIXED()->Y() == 0.6 && vapor->DIRECTION_FIXED()->Z() == 0.8);
  for (const double t : std::vector<double>{${clock.map((t) => T0 + t).join(', ')}}) for (const auto* s : *w->SEGMENTS()) for (const double u : std::vector<double>{${shares.join(', ')}}) {
    const auto mix = [u](double a, double c) { return a + u * (c - a); };
    const auto &p = *s->START_POSITION_FIXED_M(), &q = *s->END_POSITION_FIXED_M();
    const double age = t - mix(s->START_EPOCH_TAI_S(), s->END_EPOCH_TAI_S());
    std::printf("%.17g %.17g %.17g %.17g %.17g\\n", mix(p.X(), q.X()), mix(p.Y(), q.Y()), mix(p.Z(), q.Z()), age, age < 0 ? 0 : std::exp(-age / s->DECAY_S()));
  }
  return 0;
}
`);
  execFileSync(process.env.CXX || 'c++', ['-std=c++17', '-I', path.join(root, 'lib/cpp'), '-I', include, 'read.cpp', '-o', 'read'], { cwd: tmp, stdio: 'inherit' });
  const cpp = execFileSync(path.join(tmp, 'read'), { cwd: tmp, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }).trim().split('\n').map((line) => line.split(' ').map(Number));

  // The scrub: both languages see the same wake at every clock time, whatever time was drawn before it.
  const js = clock.flatMap((t) => back.SEGMENTS.flatMap((s) => shares.map((u) => at(s, u, T0 + t))));
  assert.equal(cpp.length, clock.length * 3 * shares.length);
  js.forEach((row, k) => row.forEach((value, c) => assert.ok(Math.abs(value - cpp[k][c]) <= 1e-12 * Math.max(1, Math.abs(value)), `row ${k} column ${c}: ${value} in JavaScript, ${cpp[k][c]} in C++`)));
  const drawn = (i) => cpp.slice(i * 9, i * 9 + 9);
  for (const [first, again] of [[4, 8], [2, 9], [9, 10], [0, 11]]) assert.deepEqual(drawn(first), drawn(again), 'the same clock time, the same wake to the bit');
  assert.ok(drawn(0).every((row) => row[4] === 0), 'before the flight there is no wake');
  assert.deepEqual(drawn(2).slice(0, 3).map((row) => row[4] > 0), [true, true, false], 'half way through the cloud, half a tunnel');
  assert.equal(drawn(3)[2][4], 1, 'new where the vehicle is');
  assert.ok(Math.abs(drawn(7)[2][4] - Math.exp(-1)) < 1e-12, '1/e is left after DECAY_S');

  // The wide record.
  assert.equal(REC.RecordTypeExtended.VWK, 359);
  const wide = make(REC.RecordT, { standard: 'VWK', EXTENDED_TYPE: REC.RecordTypeExtended.VWK, EXTENDED_VALUE: [...bytes] });
  const [carried] = REC.REC.getRootAsREC(new flatbuffers.ByteBuffer(pack(REC.REC.finishRECBuffer, make(REC.RECT, { RECORDS: [wide] })))).unpack().RECORDS;
  assert.equal(carried.EXTENDED_TYPE, 359);
  assert.deepEqual(Uint8Array.from(carried.EXTENDED_VALUE), bytes);

  console.log(`PASS $VWK: a cloud, a wake and a burst of vapor at ${clock.length} clock times, forward and back, the same in JavaScript and C++; ${each} bytes a segment; $REC type 359`);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
