#!/usr/bin/env node
// One E2E for the $AVL notice fields (DigitalArsenal/spacedatanetwork-stack#1648).
//   a. the IDL against the last release (origin/main): avlVolumeType appends TFR, SPACE_OPERATIONS and
//      NAVIGATION_WARNING; avlNotamType is new (UNSPECIFIED, NEW, REPLACE, CANCEL); AVL appends NOTAM_ID, NOTAM_TYPE,
//      SUPERSEDES_ID, Q_CODE, FIR, RAW_TEXT, EFFECTIVE_TO_ESTIMATED and PERMANENT, last; every other type is unchanged;
//   b. real notices (scripts/fixtures/avl-notam-notices.json, verbatim): the ICAO notices A5564/26 (ZBPE), A5565/26 and
//      A5566/26 (ZWUQ) of 31 Oct 2026 and Q1218/26 (RJJJ, C) ...EST, no shape); the FAA TFRs 6/4116 Area B (2400 ft MSL
//      to FL180, an 11 NM arc densified by the FAA), 6/1250 (surface to 4999 ft AGL, a 5 NM circle), 6/6925 (replaces
//      4/3635, PERM) and 6/1207 (no shape). Each is read into an $AVL: identifiers, Q-code, FIR, effective times, EST
//      and PERM, vertical limits with their datums (SURFACE and UNLIMITED carry NaN; unpublished limits are NaN with
//      datum UNSPECIFIED), packed rings (implicitly closed, outer rings counter-clockwise), arcs densified within a
//      tolerance measured against the published arc, and the notice body verbatim;
//   c. JS -> C++ -> Go -> JS: every record and a fully populated $AVL, byte-equal after every leg, "$AVL" identifier;
//      a C++ copy that drops PERMANENT and a Go copy that drops EFFECTIVE_TO_ESTIMATED are caught;
//   d. fbjson names every new field.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { allArms, closure, cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-avl-notam-fields-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}`;
const NEW_ENUMS = { EavlNotamType: ['byte', 'UNSPECIFIED=0', 'NEW=1', 'REPLACE=2', 'CANCEL=3'] };
const APPENDS = {
  EavlVolumeType: ['TFR=12', 'SPACE_OPERATIONS=13', 'NAVIGATION_WARNING=14'],
  TAVL: ['NOTAM_ID:string=', 'NOTAM_TYPE:avlNotamType=UNSPECIFIED', 'SUPERSEDES_ID:string=', 'Q_CODE:string=', 'FIR:string=',
    'RAW_TEXT:string=', 'EFFECTIVE_TO_ESTIMATED:bool=false', 'PERMANENT:bool=false'],
};

// ---- Geometry on WGS 84.
const A = 6378137, E2 = 6.69437999014e-3, FT = 0.3048, NM = 1852;
/** Local east/north metres about a centre (meridian and prime-vertical radii at the centre). */
const enu = ([lat0, lon0]) => {
  const s = Math.sin(lat0 * Math.PI / 180), w = 1 - E2 * s * s;
  const n = A / Math.sqrt(w), m = A * (1 - E2) / (w * Math.sqrt(w));
  return ([lat, lon]) => [(lon - lon0) * Math.PI / 180 * n * Math.cos(lat0 * Math.PI / 180), (lat - lat0) * Math.PI / 180 * m];
};
/** Signed area in degrees squared, longitude east and latitude north: positive is counter-clockwise from outside. */
const signedArea = (lon, lat) => lon.reduce((s, x, i) => s + x * lat[(i + 1) % lon.length] - lon[(i + 1) % lon.length] * lat[i], 0) / 2;

// ---- The ingest: notices as published -> $AVL values.
const dms = (deg, min, sec = '0') => Number(deg) + Number(min) / 60 + Number(sec) / 3600;
const icaoTime = (t) => `20${t.slice(0, 2)}-${t.slice(2, 4)}-${t.slice(4, 6)}T${t.slice(6, 8)}:${t.slice(8, 10)}:00.000Z`;
const hemi = (v) => (/[SW]$/.test(v) ? -1 : 1) * Number(v.slice(0, -1));

