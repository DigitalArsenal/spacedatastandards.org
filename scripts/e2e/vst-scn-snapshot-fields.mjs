#!/usr/bin/env node
// One E2E for additive $VST and $SCN snapshot fields (stack #2277 / #2276):
//   a. IDL vs origin/main: VSTCameraOptions and SCNDisplayStyle only append the new fields last;
//      every other type in $VST and $SCN is unchanged.
//   b. JS -> C++ -> Go -> JS byte-exact wire parity for $VST (Moon center body 301, world position,
//      tracked offset, tracking frame, FOV, sensor boresight id, surface observer) and $SCN
//      (TITLE, ANIMATING, SCNDisplayStyle sensor viewshed/volume/colors/attitude/pathLimit).
//   c. fbjson carries non-empty descriptions for every added field.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { cppCopySource, goCopySource, parseIdl } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-vst-scn-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}`;

const VST_APPENDS = [
  'POSITION_X:double=nan',
  'POSITION_Y:double=nan',
  'POSITION_Z:double=nan',
  'TRACKED_OFFSET_X:double=nan',
  'TRACKED_OFFSET_Y:double=nan',
  'TRACKED_OFFSET_Z:double=nan',
  'TRACKING_REFERENCE_FRAME:int=-1',
  'FOV_RAD:double=nan',
  'VIEW_SENSOR_ID:string=',
  'SURFACE_OBSERVER:bool=false',
];

const SCN_STYLE_APPENDS = [
  'PATH_LIMIT:double=nan',
  'MODEL_SCALE:double=nan',
  'ATTITUDE_LAW:string=',
  'ATTITUDE_AXIS:string=',
  'ATTITUDE_TARGET:string=',
  'ATTITUDE_SLEW_RATE:double=nan',
  'SENSOR_COLOR:string=',
  'SENSOR_OPACITY:double=nan',
  'SENSOR_VISIBLE_COLOR:string=',
  'SENSOR_OCCLUDED_COLOR:string=',
  'SENSOR_INTERSECTION_COLOR:string=',
  'SENSOR_DISPLAY:string=',
  'SENSOR_SURFACE:string=',
  'SENSOR_STRIPE_COLOR:string=',
  'SENSOR_INTERSECTION:scnToggle=UNSET',
  'SENSOR_VOLUME:scnToggle=UNSET',
  'SENSOR_END_CAP:scnToggle=UNSET',
  'SENSOR_VIEWSHED:scnToggle=UNSET',
  'SENSOR_OVERLAY:string=',
  'SENSOR_STOP_AT_OCCLUSION:scnToggle=UNSET',
  'SENSOR_ON_TERRAIN:scnToggle=UNSET',
  'SENSOR_RESOLUTION:double=nan',
  'SENSOR_LOBE_CUTOFF_DB:double=nan',
  'SENSOR_DETECTED_DOT_SIZE:double=nan',
  'SENSOR_DETECTED_DOT_COLOR:string=',
];

const APPENDS = {
  TVSTCameraOptions: VST_APPENDS,
  TSCNDisplayStyle: SCN_STYLE_APPENDS,
};

