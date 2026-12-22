#!/usr/bin/env node
// $GDI carries its streaming addresses, typed bounds and provider terms (stack #3588).
//
// Proves, in JavaScript and in C++ on the same bytes:
//   a. every field after NOTES survives, and zoom 0 is not "not stated" (255);
//   b. a normal, an antimeridian, a global and an absent BOUNDS stay distinct;
//   c. what is omitted from the wire reads as not stated: null, 255, NaN, UNSPECIFIED;
//   d. the 20 fields up to NOTES keep their wire slots, in both directions;
//   e. a $GDI inside a $REC keeps its streams and bounds.
// C++ is skipped, and said to be, only when no compiler is installed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as flatbuffers from 'flatbuffers';
import * as GDI from '../../lib/js/GDI/main.js';
import * as REC from '../../lib/js/REC/main.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-gdi-'));
const { gdiModality, gdiStreamProtocol, imageFormat } = GDI;

const make = (Type, fields) => {
  const table = new Type();
  for (const [name, value] of Object.entries(fields)) {
    assert.ok(name in table, `${Type.name}.${name} exists`);
    table[name] = value;
  }
  return table;
};
const pack = (table) => {
  const builder = new flatbuffers.Builder(1024);
  GDI.GDI.finishGDIBuffer(builder, table.pack(builder));
  return builder.asUint8Array().slice();
};
const read = (bytes) => {
  const buffer = new flatbuffers.ByteBuffer(bytes);
  assert.ok(GDI.GDI.bufferHasIdentifier(buffer), 'file identifier $GDI');
  return GDI.GDI.getRootAsGDI(buffer).unpack();
};
const same = (actual, expected, what) => {
  for (const [name, value] of Object.entries(expected)) assert.deepEqual(actual[name], value, `${what}.${name}`);
};

// The fields from before this change, by the slot each has always had.
const LEGACY = [
  ['ID', 0, 'img-1'], ['ID_SENSOR', 1, 'sensor-7'], ['IMAGE_TIME', 3, '2026-12-21T10:30:00Z'],
  ['FORMAT', 5, imageFormat.GEOTIFF], ['REGION_GEO_JSON', 8, '{"type":"Point","coordinates":[110.4,-7.5]}'],
  ['NOTES', 19, 'legacy note'],
];
const LEGACY_SLOTS = 20;
const legacy = Object.fromEntries(LEGACY.map(([name, , value]) => [name, value]));

const STREAMS = [
  { URL: 'https://tiles.example/{z}/{x}/{y}.png', PROTOCOL: gdiStreamProtocol.XYZ, TILE_MATRIX_SET: 'GoogleMapsCompatible', LAYER: 'visual', MEDIA_TYPE: 'image/png', MIN_ZOOM: 0, MAX_ZOOM: 18 },
  { URL: 'https://wmts.example/wmts', PROTOCOL: gdiStreamProtocol.WMTS, TILE_MATRIX_SET: '250m', LAYER: 'TrueColor', MEDIA_TYPE: 'image/jpeg', MIN_ZOOM: 1, MAX_ZOOM: 9 },
  { URL: 'https://data.example/scene.tif', PROTOCOL: gdiStreamProtocol.COG, TILE_MATRIX_SET: null, LAYER: null, MEDIA_TYPE: null, MIN_ZOOM: 255, MAX_ZOOM: 255 },
];
const RINGS = [
  [110.4, -7.6, 110.5, -7.6, 110.5, -7.5, 110.4, -7.6],
  [179.5, -17, -179.5, -17, -179.5, -16, 179.5, -17],
];
const BOUNDS = {
  normal: { WEST_DEG: 110.4, SOUTH_DEG: -7.6, EAST_DEG: 110.5, NORTH_DEG: -7.5, GLOBAL: false },
  antimeridian: { WEST_DEG: 179.5, SOUTH_DEG: -17, EAST_DEG: -179.5, NORTH_DEG: -16, GLOBAL: false },
  global: { WEST_DEG: -180, SOUTH_DEG: -90, EAST_DEG: 180, NORTH_DEG: 90, GLOBAL: true },
  absent: null,
};
const STATED = {
  PREVIEW_URL: 'https://data.example/preview.jpg',
  VALID_FROM: '2026-12-21T00:00:00Z', VALID_UNTIL: '2026-12-22T00:00:00Z',
  PROVIDER_ID: 'example-provider', PROVIDER_NAME: 'Example Provider',
  MODALITY: gdiModality.SAR,
  ATTRIBUTION: 'Imagery © Example Provider', LICENSE: 'CC-BY-NC-4.0',
  LICENSE_URL: 'https://creativecommons.org/licenses/by-nc/4.0/',
  // Cloud-free is a value, not "not stated".
  CLOUD_COVER_PCT: 0, GROUND_SAMPLE_DISTANCE_M: 0.31,
};
const TEXT = Object.keys(STATED).filter((name) => typeof STATED[name] === 'string');

