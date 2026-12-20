#!/usr/bin/env node
// One E2E for organization records (spacedatastandards.org #120-#123, for DigitalArsenal/spacedatanetwork-stack#3227 and #1959):
// $EPM Organization with ORGANIZATION_ID, website, identifiers, roles, parent, status, logo provenance and contact points
// (EPM 1.0.13), $SIT party links and office / factory / test site types (SIT 1.2.1), and the maker references on $SPC,
// $BUS, $OPP, $SUE and $CAR. It proves:
//   a. against the v1.352.0 release: every other standard is byte-identical; in the seven touched ones every released
//      table, field, type, default and enum member is unchanged and in place, and exactly the issues' fields and members
//      are appended, last; the version headers moved by one patch (generateVersion.py); naming rules hold;
//   b. an organization $EPM (logo, two contact points, a parent), three $SIT (a keyed OWNER / OPERATOR party, new site
//      types) and one record of each product standard with its maker reference, plus a fully populated record of each
//      standard, are byte-equal after JS -> C++ -> Go -> JS; a C++ copy without SITParty.ORGANIZATION_ID and a Go copy
//      without EPM.CONTACT_POINTS are caught; the organization's facilities are found by site -> organization query and
//      every product's maker reference resolves to the organization;
//   c. the signed preimage (schema/EPM/CANONICAL_SERIALIZATION.md rule 8, section 7) with the two fixed vectors: the
//      1.0.12 record (shipped wallet preimage) still verifies under 1.0.13, also after the C++ and Go copies; the 1.0.13
//      organization verifies; changing any new field breaks the signature (each is inside the preimage); the 1.0.12
//      projection (hd-wallet-wasm 2.1.2) of the organization differs, and the 1.0.12 bindings have no name for
//      Organization or the new site types: readers take 1.0.13 before any producer writes them;
//   d. the v1.352.0 bindings read every record written here with their own fields unchanged, and this release reads
//      records they wrote with the new fields absent;
//   e. fbjson defines every new field.
// Values are synthetic (example.com, 555 numbers, placeholder register ids).
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { allArms, closure, cppCopySource, goCopySource, parseIdl, populate } from './lib/idl-wire.mjs';
import { jcs, preimage, projectContact, projectIdentifier } from './lib/epm-preimage.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const schemaRoot = path.join(root, 'schema');
const RELEASE = '1cc3e2ab4'; // v1.352.0, the last release before these fields
const TOUCHED = ['EPM', 'SIT', 'SPC', 'BUS', 'OPP', 'SUE', 'CAR'];
const ORG_FIELDS = ['ORGANIZATION_ID', 'WEBSITE', 'EXTERNAL_IDENTIFIERS', 'ORGANIZATION_ROLES', 'PARENT_ORGANIZATION_ID', 'ORGANIZATION_STATUS', 'LOGO_PROVENANCE', 'CONTACT_POINTS'];
const NEW_SITE_TYPES = ['HEADQUARTERS', 'OFFICE', 'MANUFACTURING_FACILITY', 'INTEGRATION_FACILITY', 'TEST_FACILITY', 'ENGINE_TEST_STAND', 'STATIC_FIRE_PLATFORM', 'ENVIRONMENTAL_TEST_FACILITY'];
const APPENDED = { // table -> fields appended, in order
  EPM: { EPM: ORG_FIELDS }, SIT: { SITParty: ['ORGANIZATION_ID'] }, SPC: { SPC: ['MAKER_ORGANIZATION_ID'] }, BUS: { BUS: ['MANUFACTURER_ORGANIZATION_ID'] },
  OPP: { OPP: ['MANUFACTURER_ORGANIZATION_ID'] }, SUE: { SUE: ['SUPPLIER_ORGANIZATION_ID'] }, CAR: { CAR: ['PROVIDER_ORGANIZATION_ID'] },
};
const NEW_TYPES = { EPM: { tables: ['EPMContactPoint', 'EPMExternalIdentifier', 'EPMLogoProvenance'], enums: ['epmContactKind', 'epmOrganizationRole', 'epmOrganizationStatus'] } };
const APPENDED_MEMBERS = { EPM: { EntityType: ['Organization'] }, SIT: { SiteType: NEW_SITE_TYPES } };
const MAKER_FIELD = { SPC: 'MAKER_ORGANIZATION_ID', BUS: 'MANUFACTURER_ORGANIZATION_ID', OPP: 'MANUFACTURER_ORGANIZATION_ID', SUE: 'SUPPLIER_ORGANIZATION_ID', CAR: 'PROVIDER_ORGANIZATION_ID' };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sds-epm-organization-e2e-'));
const run = (cmd, args, cwd = tmp) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 * 1024 * 1024 });
const CXX = process.env.CXX || 'c++';
const plain = (o) => JSON.parse(JSON.stringify(o, (k, v) => (typeof v === 'number' && Number.isNaN(v) ? 'NaN' : typeof v === 'bigint' ? `${v}n` : v)));
const camel = (s) => s.toLowerCase().replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
const version = (text) => text.match(/^\/\/ Version: (\S+)$/m)[1];
/** A plain copy without the keys a later schema appended (what an older reader sees). */
const without = (o, keys) => JSON.parse(JSON.stringify(plain(o)), (k, v) => (keys.includes(k) ? undefined : v));