/** One ring from published vertices [lat, lon]: closing repeat dropped, wound counter-clockwise. */
function ring(vertices) {
  const v = vertices.slice();
  const [first, last] = [v[0], v.at(-1)];
  if (v.length > 1 && first[0] === last[0] && first[1] === last[1]) v.pop();
  const lon = v.map((p) => p[1]), lat = v.map((p) => p[0]);
  const reversed = signedArea(lon, lat) < 0;
  if (reversed) { lon.reverse(); lat.reverse(); }
  return { lon, lat, reversed };
}

function geometry(rings) {
  const g = { VERTEX_LONGITUDE_DEG: [], VERTEX_LATITUDE_DEG: [], RING_OFFSETS: [0], RING_POLYGON_INDEXES: [], RING_ROLES: [], POLYGON_COUNT: 0 };
  rings.forEach((r, i) => {
    g.VERTEX_LONGITUDE_DEG.push(...r.lon); g.VERTEX_LATITUDE_DEG.push(...r.lat);
    g.RING_OFFSETS.push(g.VERTEX_LONGITUDE_DEG.length); g.RING_POLYGON_INDEXES.push(i); g.RING_ROLES.push(1 /* OUTER */);
  });
  g.POLYGON_COUNT = rings.length;
  return g;
}

/** Largest metres between the published arc and the ring: vertices and chord midpoints of the arc's segments. */
function arcDeviation(r, center, radiusM) {
  const xy = enu(center);
  const pts = r.lat.map((lat, i) => xy([lat, r.lon[i]]));
  const off = (p) => Math.abs(Math.hypot(p[0], p[1]) - radiusM);
  let worst = 0, segments = 0;
  pts.forEach((p, i) => {
    const q = pts[(i + 1) % pts.length];
    const mid = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    if ([p, q, mid].some((x) => off(x) > 0.01 * radiusM)) return;                // a straight edge (6/4116: a diameter), not the arc
    segments += 1;
    worst = Math.max(worst, off(p), off(q), off(mid));
  });
  return { worst, segments };
}

function provenance(M, x) {
  return Object.assign(new M.AVLProvenanceT(), {
    DATASET_ID: x.datasetId, DATASET_NAME: x.datasetName, DATASET_URL: x.datasetUrl, DATASET_EPOCH: x.epoch,
    SOURCE_URL: x.sourceUrl, RETRIEVED_AT: x.retrievedAt, LICENSE: 'No redistribution terms stated by the source',
    NATIVE_ID: x.nativeId,
  });
}

