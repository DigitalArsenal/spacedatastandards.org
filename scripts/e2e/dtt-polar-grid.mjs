#!/usr/bin/env node
// One E2E for $DTT's polar grid (stack #1549): square tiles in a pole's polar
// stereographic plane (dttTilingScheme POLAR_STEREOGRAPHIC_BODY) with 16-bit
// posts scaled to the tile's own height range (dttPayloadFormat
// HEIGHTMAP_UINT16_TILE_RANGE), addressed by PROJECTION_ORIGIN_LATITUDE_DEG,
// PROJECTION_CENTRAL_MERIDIAN_DEG, GRID_ORIGIN_X_M, GRID_ORIGIN_Y_M and
// GRID_ROOT_SIZE_M.
//   a. Wire: every earlier enum member and field keeps its ordinal; the new
//      members and fields are appended. A record written by the previous
//      bindings (git HEAD's lib/js) reads unchanged through these, with the new
//      fields at their defaults.
//   b. The plane as the schema states it, on a published polar product's own
//      grid (LOLA LDEM_875S_5M: 30,336 posts of 5 m, centre 15,167.5, true at
//      the south pole on the 1,737.4 km sphere): the Shackleton rim site
//      (89.78 S, 204.27 E) lies in the level-9 tile the documented addressing
//      names, at the post the product's own map equations (DSMAP_POLAR) name.
//   c. JS -> flatc JSON -> binary round trip of that tile's record, with
//      IDL-exact UPPER_SNAKE_CASE keys and the posts decoding to the stated
//      heights.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as fb from 'flatbuffers';
import { FlatcRunner } from 'flatc-wasm';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const lib = (rel) => import(pathToFileURL(path.join(root, 'lib/js/DTT', rel)).href);
const { DTT } = await lib('DTT.js');
const { DTTPayloadRef } = await lib('DTTPayloadRef.js');
const { DTTProvenance } = await lib('DTTProvenance.js');
const { dttTilingScheme } = await lib('dttTilingScheme.js');
const { dttPayloadFormat } = await lib('dttPayloadFormat.js');
const { dttVerticalDatum } = await lib('dttVerticalDatum.js');

// ---- a. Wire.
assert.equal(dttTilingScheme.GEOGRAPHIC_TWO_ROOT_BODY, 5);
assert.equal(dttTilingScheme.POLAR_STEREOGRAPHIC_BODY, 6);
assert.equal(dttPayloadFormat.CUSTOM, 6);
assert.equal(dttPayloadFormat.HEIGHTMAP_UINT16_TILE_RANGE, 7);
const idl = fs.readFileSync(path.join(root, 'schema/DTT/main.fbs'), 'utf8');
const table = idl.slice(idl.indexOf('table DTT {'));
const fields = [...table.slice(0, table.indexOf('\n}')).matchAll(/^\s+([A-Z0-9_]+):/gm)].map((m) => m[1]);
assert.deepEqual(fields.slice(-6), [
  'HORIZON_SECTORS',
  'PROJECTION_ORIGIN_LATITUDE_DEG',
  'PROJECTION_CENTRAL_MERIDIAN_DEG',
  'GRID_ORIGIN_X_M',
  'GRID_ORIGIN_Y_M',
  'GRID_ROOT_SIZE_M',
], 'the polar fields are appended after the last field of 1.191.1');