try {
  // ---- a. The IDL against v1.352.0.
  const before = path.join(tmp, 'before');
  fs.mkdirSync(before);
  run('sh', ['-c', `git -C "${root}" archive ${RELEASE} schema ${TOUCHED.map((c) => `lib/js/${c}`).join(' ')} | tar -x -C "${before}"`]);
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(tmp, 'node_modules'));
  const release = fs.readdirSync(path.join(before, 'schema')).filter((d) => fs.existsSync(path.join(before, 'schema', d, 'main.fbs')));
  assert.deepEqual(fs.readdirSync(schemaRoot).filter((d) => fs.existsSync(path.join(schemaRoot, d, 'main.fbs'))).sort(), [...release].sort(), 'no standard added or removed');
  let unchanged = 0;
  for (const dir of release.filter((d) => !TOUCHED.includes(d))) {
    assert.equal(fs.readFileSync(path.join(schemaRoot, dir, 'main.fbs'), 'utf8'), fs.readFileSync(path.join(before, 'schema', dir, 'main.fbs'), 'utf8'), `$${dir} is unchanged`);
    unchanged += 1;
  }
  const models = {};
  const versions = [];
  for (const code of TOUCHED) {
    const was = parseIdl(path.join(before, 'schema'), code);
    const now = models[code] = parseIdl(schemaRoot, code);
    const textNow = fs.readFileSync(path.join(schemaRoot, code, 'main.fbs'), 'utf8');
    const textWas = fs.readFileSync(path.join(before, 'schema', code, 'main.fbs'), 'utf8');
    assert.equal((textNow.match(/\(deprecated\)/g) || []).length, (textWas.match(/\(deprecated\)/g) || []).length, `${code}: deprecated slots unchanged`);
    for (const [name, t] of was.tables) {
      const n = now.tables.get(name);
      assert.ok(n, `${code}: table ${name} kept`);
      assert.deepEqual(n.fields.slice(0, t.fields.length), t.fields, `${code}: ${name} keeps every released field, type and default in place`);
      assert.deepEqual(n.fields.slice(t.fields.length).map((f) => f.name), APPENDED[code][name] || [], `${code}: ${name} appends exactly the issue's fields`);
    }
    for (const [name, e] of was.enums) {
      const n = now.enums.get(name);
      assert.equal(n.base, e.base, `${code}: ${name} keeps its base type`);
      assert.deepEqual(n.members.slice(0, e.members.length), e.members, `${code}: ${name} keeps every ordinal`);
      assert.deepEqual(n.members.slice(e.members.length).map((m) => m.name), APPENDED_MEMBERS[code]?.[name] || [], `${code}: ${name} appends exactly the issue's members`);
    }
    assert.deepEqual([...now.tables.keys()].filter((t) => !was.tables.has(t)).sort(), NEW_TYPES[code]?.tables || [], `${code}: new tables`);
    assert.deepEqual([...now.enums.keys()].filter((t) => !was.enums.has(t)).sort(), NEW_TYPES[code]?.enums || [], `${code}: new enums`);
    for (const t of now.tables.values()) for (const f of t.fields.slice(was.tables.get(t.name)?.fields.length ?? 0)) assert.match(f.name, /^[A-Z][A-Z0-9_]*$/, `${t.name}.${f.name}: UPPER_SNAKE_CASE`);
    const fieldCamel = new Set([...now.tables.values()].flatMap((t) => t.fields.map((f) => camel(f.name).toLowerCase())));
    for (const e of now.enums.values()) {
      // Released enums keep their names (EPM KeyType predates the rule); a new enum shadows no field in any case form.
      if (!was.enums.has(e.name)) assert.ok(!fieldCamel.has(e.name.toLowerCase()), `enum ${e.name} cannot shadow a field`);
      for (const m of e.members) assert.ok(!/^(MIN|MAX)$/i.test(m.name), `${e.name}.${m.name} is not reserved`);
    }
    const [a, b] = [version(textWas), version(textNow)].map((v) => v.split('.').map(Number));
    assert.deepEqual(b, [a[0], a[1], a[2] + 1], `${code}: generateVersion.py moved ${version(textWas)} by one patch`);
    versions.push(`$${code} ${version(textWas)} -> ${version(textNow)}`);
  }

  // ---- b. JS -> C++ -> Go -> JS.
  const fb = await import(pathToFileURL(path.join(root, 'node_modules/flatbuffers/js/flatbuffers.js')));
  const lib = Object.fromEntries(await Promise.all(TOUCHED.map(async (c) => [c, await import(pathToFileURL(path.join(root, `lib/js/${c}/main.js`)))])));
  const Old = Object.fromEntries(await Promise.all(TOUCHED.map(async (c) => [c, await import(pathToFileURL(path.join(before, `lib/js/${c}/main.js`)))])));
  const runtime = JSON.parse(run('go', ['mod', 'download', '-json', 'github.com/google/flatbuffers@v25.12.19+incompatible']));
  const include = process.env.FLATBUFFERS_INCLUDE_DIR || path.join(runtime.Dir, 'include');
  assert.ok(fs.existsSync(path.join(include, 'flatbuffers/flatbuffers.h')), 'provide pinned C++ runtime headers via FLATBUFFERS_INCLUDE_DIR');
  fs.writeFileSync(path.join(tmp, 'go.mod'), 'module sdsorg\n\ngo 1.21\n\nrequire github.com/google/flatbuffers v25.12.19+incompatible\n');
  let leg = 0;
  const encode = (code, o, L = lib[code]) => { const b = new fb.Builder(4096); L[code][`finish${code}Buffer`](b, o.pack(b)); return Buffer.from(b.asUint8Array()); };
  const decode = (code, bytes, L = lib[code]) => L[code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(bytes))).unpack();
  /** Copy `messages` ([name, record or bytes]) of one standard through C++ and Go. A drop removes one line of a copy. */
  const wire = (code, messages, { cppDrop = null, goDrop = null } = {}) => {
    const model = models[code];
    const tag = `${code}${leg++}`;
    const dir = path.join(tmp, tag); fs.mkdirSync(path.join(dir, 'cpp'), { recursive: true });
    const file = (name, l) => path.join(dir, `${name}.${l}.fb`);
    for (const [name, o] of messages) fs.writeFileSync(file(name, 'js'), Buffer.isBuffer(o) ? o : encode(code, o));
    const copyTables = [...new Set([code, ...closure(model, code, { arms: allArms })])];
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
    fs.writeFileSync(path.join(tmp, `run${tag}/main.go`), `package main\nimport (\n "os"\n p "sdsorg/go${tag}"\n)\nfunc main() { p.WireE2E(os.Args[1:]) }\n`);
    run('go', ['run', '-mod=mod', `./run${tag}`, ...messages.flatMap(([n]) => [file(n, 'cpp'), file(n, 'go')])]);
    const back = {};
    for (const [name] of messages) {
      const js = fs.readFileSync(file(name, 'js'));
      const first = decode(code, js);
      back[name] = { js, first, cppBytes: fs.readFileSync(file(name, 'cpp')), goBytes: fs.readFileSync(file(name, 'go')) };
      back[name].cpp = decode(code, back[name].cppBytes); back[name].go = decode(code, back[name].goBytes);
      if (!cppDrop && !goDrop) {
        for (const l of ['cpp', 'go']) {
          assert.deepStrictEqual(back[name][l], first, `${code} ${name}: ${l} changed a field`);
          // Against the bytes these bindings write for the record (a record another release wrote is laid out by that release).
          assert.equal(Buffer.compare(encode(code, back[name][l]), encode(code, first)), 0, `${code} ${name}: the ${l} leg re-encodes to the JS bytes`);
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
  const T = (C, v) => Object.assign(new C(), v);

  // The organization: the signed 1.0.13 vector (logo, logo provenance, two contact points, a parent).
  const vectorDir = path.join(root, 'scripts/e2e/fixtures/epm-organization');
  const v12 = JSON.parse(fs.readFileSync(path.join(vectorDir, 'epm-1.0.12-signed.json'), 'utf8'));
  const v13 = JSON.parse(fs.readFileSync(path.join(vectorDir, 'epm-1.0.13-organization-signed.json'), 'utf8'));
  const orgBytes = Buffer.from(v13.record_base64, 'base64');
  const legacyBytes = Buffer.from(v12.record_base64, 'base64');
  const E = lib.EPM;
  const org = decode('EPM', orgBytes);
  assert.equal(org.ENTITY_TYPE, E.EntityType.Organization, 'the vector is an Organization');
  assert.match(org.ORGANIZATION_ID, /^[a-z0-9-]+$/, 'ORGANIZATION_ID: lowercase letters, digits and hyphens');
  assert.match(org.PHOTO, /^data:image\/png;base64,/, 'the organization carries its logo');
  assert.equal(org.CONTACT_POINTS.length, 2, 'two contact points');
  assert.ok(org.CONTACT_POINTS.some((c) => c.ADDRESS), 'one with its own address');
  assert.ok(org.PARENT_ORGANIZATION_ID && org.LOGO_PROVENANCE?.SOURCE_SHA256, 'a parent and the logo provenance');
  assert.equal(crypto.createHash('sha256').update(Buffer.from(org.PHOTO.split(',')[1], 'base64')).digest('hex'), org.LOGO_PROVENANCE.SOURCE_SHA256,
    'SOURCE_SHA256 is the logo source bytes (here PHOTO was not resized)');
  const epmBack = wire('EPM', [['organization', orgBytes], ['legacy', legacyBytes], ['populated', populatedOf('EPM')]]);
  const epmDropped = wire('EPM', [['organization', orgBytes]], { goDrop: 'EPMAddCONTACT_POINTS(b, v_CONTACT_POINTS)' });
  assert.equal(epmDropped.organization.go.CONTACT_POINTS.length, 0, 'a Go copy without CONTACT_POINTS loses them');
  assert.notDeepStrictEqual(epmDropped.organization.go, epmDropped.organization.first, 'and the comparison catches it');

  // Sites: headquarters and factory of the organization, and a test stand of another one.
  const S = lib.SIT;
  const party = (role, name, id) => T(S.SITPartyT, { ROLE: role, NAME: name, ...(id ? { ORGANIZATION_ID: id } : {}) });
  const site = (id, name, type, parties) => T(S.SITT, { ID: id, NAME: name, SITE_TYPE: type, LATITUDE: 39.5, LONGITUDE: -104.9, PARTIES: parties });
  const sites = [
    ['hq', site('example-orbital-systems-hq', 'Example Orbital Systems headquarters', S.SiteType.HEADQUARTERS, [party(S.sitPartyRole.OWNER, 'Example Orbital Systems, Inc.', org.ORGANIZATION_ID)])],
    ['factory', site('example-orbital-systems-plant-1', 'Example Orbital Systems Plant 1', S.SiteType.MANUFACTURING_FACILITY,
      [party(S.sitPartyRole.OPERATOR, 'Example Orbital', org.ORGANIZATION_ID), party(S.sitPartyRole.REGULATOR, 'Example Regulator')])],
    ['stand', site('example-propulsion-stand-a', 'Example Propulsion test stand A', S.SiteType.ENGINE_TEST_STAND, [party(S.sitPartyRole.OPERATOR, 'Example Propulsion', 'example-propulsion')])],
  ];
  const sitBack = wire('SIT', [...sites, ['populated', populatedOf('SIT')]]);
  const sitDropped = wire('SIT', [sites[0]], { cppDrop: 'if (s->ORGANIZATION_ID()) x.add_ORGANIZATION_ID(v_ORGANIZATION_ID);' });
  assert.equal(sitDropped.hq.cpp.PARTIES[0].ORGANIZATION_ID, null, 'a C++ copy without SITParty.ORGANIZATION_ID loses the link');
  assert.notDeepStrictEqual(sitDropped.hq.cpp, sitDropped.hq.first, 'and the comparison catches it');
  const facilities = (records, id) => records.filter((r) => r.PARTIES.some((p) => p.ORGANIZATION_ID === id && [S.sitPartyRole.OPERATOR, S.sitPartyRole.OWNER].includes(p.ROLE))).map((r) => r.ID);
  for (const l of ['first', 'cpp', 'go']) {
    assert.deepEqual(facilities(sites.map(([n]) => sitBack[n][l]), org.ORGANIZATION_ID), ['example-orbital-systems-hq', 'example-orbital-systems-plant-1'],
      `${l}: the organization's facilities are the sites whose parties name its ORGANIZATION_ID`);
    assert.deepEqual(sites.map(([n]) => S.SiteType[sitBack[n][l].SITE_TYPE]), ['HEADQUARTERS', 'MANUFACTURING_FACILITY', 'ENGINE_TEST_STAND'], `${l}: the new site types read back`);
  }

  // Products, each naming its maker as free text and by reference.
  const products = {
    SPC: T(lib.SPC.SPCT, { ID: 'example-bus-100', MAKER: 'Example Orbital', MODEL: 'EB-100', MAKER_ORGANIZATION_ID: org.ORGANIZATION_ID }),
    BUS: T(lib.BUS.BUST, { ID: 'example-bus-100', NAME: 'EB-100', MANUFACTURER: 'Example Orbital Systems', MANUFACTURER_ORGANIZATION_ID: org.ORGANIZATION_ID }),
    OPP: T(lib.OPP.OPPT, { ID: 'example-sat-1', BUS_ID: 'example-bus-100', MANUFACTURER: 'Example Orbital Systems, Inc.', MANUFACTURER_ORGANIZATION_ID: org.ORGANIZATION_ID,
      MANUFACTURER_PROVENANCE: T(lib.OPP.OPPProvenanceT, { SOURCE: 'Example Orbital Systems', SOURCE_URL: 'https://www.example.com/eb-100', RETRIEVED_AT: '2026-12-20T00:00:00.000Z' }) }),
    SUE: T(lib.SUE.SUET, { SUPPLIER: 'EOS', OFFERING: 'Small satellite buses', URL: 'https://www.example.com/products', RETRIEVED_UTC: '2026-12-20T00:00:00Z',
      PRODUCT_IDS: ['example-bus-100'], SUPPLIER_ORGANIZATION_ID: org.ORGANIZATION_ID }),
    CAR: T(lib.CAR.CART, { ID: 'example-uav-7', PROVIDER: 'Example Orbital Systems', MODEL: 'U-7', PROVIDER_ORGANIZATION_ID: org.ORGANIZATION_ID }),
  };
  const productBack = {};
  for (const [code, record] of Object.entries(products)) {
    productBack[code] = wire(code, [['maker', record], ['populated', populatedOf(code)]]);
    for (const l of ['first', 'cpp', 'go']) assert.equal(productBack[code].maker[l][MAKER_FIELD[code]], org.ORGANIZATION_ID, `${code} ${l}: the maker reference resolves to the organization`);
  }

  // ---- c. The signed preimage and the two vectors.
  const verify = (pre, hex, sigHex) => crypto.verify(null, pre, crypto.createPublicKey({ key: { kty: 'OKP', crv: 'Ed25519', x: Buffer.from(hex, 'hex').toString('base64url') }, format: 'jwk' }), Buffer.from(sigHex, 'hex'));
  const signingKey = (epm) => epm.KEYS.find((k) => k.KEY_TYPE === E.KeyType.Signing).PUBLIC_KEY;
  const { buildEPMSigningContent: wallet1012 } = await import(pathToFileURL(path.join(root, 'node_modules/hd-wallet-wasm/dist/runtime/epm-attestation.mjs')));
  // The 1.0.12 vector: its preimage is the shipped wallet's, and the 1.0.13 projection of the same bytes is identical.
  const legacyOld = decode('EPM', legacyBytes, Old.EPM);
  assert.equal(Buffer.from(wallet1012(legacyOld)).toString('utf8'), v12.preimage, '1.0.12 vector: the preimage is the shipped wallet projection');
  for (const l of ['first', 'cpp', 'go']) {
    const rec = epmBack.legacy[l];
    assert.equal(preimage(rec, E).toString('utf8'), v12.preimage, `1.0.12 vector (${l}): the 1.0.13 projection is the same preimage`);
    assert.ok(verify(preimage(rec, E), signingKey(rec), rec.SIGNATURE), `1.0.12 vector (${l}): the signature verifies under 1.0.13`);
    assert.equal(rec.ORGANIZATION_STATUS, 0, 'an absent status reads UNSPECIFIED');
    assert.ok(!/ORGANIZATION_STATUS|CONTACT_POINTS/.test(preimage(rec, E).toString()), 'and is omitted from the preimage');
  }
  assert.equal(v12.signature_hex, epmBack.legacy.first.SIGNATURE, 'the 1.0.12 vector carries its signature');
  // The 1.0.13 organization vector verifies, through every leg.
  for (const l of ['first', 'cpp', 'go']) {
    const rec = epmBack.organization[l];
    assert.equal(preimage(rec, E).toString('utf8'), v13.preimage, `organization vector (${l}): the preimage`);
    assert.ok(verify(preimage(rec, E), signingKey(rec), rec.SIGNATURE), `organization vector (${l}): the signature verifies`);
  }
  const projected = JSON.parse(v13.preimage);
  for (const f of ORG_FIELDS) assert.ok(f in projected, `${f} is inside the preimage`);
  assert.equal(projected.ENTITY_TYPE, 'Organization', 'ENTITY_TYPE projects by name');
  assert.deepEqual(projected.ORGANIZATION_ROLES, [...projected.ORGANIZATION_ROLES].sort(), 'roles are in canonical (name) order');
  const sortedBytes = (list) => list.map((x) => Buffer.from(jcs(x))).every((b, i, a) => i === 0 || Buffer.compare(a[i - 1], b) < 0);
  assert.ok(sortedBytes(org.CONTACT_POINTS.map((c) => projectContact(c, E))) && sortedBytes(org.EXTERNAL_IDENTIFIERS.map(projectIdentifier)), 'contact points and identifiers are in canonical (JCS byte) order');
  // Every new field is signed: changing any one breaks the signature.
  const tampers = {
    ORGANIZATION_ID: (o) => { o.ORGANIZATION_ID = 'example-impostor'; }, WEBSITE: (o) => { o.WEBSITE = 'https://example.net'; },
    EXTERNAL_IDENTIFIERS: (o) => { o.EXTERNAL_IDENTIFIERS[0].RECORD_ID = 'Q1'; }, ORGANIZATION_ROLES: (o) => { o.ORGANIZATION_ROLES.push(E.epmOrganizationRole.DEFENSE_PRIME); },
    PARENT_ORGANIZATION_ID: (o) => { o.PARENT_ORGANIZATION_ID = 'example-other-holdings'; }, ORGANIZATION_STATUS: (o) => { o.ORGANIZATION_STATUS = E.epmOrganizationStatus.ACTIVE; },
    LOGO_PROVENANCE: (o) => { o.LOGO_PROVENANCE.LICENSE = 'CC0'; }, CONTACT_POINTS: (o) => { o.CONTACT_POINTS[1].EMAIL = 'attacker@example.net'; },
    'CONTACT_POINTS[].KIND': (o) => { o.CONTACT_POINTS[0].KIND = E.epmContactKind.SECURITY; }, 'CONTACT_POINTS[].ADDRESS': (o) => { o.CONTACT_POINTS.find((c) => c.ADDRESS).ADDRESS.STREET = '2 Example Way'; },
  };
  for (const [field, change] of Object.entries(tampers)) {
    const o = decode('EPM', orgBytes); change(o);
    const rec = decode('EPM', encode('EPM', o));
    assert.equal(verify(preimage(rec, E), signingKey(rec), rec.SIGNATURE), false, `changing ${field} breaks the signature`);
  }
  // Readers before producers: the 1.0.12 projection of the organization is another preimage, and the 1.0.12 bindings name neither
  // Organization nor the new site types.
  const orgOld = decode('EPM', orgBytes, Old.EPM);
  const oldPre = Buffer.from(wallet1012(orgOld));
  assert.notEqual(oldPre.toString('utf8'), v13.preimage, 'the 1.0.12 projection (hd-wallet-wasm 2.1.2) differs');
  assert.equal(verify(oldPre, signingKey(orgOld), orgOld.SIGNATURE), false, 'so a verifier older than 1.0.13 rejects the organization');
  assert.equal(Old.EPM.EntityType[E.EntityType.Organization], undefined, 'the 1.0.12 bindings have no name for Organization');
  assert.throws(() => preimage(orgOld, Old.EPM), /refused: EntityType ordinal 2/, 'and an annex verifier on them refuses it');
  for (const t of NEW_SITE_TYPES) assert.equal(Old.SIT.SiteType[S.SiteType[t]], undefined, `SIT 1.2.0 has no name for ${t}`);

  // ---- d. Across releases.
  const read = (L, code, bytes) => L[code][code][`getRootAs${code}`](new fb.ByteBuffer(new Uint8Array(bytes))).unpack();
  const newKeys = [...ORG_FIELDS, ...Object.values(MAKER_FIELD)];
  const crossings = [['EPM', orgBytes], ...sites.map(([n]) => ['SIT', sitBack[n].js]), ...Object.keys(products).map((c) => [c, productBack[c].maker.js])];
  for (const [code, bytes] of crossings) {
    assert.deepStrictEqual(plain(read(Old, code, bytes)), without(read(lib, code, bytes), newKeys), `v1.352.0 reads this release's $${code} with its own fields unchanged`);
  }
  const oldWritten = { EPM: legacyBytes, SIT: null, ...Object.fromEntries(Object.keys(products).map((c) => [c, null])) };
  for (const code of TOUCHED) {
    const bytes = oldWritten[code] || (() => {
      const o = decode(code, code === 'SIT' ? sitBack.factory.js : productBack[code].maker.js, Old[code]);
      const b = new fb.Builder(1024); Old[code][code][`finish${code}Buffer`](b, o.pack(b)); return Buffer.from(b.asUint8Array());
    })();
    const now = read(lib, code, bytes);
    assert.deepStrictEqual(without(now, newKeys), plain(read(Old, code, bytes)), `this release reads a v1.352.0 $${code} unchanged`);
    for (const k of newKeys.filter((k) => k in now)) assert.ok(now[k] === null || (Array.isArray(now[k]) && now[k].length === 0) || now[k] === 0, `and ${code}.${k} is absent`);
    if (code === 'SIT') assert.ok(now.PARTIES.every((p) => p.ORGANIZATION_ID === null), 'SIT parties written by 1.2.0 carry no link');
  }

  // ---- e. fbjson.
  for (const code of TOUCHED) {
    const definitions = JSON.parse(fs.readFileSync(path.join(root, `lib/fbjson/${code}/main.fb.schema.json`), 'utf8')).definitions;
    for (const [table, fields] of Object.entries(APPENDED[code])) for (const f of fields) assert.ok(definitions[table]?.properties?.[f], `fbjson ${code} ${table} defines ${f}`);
    for (const t of NEW_TYPES[code]?.tables || []) for (const f of models[code].tables.get(t).fields) assert.ok(definitions[t]?.properties?.[f.name], `fbjson ${t} defines ${f.name}`);
  }

  console.log(`PASS: ${versions.join(', ')}; ${unchanged} other standards byte-identical to v1.352.0, released fields and ordinals in place, exactly the issues' fields appended; `
    + 'an Organization $EPM (logo, 2 contact points, parent), 3 $SIT (keyed parties, HEADQUARTERS / MANUFACTURING_FACILITY / ENGINE_TEST_STAND), $SPC $BUS $OPP $SUE $CAR maker references and a populated record of each '
    + 'byte-equal JS -> C++ -> Go -> JS; dropped SITParty.ORGANIZATION_ID (C++) and EPM.CONTACT_POINTS (Go) caught; facilities by site -> organization query; '
    + `1.0.12 vector verifies under 1.0.13 in every leg; organization vector verifies, ${Object.keys(tampers).length} field changes each break it; `
    + 'the 1.0.12 projection rejects it and the 1.0.12 bindings name neither Organization nor the new site types (readers first); v1.352.0 and this release read each other\'s records; fbjson defines every new field');
} catch (error) {
  console.error(error.stderr?.toString() || error.stack || error);
  process.exitCode = 1;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