const full = (bounds) => make(GDI.GDIT, {
  ...legacy, ...STATED,
  STREAMS: STREAMS.map((stream) => make(GDI.GDIStreamT, stream)),
  BOUNDS: bounds && make(GDI.GDIBoundingBoxT, bounds),
  FOOTPRINT: RINGS.map((ring) => make(GDI.GDIRingT, { LON_LAT_DEG: ring })),
});
const checkFull = (record, bounds, what) => {
  same(record, legacy, what);
  same(record, STATED, what);
  assert.equal(record.STREAMS.length, STREAMS.length);
  STREAMS.forEach((stream, i) => same(record.STREAMS[i], stream, `${what}.STREAMS[${i}]`));
  assert.deepEqual(record.FOOTPRINT.map((ring) => ring.LON_LAT_DEG), RINGS, `${what}.FOOTPRINT`);
  if (bounds) same(record.BOUNDS, bounds, `${what}.BOUNDS`);
  else assert.equal(record.BOUNDS, null, `${what}.BOUNDS absent`);
};
const checkNotStated = (record, what) => {
  assert.deepEqual(record.STREAMS, [], `${what}.STREAMS`);
  assert.deepEqual(record.FOOTPRINT, [], `${what}.FOOTPRINT`);
  for (const name of ['BOUNDS', ...TEXT]) assert.equal(record[name], null, `${what}.${name}`);
  assert.equal(record.MODALITY, gdiModality.UNSPECIFIED);
  assert.ok(Number.isNaN(record.CLOUD_COVER_PCT), `${what}.CLOUD_COVER_PCT`);
  assert.ok(Number.isNaN(record.GROUND_SAMPLE_DISTANCE_M), `${what}.GROUND_SAMPLE_DISTANCE_M`);
};

// A record exactly as a writer from before this change lays it out: 20 slots and no more.
const packLegacy = () => {
  const builder = new flatbuffers.Builder(256);
  const offsets = LEGACY.map(([, , value]) => (typeof value === 'string' ? builder.createString(value) : null));
  builder.startObject(LEGACY_SLOTS);
  LEGACY.forEach(([, slot, value], i) => {
    if (offsets[i] === null) builder.addFieldInt8(slot, value, 0);
    else builder.addFieldOffset(slot, offsets[i], 0);
  });
  builder.finish(builder.endObject(), '$GDI');
  return builder.asUint8Array().slice();
};
// What a reader from before this change sees: each old field at its old slot, by raw vtable lookup.
const checkLegacySlots = (bytes) => {
  const buffer = new flatbuffers.ByteBuffer(bytes);
  const table = buffer.readInt32(0);
  for (const [name, slot, value] of LEGACY) {
    const offset = buffer.__offset(table, 4 + 2 * slot);
    assert.ok(offset, `${name} is at slot ${slot}`);
    assert.equal(typeof value === 'string' ? buffer.__string(table + offset) : buffer.readInt8(table + offset), value, `${name} at slot ${slot}`);
  }
};
// One stream with only its URL on the wire.
const packBareStream = () => {
  const builder = new flatbuffers.Builder(256);
  const url = builder.createString('https://data.example/only-url');
  GDI.GDIStream.startGDIStream(builder);
  GDI.GDIStream.addUrl(builder, url);
  const streams = GDI.GDI.createStreamsVector(builder, [GDI.GDIStream.endGDIStream(builder)]);
  GDI.GDI.startGDI(builder);
  GDI.GDI.addStreams(builder, streams);
  GDI.GDI.finishGDIBuffer(builder, GDI.GDI.endGDI(builder));
  return builder.asUint8Array().slice();
};