/** An ICAO notice (Q/A/B/C/E/F/G fields) -> $AVL. */
function icaoNotice(M, n) {
  const t = n.text.replace(/\r\n/g, '\n');
  const [, id, kind, supersedes] = t.match(/^(\S+) NOTAM([NRC])(?: (\S+))?\n/);
  const [, fir, qCode] = t.match(/Q\)\s*([A-Z]{4})\/(Q[A-Z]{4})\//);
  assert.equal(t.match(/A\)\s*([A-Z]{4})/)[1], fir, `${id}: A) is the Q) FIR`);
  const from = t.match(/B\)\s*(\d{10})/)[1];
  const to = t.match(/C\)\s*(\d{10}|PERM)\s*(EST)?/);
  const eField = n.text.match(/E\)\s?([\s\S]*?)\r?\nF\)/)[1];
  const limit = (code) => ({ SFC: [NaN, M.avlVerticalDatum.SURFACE], UNL: [NaN, M.avlVerticalDatum.UNLIMITED] })[code]
    ?? assert.fail(`${id}: a vertical limit this ingest does not read: ${code}`);
  const [floor, floorDatum] = limit(t.match(/F\)\s*(\S+)/)[1]);
  const [ceiling, ceilingDatum] = limit(t.match(/G\)\s*(\S+)/)[1]);
  const vertices = [...eField.matchAll(/N(\d{2})(\d{2})(\d{2})E(\d{3})(\d{2})(\d{2})/g)].map((m) => [dms(m[1], m[2], m[3]), dms(m[4], m[5], m[6])]);
  const rings = vertices.length ? [ring(vertices)] : [];
  const area = /DANGER AREA/.test(eField);
  return Object.assign(new M.AVLT(), {
    ID: `icao-notam:${fir}:${id}`, DESIGNATOR: id, NAME: eField.split('\n')[0].trim(),
    VOLUME_TYPE: area ? M.avlVolumeType.SPACE_OPERATIONS : M.avlVolumeType.UNSPECIFIED,
    FLOOR_VALUE: floor, FLOOR_DATUM: floorDatum, CEILING_VALUE: ceiling, CEILING_DATUM: ceilingDatum,
    EFFECTIVE_FROM: icaoTime(from), EFFECTIVE_TO: to[1] === 'PERM' ? null : icaoTime(to[1]),
    ...geometry(rings), ARC_DENSIFIED: false, DENSIFICATION_TOLERANCE_M: NaN,
    SOURCE: provenance(M, { datasetId: 'faa-notam-search', datasetName: 'FAA NOTAM Search', datasetUrl: 'https://notams.aim.faa.gov/notamSearch/',
      epoch: n.republished_at, sourceUrl: n.page, retrievedAt: n.retrieved_at, nativeId: id }),
    NOTAM_ID: id, NOTAM_TYPE: { N: M.avlNotamType.NEW, R: M.avlNotamType.REPLACE, C: M.avlNotamType.CANCEL }[kind],
    SUPERSEDES_ID: supersedes ?? null, Q_CODE: qCode, FIR: fir, RAW_TEXT: eField,
    EFFECTIVE_TO_ESTIMATED: to[2] === 'EST', PERMANENT: to[1] === 'PERM',
  });
}

