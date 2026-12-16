// One mixed discovery queue, written and reopened through the generated SRG bindings.
// Starlette metadata and original CPF headers were read on 2026-12-16 UTC.
// https://edc.dgfi.tum.de/en/data/cpf2/469154/
// https://edc.dgfi.tum.de/pub/slr/cpf_predicts_v2/2026/starlette/starlette_cpf_261214_34801.hts
// https://ilrs.gsfc.nasa.gov/docs/2018/cpf_2.00h-1.pdf (H1 and H2)
import assert from 'node:assert/strict';
import { Builder, ByteBuffer } from 'flatbuffers';
import {
  DataCoverageT, SRG, SRGT, SRGResourceT, SRGCPF2PredictionT, TemporalCoverageT,
} from '../../lib/js/SRG/main.js';

const ordinary = Object.assign(new SRGResourceT(), {
  SOURCE_ID: 'example',
  RESOURCE_ID: 'regular.oem',
  URL: 'https://example.org/regular.oem',
  FORMAT: 'oem',
  BYTE_LENGTH: 1099511627777n,
  MODIFIED_AT_MS: 1700000000000n,
  DISCOVERED_AT_MS: 1700000001000n,
});
const starlette = Object.assign(new SRGResourceT(), {
  SOURCE_ID: 'cpf-edc',
  RESOURCE_ID: '01a274ea-ed92-76aa-9757-ea2832676837',
  URL: 'https://edc.dgfi.tum.de/api/v3/download/',
  FORMAT: 'cpf',
  COVERAGE: Object.assign(new DataCoverageT(), {
    TEMPORAL: Object.assign(new TemporalCoverageT(), {
      START_EPOCH: '2026-12-14T00:00:00Z',
      END_EPOCH: '2026-12-19T00:00:00Z',
    }),
  }),
  CPF2_PREDICTION: Object.assign(new SRGCPF2PredictionT(), {
    AGENCY: 'HTS', ILRS_ID: '7501001', EPHEMERIS_SEQUENCE: 348, DAILY_SEQUENCE: 1,
  }),
});

// Synthetic edge cases separate a known zero from an unknown sequence number.
const edge = (id, fields) => Object.assign(new SRGResourceT(), {
  SOURCE_ID: 'example', RESOURCE_ID: id, FORMAT: 'cpf',
  URL: 'https://example.org/' + id,
  CPF2_PREDICTION: Object.assign(new SRGCPF2PredictionT(),
    { AGENCY: 'EXM', ILRS_ID: '0012345' }, fields),
});
const queue = Object.assign(new SRGT(), { RESOURCES: [
  ordinary, starlette,
  edge('zero.cpf', { EPHEMERIS_SEQUENCE: 0, DAILY_SEQUENCE: 0 }),
  edge('missing.cpf', {}),
] });

function encode(value) {
  const builder = new Builder(1024);
  SRG.finishSizePrefixedSRGBuffer(builder, value.pack(builder));
  return Buffer.from(builder.asUint8Array());
}

const bytes = encode(queue);
assert.equal(bytes.readUInt32LE(), bytes.length - 4);
assert.equal(bytes.toString('ascii', 8, 12), '$SRG');
const reloaded = SRG.getSizePrefixedRootAsSRG(new ByteBuffer(bytes));
assert.equal(reloaded.resourcesLength(), 4);
assert.equal(reloaded.RESOURCES(0).CPF2_PREDICTION(), null);
const file = reloaded.RESOURCES(1);
assert.equal(file.RESOURCE_ID(), '01a274ea-ed92-76aa-9757-ea2832676837');
assert.equal(file.COVERAGE().TEMPORAL().START_EPOCH(), '2026-12-14T00:00:00Z');
assert.equal(file.COVERAGE().TEMPORAL().END_EPOCH(), '2026-12-19T00:00:00Z');
const values = index => {
  const p = reloaded.RESOURCES(index).CPF2_PREDICTION();
  return [p.AGENCY(), p.ILRS_ID(), p.EPHEMERIS_SEQUENCE(), p.DAILY_SEQUENCE()];
};
assert.deepEqual(values(1), ['HTS', '7501001', 348, 1]);
assert.deepEqual(values(2), ['EXM', '0012345', 0, 0]);
assert.deepEqual(values(3), ['EXM', '0012345', -1, -1]);
assert.deepEqual(reloaded.unpack(), queue);
assert.deepEqual(encode(reloaded.unpack()), bytes);
for (const [field, offset] of [['AGENCY', 4], ['ILRS_ID', 6]]) {
  const invalid = reloaded.unpack();
  invalid.RESOURCES[1].CPF2_PREDICTION[field] = null;
  assert.throws(() => encode(invalid), {
    name: 'TypeError', message: 'FlatBuffers: field ' + offset + ' must be set',
  });
}
console.log('Mixed $SRG queue preserved CPF2 identity, time bounds, zero sequences and missing values.');
