#!/usr/bin/env node
// One E2E for the spacecraft hardware catalog records $SPC, $SUE and $CAR (DigitalArsenal/spacedatanetwork-stack#3008, for
// spacedatastandards.org#114 and stack #2992), the typed form of the three sheets the spacecraft-products module publishes
// (space-data-network-modules #390):
//   a. the IDL against the 1.357.0 release (cefa2e395ca): nothing existing changed, $REC only appended its three wide
//      ordinals (CAR 335, SPC 336, SUE 337), the new schemas follow the naming and unknown-is-not-zero rules, and every
//      column of the module's three sheets is exactly one IDL field;
//   b. the module's real rows (a sample that covers every column and every enum value, scripts/e2e/fixtures/spacecraft-
//      hardware/module-sample.json) become records, are byte-equal after JS -> C++ -> Go -> JS, and read back as the same
//      sheet cells; a fully populated record of each standard does the same; copies that drop a field are caught;
//   c. across releases: the 1.357.0 bindings read $BUS and $OPP records written by this release field for field, and a
//      $REC that carries the new wide records is read by the 1.357.0 bindings with the same records and bytes;
//   d. fbjson defines every field.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { closure, cppCopySource, goCopySource, kindOf, parseIdl, populate } from './lib/idl-wire.mjs';
import { civilRecord, civilRow, productRecord, productRow, supplierRecord, supplierRow } from './lib/spacecraft-hardware.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const RELEASE = '3bed9c8dc5'; // 1.357.0, the last release before the photos and the 3D model (stack #3276)
const WIDE = { CAR: 335, SPC: 336, SUE: 337 };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-spacecraft-hardware-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const plain = (o) => JSON.parse(JSON.stringify(o, (k, v) => (typeof v === 'number' && Number.isNaN(v) ? 'NaN' : typeof v === 'bigint' ? `${v}n` : v)));
const camel = (s) => s.toLowerCase().replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
const sameCell = (a, b) => a === b || (a !== '' && b !== '' && a.split('|').length === b.split('|').length
  && a.split('|').every((x, i) => x !== '' && Number.isFinite(Number(x)) && Number(x) === Number(b.split('|')[i])));

