#!/usr/bin/env node
// One E2E for additive SDS extensions in v1.365.0 (DigitalArsenal/spacedatanetwork-stack#2941, #3221):
//   - $SCN (#2941): enum scnEntityAxesFrame (UNSPECIFIED=0, VELOCITY=1, LVLH=2, BODY=3, RIC=4, VVLH=5,
//     ENU=6, NED=7, NEU=8, TEME=9, FIXED=10, INERTIAL=11) and SCNDisplayStyle.RIC_AXES_FRAME = UNSPECIFIED
//     (independent of SCNBodyDisplay.AXES_FRAME for the centered globe);
//   - $WXF (#3221, part of #3213): table WXFRampStop (POSITION: double, COLOR_RGBA: uint32 in 0xRRGGBBAA)
//     and appended WXF layer-description fields DISPLAY_NAME, DISPLAY_UNITS, DISPLAY_SCALE (= 1),
//     DISPLAY_OFFSET, DISPLAY_MIN (= nan), DISPLAY_MAX (= nan), COLOR_RAMP_NAME, COLOR_RAMP_STOPS,
//     COMPONENT_VARIABLES.
//
// Proves:
//   a. IDL & ordinal guards against v1.364.0: 350 untouched standards byte-identical, $REC frozen union
//      and wide ordinals untouched, exact fields/enums/tables appended last, version headers moved by
//      one patch each, UPPER_SNAKE_CASE, no MIN/MAX, no libc macros, no enum/field camelCase shadows;
//   b. JS -> C++ -> Go -> JS byte-exact wire round trips across $SCN (all 12 scnEntityAxesFrame values,
//      per-object/group/folder styles alongside independent SCNBodyDisplay.AXES_FRAME, unset default
//      UNSPECIFIED, and populated SCNDisplayStyle) and $WXF (temperature °C descriptor, multi-component
//      wind speed descriptor with explicit DISPLAY_MIN=0 distinct from NaN, pressure hPa descriptor,
//      bare data record with unset NaN range / scale 1 / offset 0, and populated WXF), plus C++ and Go
//      dropped-field controls for both standards;
//   c. flatc strict JSON <-> binary round trips verifying exact UPPER_SNAKE_CASE IDL keys;
//   d. cross-release compatibility: v1.364.0 JS bindings read v1.365.0 records unchanged on prior fields,
//      and v1.365.0 bindings read v1.364.0 records with safe defaults (RIC_AXES_FRAME === UNSPECIFIED,
//      DISPLAY_SCALE === 1, DISPLAY_OFFSET === 0, DISPLAY_MIN/MAX === NaN, empty ramp/components);
//   e. fbjson defines every new table, enum, and field.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { FlatcRunner } from 'flatc-wasm';
import { cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const PRIOR = 'v1.364.0';
const TOUCHED = ['SCN', 'WXF'];
const LIBC_MACROS = new Set(['DOMAIN', 'TIME_UTC', 'BYTE_ORDER', 'MIN', 'MAX', 'BIG_ENDIAN', 'LITTLE_ENDIAN']);
const camel = (s) => s.toLowerCase().replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
const versionOf = (text) => text.match(/^\/\/ Version: (\S+)$/m)[1];
const fieldSig = (f) => `${f.name}:${f.vector ? `[${f.elem}]` : f.elem}=${f.def ?? ''}`;

const EXPECTED_APPENDED_FIELDS = {
  SCN: {
    SCNDisplayStyle: ['RIC_AXES_FRAME:scnEntityAxesFrame=UNSPECIFIED'],
  },
  WXF: {
    WXF: [
      'DISPLAY_NAME:string=',
      'DISPLAY_UNITS:string=',
      'DISPLAY_SCALE:double=1',
      'DISPLAY_OFFSET:double=',
      'DISPLAY_MIN:double=nan',
      'DISPLAY_MAX:double=nan',
      'COLOR_RAMP_NAME:string=',
      'COLOR_RAMP_STOPS:[WXFRampStop]=',
      'COMPONENT_VARIABLES:[wxfVariable]=',
    ],
  },
};

const EXPECTED_NEW_TYPES = {
  SCN: { tables: [], enums: ['scnEntityAxesFrame'] },
  WXF: { tables: ['WXFRampStop'], enums: [] },
};

const EXPECTED_AXES_FRAMES = [
  ['UNSPECIFIED', 0],
  ['VELOCITY', 1],
  ['LVLH', 2],
  ['BODY', 3],
  ['RIC', 4],
  ['VVLH', 5],
  ['ENU', 6],
  ['NED', 7],
  ['NEU', 8],
  ['TEME', 9],
  ['FIXED', 10],
  ['INERTIAL', 11],
];

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-scn-wxf-additive-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, {
  cwd,
  encoding: 'utf8',
  stdio: ['ignore', 'pipe', 'pipe'],
  maxBuffer: 256 * 1024 * 1024,
});
const CXX = process.env.CXX || 'c++';
const T = (C, o) => Object.assign(new C(), o);
const plain = (o) => JSON.parse(JSON.stringify(o, (_k, v) => (typeof v === 'number' && Number.isNaN(v) ? 'NaN' : typeof v === 'bigint' ? `${v}n` : v)));

