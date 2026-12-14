#!/usr/bin/env node
// One E2E for stack #2300: $ADF follow-ups and corrections (ADFFollowUp, adfFollowUpKind, ADF.FOLLOW_UPS).
//   a. IDL vs origin/main: ADF appends exactly FOLLOW_UPS last; ADFFollowUp and adfFollowUpKind are the
//      only new types; every other table and enum in the $ADF closure is unchanged; ADFFollowUp keeps its
//      scalar/string/enum run ahead of its vectors and tables (FlatSQL); no enum shadow, MIN/MAX or nan.
//   b. JS -> C++ -> Go -> JS byte-exact wire parity for a fully populated $ADF (every reachable table,
//      ADFFollowUp included) and for Skydex 2017-ht119 carrying its real follow-up
//      findings/followups/2017-ht119/resonance-and-archive-search.md (source kind "refinement").
//   c. Additive compatibility: the origin/main generated JS reads a new buffer's existing fields unchanged,
//      and the new JS reads an origin/main buffer with FOLLOW_UPS empty.
//   d. flatc JSON <-> binary round trip keeps the IDL-exact keys (FOLLOW_UPS, PARENT_ID, KIND_TEXT, ...).
//   e. fbjson carries a description for every added field.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { FlatcRunner } from 'flatc-wasm';
import { closure, cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-adf-followups-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const BASE = process.env.SDS_E2E_BASE || 'origin/main';
const camel = (s) => s.toLowerCase().replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}`;

const ADF_APPENDS = ['FOLLOW_UPS:[ADFFollowUp]='];
const FOLLOW_UP_FIELDS = [
  'PARENT_ID:string=',
  'ID:string=',
  'TITLE:string=',
  'KIND:adfFollowUpKind=UNSPECIFIED',
  'KIND_TEXT:string=',
  'AUTHOR:string=',
  'DATE:string=',
  'SUMMARY:string=',
  'REPO:string=',
  'REPRODUCE_COMMAND:string=',
  'DATA_INPUTS:string=',
  'OBSERVED_BY:string=',
  'MEASURED_BY:string=',
  'FOUND_BY:string=',
  'REPORTED_TO:string=',
  'RA_DEG:double=',
  'DEC_DEG:double=',
  'HAS_COORDS:bool=false',
  'WITHDRAWN:bool=false',
  'BODY:string=',
  'AUTHOR_HANDLES:[string]=',
  'EVIDENCE:[ADFSummaryRow]=',
  'REPRODUCE:[ADFReproFile]=',
  'PLOT:ADFViewerData=',
  'IMAGES:[ADFMediaRef]=',
];
// Every kind the 382 Skydex follow-ups published on 2026-12-14 use, the template's two first.
const KIND_MEMBERS = ['byte', 'UNSPECIFIED=0', 'FOLLOW_UP=1', 'CORRECTION=2', 'AUDIT=3', 'NOTE=4', 'PRECOVERY=5', 'REFUTATION=6', 'REFINEMENT=7'];

const diffPath = (a, b, at = '') => {
  if (Object.is(a, b)) return null;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return `${at || '.'}: ${String(a)} != ${String(b)}`;
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const d = diffPath(a[k], b[k], `${at}.${k}`);
    if (d) return d;
  }
  return null;
};

try {
  // ---- a. IDL vs the base
  const before = path.join(tmp, 'before');
  fs.mkdirSync(before);
  run('sh', ['-c', `git -C "${root}" archive ${BASE} schema lib/js/ADF | tar -x -C "${before}"`]);
  const model = parseIdl(schemaRoot, 'ADF');
  const old = parseIdl(path.join(before, 'schema'), 'ADF');
  const kinds = (m) => {
    const out = new Map();
    for (const [n, t] of m.tables) out.set(`T${n}`, t.fields.map(fieldSig));
    for (const [n, e] of m.enums) out.set(`E${n}`, [e.base, ...e.members.map((x) => `${x.name}=${x.value}`)]);
    return out;
  };
  const now = kinds(model);
  const was = kinds(old);
  for (const [key, sig] of was) {
    assert.ok(now.has(key), `${key} is kept`);
    if (key === 'TADF') {
      assert.deepEqual(now.get(key).slice(0, sig.length), sig, 'ADF: existing fields untouched');
      assert.deepEqual(now.get(key).slice(sig.length), ADF_APPENDS, 'ADF: exact additive tail');
    } else {
      assert.deepEqual(now.get(key), sig, `${key} unchanged`);
    }
  }
  assert.deepEqual([...now.keys()].filter((k) => !was.has(k)).sort(), ['EadfFollowUpKind', 'TADFFollowUp'], 'only the follow-up types are new');
  assert.deepEqual(now.get('TADFFollowUp'), FOLLOW_UP_FIELDS, 'ADFFollowUp fields');
  assert.deepEqual(now.get('EadfFollowUpKind'), KIND_MEMBERS, 'adfFollowUpKind members');
  const fuFields = model.tables.get('ADFFollowUp').fields;
  const nested = (f) => f.vector || model.tables.has(f.elem);
  const firstNested = fuFields.findIndex(nested);
  assert.deepEqual(fuFields.slice(firstNested).filter((f) => !nested(f)).map((f) => f.name), [], 'ADFFollowUp: FlatSQL scalar run leads');
  for (const f of fuFields) {
    if (model.enums.has(f.elem)) assert.notEqual(camel(f.name).toLowerCase(), f.elem.toLowerCase(), `ADFFollowUp.${f.name}: enum shadow`);
  }
  const rawIdl = fs.readFileSync(path.join(schemaRoot, 'ADF/main.fbs'), 'utf8');
  assert.ok(!/=\s*[-+]?nan\b/i.test(rawIdl), 'ADF: no = nan default');
  assert.ok(!model.enums.get('adfFollowUpKind').members.some((m) => /^(MIN|MAX)$/i.test(m.name)), 'no MIN/MAX member');

  // ---- b. JS -> C++ -> Go -> JS wire parity
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const ADF = await import(pathToFileURL(path.join(root, 'lib/js/ADF/main.js')));
  const T = (cls, v) => Object.assign(new cls(), v);
  const dir = 'findings/followups/2017-ht119/code/resonance-and-archive-search';
  const followUp = T(ADF.ADFFollowUpT, {
    PARENT_ID: '2017-ht119',
    ID: 'resonance-and-archive-search',
    TITLE: '2017 HT119: the 5:2 resonance is secure (300/300 clones librate for 10 Myr); no archival image adds a position',
    KIND: ADF.adfFollowUpKind.REFINEMENT,
    KIND_TEXT: 'refinement',
    AUTHOR: 'James Guillochon (@guillochon)',
    DATE: '2026-12-10',
    SUMMARY: 'An independent N-body fit of the 22 MPC positions reproduces the published orbit. All 200 1σ and 100 3σ clones librate in the 5:2 resonance for 10 Myr (amplitude 108-117°). A search of public archives back to 1990 found no new detection.',
    REPO: '',
    REPRODUCE_COMMAND: `python3 ${dir}/fit.py obs.json out/mpc && python3 ${dir}/libration.py out/mpc_fit.npz out/lib_s1.npz 200 10 1`,
    DATA_INPUTS: 'MPC observations and orbit of 2017 HT119 (data.minorplanetcenter.net API); CADC SSOIS; NOIRLab Astro Data Archive (DECam instcal, Mosaic-II raw); Gaia DR3; NOIRLab Source Catalog DR2 (Data Lab); Legacy Surveys DR11 coadds; JPL DE440s',
    OBSERVED_BY: '',
    MEASURED_BY: '',
    FOUND_BY: '',
    REPORTED_TO: '',
    RA_DEG: 0,
    DEC_DEG: 0,
    HAS_COORDS: false,
    WITHDRAWN: false,
    BODY: '## Findings\n\n[Original Skydex finding](https://skydex.org/2017-ht119) · The finding classifies 2017 HT119 as "likely" in the 5:2 resonance with Neptune.',
    AUTHOR_HANDLES: ['guillochon'],
    EVIDENCE: [
      T(ADF.ADFSummaryRowT, { LABEL: 'Orbit refit', VALUE: '22 MPC positions, RMS 0.078", chi2 13.0 for 38 dof. Barycentric a 55.2572 ± 0.0037 au, e 0.42840 ± 0.00004, i 12.18981 ± 0.00013°, q 31.585 ± 0.004 au (epoch MJD 61200 TDB)', DETAIL: '' }),
      T(ADF.ADFSummaryRowT, { LABEL: '5:2 libration', VALUE: '200/200 1σ clones and 100/100 3σ clones librate for 10 Myr about 180°; amplitude 110-113° (1σ, 95%), 108-117° (3σ); a stays within 54.6-56.6 au', DETAIL: '' }),
    ],
    REPRODUCE: [
      T(ADF.ADFReproFileT, { PATH: `${dir}/orb.py`, LABEL: 'N-body propagation (REBOUND IAS15, DE440s planets), topocentric observers, light time', SHA256: '', SIZE_BYTES: 0n }),
      T(ADF.ADFReproFileT, { PATH: `${dir}/fit.py`, LABEL: 'Least-squares orbit fit with covariance and element uncertainties', SHA256: '', SIZE_BYTES: 0n }),
    ],
    PLOT: null,
    IMAGES: [
      T(ADF.ADFMediaRefT, { ROLE: 'figure', PATH: 'findings/followups/2017-ht119/assets/resonance-and-archive-search/resonance_archive.png', LABEL: '', SURVEY: '', FOV_ARCSEC: 0, HAS_FOV_ARCSEC: false, SCALE_LABEL: '' }),
    ],
  });
  const stated = T(ADF.ADFT, {
    ID: '2017-ht119',
    NAME: '2017 HT119',
    LIFECYCLE_STATUS: ADF.adfStatus.DESIGNATED,
    REGISTRY_NAME: 'skydex',
    SOURCE_REPO: 'macrogrants/skydex',
    SOURCE_URL: 'https://skydex.org/2017-ht119',
    DISCOVERER_HANDLES: ['woshuajolk'],
    FOLLOW_UPS: [followUp],
  });
  const encode = (o) => { const b = new fb.Builder(4096); ADF.ADF.finishADFBuffer(b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
  const decodeBytes = (bytes) => ADF.ADF.getRootAsADF(new fb.ByteBuffer(new Uint8Array(bytes))).unpack();
  const decode = (f) => decodeBytes(fs.readFileSync(f));
  // The canonical unpacked form: the generated object API's own defaults for every unset field.
  const statedFull = decodeBytes(encode(stated));

  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'FlatBuffers C++ headers present');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsadffu\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');

  const visited = new Set();
  const populated = populate(model, ADF, 'ADF', visited);
  assert.ok(visited.has('ADFFollowUp'), 'populated $ADF reaches ADFFollowUp');
  assert.deepEqual([...visited].sort(), closure(model, 'ADF').sort(), 'every reachable table populated');
  assert.ok(populated.FOLLOW_UPS.length > 0 && populated.FOLLOW_UPS[0].PLOT, 'populated follow-up carries a plot');

  const wire = path.join(tmp, 'wire');
  fs.mkdirSync(path.join(wire, 'cpp'), { recursive: true });
  const file = (name, leg) => path.join(wire, `${name}.${leg}.fb`);
  const messages = [['populated', populated], ['stated', statedFull]];
  for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(o));
  const copyTables = closure(model, 'ADF');
  fs.writeFileSync(path.join(wire, 'copy.cpp'), '#include <cmath>\n#include <ctime>\n#undef DOMAIN\n#undef TIME_UTC\n#undef BYTE_ORDER\n'
    + cppCopySource({ model, root: 'ADF', include: 'ADF/main_generated.h', populated: copyTables }));
  run('tar', ['-xzf', path.join(root, 'dist/ADF/ADF.cpp.tar.gz'), '-C', path.join(wire, 'cpp')]);
  run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(wire, 'cpp'), 'copy.cpp', '-o', 'copy'], wire);
  run(path.join(wire, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), wire);
  const goDir = path.join(tmp, 'goADF');
  run('cp', ['-R', path.join(root, 'lib/go/ADF'), goDir]);
  run('chmod', ['-R', 'u+w', goDir]);
  fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goCopySource({ model, root: 'ADF', pkg: 'ADF', populated: copyTables }));
  fs.mkdirSync(path.join(tmp, 'runADF'));
  fs.writeFileSync(path.join(tmp, 'runADF/main.go'), 'package main\nimport (\n "os"\n p "sdsadffu/goADF"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n');
  run('go', ['run', '-mod=mod', './runADF', ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);
  for (const [name, o] of messages) {
    const bytes = fs.readFileSync(file(name, 'js'));
    assert.equal(diffPath(decode(file(name, 'js')), o), null, `${name}: JS round trip`);
    for (const leg of ['cpp', 'go']) {
      assert.equal(diffPath(decode(file(name, leg)), o), null, `${name}: ${leg} altered a field`);
      assert.equal(Buffer.compare(encode(decode(file(name, leg))), bytes), 0, `${name}: ${leg} bytes match JS`);
    }
  }
  const back = decode(file('stated', 'go')).FOLLOW_UPS[0];
  assert.equal(back.KIND, ADF.adfFollowUpKind.REFINEMENT);
  assert.equal(back.KIND_TEXT, 'refinement');
  assert.equal(back.PARENT_ID, '2017-ht119');

  // ---- c. Additive compatibility with the base's generated JS
  const OLD = await import(pathToFileURL(path.join(before, 'lib/js/ADF/main.js')));
  const statedBytes = fs.readFileSync(file('stated', 'js'));
  const oldReads = OLD.ADF.getRootAsADF(new fb.ByteBuffer(new Uint8Array(statedBytes))).unpack();
  const { FOLLOW_UPS: _ignored, ...existing } = statedFull;
  assert.equal(diffPath({ ...oldReads }, { ...existing }), null, 'base JS reads the existing fields of a new buffer unchanged');
  const oldBuilder = new fb.Builder(1024);
  OLD.ADF.finishADFBuffer(oldBuilder, Object.assign(new OLD.ADFT(), { ID: '2017-ht119', NAME: '2017 HT119' }).pack(oldBuilder));
  const fromOld = ADF.ADF.getRootAsADF(new fb.ByteBuffer(oldBuilder.asUint8Array()));
  assert.equal(fromOld.followUpsLength(), 0, 'new JS reads a base buffer with no follow-ups');
  assert.equal(fromOld.ID(), '2017-ht119');

  // ---- d. flatc JSON <-> binary with IDL-exact keys
  const flatc = await FlatcRunner.init();
  const schemaInput = {
    entry: '/schema/ADF/main.fbs',
    files: { '/schema/ADF/main.fbs': rawIdl, '/schema/PVN/main.fbs': fs.readFileSync(path.join(schemaRoot, 'PVN/main.fbs'), 'utf8') },
  };
  const sized = new Uint8Array(4 + statedBytes.length);
  new DataView(sized.buffer).setUint32(0, statedBytes.length, true);
  sized.set(statedBytes, 4);
  const jsonText = flatc.generateJSON(schemaInput, { path: '/ADF.bin', data: sized }, { strictJson: true });
  const parsed = JSON.parse(jsonText);
  assert.ok(Array.isArray(parsed.FOLLOW_UPS), 'JSON key FOLLOW_UPS');
  const fuJson = parsed.FOLLOW_UPS[0];
  for (const key of Object.keys(fuJson)) assert.equal(key, key.toUpperCase(), `follow-up JSON key ${key} is IDL-exact`);
  assert.equal(fuJson.PARENT_ID, '2017-ht119');
  assert.equal(fuJson.KIND, 'REFINEMENT');
  assert.equal(fuJson.KIND_TEXT, 'refinement');
  const backBare = flatc.generateBinary(schemaInput, jsonText).subarray(4);
  assert.equal(diffPath(ADF.ADF.getRootAsADF(new fb.ByteBuffer(backBare)).unpack(), statedFull), null, 'JSON -> binary round trip');

  // ---- e. fbjson descriptions
  const fbjson = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/ADF/main.fb.schema.json'), 'utf8'));
  const describe = (table, name) => fbjson.definitions?.[table]?.properties?.[name]?.description;
  assert.ok(describe('ADF', 'FOLLOW_UPS')?.trim(), 'ADF.FOLLOW_UPS has an fbjson description');
  for (const sig of FOLLOW_UP_FIELDS) {
    const name = sig.split(':')[0];
    assert.ok(describe('ADFFollowUp', name)?.trim(), `ADFFollowUp.${name} has an fbjson description`);
  }

  console.log('ADF-FOLLOW-UPS E2E PASS');
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
