#!/usr/bin/env node
// $LCV, light curves (stack #4047). JavaScript writes three records, C++ checks them on the same bytes,
// and JavaScript reads them back:
//   star      two bands of a survey, with limits, quality masks and cameras; a non-detection is NaN, not a marker
//   asteroid  its position, distances, phase angle and light-emission time on every row
//   tess      count rates in barycentric time, with a gap
// Together they fill every column of LCVSeries. Then a $REC carries one as wide record 357.
// Every target and measurement here is made up.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as flatbuffers from 'flatbuffers';
import * as LCV from '../../lib/js/LCV/main.js';
import * as REC from '../../lib/js/REC/main.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const include = process.env.FLATBUFFERS_INCLUDE;
assert.ok(include, 'set FLATBUFFERS_INCLUDE to the FlatBuffers C++ include directory');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-lcv-'));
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
const series = (fields) => make(LCV.LCVSeriesT, fields);
const { lcvTargetKind, lcvTimeReference, lcvFluxKind, timingStandard } = LCV;

const LIGHT_DAY_PER_AU = 499.004783836 / 86400;
const TT_MINUS_UTC_DAY = 69.184 / 86400; // TDB is within 2 ms of TT
const asteroidTimes = [2461390.7512345, 2461391.7498765, 2461392.7534567];
const asteroidDistances = [1.25, 1.2625, 1.275];

const records = {
  star: make(LCV.LCVT, {
    ID: 'survey/star/1', TARGET_KIND: lcvTargetKind.STAR, TARGET_ID: '9223372036854775807', TARGET_CATALOG: 'Example survey', DESIGNATIONS: ['Example DR1 9007199254740993'], NAME: 'Example star',
    RA: 291.36630125, DEC: 42.78435875, TIME_SYSTEM: timingStandard.TDB, TIME_REFERENCE: lcvTimeReference.SOLAR_SYSTEM_BARYCENTER, LIMIT_SIGMA: 5,
    QUALITY_SCHEME: 'Q5', QUALITY_BIT_NAMES: ['CLOUDS', 'NEAR_EDGE'], CITATION: 'Example survey (2026)',
    PROVENANCE: make(LCV.PVNT, { SOURCE_ID: 'example-survey', SOURCE_KIND: LCV.pvnSourceKind.Observation }),
    SERIES: [
      series({ BAND_ID: 'V', FLUX_KIND: lcvFluxKind.TOTAL, PRODUCT: 'reduced', FIELD: 'F1910+43', TIME_JD: [2457001.123456789], MAG: [7.71], DETECTED: [true] }),
      series({ BAND_ID: 'g', FLUX_KIND: lcvFluxKind.DIFFERENCE_PLUS_REFERENCE, PRODUCT: 'sub', FIELD: 'F1910+43', APERTURE: '2 px',
        TIME_JD: [2461390.123456789, 2461391.120000001, 2461391.121], TIME_UTC_JD: [2461390.1208, 2461391.1173, 2461391.1183], MAG: [13.25, NaN, 13.5], MAG_UNC: [0.02, NaN, 0.03], LIMIT_MAG: [17.5, 12.25, 17.25],
        FLUX_DENSITY_JY: [0.0182, -0.0004, 0.0145], FLUX_DENSITY_UNC_JY: [0.0003, 0.0009, 0.0004], DETECTED: [true, false, true], QUALITY: [0, 3, 0x80000000], QUALITY_KNOWN_MASK: [3, 3, 0x80000003],
        CAMERAS: ['bA', 'bq'], CAMERA_INDEX: [0, 1, 0], IMAGE_NUMBER: [412345, 7, 4294967295], RECOMMENDED: [true, false, false] }),
    ] }),
  asteroid: make(LCV.LCVT, {
    ID: 'survey/small-body/1', TARGET_KIND: lcvTargetKind.SMALL_BODY, NUMBER: 1234567, DESIGNATION: '2026 ZZ999', NAME: 'Example', TIME_SYSTEM: timingStandard.UTC, TIME_REFERENCE: lcvTimeReference.OBSERVER, LIMIT_SIGMA: 5,
    MOVING_QUALITY_BIT_NAMES: ['TRAILED', 'STAR_NEARBY'],
    SERIES: [series({ BAND_ID: 'g', FLUX_KIND: lcvFluxKind.DIFFERENCE, TIME_JD: asteroidTimes, MAG: [16.5, 16.75, NaN], LIMIT_MAG: [17.5, 17.5, 16.25], DETECTED: [true, true, false], MOVING_QUALITY: [0, 0, 2],
      RA: [359.875, 0.125, 0.375], DEC: [-5.5, -5.375, -5.25], HELIOCENTRIC_DISTANCE_AU: [2.125, 2.126, 2.127], OBSERVER_DISTANCE_AU: asteroidDistances, SOLAR_PHASE_ANGLE: [14.5, 14.875, 15.25],
      EMISSION_TIME_JD: asteroidTimes.map((t, k) => t + TT_MINUS_UTC_DAY - asteroidDistances[k] * LIGHT_DAY_PER_AU) })] }),
  tess: make(LCV.LCVT, {
    ID: 'tess/1/s0001', TARGET_KIND: lcvTargetKind.STAR, TARGET_ID: '1', TARGET_CATALOG: 'TIC', RA: 10.5, DEC: -60.25, TIME_SYSTEM: timingStandard.TDB, TIME_REFERENCE: lcvTimeReference.SOLAR_SYSTEM_BARYCENTER,
    SERIES: [series({ BAND_ID: 'TESS', FLUX_KIND: lcvFluxKind.TOTAL, PRODUCT: 'PDCSAP', FIELD: 'sector 1', TIME_JD: [1325.29698, 1325.29837, 1325.29976].map((btjd) => btjd + 2457000),
      COUNT_RATE_PER_S: [15234.5, NaN, 15230.25], COUNT_RATE_UNC_PER_S: [8.5, NaN, 8.25], QUALITY: [0, 128, 0] })] }),
};