/** One area of an FAA TFR (detail XML: vertical limits, merged boundary; the notice text) -> $AVL. */
function faaArea(M, n, a) {
  const text = n.text;
  const times = text.match(/(\d{10})-(\d{10}|PERM)\s*$/);
  const replaces = text.match(/THIS NOTAM REPLACES NOTAM (\d\/\d{4})/);
  const vertices = a.merged_area_vertices.map(([lat, lon]) => [hemi(lat), hemi(lon)]);
  const rings = vertices.length ? [ring(vertices)] : [];
  const limit = ([code, value, uom], lower) => {
    if (!rings.length) return [NaN, M.avlVerticalDatum.UNSPECIFIED];        // no area: the notice publishes no limits
    if (code === 'HEI' && Number(value) === 0 && lower) return [NaN, M.avlVerticalDatum.SURFACE];
    if (code === 'HEI' && uom === 'FT') return [Number(value) * FT, M.avlVerticalDatum.AGL];
    if (code === 'ALT' && uom === 'FT') return [Number(value) * FT, M.avlVerticalDatum.MSL];
    if (code === 'ALT' && uom === 'FL') return [Number(value), M.avlVerticalDatum.FLIGHT_LEVEL];
    return assert.fail(`${n.notam_id}: a vertical limit this ingest does not read: ${code} ${value} ${uom}`);
  };
  const [floor, floorDatum] = limit(a.lower, true);
  const [ceiling, ceilingDatum] = limit(a.upper, false);
  const arc = text.match(/(\d+(?:\.\d+)?) ?NM (?:RADIUS OF|ARC CENTERED ON)\s+(\d{2})(\d{2})(\d{2})N(\d{3})(\d{2})(\d{2})W/);
  let tolerance = NaN, deviation = null;
  if (arc && rings.length) {
    deviation = arcDeviation(rings[0], [dms(arc[2], arc[3], arc[4]), -dms(arc[5], arc[6], arc[7])], Number(arc[1]) * NM);
    tolerance = Math.ceil(deviation.worst);
  }
  return {
    deviation, reversed: rings[0]?.reversed ?? null,
    avl: Object.assign(new M.AVLT(), {
      ID: `faa-tfr:${n.notam_id}${a.name ? `:${a.name}` : ''}`, DESIGNATOR: n.notam_id, NAME: n.local_name,
      VOLUME_TYPE: M.avlVolumeType.TFR,
      FLOOR_VALUE: floor, FLOOR_DATUM: floorDatum, CEILING_VALUE: ceiling, CEILING_DATUM: ceilingDatum,
      EFFECTIVE_FROM: icaoTime(times[1]), EFFECTIVE_TO: times[2] === 'PERM' ? null : icaoTime(times[2]),
      ...geometry(rings), ARC_DENSIFIED: Boolean(arc && rings.length), DENSIFICATION_TOLERANCE_M: tolerance,
      SOURCE: provenance(M, { datasetId: 'faa-tfr', datasetName: 'FAA Temporary Flight Restrictions', datasetUrl: 'https://tfr.faa.gov/',
        epoch: `${n.date_issued}.000Z`, sourceUrl: n.detail_url, retrievedAt: n.retrieved_at, nativeId: a.area_id }),
      NOTAM_ID: n.notam_id, NOTAM_TYPE: replaces ? M.avlNotamType.REPLACE : M.avlNotamType.NEW,
      SUPERSEDES_ID: replaces ? replaces[1] : null, FIR: n.facility, RAW_TEXT: text,
      EFFECTIVE_TO_ESTIMATED: false, PERMANENT: times[2] === 'PERM',
    }),
  };
}

/** The $AVL packed-ring and NaN rules, on a decoded record. */
function invariants(M, r, label) {
  const n = r.VERTEX_LONGITUDE_DEG.length;
  const rings = r.RING_OFFSETS.length - 1;
  assert.equal(r.VERTEX_LATITUDE_DEG.length, n, `${label}: parallel vertex arrays`);
  assert.ok(rings >= 0 && r.RING_OFFSETS[0] === 0 && r.RING_OFFSETS.at(-1) === n, `${label}: RING_OFFSETS spans the vertices`);
  assert.equal(r.RING_POLYGON_INDEXES.length, rings, `${label}: one polygon index per ring`);
  assert.equal(r.RING_ROLES.length, rings, `${label}: one role per ring`);
  assert.equal(r.POLYGON_COUNT, rings ? Math.max(...r.RING_POLYGON_INDEXES) + 1 : 0, `${label}: POLYGON_COUNT`);
  for (let k = 0; k < rings; k += 1) {
    const [s, e] = [r.RING_OFFSETS[k], r.RING_OFFSETS[k + 1]];
    const lon = r.VERTEX_LONGITUDE_DEG.slice(s, e), lat = r.VERTEX_LATITUDE_DEG.slice(s, e);
    assert.ok(e - s >= 3, `${label}: ring ${k} has 3 vertices or more`);
    assert.ok(lon[0] !== lon.at(-1) || lat[0] !== lat.at(-1), `${label}: ring ${k} is implicitly closed`);
    assert.ok(lon.every((x) => x >= -180 && x <= 180) && lat.every((y) => y >= -90 && y <= 90), `${label}: ring ${k} in range`);
    assert.equal(r.RING_ROLES[k], M.avlRingRole.OUTER, `${label}: ring ${k} states its role`);
    assert.ok(signedArea(lon, lat) > 0, `${label}: outer ring ${k} winds counter-clockwise`);
  }
  for (const [value, datum, side] of [[r.FLOOR_VALUE, r.FLOOR_DATUM, 'floor'], [r.CEILING_VALUE, r.CEILING_DATUM, 'ceiling']]) {
    const absent = [M.avlVerticalDatum.SURFACE, M.avlVerticalDatum.UNLIMITED, M.avlVerticalDatum.UNSPECIFIED].includes(datum);
    assert.equal(Number.isNaN(value), absent, `${label}: ${side} is NaN exactly when its datum carries no value`);
  }
  assert.equal(Number.isNaN(r.DENSIFICATION_TOLERANCE_M), !r.ARC_DENSIFIED, `${label}: a tolerance exactly when densified`);
  assert.equal(r.PERMANENT && r.EFFECTIVE_TO !== null, false, `${label}: PERM has no EFFECTIVE_TO`);
  assert.equal(r.EFFECTIVE_TO_ESTIMATED && r.EFFECTIVE_TO === null, false, `${label}: EST has an EFFECTIVE_TO`);
  assert.equal([M.avlNotamType.REPLACE, M.avlNotamType.CANCEL].includes(r.NOTAM_TYPE), r.SUPERSEDES_ID !== null, `${label}: SUPERSEDES_ID exactly for REPLACE and CANCEL`);
}