try {
  // ---- a. IDL & ordinal guards against v1.364.0.
  run(process.execPath, [path.join(root, 'scripts/checkReservedEnumNames.mjs')], root);
  run(process.execPath, [path.join(root, 'scripts/checkRecordTypeOrdinals.mjs')], root);
  run(process.execPath, [path.join(root, 'scripts/check-epm-published-profile.mjs'), '--self'], root);

  const prior = path.join(tmp, 'prior');
  fs.mkdirSync(prior);
  const priorLibArgs = TOUCHED.map((c) => `lib/js/${c}`).join(' ');
  run('sh', ['-c', `git -C "${root}" archive ${PRIOR} schema ${priorLibArgs} | tar -x -C "${prior}"`]);
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));

  const dirs = fs.readdirSync(schemaRoot).filter((d) => fs.existsSync(path.join(schemaRoot, d, 'main.fbs'))).sort();
  const priorDirs = fs.readdirSync(path.join(prior, 'schema')).filter((d) => fs.existsSync(path.join(prior, 'schema', d, 'main.fbs'))).sort();
  assert.deepEqual(dirs, priorDirs, 'no standard added or removed');

  let unchanged = 0;
  for (const dir of dirs) {
    if (TOUCHED.includes(dir)) continue;
    assert.equal(
      fs.readFileSync(path.join(schemaRoot, dir, 'main.fbs'), 'utf8'),
      fs.readFileSync(path.join(prior, 'schema', dir, 'main.fbs'), 'utf8'),
      `$${dir} is byte-identical to ${PRIOR}`,
    );
    unchanged += 1;
  }

  const kinds = (model) => {
    const out = new Map();
    for (const [n, x] of model.tables) out.set(`T${n}`, x.fields.map(fieldSig));
    for (const [n, e] of model.enums) out.set(`E${n}`, [e.base, ...e.members.map((m) => `${m.name}=${m.value}`)]);
    return out;
  };

  const modelOf = {};
  const versions = [];
  for (const code of TOUCHED) {
    const nowText = fs.readFileSync(path.join(schemaRoot, code, 'main.fbs'), 'utf8');
    const wasText = fs.readFileSync(path.join(prior, 'schema', code, 'main.fbs'), 'utf8');
    const nowVer = versionOf(nowText);
    const wasVer = versionOf(wasText);
    const [wMaj, wMin, wPat] = wasVer.split('.').map(Number);
    assert.equal(nowVer, `${wMaj}.${wMin}.${wPat + 1}`, `$${code} version bumped by one patch (${wasVer} -> ${nowVer})`);
    versions.push(`$${code} ${wasVer}->${nowVer}`);

    const nowModel = parseIdl(schemaRoot, code);
    const wasModel = parseIdl(path.join(prior, 'schema'), code);
    modelOf[code] = nowModel;
    const nowKinds = kinds(nowModel);
    const wasKinds = kinds(wasModel);

    for (const [key, sig] of wasKinds) {
      assert.ok(nowKinds.has(key), `${code}: ${key} is kept`);
      const tname = key.startsWith('T') ? key.slice(1) : null;
      const expectedAppend = tname && EXPECTED_APPENDED_FIELDS[code][tname];
      if (expectedAppend) {
        assert.deepEqual(nowKinds.get(key).slice(0, sig.length), sig, `${code}.${tname}: prior fields untouched`);
        assert.deepEqual(nowKinds.get(key).slice(sig.length), expectedAppend, `${code}.${tname}: exact additive fields appended last`);
      } else {
        assert.deepEqual(nowKinds.get(key), sig, `${code}: ${key} is unchanged`);
      }
    }

    const newTables = [...nowModel.tables.keys()].filter((k) => !wasModel.tables.has(k)).sort();
    const newEnums = [...nowModel.enums.keys()].filter((k) => !wasModel.enums.has(k)).sort();
    assert.deepEqual(newTables, EXPECTED_NEW_TYPES[code].tables, `${code}: exact new tables`);
    assert.deepEqual(newEnums, EXPECTED_NEW_TYPES[code].enums, `${code}: exact new enums`);

    // Naming hygiene on every new table/field/enum: UPPER_SNAKE_CASE, no libc macros, no enum/field shadows.
    for (const [tname, table] of nowModel.tables) {
      const priorLen = wasModel.tables.get(tname)?.fields.length ?? 0;
      for (const f of table.fields.slice(priorLen)) {
        assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `${code}.${tname}.${f.name}: UPPER_SNAKE_CASE`);
        assert.equal(LIBC_MACROS.has(f.name), false, `${code}.${tname}.${f.name}: no libc macro collision`);
        if (nowModel.enums.has(f.elem)) {
          assert.notEqual(camel(f.name).toLowerCase(), f.elem.toLowerCase(), `${code}.${tname}.${f.name}: no enum/field shadow`);
        }
      }
    }
    for (const ename of newEnums) {
      for (const m of nowModel.enums.get(ename).members) {
        assert.equal(LIBC_MACROS.has(m.name.toUpperCase()), false, `${code}.${ename}.${m.name}: no MIN/MAX/libc collision`);
      }
    }
  }

  // Exact scnEntityAxesFrame members and WXFRampStop fields.
  assert.deepEqual(
    modelOf.SCN.enums.get('scnEntityAxesFrame').members.map((m) => [m.name, m.value]),
    EXPECTED_AXES_FRAMES,
    'scnEntityAxesFrame exact ordinals 0..11',
  );
  assert.deepEqual(
    modelOf.WXF.tables.get('WXFRampStop').fields.map(fieldSig),
    ['POSITION:double=', 'COLOR_RGBA:uint32='],
    'WXFRampStop exact fields',
  );

  // ---- b. JS -> C++ -> Go -> JS byte-exact wire round trips.
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const libOf = {
    SCN: await import(pathToFileURL(path.join(root, 'lib/js/SCN/main.js'))),
    WXF: await import(pathToFileURL(path.join(root, 'lib/js/WXF/main.js'))),
  };

  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsscnwxf1365\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');

  const encode = (o, code, L = libOf[code]) => {
    const b = new fb.Builder(4096);
    L[code][`finish${code}Buffer`](b, o.pack(b));
    return Buffer.from(b.asUint8Array());
  };
  const decode = (bytes, code, L = libOf[code]) => L[code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(bytes))).unpack();

  const wire = (messages, { code, populatedTables, cppDrop = null, goDrop = null }) => {
    const tag = cppDrop ? 'controlcpp' : goDrop ? 'controlgo' : 'wire';
    const dir = path.join(tmp, `${tag}-${code}`);
    fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, leg) => path.join(dir, `${name}.${leg}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(o, code));

    let cppSource = cppCopySource({ model: modelOf[code], root: code, include: `${code}/main_generated.h`, populated: populatedTables });
    let goSource = goCopySource({ model: modelOf[code], root: code, pkg: code, populated: populatedTables });
    if (cppDrop) {
      assert.ok(cppSource.includes(cppDrop), `C++ control matches ${cppDrop}`);
      cppSource = cppSource.replace(cppDrop, '');
    }
    if (goDrop) {
      assert.ok(goSource.includes(goDrop), `Go control matches ${goDrop}`);
      goSource = goSource.replace(goDrop, '');
    }

    run('tar', ['-xzf', path.join(root, `dist/${code}/${code}.cpp.tar.gz`), '-C', path.join(dir, 'cpp')]);
    fs.writeFileSync(path.join(dir, 'copy.cpp'), cppSource);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);

    const goDir = path.join(tmp, `${tag}${code}`);
    run('cp', ['-R', path.join(root, 'lib/go', code), goDir]);
    run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goSource);
    fs.mkdirSync(path.join(tmp, `run${tag}${code}`));
    fs.writeFileSync(
      path.join(tmp, `run${tag}${code}/main.go`),
      `package main\nimport (\n "os"\n p "sdsscnwxf1365/${tag}${code}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`,
    );
    run('go', ['run', '-mod=mod', `./run${tag}${code}`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);

    const back = {};
    for (const [name, o] of messages) {
      const js = fs.readFileSync(file(name, 'js'));
      const first = decode(js, code);
      assert.deepStrictEqual(first, o, `${code}/${name}: JS changed a field`);
      back[name] = { js, first, cpp: decode(fs.readFileSync(file(name, 'cpp')), code), go: decode(fs.readFileSync(file(name, 'go')), code) };
      if (!cppDrop && !goDrop) {
        for (const leg of ['cpp', 'go']) {
          assert.deepStrictEqual(back[name][leg], first, `${code}/${name}: ${leg} changed a field`);
          assert.equal(Buffer.compare(encode(back[name][leg], code), js), 0, `${code}/${name}: ${leg} re-encodes byte-identical to JS`);
        }
      }
    }
    return back;
  };

  // 1. $SCN (#2941): all 12 scnEntityAxesFrame choices + independent SCNBodyDisplay.AXES_FRAME.
  const S = libOf.SCN;
  const F = S.scnEntityAxesFrame;
  const K = S.scenarioReferenceKind;
  const tg = S.scnToggle;
  for (const [name, val] of EXPECTED_AXES_FRAMES) {
    assert.equal(F[name], val, `JS scnEntityAxesFrame.${name} === ${val}`);
  }
  const style = (v) => T(S.SCNDisplayStyleT, v);
  const ref = (id, kind, displayStyle) => T(S.SCNReferenceT, { REFERENCE_ID: id, NAME: id, REFERENCE_KIND: kind, DISPLAY_STYLE: displayStyle });

  const allFramesScene = T(S.SCNT, {
    SCENARIO_ID: 'scn-2941-entity-axes-frames',
    REFERENCES: [
      ref('sat-inherit', K.SATELLITE, style({ SHOW_RIC_AXES: tg.ON })),
      ref('sat-velocity', K.SATELLITE, style({ SHOW_RIC_AXES: tg.ON, RIC_AXES_FRAME: F.VELOCITY, RIC_AXES_LENGTH_KM: 0.025 })),
      ref('sat-lvlh', K.SATELLITE, style({ SHOW_RIC_AXES: tg.ON, RIC_AXES_FRAME: F.LVLH })),
      ref('sat-body', K.SATELLITE, style({ SHOW_RIC_AXES: tg.ON, RIC_AXES_FRAME: F.BODY })),
      ref('sat-ric', K.SATELLITE, style({ SHOW_RIC_AXES: tg.ON, RIC_AXES_FRAME: F.RIC })),
      ref('sat-vvlh', K.SATELLITE, style({ SHOW_RIC_AXES: tg.ON, RIC_AXES_FRAME: F.VVLH })),
      ref('site-enu', K.GROUND_SITE, style({ SHOW_RIC_AXES: tg.ON, RIC_AXES_FRAME: F.ENU })),
      ref('site-ned', K.GROUND_SITE, style({ SHOW_RIC_AXES: tg.ON, RIC_AXES_FRAME: F.NED })),
      ref('site-neu', K.GROUND_SITE, style({ SHOW_RIC_AXES: tg.ON, RIC_AXES_FRAME: F.NEU })),
      ref('group:teme', K.GROUP, style({ SHOW_RIC_AXES: tg.ON, RIC_AXES_FRAME: F.TEME, RIC_AXES_COUNT: 12 })),
      ref('group:fixed', K.GROUP, style({ SHOW_RIC_AXES: tg.ON, RIC_AXES_FRAME: F.FIXED })),
      ref('folder:inertial', K.FOLDER, style({ SHOW_RIC_AXES: tg.ON, RIC_AXES_FRAME: F.INERTIAL })),
    ],
    SCENE_SETTINGS: T(S.SCNSceneSettingsT, {
      BODIES: [T(S.SCNBodyDisplayT, { NAIF_ID: 399, SHOW_AXES: tg.ON, AXES_FRAME: 'ICRF' })],
    }),
  });
  const visitedScn = new Set();
  const scnPopulated = T(S.SCNT, {
    SCENARIO_ID: 'scn-2941-populated',
    REFERENCES: [ref('populated', K.GROUP, populate(modelOf.SCN, S, 'SCNDisplayStyle', visitedScn))],
  });
  assert.deepEqual([...visitedScn], ['SCNDisplayStyle'], 'every SCNDisplayStyle field populated');

  const scnTables = ['SCN', 'SCNReference', 'SCNDisplayStyle', 'SCNSceneSettings', 'SCNBodyDisplay'];
  const scnBack = wire([['allFrames', allFramesScene], ['populated', scnPopulated]], { code: 'SCN', populatedTables: scnTables });
  assert.deepEqual(
    scnBack.allFrames.go.REFERENCES.map((r) => r.DISPLAY_STYLE.RIC_AXES_FRAME),
    EXPECTED_AXES_FRAMES.map(([, v]) => v),
    'all 12 scnEntityAxesFrame values preserved through JS -> C++ -> Go -> JS',
  );
  assert.equal(scnBack.allFrames.go.SCENE_SETTINGS.BODIES[0].AXES_FRAME, 'ICRF', 'globe SCNBodyDisplay.AXES_FRAME stays independent');
  // Unset reads UNSPECIFIED (0).
  const unsetStyle = S.SCN.getRootAsSCN(new fb.ByteBuffer(new Uint8Array(encode(T(S.SCNT, { REFERENCES: [ref('bare', K.SATELLITE, style({}))] }), 'SCN'))))
    .REFERENCES(0).DISPLAY_STYLE();
  assert.equal(unsetStyle.RIC_AXES_FRAME(), F.UNSPECIFIED, 'unset SCNDisplayStyle.RIC_AXES_FRAME reads UNSPECIFIED');
  // C++ and Go dropped-field controls for SCN.
  const scnCppDrop = wire([['allFrames', allFramesScene]], {
    code: 'SCN',
    populatedTables: scnTables,
    cppDrop: 'x.add_RIC_AXES_FRAME(s->RIC_AXES_FRAME());',
  });
  assert.equal(scnCppDrop.allFrames.cpp.REFERENCES[1].DISPLAY_STYLE.RIC_AXES_FRAME, F.UNSPECIFIED);
  assert.notDeepStrictEqual(scnCppDrop.allFrames.cpp, scnCppDrop.allFrames.first, 'C++ dropped SCNDisplayStyle.RIC_AXES_FRAME caught');
  const scnGoDrop = wire([['allFrames', allFramesScene]], {
    code: 'SCN',
    populatedTables: scnTables,
    goDrop: 'SCNDisplayStyleAddRIC_AXES_FRAME(b, s.RIC_AXES_FRAME())',
  });
  assert.equal(scnGoDrop.allFrames.go.REFERENCES[1].DISPLAY_STYLE.RIC_AXES_FRAME, F.UNSPECIFIED);
  assert.notDeepStrictEqual(scnGoDrop.allFrames.go, scnGoDrop.allFrames.first, 'Go dropped SCNDisplayStyle.RIC_AXES_FRAME caught');

  // 2. $WXF (#3221): values-less layer descriptor records + bare data record + populated WXF.
  const W = libOf.WXF;
  const gfsGrid = () => T(W.WXFGridT, { KIND: W.wxfGridKind.RegularLatLon, LAT0: 90, LON0: 0, DLAT: -0.25, DLON: 0.25, NLAT: 721, NLON: 1440, PERIODIC_LON: true });
  const stop = (POSITION, COLOR_RGBA) => T(W.WXFRampStopT, { POSITION, COLOR_RGBA });

  const tempDescriptor = T(W.WXFT, {
    FIELD_ID: 'noaa-ncep:gfs-0p25-temperature:descriptor',
    MODEL_CLASS: W.wxfModelClass.NumericalGlobalDeterministic,
    MODEL_ID: 'GFS',
    VARIABLE: W.wxfVariable.Temperature2m,
    VARIABLE_NAME: 'TMP',
    UNITS: 'K',
    LEVEL_KIND: W.wxfLevelKind.HeightAboveGround,
    LEVEL_VALUE: 2,
    GRID: gfsGrid(),
    DISPLAY_NAME: 'Temperature',
    DISPLAY_UNITS: '°C',
    DISPLAY_SCALE: 1,
    DISPLAY_OFFSET: -273.15,
    DISPLAY_MIN: -40,
    DISPLAY_MAX: 50,
    COLOR_RAMP_NAME: 'temperature',
    COLOR_RAMP_STOPS: [
      stop(0.0, 0x1E3A8AFF),
      stop(0.25, 0x38BDF8FF),
      stop(0.5, 0xFACC15FF),
      stop(0.75, 0xF97316FF),
      stop(1.0, 0xDC2626FF),
    ],
  });

  const windDescriptor = T(W.WXFT, {
    FIELD_ID: 'noaa-ncep:gfs-0p25-wind:descriptor',
    MODEL_CLASS: W.wxfModelClass.NumericalGlobalDeterministic,
    MODEL_ID: 'GFS',
    VARIABLE: W.wxfVariable.WindSpeed10m,
    VARIABLE_NAME: 'WIND10M',
    UNITS: 'm s-1',
    LEVEL_KIND: W.wxfLevelKind.HeightAboveGround,
    LEVEL_VALUE: 10,
    GRID: gfsGrid(),
    DISPLAY_NAME: 'Wind speed',
    DISPLAY_UNITS: 'm/s',
    DISPLAY_SCALE: 1,
    DISPLAY_OFFSET: 0,
    DISPLAY_MIN: 0,
    DISPLAY_MAX: 40,
    COLOR_RAMP_NAME: 'wind',
    COLOR_RAMP_STOPS: [
      stop(0.0, 0x0EA5E900),
      stop(0.5, 0x22C55EFF),
      stop(1.0, 0xA855F7FF),
    ],
    COMPONENT_VARIABLES: [W.wxfVariable.WindU10m, W.wxfVariable.WindV10m],
  });

  const pressureDescriptor = T(W.WXFT, {
    FIELD_ID: 'noaa-ncep:gfs-0p25-pressure:descriptor',
    MODEL_CLASS: W.wxfModelClass.NumericalGlobalDeterministic,
    MODEL_ID: 'GFS',
    VARIABLE: W.wxfVariable.MeanSeaLevelPressure,
    VARIABLE_NAME: 'PRMSL',
    UNITS: 'Pa',
    LEVEL_KIND: W.wxfLevelKind.MeanSeaLevel,
    GRID: gfsGrid(),
    DISPLAY_NAME: 'Air pressure',
    DISPLAY_UNITS: 'hPa',
    DISPLAY_SCALE: 0.01,
    DISPLAY_OFFSET: 0,
    DISPLAY_MIN: 950,
    DISPLAY_MAX: 1050,
    COLOR_RAMP_NAME: 'pressure',
    COLOR_RAMP_STOPS: [
      stop(0.0, 0x3B82F6FF),
      stop(0.5, 0xE2E8F0FF),
      stop(1.0, 0xEF4444FF),
    ],
  });

  const bareData = T(W.WXFT, {
    FIELD_ID: 'noaa-ncep:gfs-0p25-temperature:f001',
    VARIABLE: W.wxfVariable.Temperature2m,
    UNITS: 'K',
    GRID: T(W.WXFGridT, { LAT0: 0, LON0: 0, DLAT: 0.25, DLON: 0.25, NLAT: 2, NLON: 2 }),
    VALUES: Array.from(Float32Array.from([300.15, 300.65, 299.15, 298.15])),
  });
  const visitedWxf = new Set();
  const wxfPopulated = populate(modelOf.WXF, W, 'WXF', visitedWxf);
  assert.deepEqual([...visitedWxf].sort(), ['WXF', 'WXFGrid', 'WXFRampStop'], 'every WXF table populated');

  const wxfTables = ['WXF', 'WXFGrid', 'WXFRampStop'];
  const wxfBack = wire(
    [
      ['tempDesc', tempDescriptor],
      ['windDesc', windDescriptor],
      ['pressureDesc', pressureDescriptor],
      ['bareData', bareData],
      ['populated', wxfPopulated],
    ],
    { code: 'WXF', populatedTables: wxfTables },
  );

  // Verify display conversion equations and explicit 0 vs NaN semantics.
  const td = wxfBack.tempDesc.go;
  assert.ok(Math.abs((td.DISPLAY_OFFSET + td.DISPLAY_SCALE * 300.15) - 27.0) < 1e-9, 'K -> °C conversion exact');
  assert.equal(td.COLOR_RAMP_STOPS.length, 5);
  assert.equal(td.COLOR_RAMP_STOPS[0].COLOR_RGBA, 0x1E3A8AFF);
  assert.equal(td.COLOR_RAMP_STOPS[4].COLOR_RGBA, 0xDC2626FF);
  const wd = wxfBack.windDesc.go;
  assert.equal(wd.DISPLAY_MIN, 0, 'explicit DISPLAY_MIN=0 preserved distinct from NaN');
  assert.equal(wd.DISPLAY_MAX, 40);
  assert.deepEqual(wd.COMPONENT_VARIABLES, [W.wxfVariable.WindU10m, W.wxfVariable.WindV10m]);
  const pd = wxfBack.pressureDesc.go;
  assert.ok(Math.abs((pd.DISPLAY_OFFSET + pd.DISPLAY_SCALE * 101325) - 1013.25) < 1e-9, 'Pa -> hPa conversion exact');
  const bareRoot = W.WXF.getRootAsWXF(new fb.ByteBuffer(new Uint8Array(wxfBack.bareData.js)));
  assert.equal(bareRoot.DISPLAY_NAME(), null);
  assert.equal(bareRoot.DISPLAY_UNITS(), null);
  assert.equal(bareRoot.DISPLAY_SCALE(), 1);
  assert.equal(bareRoot.DISPLAY_OFFSET(), 0);
  assert.ok(Number.isNaN(bareRoot.DISPLAY_MIN()), 'unset DISPLAY_MIN reads NaN');
  assert.ok(Number.isNaN(bareRoot.DISPLAY_MAX()), 'unset DISPLAY_MAX reads NaN');
  assert.equal(bareRoot.colorRampStopsLength(), 0);
  assert.equal(bareRoot.componentVariablesLength(), 0);

  // C++ and Go dropped-field controls for WXF.
  const wxfCppDrop = wire([['windDesc', windDescriptor]], {
    code: 'WXF',
    populatedTables: wxfTables,
    cppDrop: 'if (s->COLOR_RAMP_STOPS()) x.add_COLOR_RAMP_STOPS(v_COLOR_RAMP_STOPS);',
  });
  assert.equal(wxfCppDrop.windDesc.cpp.COLOR_RAMP_STOPS.length, 0);
  assert.notDeepStrictEqual(wxfCppDrop.windDesc.cpp, wxfCppDrop.windDesc.first, 'C++ dropped WXF.COLOR_RAMP_STOPS caught');
  const wxfGoDrop = wire([['windDesc', windDescriptor]], {
    code: 'WXF',
    populatedTables: wxfTables,
    goDrop: 'WXFAddCOMPONENT_VARIABLES(b, v_COMPONENT_VARIABLES)',
  });
  assert.equal(wxfGoDrop.windDesc.go.COMPONENT_VARIABLES.length, 0);
  assert.notDeepStrictEqual(wxfGoDrop.windDesc.go, wxfGoDrop.windDesc.first, 'Go dropped WXF.COMPONENT_VARIABLES caught');

  // ---- c. flatc strict JSON <-> binary round trips.
  const flatc = await FlatcRunner.init();
  const buildSchemaInput = (code) => {
    const files = {};
    const visit = (c) => {
      if (files[`/schema/${c}/main.fbs`]) return;
      const text = fs.readFileSync(path.join(schemaRoot, c, 'main.fbs'), 'utf8');
      files[`/schema/${c}/main.fbs`] = text;
      for (const m of text.matchAll(/^include "\.\.\/(\w+)\/main\.fbs";$/gm)) visit(m[1]);
    };
    visit(code);
    return { entry: `/schema/${code}/main.fbs`, files };
  };
  let jsonKeysChecked = 0;
  for (const [code, buf] of [['SCN', scnBack.allFrames.js], ['WXF', wxfBack.windDesc.js], ['WXF', wxfBack.tempDesc.js]]) {
    const schemaInput = buildSchemaInput(code);
    const sized = new Uint8Array(4 + buf.length);
    new DataView(sized.buffer).setUint32(0, buf.length, true);
    sized.set(buf, 4);
    const jsonText = flatc.generateJSON(schemaInput, { path: `/${code}.bin`, data: sized }, { strictJson: true });
    const known = new Set([...modelOf[code].tables.values()].flatMap((t) => t.fields.map((f) => f.name)));
    const walk = (v) => {
      if (Array.isArray(v)) return v.forEach(walk);
      if (v && typeof v === 'object') {
        for (const [k, x] of Object.entries(v)) {
          assert.ok(known.has(k) && k === k.toUpperCase(), `${code} JSON key ${k} matches IDL`);
          jsonKeysChecked += 1;
          walk(x);
        }
      }
    };
    walk(JSON.parse(jsonText.replace(/:\s*nan\b/g, ': null')));
    const roundBin = flatc.generateBinary(schemaInput, jsonText).subarray(4);
    assert.deepStrictEqual(plain(decode(roundBin, code)), plain(decode(buf, code)), `${code} strict JSON -> binary round-trips`);
  }

  // ---- d. Cross-release compatibility against v1.364.0 bindings.
  const assertOldSubsetEqual = (oldVal, newVal, label) => {
    if (Array.isArray(oldVal)) {
      assert.equal(oldVal.length, newVal.length, `${label}.length`);
      oldVal.forEach((v, i) => assertOldSubsetEqual(v, newVal[i], `${label}[${i}]`));
      return;
    }
    if (oldVal && typeof oldVal === 'object') {
      for (const k of Object.keys(oldVal)) assertOldSubsetEqual(oldVal[k], newVal[k], `${label}.${k}`);
      return;
    }
    assert.deepStrictEqual(oldVal, newVal, label);
  };
  const fixturesByCode = { SCN: scnBack.allFrames.js, WXF: wxfBack.windDesc.js };
  for (const code of TOUCHED) {
    const OldMod = await import(pathToFileURL(path.join(prior, `lib/js/${code}/main.js`)));
    const buf = fixturesByCode[code];
    const oldRead = decode(buf, code, OldMod);
    const newRead = decode(buf, code);
    assertOldSubsetEqual(plain(oldRead), plain(newRead), `${PRIOR} bindings read new $${code} unchanged on prior fields`);

    // Old-written record decoded by new bindings gets safe defaults.
    const oldReEncoded = encode(oldRead, code, OldMod);
    const decodedByNew = decode(oldReEncoded, code);
    if (code === 'SCN') {
      for (const r of decodedByNew.REFERENCES) {
        assert.equal(r.DISPLAY_STYLE.RIC_AXES_FRAME, F.UNSPECIFIED, 'v1.364.0 SCN reads RIC_AXES_FRAME === UNSPECIFIED');
      }
      assert.equal(decodedByNew.SCENE_SETTINGS.BODIES[0].AXES_FRAME, 'ICRF');
    }
    if (code === 'WXF') {
      assert.equal(decodedByNew.DISPLAY_NAME, null);
      assert.equal(decodedByNew.DISPLAY_UNITS, null);
      assert.equal(decodedByNew.DISPLAY_SCALE, 1);
      assert.equal(decodedByNew.DISPLAY_OFFSET, 0);
      assert.ok(Number.isNaN(decodedByNew.DISPLAY_MIN));
      assert.ok(Number.isNaN(decodedByNew.DISPLAY_MAX));
      assert.equal(decodedByNew.COLOR_RAMP_NAME, null);
      assert.deepEqual(decodedByNew.COLOR_RAMP_STOPS, []);
      assert.deepEqual(decodedByNew.COMPONENT_VARIABLES, []);
    }
  }

  // ---- e. fbjson completeness.
  for (const code of TOUCHED) {
    const fbjson = JSON.parse(fs.readFileSync(path.join(root, `lib/fbjson/${code}/main.fb.schema.json`), 'utf8'));
    assert.equal(fbjson['x-flatbuffer-root-type'], code, `${code}: fbjson root type`);
    for (const [tname, sigs] of Object.entries(EXPECTED_APPENDED_FIELDS[code])) {
      for (const sig of sigs) {
        const fname = sig.split(':')[0];
        assert.ok(fbjson.definitions?.[tname]?.properties?.[fname], `fbjson ${code}.${tname}.${fname}`);
      }
    }
    for (const tname of EXPECTED_NEW_TYPES[code].tables) {
      for (const f of modelOf[code].tables.get(tname).fields) {
        assert.ok(fbjson.definitions?.[tname]?.properties?.[f.name], `fbjson ${code}.${tname}.${f.name}`);
      }
    }
    for (const ename of EXPECTED_NEW_TYPES[code].enums) {
      const enumVals = fbjson.definitions?.[ename]?.enum || [];
      for (const m of modelOf[code].enums.get(ename).members) {
        assert.ok(enumVals.includes(m.name), `fbjson ${code}.${ename} includes ${m.name}`);
      }
    }
  }

  console.log(
    `PASS: ${versions.join(', ')}; ${unchanged} other standards byte-identical to ${PRIOR}; `
    + 'all 12 scnEntityAxesFrame values (+ independent SCNBodyDisplay.AXES_FRAME) and $WXF layer descriptors '
    + '(temperature °C, multi-component wind speed with DISPLAY_MIN=0, pressure hPa, unset NaN/scale=1) byte-equal JS -> C++ -> Go -> JS; '
    + 'C++ & Go dropped-field controls caught for both $SCN and $WXF; '
    + `${jsonKeysChecked} strict JSON keys verified; cross-release compat with ${PRIOR} & fbjson verified.`,
  );
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
