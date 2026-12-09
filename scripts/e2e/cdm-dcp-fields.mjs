#!/usr/bin/env node
// E2E for #1444: CCSDS 508.0-B-1 Dynamic Consider Parameter (DCP) fields on CDMObject.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as flatbuffers from 'flatbuffers';
import { CDM, CDMT, CDMObjectT } from '../../lib/js/CDM/main.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

// 1. Append-only IDL check against origin/main schema/CDM/main.fbs
const currentIdl = fs.readFileSync(path.join(ROOT, 'schema/CDM/main.fbs'), 'utf8');
for (const field of [
  'DENSITY_FORECAST_UNCERTAINTY:double;',
  'DCP_SENSITIVITY_VECTOR_POSITION:[double];',
  'DCP_SENSITIVITY_VECTOR_VELOCITY:[double];',
]) {
  assert.ok(currentIdl.includes(field), `Missing canonical DCP field in schema/CDM/main.fbs: ${field}`);
}

const baseIdl = execFileSync('git', ['-C', ROOT, 'show', 'origin/main:schema/CDM/main.fbs'], { encoding: 'utf8' });
const stripHeader = (s) => s.split('// -----------------------------------END_HEADER')[1].trim();
const cdmObjectFields = (s) => {
  const m = stripHeader(s).match(/table CDMObject \{([\s\S]*?)\n\}/);
  assert.ok(m, 'table CDMObject not found');
  return [...m[1].matchAll(/^\s*([A-Z0-9_]+)\s*:/gm)].map((x) => x[1]);
};
const baseFields = cdmObjectFields(baseIdl);
const currFields = cdmObjectFields(currentIdl);
assert.deepEqual(
  currFields.slice(0, baseFields.length),
  baseFields,
  'Existing CDMObject fields must remain in identical wire slots'
);
assert.deepEqual(currFields.slice(baseFields.length), [
  'DENSITY_FORECAST_UNCERTAINTY',
  'DCP_SENSITIVITY_VECTOR_POSITION',
  'DCP_SENSITIVITY_VECTOR_VELOCITY',
]);

// 2. Round-trip CDM with DCP fields populated on OBJECT1 and OBJECT2
{
  const b = new flatbuffers.Builder(1024);
  const cdm = new CDMT();
  cdm.CCSDS_CDM_VERS = 1.0;
  cdm.MESSAGE_ID = 'CDM-1444-DCP-TEST';
  cdm.TCA = '2026-06-01T12:00:00.000Z';

  const o1 = new CDMObjectT();
  o1.OBJECT_DESIGNATOR = '43205';
  o1.CD_AREA_OVER_MASS = 0.042;
  o1.DENSITY_FORECAST_UNCERTAINTY = 0.25;
  o1.DCP_SENSITIVITY_VECTOR_POSITION = [0.012, -2.45, 0.003];
  o1.DCP_SENSITIVITY_VECTOR_VELOCITY = [-0.0021, 0.0004, 0.00001];

  const o2 = new CDMObjectT();
  o2.OBJECT_DESIGNATOR = '48274';
  o2.CD_AREA_OVER_MASS = 0.031;
  o2.DENSITY_FORECAST_UNCERTAINTY = 0.25;
  o2.DCP_SENSITIVITY_VECTOR_POSITION = [-0.008, -1.85, -0.002];
  o2.DCP_SENSITIVITY_VECTOR_VELOCITY = [0.0015, -0.0003, -0.00002];

  cdm.OBJECT1 = o1;
  cdm.OBJECT2 = o2;

  CDM.finishCDMBuffer(b, cdm.pack(b));
  const decoded = CDM.getRootAsCDM(new flatbuffers.ByteBuffer(b.asUint8Array())).unpack();

  assert.equal(decoded.OBJECT1.CD_AREA_OVER_MASS, 0.042);
  assert.equal(decoded.OBJECT1.DENSITY_FORECAST_UNCERTAINTY, 0.25);
  assert.deepEqual(decoded.OBJECT1.DCP_SENSITIVITY_VECTOR_POSITION, [0.012, -2.45, 0.003]);
  assert.deepEqual(decoded.OBJECT1.DCP_SENSITIVITY_VECTOR_VELOCITY, [-0.0021, 0.0004, 0.00001]);

  assert.equal(decoded.OBJECT2.CD_AREA_OVER_MASS, 0.031);
  assert.equal(decoded.OBJECT2.DENSITY_FORECAST_UNCERTAINTY, 0.25);
  assert.deepEqual(decoded.OBJECT2.DCP_SENSITIVITY_VECTOR_POSITION, [-0.008, -1.85, -0.002]);
  assert.deepEqual(decoded.OBJECT2.DCP_SENSITIVITY_VECTOR_VELOCITY, [0.0015, -0.0003, -0.00002]);
}

// 3. Wire-compatibility default check when DCP fields are omitted
{
  const b = new flatbuffers.Builder(512);
  const cdm = new CDMT();
  const o1 = new CDMObjectT();
  o1.OBJECT_DESIGNATOR = '25544';
  o1.CD_AREA_OVER_MASS = 0.015;
  cdm.OBJECT1 = o1;
  CDM.finishCDMBuffer(b, cdm.pack(b));
  const decoded = CDM.getRootAsCDM(new flatbuffers.ByteBuffer(b.asUint8Array())).unpack();
  assert.equal(decoded.OBJECT1.OBJECT_DESIGNATOR, '25544');
  assert.equal(decoded.OBJECT1.CD_AREA_OVER_MASS, 0.015);
  assert.equal(decoded.OBJECT1.DENSITY_FORECAST_UNCERTAINTY, 0);
  assert.deepEqual(decoded.OBJECT1.DCP_SENSITIVITY_VECTOR_POSITION, []);
  assert.deepEqual(decoded.OBJECT1.DCP_SENSITIVITY_VECTOR_VELOCITY, []);
}

console.log('SDS CDM DCP fields (#1444) E2E: PASS');
