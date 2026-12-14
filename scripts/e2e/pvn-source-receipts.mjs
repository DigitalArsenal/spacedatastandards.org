// Round-trip one source through its own record and both product bindings.
// All bytes, locations and times are manufactured for this wire exercise.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { Builder, ByteBuffer } from 'flatbuffers';
import * as PVN from '../../lib/js/PVN/main.js';
import * as OMM from '../../lib/js/OMM/main.js';
import * as OCM from '../../lib/js/OCM/main.js';

const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const common = {
  SOURCE_ID: 'example',
  SOURCE_KIND: PVN.pvnSourceKind.Observation,
  ORIGINATOR: 'Example Origin',
  PROVIDER_ID: 'example-provider',
  PRODUCER: 'example-producer',
  LICENSE_CLASS: PVN.pvnLicenseClass.CiteOnly,
  LICENSE_ID: 'example-terms',
  LINEAGE: 'example-lineage',
  PRODUCER_SHA256: sha('example build'),
};

function capture(at, content, path, revision = null) {
  const bytes = Buffer.from(content);
  return {
    RETRIEVED_AT: at,
    SOURCE_SHA256: sha(bytes),
    SOURCE_BYTES: BigInt(bytes.length),
    SOURCE_URL: 'https://example.org/' + path,
    SOURCE_VERSION: revision,
  };
}

const first = '2030-01-01T00:00:00.001Z';
const last = '2030-01-01T00:00:00.002Z';
// A tie at each successive sort key, including an absent revision. The last
// retrieval has an earlier-sorting hash and a multibyte payload.
const captures = [
  capture(first, 'alpha', 'a'),
  capture(first, 'alpha', 'a', 'v1'),
  capture(first, 'alpha', 'b', 'v1'),
  capture(first, 'beta', 'a', 'v2'),
  capture(last, 'delta Ʃ', 'a', 'v3'),
];

// Omit the optional vector on the wire. The object API also writes a valid
// scalar form with an empty vector when its default array is left alone.
function scalarOffset(builder, binding, code, p) {
  const text = value => builder.createString(value);
  const offset = binding.PVN.createPVN(builder,
    text(p.SOURCE_ID), p.SOURCE_KIND, text(p.ORIGINATOR), text(p.PROVIDER_ID),
    text(p.PRODUCER), p.LICENSE_CLASS, text(p.LICENSE_ID), text(p.LINEAGE),
    text(p.SOURCE_URL), text(p.SOURCE_VERSION), text(p.RETRIEVED_AT),
    text(p.SOURCE_SHA256), p.SOURCE_BYTES, text(p.PRODUCER_SHA256), 0);
  if (code === 'PVN') return offset;
  const root = binding[code];
  root['start' + code](builder);
  root.addProvenance(builder, offset);
  return root['end' + code](builder);
}

for (const [code, binding] of [['PVN', PVN], ['OMM', OMM], ['OCM', OCM]]) {
  for (const form of ['absent', 'empty', 'multiple']) {
    const multiple = form === 'multiple';
    const provenance = Object.assign(new binding.PVNT(), common);
    if (multiple) {
      provenance.RETRIEVED_AT = last;
      provenance.SOURCE_RECEIPTS = captures.map(row =>
        Object.assign(new binding.PVNSourceReceiptT(), row));
    } else {
      Object.assign(provenance, captures[1]);
    }
    const product = code === 'PVN' ? provenance
      : Object.assign(new binding[code + 'T'](), { PROVENANCE: provenance });
    const root = binding[code];
    const builder = new Builder(1024);
    const offset = form === 'absent'
      ? scalarOffset(builder, binding, code, provenance)
      : product.pack(builder);
    root['finishSizePrefixed' + code + 'Buffer'](builder, offset);
    const bytes = Buffer.from(builder.asUint8Array());
    assert.equal(bytes.readUInt32LE(), bytes.length - 4);
    assert.equal(bytes.toString('ascii', 8, 12), '$' + code);

    const record = root['getSizePrefixedRootAs' + code](new ByteBuffer(bytes));
    const wire = code === 'PVN' ? record : record.PROVENANCE();
    assert.equal(wire.sourceReceiptsLength(), multiple ? captures.length : 0);
    const decoded = record.unpack();
    const { SOURCE_RECEIPTS, ...scalar } = code === 'PVN' ? decoded : decoded.PROVENANCE;
    assert.deepEqual(scalar, multiple ? {
      ...common, RETRIEVED_AT: last, SOURCE_URL: null, SOURCE_VERSION: null,
      SOURCE_SHA256: null, SOURCE_BYTES: 0n,
    } : { ...common, ...captures[1] });
    assert.deepEqual(SOURCE_RECEIPTS.map(row => ({ ...row })), multiple ? captures : []);
  }
}

console.log('PVN, OMM and OCM preserve a single scalar capture and five ordered source receipts.');