try {
  // The columns, from the schema: every vector of LCVSeries but the camera list.
  const text = fs.readFileSync(path.join(root, 'schema/LCV/main.fbs'), 'utf8').match(/table LCVSeries \{[\s\S]*?\n\}/)[0];
  const columns = [...text.matchAll(/^ {2}(\w+): \[\w+\];/gm)].map((m) => m[1]).filter((name) => name !== 'CAMERAS');
  const filled = new Set();

  const written = {};
  for (const [name, record] of Object.entries(records)) {
    const bytes = written[name] = pack(LCV.LCV.finishLCVBuffer, record);
    fs.writeFileSync(path.join(tmp, name), bytes);
    const buffer = new flatbuffers.ByteBuffer(bytes);
    assert.ok(LCV.LCV.bufferHasIdentifier(buffer), name);
    const back = LCV.LCV.getRootAsLCV(buffer).unpack();
    assert.deepEqual(back, record, `${name}: read back whole, NaN where not stated`);
    for (const curve of back.SERIES) for (const column of columns) {
      assert.ok([0, curve.TIME_JD.length].includes(curve[column].length), `${name}.${column}: empty or one value per row`);
      if (curve[column].length) filled.add(column);
    }
  }
  assert.deepEqual(columns.filter((c) => !filled.has(c)), [], 'every column is written by a curve');
  const empty = new LCV.LCVT();
  assert.ok(Number.isNaN(empty.RA) && Number.isNaN(empty.DEC) && Number.isNaN(empty.LIMIT_SIGMA), 'not stated is NaN');
  assert.equal(empty.TIME_SYSTEM, timingStandard.UTC);
  assert.throws(() => pack(LCV.LCV.finishLCVBuffer, empty), 'a curve without ID is refused');

  fs.writeFileSync(path.join(tmp, 'read.cpp'), `#include <cmath>
#include <cstdio>
#include <fstream>
#include <iterator>
#include <vector>
#include "LCV/main_generated.h"
#define CHECK(ok) if (!(ok)) { std::fprintf(stderr, "FAIL C++ line %d: %s\\n", __LINE__, #ok); return 1; }
static std::vector<char> load(const char* p) { std::ifstream f(p, std::ios::binary); return {std::istreambuf_iterator<char>(f), {}}; }
static const LCV* open(const std::vector<char>& b) { flatbuffers::Verifier v(reinterpret_cast<const uint8_t*>(b.data()), b.size()); return VerifyLCVBuffer(v) ? GetLCV(b.data()) : nullptr; }
template <class V> static bool none(const V* v) { return !v || v->size() == 0; }
int main() {
  const auto a = load("star"), b = load("asteroid"), c = load("tess");
  const auto *star = open(a), *asteroid = open(b), *tess = open(c);
  CHECK(star && asteroid && tess);
  {
    CHECK(star->TARGET_KIND() == lcvTargetKind_STAR && star->TARGET_ID()->str() == "9223372036854775807" && star->NUMBER() == 0);
    CHECK(star->TIME_SYSTEM() == timingStandard_TDB && star->TIME_REFERENCE() == lcvTimeReference_SOLAR_SYSTEM_BARYCENTER && star->LIMIT_SIGMA() == 5);
    CHECK(star->RA() == 291.36630125 && star->PROVENANCE()->SOURCE_ID()->str() == "example-survey" && star->QUALITY_BIT_NAMES()->Get(1)->str() == "NEAR_EDGE");
    CHECK(star->SERIES()->size() == 2 && star->SERIES()->Get(0)->BAND_ID()->str() == "V" && none(star->SERIES()->Get(0)->MAG_UNC()));
    const auto* g = star->SERIES()->Get(1);
    CHECK(g->FLUX_KIND() == lcvFluxKind_DIFFERENCE_PLUS_REFERENCE && g->TIME_JD()->Get(1) == 2461391.120000001 && g->TIME_UTC_JD()->Get(1) == 2461391.1173);
    CHECK(!g->DETECTED()->Get(1) && std::isnan(g->MAG()->Get(1)) && std::isnan(g->MAG_UNC()->Get(1)) && g->LIMIT_MAG()->Get(1) == 12.25 && g->FLUX_DENSITY_JY()->Get(1) == -0.0004);
    CHECK(g->QUALITY()->Get(2) == 0x80000000u && (g->QUALITY()->Get(2) & ~g->QUALITY_KNOWN_MASK()->Get(2)) == 0 && g->IMAGE_NUMBER()->Get(2) == 4294967295u);
    CHECK(g->CAMERAS()->Get(g->CAMERA_INDEX()->Get(1))->str() == "bq" && g->RECOMMENDED()->Get(0) && !g->RECOMMENDED()->Get(1));
    CHECK(none(g->RA()) && none(g->EMISSION_TIME_JD()) && none(g->COUNT_RATE_PER_S()));
  }
  {
    CHECK(asteroid->TARGET_KIND() == lcvTargetKind_SMALL_BODY && asteroid->NUMBER() == 1234567 && asteroid->DESIGNATION()->str() == "2026 ZZ999");
    CHECK(std::isnan(asteroid->RA()) && std::isnan(asteroid->DEC()) && asteroid->TIME_SYSTEM() == timingStandard_UTC && asteroid->TIME_REFERENCE() == lcvTimeReference_OBSERVER);
    const auto* s = asteroid->SERIES()->Get(0);
    CHECK(s->RA()->Get(1) == 0.125 && s->DEC()->Get(2) == -5.25 && s->HELIOCENTRIC_DISTANCE_AU()->Get(0) == 2.125 && s->SOLAR_PHASE_ANGLE()->Get(2) == 15.25 && s->MOVING_QUALITY()->Get(2) == 2);
    for (unsigned k = 0; k < s->TIME_JD()->size(); k++) { // UTC to TDB, less the light time: one millisecond
      const double emitted = s->TIME_JD()->Get(k) + (69.184 - s->OBSERVER_DISTANCE_AU()->Get(k) * 499.004783836) / 86400;
      CHECK(std::fabs(s->EMISSION_TIME_JD()->Get(k) - emitted) * 86400 < 1e-3);
    }
  }
  {
    const auto* s = tess->SERIES()->Get(0);
    CHECK(s->PRODUCT()->str() == "PDCSAP" && s->TIME_JD()->Get(0) == 1325.29698 + 2457000 && s->QUALITY()->Get(1) == 128);
    CHECK(s->COUNT_RATE_PER_S()->Get(0) == 15234.5 && std::isnan(s->COUNT_RATE_PER_S()->Get(1)) && s->COUNT_RATE_UNC_PER_S()->Get(2) == 8.25);
    CHECK(none(s->MAG()) && none(s->FLUX_DENSITY_JY()) && none(s->DETECTED()) && std::isnan(tess->LIMIT_SIGMA()));
  }
  return 0;
}
`);
  execFileSync(process.env.CXX || 'c++', ['-std=c++17', '-I', path.join(root, 'lib/cpp'), '-I', include, 'read.cpp', '-o', 'read'], { cwd: tmp, stdio: 'inherit' });
  execFileSync(path.join(tmp, 'read'), { cwd: tmp, stdio: 'inherit' });

  // The wide record.
  assert.equal(REC.RecordTypeExtended.LCV, 357);
  const wide = make(REC.RecordT, { standard: 'LCV', EXTENDED_TYPE: REC.RecordTypeExtended.LCV, EXTENDED_VALUE: [...written.asteroid] });
  const [carried] = REC.REC.getRootAsREC(new flatbuffers.ByteBuffer(pack(REC.REC.finishRECBuffer, make(REC.RECT, { RECORDS: [wide] })))).unpack().RECORDS;
  assert.equal(carried.EXTENDED_TYPE, 357);
  assert.deepEqual(Uint8Array.from(carried.EXTENDED_VALUE), written.asteroid);

  console.log(`PASS $LCV: a star, an asteroid and a TESS curve, all ${columns.length} columns, in JavaScript and C++ on the same bytes; $REC type 357`);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