function provenance(b) {
  const id = b.createString('nasa-lola-gdr');
  const epoch = b.createString('2017-06-15T00:00:00.000Z');
  const retrieved = b.createString('2026-12-02T03:01:34.000Z');
  const license = b.createString('Public domain (NASA)');
  DTTProvenance.startDTTProvenance(b);
  DTTProvenance.addDatasetId(b, id);
  DTTProvenance.addDatasetEpoch(b, epoch);
  DTTProvenance.addRetrievedAt(b, retrieved);
  DTTProvenance.addLicense(b, license);
  return DTTProvenance.endDTTProvenance(b);
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-dtt-polar-e2e-'));
try {
  // A geographic record through HEAD's bindings, read through these.
  const head = path.join(tmp, 'head');
  fs.mkdirSync(head);
  for (const f of ['DTT.js', 'DTTPayloadRef.js', 'DTTProvenance.js', 'dttTilingScheme.js', 'dttPayloadFormat.js',
    'dttVerticalDatum.js', 'dttSourceClass.js', 'dttWaterMask.js']) {
    const text = execFileSync('git', ['show', `HEAD:lib/js/DTT/${f}`], { cwd: root, encoding: 'utf8' });
    fs.writeFileSync(path.join(head, f), text.replace(/from 'flatbuffers'/g, `from '${pathToFileURL(path.join(root, 'node_modules/flatbuffers/mjs/flatbuffers.js')).href}'`));
  }
  fs.writeFileSync(path.join(head, 'package.json'), '{"type":"module"}');
  const Old = await import(pathToFileURL(path.join(head, 'DTT.js')).href);
  const OldRef = await import(pathToFileURL(path.join(head, 'DTTPayloadRef.js')).href);
  const OldProv = await import(pathToFileURL(path.join(head, 'DTTProvenance.js')).href);
  {
    const b = new fb.Builder(512);
    const id = b.createString('nasa-lola-gdr'), epoch = b.createString('2017-06-15T00:00:00.000Z');
    const retrieved = b.createString('2026-10-16T00:00:00.000Z'), license = b.createString('Public domain (NASA)');
    OldProv.DTTProvenance.startDTTProvenance(b);
    OldProv.DTTProvenance.addDatasetId(b, id);
    OldProv.DTTProvenance.addDatasetEpoch(b, epoch);
    OldProv.DTTProvenance.addRetrievedAt(b, retrieved);
    OldProv.DTTProvenance.addLicense(b, license);
    const p = OldProv.DTTProvenance.endDTTProvenance(b);
    OldRef.DTTPayloadRef.startDTTPayloadRef(b);
    const ref = OldRef.DTTPayloadRef.endDTTPayloadRef(b);
    const tileset = b.createString('nasa-lola-moon');
    const radii = Old.DTT.createReferenceRadiiMVector(b, [1737400]);
    Old.DTT.startDTT(b);
    Old.DTT.addTilesetId(b, tileset);
    Old.DTT.addTilingScheme(b, 5);
    Old.DTT.addLevel(b, 12);
    Old.DTT.addX(b, 1234);
    Old.DTT.addY(b, 7);
    Old.DTT.addPayload(b, ref);
    Old.DTT.addProvenance(b, p);
    Old.DTT.addReferenceRadiiM(b, radii);
    Old.DTT.addHorizonSectors(b, 16);
    Old.DTT.finishDTTBuffer(b, Old.DTT.endDTT(b));
    const t = DTT.getRootAsDTT(new fb.ByteBuffer(b.asUint8Array()));
    assert.equal(t.TILING_SCHEME(), dttTilingScheme.GEOGRAPHIC_TWO_ROOT_BODY);
    assert.deepEqual([t.LEVEL(), t.X(), t.Y(), t.HORIZON_SECTORS(), t.REFERENCE_RADII_M(0)], [12, 1234, 7, 16, 1737400]);
    assert.deepEqual([t.PROJECTION_ORIGIN_LATITUDE_DEG(), t.PROJECTION_CENTRAL_MERIDIAN_DEG(), t.GRID_ORIGIN_X_M(),
      t.GRID_ORIGIN_Y_M(), t.GRID_ROOT_SIZE_M()], [0, 0, 0, 0, 0], 'a 1.191.1 record reads the new fields as absent');
  }

  // ---- b. The plane, on LDEM_875S_5M's own grid.
  const R = 1737400, SCALE = 5, N = 30336, CENTER = N / 2 - 0.5;
  // The root square: 2^9 tiles of 64 cells a side, its -X / +Y edges on pixel centres.
  const ORIGIN_X = (Math.round(CENTER - 512 * 64 / 2) - CENTER) * SCALE;
  const ORIGIN_Y = -ORIGIN_X, ROOT = 512 * 64 * SCALE, POSTS = 65;
  assert.deepEqual([ORIGIN_X, ORIGIN_Y, ROOT], [-81917.5, 81917.5, 163840]);
  const plane = (latDeg, lonDeg) => {
    // rho = 2 R tan(45 - |phi|/2), X = rho sin(lambda - lambda0), Y = -s rho cos(lambda - lambda0), s = -1 (south).
    const rho = 2 * R * Math.tan(((45 - Math.abs(latDeg) / 2) * Math.PI) / 180);
    const l = (lonDeg * Math.PI) / 180;
    return [rho * Math.sin(l), rho * Math.cos(l)];
  };
  const [X, Y] = plane(-89.78, 204.27);
  // The product's own map equations (its DSMAP_POLAR.CAT): sample = c + X/s, line = c - Y/s in the south.
  const sample = CENTER + X / SCALE, line = CENTER - Y / SCALE;
  const level = 9, side = ROOT / 2 ** level;
  const tx = Math.floor((X - ORIGIN_X) / side), ty = Math.floor((ORIGIN_Y - Y) / side);
  const west = ORIGIN_X + tx * side, north = ORIGIN_Y - ty * side, step = side / (POSTS - 1);
  const c = (X - west) / step, r = (north - Y) / step;
  assert.ok(c >= 0 && c < 64 && r >= 0 && r < 64, 'the site lies inside its tile');
  // Post (r, c) of the tile is pixel (line, sample) of the product: the two addressings agree to 1e-9 px.
  assert.ok(Math.abs((CENTER + (west + c * step) / SCALE) - sample) < 1e-9);
  assert.ok(Math.abs((CENTER - (north - r * step) / SCALE) - line) < 1e-9);
  assert.ok(Number.isInteger(CENTER + west / SCALE) && Number.isInteger(CENTER - north / SCALE),
    'a level-9 post is a pixel centre');

  // A record of that tile: posts 0..65535 across a stated range.
  const lo = 1700.25, hi = 1782.75;
  const posts = new Uint8Array(POSTS * POSTS * 2);
  const view = new DataView(posts.buffer);
  for (let k = 0; k < POSTS * POSTS; k++) view.setUint16(2 * k, (k * 7919) % 65536, true);
  const b = new fb.Builder(16384);
  const p = provenance(b);
  const bytes = DTTPayloadRef.createBytesVector(b, posts);
  DTTPayloadRef.startDTTPayloadRef(b);
  DTTPayloadRef.addBytes(b, bytes);
  DTTPayloadRef.addSizeBytes(b, BigInt(posts.length));
  const ref = DTTPayloadRef.endDTTPayloadRef(b);
  const tileset = b.createString('nasa-lola-moon-ldem-875s-5m-polar'), center = b.createString('MOON');
  const radii = DTT.createReferenceRadiiMVector(b, [R]);
  DTT.startDTT(b);
  DTT.addTilesetId(b, tileset);
  DTT.addTilingScheme(b, dttTilingScheme.POLAR_STEREOGRAPHIC_BODY);
  DTT.addLevel(b, level);
  DTT.addX(b, tx);
  DTT.addY(b, ty);
  DTT.addRowOriginNorth(b, true);
  DTT.addMinHeightM(b, lo);
  DTT.addMaxHeightM(b, hi);
  DTT.addPayloadFormat(b, dttPayloadFormat.HEIGHTMAP_UINT16_TILE_RANGE);
  DTT.addPayload(b, ref);
  DTT.addGridWidth(b, POSTS);
  DTT.addGridHeight(b, POSTS);
  DTT.addPostSpacingM(b, step);
  DTT.addVerticalDatum(b, dttVerticalDatum.REFERENCE_SPHERE);
  DTT.addProvenance(b, p);
  DTT.addCenterName(b, center);
  DTT.addReferenceRadiiM(b, radii);
  DTT.addProjectionOriginLatitudeDeg(b, -90);
  DTT.addProjectionCentralMeridianDeg(b, 0);
  DTT.addGridOriginXM(b, ORIGIN_X);
  DTT.addGridOriginYM(b, ORIGIN_Y);
  DTT.addGridRootSizeM(b, ROOT);
  DTT.finishSizePrefixedDTTBuffer(b, DTT.endDTT(b));
  const sized = b.asUint8Array().slice();

  // ---- c. flatc JSON <-> binary.
  const flatc = await FlatcRunner.init();
  const schemaInput = { entry: '/schema/DTT/main.fbs', files: { '/schema/DTT/main.fbs': idl } };
  const jsonText = flatc.generateJSON(schemaInput, { path: '/DTT.bin', data: sized }, { strictJson: true });
  const json = JSON.parse(jsonText);
  for (const key of Object.keys(json)) assert.equal(key, key.toUpperCase(), `JSON key ${key} must be UPPER_SNAKE_CASE`);
  assert.equal(json.TILING_SCHEME, 'POLAR_STEREOGRAPHIC_BODY');
  assert.equal(json.PAYLOAD_FORMAT, 'HEIGHTMAP_UINT16_TILE_RANGE');
  assert.equal(json.GRID_ORIGIN_X_M, ORIGIN_X);
  const back = flatc.generateBinary(schemaInput, jsonText);
  const t = DTT.getSizePrefixedRootAsDTT(new fb.ByteBuffer(back));
  assert.deepEqual(
    [t.TILING_SCHEME(), t.PAYLOAD_FORMAT(), t.LEVEL(), t.X(), t.Y(), t.ROW_ORIGIN_NORTH(), t.PROJECTION_ORIGIN_LATITUDE_DEG(),
      t.PROJECTION_CENTRAL_MERIDIAN_DEG(), t.GRID_ORIGIN_X_M(), t.GRID_ORIGIN_Y_M(), t.GRID_ROOT_SIZE_M()],
    [dttTilingScheme.POLAR_STEREOGRAPHIC_BODY, dttPayloadFormat.HEIGHTMAP_UINT16_TILE_RANGE, level, tx, ty, true, -90, 0,
      ORIGIN_X, ORIGIN_Y, ROOT]);
  const got = t.PAYLOAD().bytesArray();
  const gv = new DataView(got.buffer, got.byteOffset, got.byteLength);
  for (const k of [0, 1, 4224, Math.round(r) * POSTS + Math.round(c)]) {
    const v = gv.getUint16(2 * k, true);
    assert.equal(v, (k * 7919) % 65536);
    const h = t.MIN_HEIGHT_M() + v * (t.MAX_HEIGHT_M() - t.MIN_HEIGHT_M()) / 65535;
    assert.ok(h >= lo && h <= hi);
  }
  console.log(JSON.stringify({
    ok: true, site: { X, Y, sample, line }, tile: { level, x: tx, y: ty, row: r, column: c },
  }));
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
