#!/usr/bin/env node
// E2E for what each $SPW value is: DigitalArsenal/spacedatanetwork-stack#3419, part of #3348.
// Ap and each Kp/ap interval say observed, forecast, worked out from another index or a long mean; the 81-day F10.7
// windows say how many of their days are measured; $PVN gains the Forecast and Model kinds. Values are wire-test values.
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkAdditive } from './lib/additive-fields.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const prior = '387e27437f4'; // v1.361.0
const types = ['KP1', 'KP2', 'KP3', 'KP4', 'KP5', 'KP6', 'KP7', 'KP8', 'AP1', 'AP2', 'AP3', 'AP4', 'AP5', 'AP6', 'AP7', 'AP8', 'AP_AVG'].map((k) => `${k}_TYPE`);
const days = ['F107_CENTER81_OBS_DAYS', 'F107_LAST81_OBS_DAYS'];
const keys = [...types, ...days];
const base = { DATE: '2026-12-20', KP8: 50, AP_AVG: 25, F107_OBS: 85.0, F107_DATA_TYPE: 'PRD', PROVENANCE: { SOURCE_ID: 'gfz-noaa', SOURCE_KIND: 'Observation' } };
const pick = (j) => Object.fromEntries(keys.map((k) => [k, j[k]]));
const member = ['OBS', 'INT', 'PRD', 'PRM', 'DERIVED', 'MEAN'];
try {
  const r = await checkAdditive({
    root, prior, code: 'SPW',
    tables: { SPW: [
      ...types.map((t) => `${t}:spwIndexDataType=NOT_STATED()`),
      'F107_CENTER81_OBS_DAYS:int=-1()', 'F107_LAST81_OBS_DAYS:int=-1()'] },
    enums: {},
    newTypes: ['spwIndexDataType'],
    // every typed field takes a different member, so a swapped pair cannot pass
    full: { ...base, ...Object.fromEntries(types.map((t, i) => [t, member[i % member.length]])), F107_CENTER81_OBS_DAYS: 41, F107_LAST81_OBS_DAYS: 81 },
    bare: base,
    newFields: pick,
    defaultsOf: pick,
    defaults: Object.fromEntries(keys.map((k) => [k, undefined])), // flatc omits a default; NOT_STATED and -1 are asserted in the declarations above
  });
  // the enum itself: OBS..MEAN are 1..6 and NOT_STATED is 0, in this order
  const fbs = (await import('node:fs')).readFileSync(path.join(root, 'schema/SPW/main.fbs'), 'utf8');
  const body = fbs.match(/enum spwIndexDataType\s*:\s*byte\s*\{([^}]*)\}/)[1].replace(/\/\/[^\n]*/g, '');
  assert.deepEqual(body.split(',').map((x) => x.trim()), ['NOT_STATED = 0', 'OBS = 1', 'INT = 2', 'PRD = 3', 'PRM = 4', 'DERIVED = 5', 'MEAN = 6']);

  // $PVN: Forecast and Model appended to pvnSourceKind; v1.361.0 reads them as their numbers
  const p = await checkAdditive({
    root, prior, code: 'PVN',
    tables: { PVN: [] },
    enums: { pvnSourceKind: ['Forecast', 'Model'] },
    full: { SOURCE_ID: 'gfz-noaa', SOURCE_KIND: 'Model' },
    bare: { SOURCE_ID: 'gfz-noaa' },
    oldReads: { SOURCE_KIND: 6 },
    newFields: (j) => ({ SOURCE_KIND: j.SOURCE_KIND }),
    defaultsOf: (j) => ({ SOURCE_KIND: j.SOURCE_KIND }),
    defaults: { SOURCE_KIND: undefined },
  });
  console.log(`PASS: $SPW appended to only (${r.appended} fields, last; enum spwIndexDataType added, NOT_STATED = 0); every typed value and both OBS_DAYS counts round-trip JSON -> binary -> JSON; unset types read NOT_STATED and unset counts -1; the v1.361.0 schema reads ${r.oldKeys} old fields unchanged; ${r.keys} JSON keys are IDL names; $PVN pvnSourceKind gains Forecast, Model last (v1.361.0 reads Model as 6; ${p.keys} keys)`);
} catch (e) { console.error(e.stack || e); process.exitCode = 1; }