try {
  const sample = JSON.parse(fs.readFileSync(path.join(root, 'scripts/e2e/fixtures/spacecraft-hardware/module-sample.json'), 'utf8'));
  // 1.353.0 added MAKER_ORGANIZATION_ID, which the module's sheet does not have yet: the sample carries it empty, and on the first product set.
  sample.products.forEach((p, i) => { p.row.maker_organization_id = i === 0 ? 'maker-inc' : ''; });
  sample.suppliers.forEach((r, i) => { r.supplier_organization_id = i === 0 ? 'maker-inc' : ''; });
  const columns = {
    product: Object.keys(sample.products[0].row), supplier: Object.keys(sample.suppliers[0]), civil: Object.keys(sample.civil[0]),
  };

  // ---- a. The IDL.
  const before = path.join(tmp, 'before');
  fs.mkdirSync(before);
  run('sh', ['-c', `git -C "${root}" archive ${RELEASE} schema lib/js/BUS lib/js/OPP lib/js/REC lib/js/SPC | tar -x -C "${before}"`]);
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const release = fs.readdirSync(path.join(before, 'schema'));
  let unchanged = 0;
  for (const dir of release.filter((d) => ['CAR', 'SUE'].includes(d))) { // the standards this E2E reads across releases; later releases touch others
    assert.equal(fs.readFileSync(path.join(schemaRoot, dir, 'main.fbs'), 'utf8'), fs.readFileSync(path.join(before, 'schema', dir, 'main.fbs'), 'utf8'), `$${dir} is unchanged`);
    unchanged += 1;
  }
  const added = ['CAR', 'SPC', 'SUE'];
  // $BUS changed by appending only (1.387.0: RECOVERY_SYSTEM).
  const busFields = (dir) => parseIdl(dir, 'BUS').tables.get('BUS').fields;
  const busWas = busFields(path.join(before, 'schema'));
  assert.deepEqual(busFields(schemaRoot).slice(0, busWas.length), busWas, '$BUS: released fields unchanged, in place');
  // $OPP changed by appending only (1.390.0: OBSERVED_CONFIGS).
  const oppNow = parseIdl(schemaRoot, 'OPP'), oppWas = parseIdl(path.join(before, 'schema'), 'OPP');
  for (const [name, t] of oppWas.tables) assert.deepEqual(oppNow.tables.get(name)?.fields.slice(0, t.fields.length), t.fields, `${name}: released fields unchanged, in place`);
  for (const [name, e] of oppWas.enums) assert.deepEqual(oppNow.enums.get(name)?.members.slice(0, e.members.length), e.members, `${name}: released members unchanged, in place`);
  // $SPC changed by appending only: every released table keeps its fields in order; the new fields and tables come after.
  const spcNow = parseIdl(schemaRoot, 'SPC'), spcWas = parseIdl(path.join(before, 'schema'), 'SPC');
  for (const [name, t] of spcWas.tables) {
    const sig = (f) => [f.name, f.elem, f.def, f.vector];
    assert.deepEqual(spcNow.tables.get(name).fields.slice(0, t.fields.length).map(sig), t.fields.map(sig), `${name}: released fields unchanged, in place`);
  }
  assert.deepEqual(spcNow.tables.get('SPC').fields.slice(spcWas.tables.get('SPC').fields.length).map((f) => f.name), ['PHOTOS', 'MODEL_3D'], '$SPC appends exactly PHOTOS and MODEL_3D');
  assert.deepEqual([...spcNow.tables.keys()].filter((n) => !spcWas.tables.has(n)), ['SPCPhoto', 'SPCModel3D'], 'two new tables');
  for (const [name, e] of spcWas.enums) assert.deepEqual(spcNow.enums.get(name).members, e.members, `enum ${name} unchanged`);
  const ordinals = JSON.parse(fs.readFileSync(path.join(schemaRoot, 'REC/RECORDTYPE_ORDINALS.json'), 'utf8')).extended_ordinals;
  for (const [code, n] of Object.entries(WIDE)) assert.equal(ordinals[code], n, `the ordinal contract records ${code}`);

  const models = {};
  for (const code of added) {
    const text = fs.readFileSync(path.join(schemaRoot, code, 'main.fbs'), 'utf8');
    assert.match(text, new RegExp(`^root_type ${code};$`, 'm'), `${code}: root type`);
    assert.match(text, new RegExp(`^file_identifier "\\$${code}";$`, 'm'), `${code}: file identifier`);
    const model = models[code] = parseIdl(schemaRoot, code);
    const fieldCamel = new Set();
    for (const [name, t] of model.tables) {
      assert.ok(name.startsWith(code), `${name}: table names carry the standard's code`);
      const seen = new Set();
      for (const f of t.fields) {
        assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `${name}.${f.name}: UPPER_SNAKE_CASE`);
        assert.ok(!seen.has(f.name), `${name}.${f.name}: unique`);
        seen.add(f.name); fieldCamel.add(camel(f.name));
        // Unknown is not zero: a number defaults to NaN (a count to -1), never to 0.
        if (kindOf(model, f.elem) === 'scalar' && !f.vector && f.elem !== 'int32') assert.equal(f.def, 'nan', `${name}.${f.name} defaults to nan`);
        if (f.elem === 'int32') assert.equal(f.def, '-1', `${name}.${f.name} defaults to -1`);
      }
    }
    for (const e of model.enums.keys()) assert.ok(!fieldCamel.has(e) && !fieldCamel.has(e.toLowerCase()), `enum ${e} cannot shadow a field`);
    for (const e of model.enums.values()) for (const m of e.members) assert.ok(!/^(MIN|MAX)$/i.test(m.name), `${e.name}.${m.name} is not reserved`);
  }
  // Every column of the module's sheets is exactly one IDL field (productRecord throws otherwise), and no field is left without one.
  const spcFields = [...models.SPC.tables].filter(([n]) => !['SPCSource', 'SPCPhoto', 'SPCModel3D'].includes(n)).flatMap(([, t]) => t.fields.filter((f) => kindOf(models.SPC, f.elem) !== 'table').map((f) => f.name.toLowerCase()));
  assert.deepEqual([...spcFields].sort(), [...columns.product.filter((c) => c !== 'source_urls')].sort(), 'the $SPC fields are the product sheet columns, one each');
  assert.equal(new Set(spcFields).size, spcFields.length, 'no field is in two $SPC tables');
  assert.deepEqual(models.SUE.tables.get('SUE').fields.map((f) => f.name.toLowerCase()).sort(),
    [...columns.supplier.map((c) => (c === 'profile_ids' ? 'product_ids' : c)), 'locator'].sort(), 'the $SUE fields are the supplier sheet columns (profile_ids is PRODUCT_IDS) and the locator');
  assert.ok(models.SPC.tables.get('SPCSource').fields.some((f) => f.name === 'FIELDS'), 'a source names the fields it supports');

  // ---- b. The module's real rows, JS -> C++ -> Go -> JS.
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const lib = Object.fromEntries(await Promise.all(added.map(async (c) => [c, await import(pathToFileURL(path.join(root, `lib/js/${c}/main.js`)))])));
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdshardware\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
  const summary = [];
  let leg = 0;
  const encode = (code, o, L = lib[code]) => { const b = new fb.Builder(4096); L[code][`finish${code}Buffer`](b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
  const decode = (code, bytes, L = lib[code]) => L[code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(bytes))).unpack();
  /** Copy `messages` ([name, record]) of one standard through C++ and Go. A drop removes one line of a copy to prove the check bites. */
  const wire = (code, messages, { cppDrop = null, goDrop = null } = {}) => {
    const model = models[code];
    const tag = `${code}${leg++}`;
    const dir = path.join(tmp, tag); fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, l) => path.join(dir, `${name}.${l}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), encode(code, o));
    const copyTables = closure(model, code);
    let cppSource = cppCopySource({ model, root: code, include: `${code}/main_generated.h`, populated: copyTables });
    let goSource = goCopySource({ model, root: code, pkg: code, populated: copyTables });
    if (cppDrop) { assert.ok(cppSource.includes(cppDrop), `the C++ control applies: ${cppDrop}`); cppSource = cppSource.replace(cppDrop, ''); }
    if (goDrop) { assert.ok(goSource.includes(goDrop), `the Go control applies: ${goDrop}`); goSource = goSource.replace(goDrop, ''); }
    run('tar', ['-xzf', path.join(root, `dist/${code}/${code}.cpp.tar.gz`), '-C', path.join(dir, 'cpp')]);
    fs.writeFileSync(path.join(dir, 'copy.cpp'), cppSource);
    run(CXX, ['-std=c++17', '-O0', '-I', include, '-I', path.join(dir, 'cpp'), 'copy.cpp', '-o', 'copy'], dir);
    run(path.join(dir, 'copy'), messages.flatMap(([n]) => [file(n, 'js'), file(n, 'cpp')]), dir);
    const goDir = path.join(tmp, `go${tag}`);
    run('cp', ['-R', path.join(root, 'lib/go', code), goDir]); run('chmod', ['-R', 'u+w', goDir]);
    fs.writeFileSync(path.join(goDir, 'wire_e2e.go'), goSource);
    fs.mkdirSync(path.join(tmp, `run${tag}`));
    fs.writeFileSync(path.join(tmp, `run${tag}/main.go`), `package main\nimport (\n "os"\n p "sdshardware/go${tag}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
    run('go', ['run', '-mod=mod', `./run${tag}`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);
    const back = {};
    for (const [name, o] of messages) {
      const js = fs.readFileSync(file(name, 'js'));
      const first = decode(code, js);
      assert.deepStrictEqual(first, o, `${name}: JS changed a field`);
      back[name] = { js, first, cpp: decode(code, fs.readFileSync(file(name, 'cpp'))), go: decode(code, fs.readFileSync(file(name, 'go'))) };
      if (!cppDrop && !goDrop) {
        for (const l of ['cpp', 'go']) {
          assert.deepStrictEqual(back[name][l], first, `${name}: ${l} changed a field`);
          assert.equal(Buffer.compare(encode(code, back[name][l]), js), 0, `${name}: the ${l} leg re-encodes to the JS bytes`);
        }
      }
    }
    return back;
  };
  const populatedOf = (code) => {
    const visited = new Set();
    const o = populate(models[code], lib[code], code, visited);
    assert.deepEqual([...visited].sort(), closure(models[code], code).sort(), `${code}: every table and field populated`);
    return o;
  };

  // $SPC: the product rows and their extra sources.
  const spc = sample.products.map(({ row, sources }) => [row.id, productRecord({ model: models.SPC, M: lib.SPC, row, sources })]);
  const spcBack = wire('SPC', [...spc, ['populated', populatedOf('SPC')]]);
  const spcRows = (record) => productRow({ model: models.SPC, record, columns: columns.product });
  sample.products.forEach(({ row, sources }) => {
    for (const l of ['first', 'cpp', 'go']) {
      const got = spcRows(spcBack[row.id][l]);
      for (const c of columns.product) assert.ok(sameCell(got[c], row[c]), `${row.id} ${l}: ${c} is "${row[c]}", read back "${got[c]}"`);
      assert.deepEqual(spcBack[row.id][l].SOURCES.map((s) => [s.URL, s.RETRIEVED_AT, s.FIELDS]), sources.map((s) => [s.url, s.retrievedAt, s.fields]), `${row.id} ${l}: each source keeps its own URL, date and fields`);
    }
  });
  summary.push(`${sample.products.length} $SPC`);
  // Photos and our 3D model (stack #3276): a product with two photos (one with LICENSE empty) and a model, byte-equal across the legs.
  const photoBase = sample.products[0];
  const sha = (c) => c.repeat(64);
  const withMedia = productRecord({ model: models.SPC, M: lib.SPC, row: photoBase.row, sources: photoBase.sources });
  withMedia.PHOTOS = [
    Object.assign(new lib.SPC.SPCPhotoT(), { CID: 'bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi', MEDIA_TYPE: 'image/jpeg', WIDTH_PX: 1600, HEIGHT_PX: 1200,
      VIEW: lib.SPC.spcPhotoView.WHOLE, SOURCE_URL: 'https://maker.example/press/product.jpg', RETRIEVED_AT: '2026-12-20T10:00:00Z', SOURCE_SHA256: sha('a'),
      LICENSE: 'Press kit: editorial and reseller use permitted with credit.', ATTRIBUTION: 'Photo: Maker Inc.' }),
    Object.assign(new lib.SPC.SPCPhotoT(), { CID: 'bafybeihkoviema7g3gxyt6la7vd5ho32ictqbilu3wnlo3rk4qowvuetpi', MEDIA_TYPE: 'image/png', WIDTH_PX: 800, HEIGHT_PX: 600,
      VIEW: lib.SPC.spcPhotoView.DETAIL, SOURCE_URL: 'https://maker.example/product', RETRIEVED_AT: '2026-12-20T10:01:00Z', SOURCE_SHA256: sha('b'), LICENSE: '', ATTRIBUTION: '' }),
  ];
  withMedia.MODEL_3D = Object.assign(new lib.SPC.SPCModel3DT(), { CID: 'bafybeif2tqzjtgdt6hphm2cbfzxqv5vgvkdcg4m6wopr6g7c5mq5jhv4xe', FORMAT: lib.SPC.spcModelFormat.GLB,
    METHOD: lib.SPC.spcModelMethod.PARAMETRIC, METHOD_NOTES: 'orbpro part builder 1', PHOTO_CIDS: withMedia.PHOTOS.map((p) => p.CID), VERSION: 2, CREATED_AT: '2026-12-20T11:00:00Z' });
  const mediaBack = wire('SPC', [['media', withMedia]]);
  for (const l of ['first', 'cpp', 'go']) {
    const got = mediaBack.media[l];
    assert.equal(got.PHOTOS.length, 2, `${l}: two photos`);
    assert.deepStrictEqual(got.PHOTOS, withMedia.PHOTOS, `${l}: every photo field survives`);
    assert.equal(got.PHOTOS[1].LICENSE, '', `${l}: an empty LICENSE stays empty`);
    assert.notEqual(got.PHOTOS[0].LICENSE, '', `${l}: a stated LICENSE stays verbatim`);
    assert.deepStrictEqual(got.MODEL_3D, withMedia.MODEL_3D, `${l}: the model survives`);
    assert.deepStrictEqual(got.MODEL_3D.PHOTO_CIDS, got.PHOTOS.map((p) => p.CID), `${l}: the model names the photos it was made from`);
    assert.deepStrictEqual(spcRows(got), spcRows(spcBack[photoBase.row.id][l]), `${l}: the sheet columns are untouched by the media`);
  }
  assert.equal(Buffer.compare(mediaBack.media.js, encode('SPC', withMedia)), 0, 'media bytes are the JS bytes');
  const noMedia = decode('SPC', encode('SPC', Object.assign(new lib.SPC.SPCT(), { ID: 'plain' })));
  assert.equal(noMedia.PHOTOS.length, 0, 'no photos reads none');
  assert.equal(noMedia.MODEL_3D, null, 'no model reads absent');
  assert.equal(new lib.SPC.SPCPhotoT().WIDTH_PX, -1, 'unset pixel size reads -1');
  assert.equal(new lib.SPC.SPCModel3DT().VERSION, -1, 'unset model version reads -1');
  // A product record before this release (no PHOTOS, no MODEL_3D) reads in this release with both unset: the sample's bytes are the 1.356.0 layout plus two trailing slots.
  const mediaDroppedGo = wire('SPC', [['media', withMedia]], { goDrop: 'SPCPhotoAddSOURCE_SHA256(b, v_SOURCE_SHA256)' });
  assert.notDeepStrictEqual(mediaDroppedGo.media.go.PHOTOS, withMedia.PHOTOS, 'a Go copy without SOURCE_SHA256 is caught');
  const mediaDroppedCpp = wire('SPC', [['media', withMedia]], { cppDrop: 'x.add_PHOTO_CIDS(v_PHOTO_CIDS);' });
  assert.equal(mediaDroppedCpp.media.cpp.MODEL_3D.PHOTO_CIDS.length, 0, 'a C++ copy without PHOTO_CIDS loses the join');
  summary.push('1 $SPC with two photos and a model');
  // Per-fact sources: at least one real source names the fields it supports, and sources keep their publisher and hash.
  assert.ok(sample.products.some((p) => p.sources.some((s) => s.fields.length)), 'the sample has a source that names its fields');
  assert.ok(sample.products.some((p) => p.sources.some((s) => s.sha256)), 'the sample has a source with a hash');
  assert.ok(sample.products.some((p) => p.sources.some((s) => s.publisher !== p.row.maker)), 'the sample has a source with another publisher');
  // The sample covers every enum member the module writes and every column it ever fills.
  for (const [column, enumName] of [['kind', 'spcProductKind'], ['role', 'spcProductRole'], ['power_basis', 'spcPowerBasis'], ['voltage_kind', 'spcCircuitKind'],
    ['current_status', 'spcCurrentStatus'], ['dimension_basis', 'spcDimensionBasis']]) {
    const have = new Set(sample.products.map((p) => p.row[column]).filter(Boolean).map((v) => (v === 'unknown' ? 'UNSPECIFIED' : v.toUpperCase())));
    const members = models.SPC.enums.get(enumName).members.map((m) => m.name).filter((n) => n !== 'UNSPECIFIED');
    for (const m of members) assert.ok(have.has(m), `${enumName}.${m} is present in the real sample`);
  }

  // $SUE and $CAR.
  const sue = sample.suppliers.map((row, i) => [`sue${i}`, supplierRecord({ M: lib.SUE, row })]);
  const sueBack = wire('SUE', [...sue, ['populated', populatedOf('SUE')]]);
  sample.suppliers.forEach((row, i) => {
    for (const l of ['first', 'cpp', 'go']) assert.deepEqual(supplierRow({ record: sueBack[`sue${i}`][l] }), row, `supplier ${i} ${l}: the row reads back`);
  });
  const car = sample.civil.map((row) => [row.id, civilRecord({ model: models.CAR, M: lib.CAR, row })]);
  const carBack = wire('CAR', [...car, ['populated', populatedOf('CAR')]]);
  sample.civil.forEach((row) => {
    for (const l of ['first', 'cpp', 'go']) {
      const got = civilRow({ model: models.CAR, record: carBack[row.id][l], columns: columns.civil });
      for (const c of columns.civil) assert.ok(sameCell(got[c], row[c]), `${row.id} ${l}: ${c} is "${row[c]}", read back "${got[c]}"`);
    }
  });
  summary.push(`${sample.suppliers.length} $SUE`, `${sample.civil.length} $CAR`);
  // Unset reads as unknown: a record with nothing but its identity states no number.
  const bare = lib.SPC.SPC.getRootAsSPC(new fb.ByteBuffer(new Uint8Array(encode('SPC', Object.assign(new lib.SPC.SPCT(), { ID: 'bare' })))));
  assert.equal(bare.MASS(), null, 'an absent group says nothing');
  assert.ok(Number.isNaN(new lib.SPC.SPCMassT().MASS_KG) && new lib.SPC.SPCInterfaceT().CONTACTS === -1, 'unset reads NaN, and -1 for a count');
  const zero = decode('SPC', encode('SPC', Object.assign(new lib.SPC.SPCT(), { ID: 'zero', POWER: Object.assign(new lib.SPC.SPCPowerT(), { AVERAGE_W: 0 }) })));
  assert.equal(zero.POWER.AVERAGE_W, 0, 'an explicit zero is data');
  assert.ok(Number.isNaN(zero.POWER.PEAK_W), 'and its neighbour stays unknown');

  // Controls: a copy that drops one field reads it back unset, and the comparison catches it.
  const gsd = sample.products.find((p) => p.row.gsd_m).row.id;
  const rails = sample.products.find((p) => p.row.rail_current_a).row.id;
  const one = (code, id, list) => list.filter(([n]) => n === id);
  const cppDropped = wire('SPC', one('SPC', gsd, spc), { cppDrop: 'x.add_GSD_M(s->GSD_M());' });
  assert.ok(Number.isNaN(cppDropped[gsd].cpp.SENSING.GSD_M), 'a C++ copy without GSD_M reads NaN');
  assert.notDeepStrictEqual(cppDropped[gsd].cpp, cppDropped[gsd].first, 'and the comparison catches it');
  assert.notEqual(spcRows(cppDropped[gsd].cpp).gsd_m, sample.products.find((p) => p.row.id === gsd).row.gsd_m, 'and the sheet cell differs');
  const goDropped = wire('SPC', one('SPC', rails, spc), { goDrop: 'SPCInterfaceAddRAIL_CURRENT_A(b, v_RAIL_CURRENT_A)' });
  assert.equal(goDropped[rails].go.INTERFACE.RAIL_CURRENT_A.length, 0, 'a Go copy without RAIL_CURRENT_A reads none');
  assert.notDeepStrictEqual(goDropped[rails].go, goDropped[rails].first, 'and the comparison catches it');
  const withIds = sue.filter(([, r]) => r.PRODUCT_IDS.length).slice(0, 1);
  const sueDropped = wire('SUE', withIds, { cppDrop: 'if (s->PRODUCT_IDS()) x.add_PRODUCT_IDS(v_PRODUCT_IDS);' });
  assert.equal(sueDropped[withIds[0][0]].cpp.PRODUCT_IDS.length, 0, 'a C++ copy without PRODUCT_IDS loses the join');
  assert.notDeepStrictEqual(sueDropped[withIds[0][0]].cpp, sueDropped[withIds[0][0]].first, 'and the comparison catches it');
  const four = car.find(([, r]) => r.EVIDENCE.length > 1);
  const carDropped = wire('CAR', [four], { goDrop: 'CARAddEVIDENCE(b, v_EVIDENCE)' });
  assert.equal(carDropped[four[0]].go.EVIDENCE.length, 0, 'a Go copy without EVIDENCE loses every source');
  assert.notDeepStrictEqual(carDropped[four[0]].go, carDropped[four[0]].first, 'and the comparison catches it');

  // ---- c. Across releases, with the 1.357.0 bindings.
  const Old = {};
  for (const c of ['BUS', 'OPP', 'REC']) Old[c] = await import(pathToFileURL(path.join(before, `lib/js/${c}/main.js`)));
  const New = {};
  for (const c of ['BUS', 'OPP', 'REC']) New[c] = await import(pathToFileURL(path.join(root, `lib/js/${c}/main.js`)));
  assert.equal(fs.existsSync(path.join(before, 'lib/js/SPC')), true, 'the 1.357.0 bindings carry $SPC');
  const buses = sample.products.filter((p) => p.row.kind === 'bus').map((p) => p.row);
  assert.ok(buses.length > 0, 'the sample has buses');
  const wrote = (L, code, o) => { const b = new fb.Builder(1024); L[code][code][`finish${code}Buffer`](b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
  const read = (L, code, bytes) => L[code][code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(bytes))).unpack();
  const busOf = (r) => Object.assign(new New.BUS.BUST(), { ID: r.id, NAME: r.model, MANUFACTURER: r.maker, ...(r.dry_kg ? { DRY_MASS: Number(r.dry_kg) } : {}),
    ...(r.capacity_kg ? { PAYLOAD_MASS: Number(r.capacity_kg) } : {}), ...(r.generation_w ? { POWER_GENERATION: Number(r.generation_w) } : {}),
    ...(r.average_w ? { PAYLOAD_POWER: Number(r.average_w) } : {}), ...(r.battery_wh ? { BATTERY_CAPACITY: Number(r.battery_wh) } : {}), NOTES: `${r.role}. ${r.conditions} ${r.url}` });
  // A record as 1.357.0 knows it: nothing here states a field that a later release appends.
  const UNSET = [null, 'NaN', 0, false];
  const released = (record, old) => Object.fromEntries(Object.entries(record).filter(([k, v]) => {
    if (!(k in old)) assert.ok(UNSET.includes(v) || (Array.isArray(v) && v.length === 0), `${k} is not stated`);
    return k in old;
  }));
  for (const r of buses) {
    const bytes = wrote(New, 'BUS', busOf(r));
    const oldBus = plain(read(Old, 'BUS', bytes));
    assert.deepStrictEqual(oldBus, released(plain(read(New, 'BUS', bytes)), oldBus), `${r.id}: 1.357.0 reads the $BUS record`);
    const q = Object.assign(new New.OPP.OPPQuantityT(), { VALUE: r.mass_kg ? Number(r.mass_kg) : 1, UNITS: 'kg',
      PROVENANCE: Object.assign(new New.OPP.OPPProvenanceT(), { SOURCE: r.maker, SOURCE_URL: r.url, RETRIEVED_AT: r.retrieved_utc }) });
    const opp = Object.assign(new New.OPP.OPPT(), { ID: r.id, ENTITY_ID: r.id, BUS_ID: r.id, OBJECT_NAME: r.model, MANUFACTURER: r.maker,
      MASS: Object.assign(new New.OPP.OPPMassT(), { CURRENT: q }) });
    const oppBytes = wrote(New, 'OPP', opp);
    const oldOpp = plain(read(Old, 'OPP', oppBytes));
    assert.deepStrictEqual(oldOpp, released(plain(read(New, 'OPP', oppBytes)), oldOpp), `${r.id}: 1.357.0 reads the $OPP record`);
  }
  // A $REC with the new wide records beside a released one: the 1.357.0 bindings read the records and the wide bytes unchanged.
  const wideRecord = (L, code, bytes) => Object.assign(new L.REC.RecordT(), { value_type: L.REC.RecordType.NONE, standard: code,
    EXTENDED_TYPE: L.REC.RecordTypeExtended[code], EXTENDED_VALUE: [...bytes] });
  const bus0 = busOf(buses[0]);
  const rec = Object.assign(new New.REC.RECT(), { version: 'spacecraft-hardware-e2e', RECORDS: [
    Object.assign(new New.REC.RecordT(), { value_type: New.REC.RecordType.BUS, value: bus0, standard: 'BUS' }),
    { code: 'SPC', bytes: spcBack[spc[0][0]].js }, { code: 'SUE', bytes: sueBack.sue0.js }, { code: 'CAR', bytes: carBack[car[0][0]].js },
  ].map((x) => (x.code ? wideRecord(New, x.code, x.bytes) : x)) });
  const recBytes = wrote(New, 'REC', rec);
  assert.ok(New.REC.REC.bufferHasIdentifier(new fb.ByteBuffer(new Uint8Array(recBytes))), '$REC identifier present');
  const viaOld = read(Old, 'REC', recBytes);
  assert.deepStrictEqual(plain(viaOld.RECORDS.map((r) => [r.standard, r.value_type, r.EXTENDED_TYPE])), [['BUS', Old.REC.RecordType.BUS, 0],
    ['SPC', 0, 336], ['SUE', 0, 337], ['CAR', 0, 335]], '1.357.0 reads each record\'s standard and ordinal');
  const oldBus = plain(viaOld.RECORDS[0].value);
  assert.deepStrictEqual(oldBus, released(plain(read(New, 'REC', recBytes).RECORDS[0].value), oldBus), '1.357.0 reads the $BUS record inside the $REC');
  for (const [i, bytes] of [[1, spcBack[spc[0][0]].js], [2, sueBack.sue0.js], [3, carBack[car[0][0]].js]]) {
    assert.equal(Buffer.compare(Buffer.from(viaOld.RECORDS[i].EXTENDED_VALUE), bytes), 0, `1.357.0 carries the ${viaOld.RECORDS[i].standard} bytes unchanged`);
  }
  assert.deepStrictEqual(plain(decode('SPC', Buffer.from(viaOld.RECORDS[1].EXTENDED_VALUE))), plain(spcBack[spc[0][0]].first), 'and this release reads them back as the same $SPC');
  // A $REC the 1.357.0 bindings wrote (a $BUS only) reads in this release as the same record.
  const oldRec = Object.assign(new Old.REC.RECT(), { version: 'written-by-1.357.0', RECORDS: [Object.assign(new Old.REC.RecordT(), { value_type: Old.REC.RecordType.BUS,
    value: Object.assign(new Old.BUS.BUST(), bus0), standard: 'BUS' })] });
  const oldBytes = wrote(Old, 'REC', oldRec);
  const here = plain(read(New, 'REC', oldBytes));
  const there = plain(read(Old, 'REC', oldBytes));
  here.RECORDS[0].value = released(here.RECORDS[0].value, there.RECORDS[0].value);
  assert.deepStrictEqual(here, there, 'a $REC written by 1.357.0 reads the same in this release');

  // Photos and the model across the release: 1.357.0's $SPC bindings read a record that carries them with every released field unchanged,
  // and this release reads a 1.357.0 record (no PHOTOS, no MODEL_3D) as the same product with both unset.
  Old.SPC = await import(pathToFileURL(path.join(before, 'lib/js/SPC/main.js')));
  const newBytes = Buffer.from(mediaBack.media.js);
  const viaOldSpc = plain(read(Old, 'SPC', newBytes));
  const viaNewSpc = plain(read({ SPC: { SPC: lib.SPC.SPC } }, 'SPC', newBytes));
  for (const k of Object.keys(viaOldSpc)) assert.deepStrictEqual(viaOldSpc[k], viaNewSpc[k], `1.357.0 reads $SPC.${k} of a record with photos unchanged`);
  const oldSpcBytes = wrote(Old, 'SPC', Object.assign(new Old.SPC.SPCT(), { ID: 'was', MAKER: 'Maker' }));
  const newFromOld = plain(read({ SPC: { SPC: lib.SPC.SPC } }, 'SPC', oldSpcBytes));
  assert.deepStrictEqual([newFromOld.ID, newFromOld.MAKER, newFromOld.PHOTOS, newFromOld.MODEL_3D], ['was', 'Maker', [], null], 'a 1.357.0 $SPC reads here with no photos and no model');

  // ---- d. fbjson.
  for (const code of added) {
    const definitions = JSON.parse(fs.readFileSync(path.join(root, `lib/fbjson/${code}/main.fb.schema.json`), 'utf8')).definitions;
    for (const [name, t] of models[code].tables) for (const f of t.fields) assert.ok(definitions[name]?.properties?.[f.name], `fbjson ${name} defines ${f.name}`);
  }

  const versions = added.map((c) => `$${c} ${fs.readFileSync(path.join(schemaRoot, c, 'main.fbs'), 'utf8').match(/^\/\/ Version: (\S+)$/m)[1]}`).join(', ');
  console.log(`PASS: ${versions} added (wide ordinals CAR 335, SPC 336, SUE 337), ${unchanged} released standards byte-identical, no new ordinal; $SPC appended PHOTOS and MODEL_3D only; `
    + `the module's real rows (${summary.join(', ')}, covering every column and enum value) are byte-equal JS -> C++ -> Go -> JS and read back as the same sheet cells; `
    + 'unset reads NaN, zero is data; dropped GSD_M (C++), RAIL_CURRENT_A (Go), PRODUCT_IDS (C++) and EVIDENCE (Go) caught; '
    + '1.357.0 bindings read $BUS, $OPP and a $REC carrying the wide records; fbjson defines every field');
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