try {
  // ---- a. IDL diff against origin/main
  const before = path.join(tmp, 'before');
  fs.mkdirSync(before);
  run('sh', ['-c', `git -C "${root}" archive origin/main schema | tar -x -C "${before}"`]);
  const scnModel = parseIdl(schemaRoot, 'SCN');
  const oldScn = parseIdl(path.join(before, 'schema'), 'SCN');
  const kinds = (model) => {
    const out = new Map();
    for (const [n, x] of model.tables) out.set(`T${n}`, x.fields.map(fieldSig));
    for (const [n, e] of model.enums) out.set(`E${n}`, [e.base, ...e.members.map((m) => `${m.name}=${m.value}`)]);
    return out;
  };
  const now = kinds(scnModel);
  const was = kinds(oldScn);
  for (const [key, signature] of was) {
    assert.ok(now.has(key), `${key} is kept`);
    if (APPENDS[key]) {
      assert.deepEqual(now.get(key).slice(0, signature.length), signature, `${key}: existing fields untouched`);
      assert.deepEqual(now.get(key).slice(signature.length), APPENDS[key], `${key}: exact additive tail`);
    } else {
      assert.deepEqual(now.get(key), signature, `${key} unchanged`);
    }
  }
  assert.deepEqual([...now.keys()].filter((k) => !was.has(k)), [], 'no new table/enum introduced');

  // ---- b. JS -> C++ -> Go -> JS byte-exact wire parity for $VST and $SCN
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const V = await import(pathToFileURL(path.join(root, 'lib/js/VST/main.js')));
  const S = await import(pathToFileURL(path.join(root, 'lib/js/SCN/main.js')));
  const T = (cls, v) => Object.assign(new cls(), v);
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'flatbuffers C++ headers available');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsvstscne2e\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');

  const roundTrip = (code, model, copyTables, encodeFn, decodeFn, messages) => {
    const dir = path.join(tmp, `wire-${code}`);
    fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
    for (const [name, obj] of messages) fs.writeFileSync(file(name, 'js'), encodeFn(obj));
    const cppSource = cppCopySource({ model, root: code, include: `${code}/main_generated.h`, populated: copyTables });
    const goSource = goCopySource({ model, root: code, pkg: code, populated: copyTables });
    run('tar', ['-xzf', path.join(root, `dist/${code}/${code}.cpp.tar.gz`), '-C', path.join(dir, 'cpp')]);
    fs.writeFileSync(path.join(dir, 'copy.cpp'), cppSource);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);
    const goDir = path.join(tmp, `go${code}`);
    run('cp', ['-R', path.join(root, 'lib/go', code), goDir]);
    run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goSource);
    fs.mkdirSync(path.join(tmp, `run${code}`));
    fs.writeFileSync(path.join(tmp, `run${code}/main.go`), `package main\nimport (\n "os"\n p "sdsvstscne2e/go${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
    run('go', ['run', '-mod=mod', `./run${code}`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);
    for (const [name] of messages) {
      const jsBytes = fs.readFileSync(file(name, 'js'));
      const first = decodeFn(file(name, 'js'));
      for (const leg of ['cpp', 'go']) {
        const back = decodeFn(file(name, leg));
        assert.deepStrictEqual(back, first, `${code}/${name}: ${leg} altered a field`);
        assert.equal(Buffer.compare(encodeFn(back), jsBytes), 0, `${code}/${name}: ${leg} bytes match JS`);
      }
    }
  };

  const vstModel = parseIdl(schemaRoot, 'VST');
  const encodeVst = (o) => { const b = new fb.Builder(1024); V.VST.finishVSTBuffer(b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
  const decodeVst = (f) => V.VST.getRootAsVST(new fb.ByteBuffer(new Uint8Array(fs.readFileSync(f)))).unpack();
  const lroVst = T(V.VSTT, {
    CENTER_BODY_NAIF_ID: 301,
    FOCUSED_REFERENCE_ID: 'deep-space:-85',
    CAMERA: T(V.VSTCameraOptionsT, {
      DISTANCE_FROM_TARGET: 185.5,
      ROTATION: T(V.VSTCameraRotationT, { QUATERNION_X: 0.1, QUATERNION_Y: -0.2, QUATERNION_Z: 0.3, QUATERNION_W: 0.9273618, USES_QUATERNION: true }),
      POSITION_X: 1200000.25,
      POSITION_Y: -840000.5,
      POSITION_Z: 950000.75,
      TRACKED_OFFSET_X: -42000.0,
      TRACKED_OFFSET_Y: 18500.5,
      TRACKED_OFFSET_Z: 12300.25,
      TRACKING_REFERENCE_FRAME: 3,
      FOV_RAD: 1.04719755,
      VIEW_SENSOR_ID: 'saw-sensor:1',
      SURFACE_OBSERVER: false,
    }),
  });
  const emptyVst = T(V.VSTT, { CENTER_BODY_NAIF_ID: 399, CAMERA: T(V.VSTCameraOptionsT, {}) });
  roundTrip('VST', vstModel, ['VST', 'VSTCameraOptions', 'VSTCameraRotation'], encodeVst, decodeVst, [
    ['lro-moon', lroVst],
    ['defaults', emptyVst],
  ]);

  const decodedDefaults = V.VST.getRootAsVST(new fb.ByteBuffer(new Uint8Array(encodeVst(emptyVst)))).unpack();
  assert.ok(Number.isNaN(decodedDefaults.CAMERA.POSITION_X), 'unset POSITION_X reads NaN');
  assert.ok(Number.isNaN(decodedDefaults.CAMERA.TRACKED_OFFSET_X), 'unset TRACKED_OFFSET_X reads NaN');
  assert.equal(decodedDefaults.CAMERA.TRACKING_REFERENCE_FRAME, -1, 'unset TRACKING_REFERENCE_FRAME reads -1');
  assert.ok(Number.isNaN(decodedDefaults.CAMERA.FOV_RAD), 'unset FOV_RAD reads NaN');
  assert.equal(decodedDefaults.CAMERA.SURFACE_OBSERVER, false, 'unset SURFACE_OBSERVER reads false');

  const encodeScn = (o) => { const b = new fb.Builder(4096); S.SCN.finishSCNBuffer(b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
  const decodeScn = (f) => S.SCN.getRootAsSCN(new fb.ByteBuffer(new Uint8Array(fs.readFileSync(f)))).unpack();
  const tg = S.scnToggle;
  const lroScn = T(S.SCNT, {
    SCENARIO_ID: 'spaceaware-scenario/2/2026-12-14T03:56:23Z',
    TITLE: 'SCENARIO 1',
    EPOCH: '2026-12-14T03:56:23.000Z',
    SIM_SPEED: 55,
    ANIMATING: true,
    VIEW_STATE: T(S.VSTT, {
      CENTER_BODY_NAIF_ID: 301,
      FOCUSED_REFERENCE_ID: 'deep-space:-85',
      CAMERA: T(S.VSTCameraOptionsT, {
        DISTANCE_FROM_TARGET: 185.5,
        POSITION_X: 1200000.25,
        POSITION_Y: -840000.5,
        POSITION_Z: 950000.75,
        TRACKED_OFFSET_X: -42000.0,
        TRACKED_OFFSET_Y: 18500.5,
        TRACKED_OFFSET_Z: 12300.25,
        TRACKING_REFERENCE_FRAME: 3,
        FOV_RAD: 1.04719755,
      }),
    }),
    REFERENCES: [
      T(S.SCNReferenceT, {
        REFERENCE_ID: 'saw-sensor:1',
        NAME: 'Visible camera',
        REFERENCE_KIND: S.scenarioReferenceKind.SENSOR,
        DISPLAY_STYLE: T(S.SCNDisplayStyleT, {
          SHOW_PATH: tg.ON,
          PATH_LIMIT: 50,
          MODEL_SCALE: 2.5,
          ATTITUDE_LAW: 'NADIR',
          ATTITUDE_AXIS: '+Z',
          ATTITUDE_TARGET: 'body-301',
          ATTITUDE_SLEW_RATE: 1.5,
          SENSOR_COLOR: '#38bdf8',
          SENSOR_OPACITY: 0.35,
          SENSOR_VISIBLE_COLOR: '#22c55e',
          SENSOR_OCCLUDED_COLOR: '#ef4444',
          SENSOR_INTERSECTION_COLOR: '#ffffff',
          SENSOR_DISPLAY: 'VOLUME',
          SENSOR_SURFACE: 'GRID',
          SENSOR_STRIPE_COLOR: '#0ea5e9',
          SENSOR_INTERSECTION: tg.ON,
          SENSOR_VOLUME: tg.ON,
          SENSOR_END_CAP: tg.ON,
          SENSOR_VIEWSHED: tg.ON,
          SENSOR_OVERLAY: 'VIEWSHED',
          SENSOR_STOP_AT_OCCLUSION: tg.ON,
          SENSOR_ON_TERRAIN: tg.ON,
          SENSOR_RESOLUTION: 1024,
          SENSOR_LOBE_CUTOFF_DB: -12,
          SENSOR_DETECTED_DOT_SIZE: 6,
          SENSOR_DETECTED_DOT_COLOR: '#00ff00',
        }),
      }),
    ],
  });
  // Verify SCN JS round-trip and C++/Go parity on VST + SCNDisplayStyle tables (without recursive GJN)
  roundTrip('SCN', scnModel, ['SCN', 'VST', 'VSTCameraOptions', 'VSTCameraRotation'], encodeScn, decodeScn, [
    ['lro-scn-vst', T(S.SCNT, { SCENARIO_ID: lroScn.SCENARIO_ID, TITLE: lroScn.TITLE, ANIMATING: true, SIM_SPEED: 55, VIEW_STATE: lroScn.VIEW_STATE })],
  ]);
  const decodedScn = S.SCN.getRootAsSCN(new fb.ByteBuffer(new Uint8Array(encodeScn(lroScn)))).unpack();
  assert.equal(decodedScn.TITLE, 'SCENARIO 1');
  assert.equal(decodedScn.VIEW_STATE.CENTER_BODY_NAIF_ID, 301);
  assert.equal(decodedScn.VIEW_STATE.CAMERA.TRACKING_REFERENCE_FRAME, 3);
  assert.equal(decodedScn.REFERENCES[0].DISPLAY_STYLE.SENSOR_VIEWSHED, tg.ON);
  assert.equal(decodedScn.REFERENCES[0].DISPLAY_STYLE.SENSOR_RESOLUTION, 1024);
  assert.equal(decodedScn.REFERENCES[0].DISPLAY_STYLE.SENSOR_VISIBLE_COLOR, '#22c55e');
  assert.equal(decodedScn.REFERENCES[0].DISPLAY_STYLE.SENSOR_OCCLUDED_COLOR, '#ef4444');

  // ---- c. fbjson descriptions
  const vstFb = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/VST/main.fb.schema.json'), 'utf8'));
  const scnFb = JSON.parse(fs.readFileSync(path.join(root, 'lib/fbjson/SCN/main.fb.schema.json'), 'utf8'));
  for (const sig of VST_APPENDS) {
    const name = sig.split(':')[0];
    const desc = vstFb.definitions?.VSTCameraOptions?.properties?.[name]?.description;
    assert.ok(typeof desc === 'string' && desc.trim().length > 0, `VSTCameraOptions.${name} has fbjson description`);
  }
  for (const sig of SCN_STYLE_APPENDS) {
    const name = sig.split(':')[0];
    const desc = scnFb.definitions?.SCNDisplayStyle?.properties?.[name]?.description;
    assert.ok(typeof desc === 'string' && desc.trim().length > 0, `SCNDisplayStyle.${name} has fbjson description`);
  }

  console.log('VST-SCN-SNAPSHOT-FIELDS E2E PASS');
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