try {
  // ---- a. The IDL, against the last release.
  const before = path.join(tmp, 'before');
  fs.mkdirSync(before);
  run('sh', ['-c', `git -C "${root}" archive origin/main schema | tar -x -C "${before}"`]);
  const avl = parseIdl(schemaRoot, 'AVL');
  const old = parseIdl(path.join(before, 'schema'), 'AVL');
  const kinds = (model) => {
    const out = new Map();
    for (const [n, x] of model.tables) out.set(`T${n}`, x.fields.map(fieldSig));
    for (const [n, e] of model.enums) out.set(`E${n}`, [e.base, ...e.members.map((m) => `${m.name}=${m.value}`)]);
    return out;
  };
  const now = kinds(avl);
  const was = kinds(old);
  assert.deepEqual([...was.keys()].filter((k) => !now.has(k)), [], 'no type is removed');
  assert.deepEqual([...now.keys()].filter((k) => !was.has(k)), Object.keys(NEW_ENUMS), 'only avlNotamType is new');
  for (const [key, members] of Object.entries(NEW_ENUMS)) assert.deepEqual(now.get(key), members, `${key}: its members`);
  let unchanged = 0;
  for (const [key, signature] of was) {
    if (APPENDS[key]) {
      assert.deepEqual(now.get(key).slice(0, signature.length), signature, `${key}: the released members are untouched`);
      assert.deepEqual(now.get(key).slice(signature.length), APPENDS[key], `${key}: the additions, last`);
    } else {
      assert.deepEqual(now.get(key), signature, `${key} is unchanged`);
      unchanged += 1;
    }
  }
  const text = fs.readFileSync(path.join(schemaRoot, 'AVL/main.fbs'), 'utf8');
  assert.ok(!/=\s*nan/i.test(text), '$AVL: no NaN defaults');

  // ---- b. Real notices -> $AVL.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const M = await import(pathToFileURL(path.join(root, 'lib/js/AVL/main.js')));
  const fix = JSON.parse(fs.readFileSync(path.join(root, 'scripts/fixtures/avl-notam-notices.json'), 'utf8'));
  const icao = Object.fromEntries(fix.icao.map((n) => [n.notam_id, icaoNotice(M, n)]));
  const faa = {};
  for (const n of fix.faa_tfr) for (const a of n.areas) faa[n.notam_id] = faaArea(M, n, a);
  const V = M.avlVerticalDatum;
  const T = M.avlNotamType;
  // What the notices say, read off the published text by hand.
  const china = [
    ['A5564/26', 'ZBPE', '2026-10-31T04:51:00.000Z', '2026-10-31T05:15:00.000Z', [39 + 28 / 60, 109 + 5 / 60]],
    ['A5565/26', 'ZWUQ', '2026-10-31T04:20:00.000Z', '2026-10-31T05:23:00.000Z', [39 + 14 / 60, 80 + 22 / 60]],
    ['A5566/26', 'ZWUQ', '2026-10-31T04:20:00.000Z', '2026-10-31T05:23:00.000Z', [43 + 4 / 60, 92 + 45 / 60]],
  ];
  for (const [id, fir, from, to, [lat0, lon0]] of china) {
    const r = icao[id];
    assert.deepEqual([r.NOTAM_ID, r.NOTAM_TYPE, r.SUPERSEDES_ID, r.Q_CODE, r.FIR, r.VOLUME_TYPE, r.EFFECTIVE_FROM, r.EFFECTIVE_TO],
      [id, T.NEW, null, 'QRDCA', fir, M.avlVolumeType.SPACE_OPERATIONS, from, to], `${id}: notice fields`);
    assert.deepEqual([r.FLOOR_DATUM, r.CEILING_DATUM, r.POLYGON_COUNT, r.VERTEX_LATITUDE_DEG.length], [V.SURFACE, V.UNLIMITED, 1, 4], `${id}: SFC-UNL, one 4-vertex ring`);
    assert.ok(Number.isNaN(r.FLOOR_VALUE) && Number.isNaN(r.CEILING_VALUE), `${id}: SFC and UNL carry NaN`);
    // Published clockwise (N-E-S-W); the ring is reversed, so the first published vertex is the ring's last.
    assert.deepEqual([r.VERTEX_LATITUDE_DEG.at(-1), r.VERTEX_LONGITUDE_DEG.at(-1)], [lat0, lon0], `${id}: reversed to counter-clockwise`);
    assert.ok(r.RAW_TEXT.startsWith('A TEMPORARY DANGER AREA') && r.RAW_TEXT.endsWith('AIRCRAFT ARE FORBIDDEN TO FLY INTO THE AREA.'), `${id}: the E field verbatim`);
    assert.ok(fix.icao.find((n) => n.notam_id === id).text.includes(r.RAW_TEXT), `${id}: RAW_TEXT is a substring of the notice`);
  }
  const est = icao['Q1218/26'];
  assert.deepEqual([est.FIR, est.Q_CODE, est.EFFECTIVE_FROM, est.EFFECTIVE_TO, est.EFFECTIVE_TO_ESTIMATED, est.PERMANENT, est.POLYGON_COUNT, est.RING_OFFSETS],
    ['RJJJ', 'QARCH', '2026-06-01T05:00:00.000Z', '2026-06-01T09:34:00.000Z', true, false, 0, [0]], 'Q1218/26: C) ...EST, no shape');
  const b4116 = faa['6/4116'];
  assert.deepEqual([b4116.avl.FLOOR_VALUE, b4116.avl.FLOOR_DATUM, b4116.avl.CEILING_VALUE, b4116.avl.CEILING_DATUM],
    [2400 * FT, V.MSL, 180, V.FLIGHT_LEVEL], '6/4116 Area B: 2400 ft MSL to FL180');
  assert.deepEqual([b4116.avl.EFFECTIVE_FROM, b4116.avl.EFFECTIVE_TO, b4116.avl.FIR], ['2026-11-01T07:00:00.000Z', '2027-03-14T06:59:00.000Z', 'ZMP'], '6/4116 times and facility');
  const v1250 = faa['6/1250'];
  assert.deepEqual([v1250.avl.FLOOR_DATUM, v1250.avl.CEILING_VALUE, v1250.avl.CEILING_DATUM], [V.SURFACE, 4999 * FT, V.AGL], '6/1250: SFC to 4999 ft AGL');
  for (const [id, segments] of [['6/4116', 36], ['6/1250', 36], ['6/6925', 36]]) {
    const { avl: r, deviation, reversed } = faa[id];
    assert.ok(reversed, `${id}: the FAA boundary is clockwise; the ring is reversed`);
    assert.equal(r.ARC_DENSIFIED, true, `${id}: densified`);
    assert.equal(deviation.segments, segments, `${id}: ${segments} chords on the published arc`);
    assert.ok(deviation.worst > 0 && r.DENSIFICATION_TOLERANCE_M - deviation.worst < 1, `${id}: the tolerance is the measured deviation, rounded up`);
  }
  const perm = faa['6/6925'].avl;
  assert.deepEqual([perm.NOTAM_TYPE, perm.SUPERSEDES_ID, perm.PERMANENT, perm.EFFECTIVE_TO, perm.EFFECTIVE_FROM], [T.REPLACE, '4/3635', true, null, '2026-11-10T17:51:00.000Z'], '6/6925: replaces 4/3635, PERM');
  const noShape = faa['6/1207'].avl;
  assert.deepEqual([noShape.POLYGON_COUNT, noShape.RING_OFFSETS, noShape.VERTEX_LONGITUDE_DEG, noShape.FLOOR_DATUM, noShape.CEILING_DATUM, noShape.ARC_DENSIFIED],
    [0, [0], [], V.UNSPECIFIED, V.UNSPECIFIED, false], '6/1207: no shape, no limits');
  assert.equal(new M.AVLT().NOTAM_TYPE, T.UNSPECIFIED, 'NOTAM_TYPE defaults to UNSPECIFIED');

  // ---- c. JS -> C++ -> Go -> JS.
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsavlnotamfields\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
  const summary = [];
  const code = 'AVL';
  const encode = (o) => { const b = new fb.Builder(4096); M.AVL.finishAVLBuffer(b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
  const read = (bytes) => new fb.ByteBuffer(new Uint8Array(bytes));
  const decode = (f) => M.AVL.getRootAsAVL(read(fs.readFileSync(f))).unpack();
  const wire = (messages, { cppDrop = null, goDrop = null } = {}) => {
    const tag = cppDrop ? 'controlcpp' : goDrop ? 'controlgo' : 'wire';
    const dir = path.join(tmp, `${tag}-${code}`); fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, leg) => path.join(dir, `${name.replace(/\W/g, '_')}.${leg}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(o));
    const copyTables = [...new Set([code, ...closure(avl, code, { arms: allArms })])];
    let cppSource = cppCopySource({ model: avl, root: code, include: `${code}/main_generated.h`, populated: copyTables });
    let goSource = goCopySource({ model: avl, root: code, pkg: code, populated: copyTables });
    if (cppDrop) { assert.ok(cppSource.includes(cppDrop), 'the C++ control applies'); cppSource = cppSource.replace(cppDrop, ''); }
    if (goDrop) { assert.ok(goSource.includes(goDrop), 'the Go control applies'); goSource = goSource.replace(goDrop, ''); }
    run('tar', ['-xzf', path.join(root, `dist/${code}/${code}.cpp.tar.gz`), '-C', path.join(dir, 'cpp')]);
    fs.writeFileSync(path.join(dir, 'copy.cpp'), cppSource);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);
    const goDir = path.join(tmp, `${tag}${code}`);
    run('cp', ['-R', path.join(root, 'lib/go', code), goDir]); run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goSource);
    fs.mkdirSync(path.join(tmp, `run${tag}${code}`));
    fs.writeFileSync(path.join(tmp, `run${tag}${code}/main.go`), `package main\nimport (\n "os"\n p "sdsavlnotamfields/${tag}${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
    run('go', ['run', '-mod=mod', `./run${tag}${code}`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);
    const back = {};
    for (const [name, o] of messages) {
      const js = fs.readFileSync(file(name, 'js'));
      assert.equal(js.subarray(4, 8).toString('latin1'), '$AVL', `${name}: the $AVL file identifier`);
      assert.ok(M.AVL.bufferHasIdentifier(read(js)), `${name}: bufferHasIdentifier`);
      const first = decode(file(name, 'js'));
      assert.deepStrictEqual(first, o, `${name}: JS changed a field`);     // NaN-aware (SameValue): sentinels survive
      back[name] = { cpp: decode(file(name, 'cpp')), go: decode(file(name, 'go')) };
      if (tag === 'wire') {
        for (const leg of ['cpp', 'go']) {
          assert.deepStrictEqual(back[name][leg], first, `${name}: ${leg} changed a field`);
          assert.equal(Buffer.compare(encode(back[name][leg]), js), 0, `${name}: the ${leg} leg re-encodes to the JS bytes`);
          if (name !== 'populated') invariants(M, back[name][leg], `${name} after ${leg}`);
        }
        summary.push(`${name} ${js.length} B`);
      }
    }
    return back;
  };
  const visited = new Set();
  const populated = populate(avl, M, 'AVL', visited);
  assert.deepEqual([...visited].sort(), closure(avl, 'AVL').sort(), '$AVL: every reachable table populated');
  const records = [...Object.entries(icao), ...Object.entries(faa).map(([k, v]) => [k, v.avl])];
  const back = wire([...records, ['populated', populated]]);
  assert.equal(back['6/6925'].go.PERMANENT, true, 'PERM after the Go leg');
  assert.equal(back['Q1218/26'].cpp.EFFECTIVE_TO_ESTIMATED, true, 'EST after the C++ leg');
  // Controls: a copy that drops a notice flag reads false, and the comparison catches it.
  const cppControl = wire([['6/6925', perm]], { cppDrop: 'x.add_PERMANENT(s->PERMANENT());' });
  assert.equal(cppControl['6/6925'].cpp.PERMANENT, false, 'a C++ copy without PERMANENT reads false');
  assert.throws(() => assert.deepStrictEqual(cppControl['6/6925'].cpp, back['6/6925'].go), 'a C++ copy that drops PERMANENT must differ');
  const goControl = wire([['Q1218/26', est]], { goDrop: 'AVLAddEFFECTIVE_TO_ESTIMATED(b, s.EFFECTIVE_TO_ESTIMATED())' });
  assert.equal(goControl['Q1218/26'].go.EFFECTIVE_TO_ESTIMATED, false, 'a Go copy without EFFECTIVE_TO_ESTIMATED reads false');
  assert.throws(() => assert.deepStrictEqual(goControl['Q1218/26'].go, back['Q1218/26'].go), 'a Go copy that drops EFFECTIVE_TO_ESTIMATED must differ');

  // ---- d. fbjson.
  const definitions = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/AVL/main.fb.schema.json'), 'utf8')).definitions;
  for (const field of APPENDS.TAVL.map((x) => x.split(':')[0])) {
    assert.ok(Object.keys(definitions.AVL?.properties ?? {}).includes(field), `fbjson AVL names ${field}`);
  }

  const version = text.match(/^\/\/ Version: (\S+)$/m)[1];
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version.split('+')[0];
  console.log(`PASS: SDS ${pkg} $AVL ${version}: avlNotamType new; avlVolumeType + TFR, SPACE_OPERATIONS, NAVIGATION_WARNING and `
    + `AVL + 8 notice fields (last), ${unchanged} other types unchanged; ${records.length} real notices read (A5564/26 ZBPE, `
    + 'A5565/26 + A5566/26 ZWUQ, Q1218/26 EST, FAA 6/4116 MSL-FL180 arc, 6/1250 SFC-AGL circle, 6/6925 REPLACE PERM, 6/1207 no shape); '
    + `rings closed implicitly and wound counter-clockwise, NaN for SFC/UNL/unpublished; byte-equal JS -> C++ -> Go -> JS: ${summary.join(', ')}; `
    + 'dropped PERMANENT (C++) and EFFECTIVE_TO_ESTIMATED (Go) caught; fbjson names every new field');
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
