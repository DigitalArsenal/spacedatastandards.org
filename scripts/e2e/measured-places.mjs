// Run after generating JS and C++ bindings. SDN_PLACE_RECORDS may name one
// or more provider output directories, separated by the platform delimiter.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import { delimiter, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as fb from 'flatbuffers';
import { RecordTypeExtended } from '../../lib/js/REC/RecordTypeExtended.js';
import { cppCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const inputs = (process.env.SDN_PLACE_RECORDS || '').split(delimiter).filter(Boolean);
const runtime = process.env.FLATBUFFERS_INCLUDE_DIR || join(
  execFileSync('go', ['env', 'GOMODCACHE'], { encoding: 'utf8' }).trim(),
  'github.com/google/flatbuffers@v25.12.19+incompatible/include');
assert.ok(fs.existsSync(join(runtime, 'flatbuffers/flatbuffers.h')), 'set FLATBUFFERS_INCLUDE_DIR to the pinned C++ runtime');
assert.equal(RecordTypeExtended.PCT, 331);
assert.equal(RecordTypeExtended.SPT, 332);

// The provider can publish many tiles per stream. Verify the original size-prefixed
// frame with its native alignment, including the four-byte prefix.
function firstFrame(file) {
  const fd = fs.openSync(file, 'r');
  try {
    const length = Buffer.alloc(4);
    assert.equal(fs.readSync(fd, length), 4);
    const size = length.readUInt32LE();
    assert.ok(size >= 8 && size <= fs.fstatSync(fd).size - 4);
    const bytes = new Uint8Array(size + 4);
    bytes.set(length);
    assert.equal(fs.readSync(fd, bytes, 4, size), size);
    return bytes;
  } finally {
    fs.closeSync(fd);
  }
}

function measured(code, row, copy) {
  assert.ok(row.PROVENANCE()?.SOURCE_URL());
  assert.equal(row.TILESET_ID(), copy.TILESET_ID());
  assert.deepEqual(row.PROVENANCE().unpack(), copy.PROVENANCE().unpack());
  if (code === 'PCT') {
    const n = row.POINT_COUNT();
    assert.equal(n, copy.POINT_COUNT());
    for (const key of ['positionX', 'positionY', 'positionZ', 'classification', 'returnNumber', 'numberOfReturns', 'intensity', 'scale', 'offset']) {
      const get = key + 'Array';
      assert.equal(row[get]().length, ['scale', 'offset'].includes(key) ? 3 : n);
      assert.ok(Buffer.from(row[get]().buffer, row[get]().byteOffset, row[get]().byteLength)
        .equals(Buffer.from(copy[get]().buffer, copy[get]().byteOffset, copy[get]().byteLength)), key);
    }
  } else if (code === 'SPT') {
    assert.equal(row.enuToEcefLength(), 16);
    const body = Buffer.from(row.payloadArray());
    assert.equal(body.toString('ascii', 0, 4), 'NGSP');
    assert.equal(body.readUInt32LE(4), 2);
    assert.equal(body.readUInt32LE(8), row.COUNT());
    assert.equal(body[12], 0); // The measured bake has no directional coefficients.
    assert.equal(body.length, 16 + 19 * row.COUNT());
    assert.ok(row.WATER_EXCLUDED());
    assert.ok(body.equals(copy.payloadArray()));
  } else {
    assert.ok(row.GRID_WIDTH() * row.GRID_HEIGHT() > 0);
    assert.ok(row.PAYLOAD_CID());
    assert.deepEqual(row.unpack(), copy.unpack());
  }
}

const dir = fs.mkdtempSync(join(os.tmpdir(), 'sds-measured-places-'));
try {
  for (const code of ['PCT', 'GDI', 'SPT']) {
    const model = parseIdl(join(root, 'schema'), code);
    if (code === 'GDI') {
      assert.deepEqual(model.tables.get(code).fields.slice(0, 20).map(f => f.name), [
        'ID', 'ID_SENSOR', 'ORIG_SENSOR_ID', 'IMAGE_TIME', 'FILENAME', 'FORMAT', 'FILESIZE',
        'CHECKSUM_VALUE', 'REGION_GEO_JSON', 'REGION_TEXT', 'REGION', 'REGION_TYPE', 'REGION_NDIMS',
        'REGION_SRID', 'SUBJECT_ID', 'NAME', 'TRANSACTION_ID', 'TAGS', 'KEYWORDS', 'NOTES',
      ]);
    }
    const M = await import(pathToFileURL(join(root, 'lib/js', code, 'main.js')));
    const visited = new Set();
    const sample = populate(model, M, code, visited);
    const src = join(dir, code + '.cpp');
    const exe = join(dir, code);
    fs.writeFileSync(src, cppCopySource({ model, root: code, include: code + '/main_generated.h', populated: [...visited], sizePrefixed: true }));
    execFileSync(process.env.CXX || 'c++', ['-std=c++17', '-O1', '-I', runtime, '-I', join(root, 'lib/cpp'), src, '-o', exe]);
    const b = new fb.Builder(4096);
    M[code]['finishSizePrefixed' + code + 'Buffer'](b, sample.pack(b));
    const decode = bytes => M[code]['getSizePrefixedRootAs' + code](new fb.ByteBuffer(bytes));
    function roundTrip(bytes) {
      const input = join(dir, code + '-in.fb');
      const output = join(dir, code + '-out.fb');
      fs.writeFileSync(input, bytes);
      execFileSync(exe, [input, output]);
      return decode(new Uint8Array(fs.readFileSync(output)));
    }
    assert.deepEqual(roundTrip(b.asUint8Array()).unpack(), sample);
    for (const site of inputs) {
      const bytes = firstFrame(join(site, code + '.fb'));
      measured(code, decode(bytes), roundTrip(bytes));
    }
    console.log(code, 'JS → C++ verifier and field copy → JS passed, measured streams', inputs.length);
  }
} finally {
  for (const file of fs.readdirSync(dir)) fs.unlinkSync(join(dir, file));
  fs.rmdirSync(dir);
}