try {
  assert.deepEqual(['UNSPECIFIED', 'OPTICAL', 'SAR', 'INFRARED', 'MULTISPECTRAL', 'HYPERSPECTRAL', 'OTHER'].map((n) => gdiModality[n]), [0, 1, 2, 3, 4, 5, 6]);
  assert.deepEqual(['UNSPECIFIED', 'XYZ', 'TMS', 'WMTS', 'WMS', 'ARCGIS_MAPSERVER', 'ARCGIS_IMAGESERVER', 'COG', 'SINGLE_IMAGE'].map((n) => gdiStreamProtocol[n]), [0, 1, 2, 3, 4, 5, 6, 7, 8]);

  // a, b, d (new writer, old reader).
  const buffers = {};
  for (const [kind, bounds] of Object.entries(BOUNDS)) {
    buffers[kind] = pack(full(bounds));
    checkFull(read(buffers[kind]), bounds, kind);
    checkLegacySlots(buffers[kind]);
  }
  assert.ok(BOUNDS.antimeridian.WEST_DEG > BOUNDS.antimeridian.EAST_DEG);

  // c, d (old writer, new reader).
  checkNotStated(new GDI.GDIT(), 'new GDIT()');
  checkNotStated(read(pack(new GDI.GDIT())), 'empty');
  buffers.legacy = packLegacy();
  const old = read(buffers.legacy);
  same(old, legacy, 'legacy');
  checkNotStated(old, 'legacy');
  buffers.bare = packBareStream();
  same(read(buffers.bare).STREAMS[0], {
    URL: 'https://data.example/only-url', PROTOCOL: gdiStreamProtocol.UNSPECIFIED,
    TILE_MATRIX_SET: null, LAYER: null, MEDIA_TYPE: null, MIN_ZOOM: 255, MAX_ZOOM: 255,
  }, 'bare stream');
  assert.throws(() => pack(make(GDI.GDIT, { STREAMS: [new GDI.GDIStreamT()] })), /must be set/, 'a stream without a URL is refused');

  // e.
  const record = make(REC.RecordT, {
    value_type: REC.RecordType.GDI, standard: 'GDI', value: make(REC.GDIT, {
      ID: 'img-1',
      STREAMS: [make(REC.GDIStreamT, STREAMS[0])],
      BOUNDS: make(REC.GDIBoundingBoxT, BOUNDS.antimeridian),
    }),
  });
  const builder = new flatbuffers.Builder(1024);
  REC.REC.finishRECBuffer(builder, make(REC.RECT, { RECORDS: [record] }).pack(builder));
  const [wrapped] = REC.REC.getRootAsREC(new flatbuffers.ByteBuffer(builder.asUint8Array().slice())).unpack().RECORDS;
  assert.equal(wrapped.value_type, REC.RecordType.GDI);
  same(wrapped.value.STREAMS[0], STREAMS[0], 'REC GDI stream');
  same(wrapped.value.BOUNDS, BOUNDS.antimeridian, 'REC GDI bounds');

  // The same bytes in C++, through the shipped header, with the FlatBuffers version it is pinned to.
  const compiler = [process.env.CXX, 'clang++', 'g++'].find((name) => name && spawnSync(name, ['--version']).status === 0);
  if (compiler) {
    const include = process.env.FLATBUFFERS_INCLUDE || process.env.FLATBUFFERS_INCLUDE_DIR || path.join(
      JSON.parse(execFileSync('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible'], { cwd: tmp, encoding: 'utf8' })).Dir, 'include');
    assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'set FLATBUFFERS_INCLUDE to the FlatBuffers C++ include directory');
    for (const [kind, bytes] of Object.entries(buffers)) fs.writeFileSync(path.join(tmp, `${kind}.gdi`), bytes);

    const q = JSON.stringify;
    const text = (expr, value) => (value === null ? `!${expr}` : `${expr} && ${expr}->str() == ${q(value)}`);
    const checks = [];
    const check = (condition, what) => checks.push(`    CHECK(${condition}, ${q(what)});`);
    const open = (kind) => checks.push(`  { auto b = load(${q(`${kind}.gdi`)}); flatbuffers::Verifier v(b.data(), b.size());`,
      `    CHECK(VerifyGDIBuffer(v), "${kind} verifies"); auto t = GetGDI(b.data());`);
    const close = () => checks.push('  }');
    const checkLegacy = (kind) => {
      for (const [name, , value] of LEGACY) check(typeof value === 'string' ? text(`t->${name}()`, value) : `t->${name}() == ${value}`, `${kind} ${name}`);
    };
    for (const [kind, bounds] of Object.entries(BOUNDS)) {
      open(kind);
      checkLegacy(kind);
      for (const [name, value] of Object.entries(STATED)) check(typeof value === 'string' ? text(`t->${name}()`, value) : `t->${name}() == ${value}`, `${kind} ${name}`);
      check(`t->STREAMS() && t->STREAMS()->size() == ${STREAMS.length}`, `${kind} STREAMS`);
      STREAMS.forEach((stream, i) => Object.entries(stream).forEach(([name, value]) => {
        const expr = `t->STREAMS()->Get(${i})->${name}()`;
        check(typeof value === 'number' ? `${expr} == ${value}` : text(expr, value), `${kind} STREAMS[${i}].${name}`);
      }));
      check(`t->FOOTPRINT() && t->FOOTPRINT()->size() == ${RINGS.length}`, `${kind} FOOTPRINT`);
      RINGS.forEach((ring, i) => {
        check(`t->FOOTPRINT()->Get(${i})->LON_LAT_DEG()->size() == ${ring.length}`, `${kind} FOOTPRINT[${i}]`);
        ring.forEach((value, j) => check(`t->FOOTPRINT()->Get(${i})->LON_LAT_DEG()->Get(${j}) == ${value}`, `${kind} FOOTPRINT[${i}][${j}]`));
      });
      if (bounds) for (const [name, value] of Object.entries(bounds)) check(`t->BOUNDS() && t->BOUNDS()->${name}() == ${value}`, `${kind} BOUNDS.${name}`);
      else check('!t->BOUNDS()', 'absent BOUNDS');
      close();
    }
    open('legacy');
    checkLegacy('legacy');
    for (const name of ['STREAMS', 'BOUNDS', 'FOOTPRINT', ...TEXT]) check(`!t->${name}()`, `legacy ${name} not stated`);
    check('t->MODALITY() == gdiModality_UNSPECIFIED', 'legacy MODALITY not stated');
    for (const name of ['CLOUD_COVER_PCT', 'GROUND_SAMPLE_DISTANCE_M']) check(`std::isnan(t->${name}())`, `legacy ${name} not stated`);
    close();
    open('bare');
    check('t->STREAMS()->Get(0)->MIN_ZOOM() == 255 && t->STREAMS()->Get(0)->MAX_ZOOM() == 255', 'omitted zoom not stated');
    check('t->STREAMS()->Get(0)->PROTOCOL() == gdiStreamProtocol_UNSPECIFIED', 'omitted PROTOCOL not stated');
    close();

    fs.writeFileSync(path.join(tmp, 'read.cpp'), `#include <cmath>
#include <cstdio>
#include <fstream>
#include <iterator>
#include <vector>
#include "GDI/main_generated.h"
#define CHECK(ok, what) if (!(ok)) { std::fprintf(stderr, "FAIL C++ %s\\n", what); return 1; }
static std::vector<uint8_t> load(const char* p) { std::ifstream f(p, std::ios::binary); return {std::istreambuf_iterator<char>(f), {}}; }
int main() {
${checks.join('\n')}
  return 0;
}
`);
    execFileSync(compiler, ['-std=c++17', '-Wall', '-Werror', '-I', path.join(root, 'lib/cpp'), '-isystem', include, 'read.cpp', '-o', 'read'], { cwd: tmp, stdio: 'inherit' });
    execFileSync(path.join(tmp, 'read'), { cwd: tmp, stdio: 'inherit' });
  }
  console.log(`PASS gdi streams and bounds: ${Object.keys(buffers).length} records, JavaScript${compiler ? ` and C++ (${compiler})` : '; C++ SKIPPED, no compiler'}`);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
