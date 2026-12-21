// The $EPM signing preimage as schema/EPM/CANONICAL_SERIALIZATION.md states it (EPM 1.0.15: rules 1-10,
// section 3), read from an unpacked EPMT of the generated JS. For the E2E only: the implementations that
// sign and verify are SDN's Go, the modules' C++ and the wallet (annex sections 7, 9, and 10).
//
// Trim set: space, tab, LF, CR, VT, FF, the set the wallet and the modules trim.
const trim = (v) => (typeof v === 'string' ? v.replace(/^[ \t\n\r\x0b\f]+/, '').replace(/[ \t\n\r\x0b\f]+$/, '') : '');
const str = (o, k, v) => { const t = trim(v); if (t) o[k] = t; };
const strs = (o, k, list) => { const a = (list || []).map(trim).filter(Boolean); if (a.length) o[k] = a; };
const objs = (o, k, list) => { const a = (list || []).map((e) => e).filter((e) => Object.keys(e).length); if (a.length) o[k] = a; };

/** RFC 8785 for the EPM key set: ASCII keys sorted, integers only, HTML not escaped. */
export function jcs(v) {
  if (Array.isArray(v)) return `[${v.map(jcs).join(',')}]`;
  if (v && typeof v === 'object') return `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${jcs(v[k])}`).join(',')}}`;
  if (typeof v === 'number' && !Number.isSafeInteger(v)) throw new Error(`not an integer: ${v}`);
  return JSON.stringify(v);
}

/** An enum value's name; an ordinal with no name is a record from a later schema and is refused (annex rules 5, 8). */
function named(E, value, what) {
  const name = E[value];
  if (typeof name !== 'string') throw new Error(`refused: ${what} ordinal ${value} has no name in this schema`);
  return name;
}

function address(a) {
  if (!a) return null;
  const o = {};
  for (const k of ['COUNTRY', 'REGION', 'LOCALITY', 'POSTAL_CODE', 'STREET', 'POST_OFFICE_BOX_NUMBER']) str(o, k, a[k]);
  return Object.keys(o).length ? o : null;
}

/** One EXTERNAL_IDENTIFIERS element (rule 8). */
export const projectIdentifier = (e) => { const o = {}; for (const k of ['REGISTRY', 'RECORD_ID', 'URL']) str(o, k, e[k]); return o; };

/** One CONTACT_POINTS element (rule 8). */
export function projectContact(c, M) {
  const o = {};
  if (c.KIND) o.KIND = named(M.epmContactKind, c.KIND, 'epmContactKind');
  for (const k of ['LABEL', 'EMAIL', 'TELEPHONE', 'URL', 'LANGUAGE', 'SOURCE_URL']) str(o, k, c[k]);
  const a = address(c.ADDRESS);
  if (a) o.ADDRESS = a;
  return o;
}

/** One DOMAIN_PROOFS element (rule 9). */
export function projectDomainProof(p) {
  const o = {};
  for (const k of ['PUBLIC_KEY', 'KEY_PATH', 'SIGNATURE', 'SIGNED_PAYLOAD', 'ALGORITHM', 'ENCODING']) str(o, k, p[k]);
  strs(o, 'DOMAINS', p.DOMAINS);
  return o;
}

/** The preimage object of an unpacked EPMT. `M` is the generated EPM module (its enums). */
export function projectEPM(epm, M) {
  const c = {};
  for (const k of ['DN', 'LEGAL_NAME', 'FAMILY_NAME', 'GIVEN_NAME', 'ADDITIONAL_NAME', 'HONORIFIC_PREFIX', 'HONORIFIC_SUFFIX',
    'JOB_TITLE', 'OCCUPATION', 'EMAIL', 'TELEPHONE', 'PHOTO', 'SIGNATURE_ALGORITHM']) str(c, k, epm[k]);
  const a = address(epm.ADDRESS);
  if (a) c.ADDRESS = a;
  strs(c, 'ALTERNATE_NAMES', epm.ALTERNATE_NAMES);
  objs(c, 'KEYS', (epm.KEYS || []).map((key) => {
    const o = {};
    for (const k of ['PUBLIC_KEY', 'XPUB', 'ADDRESS_TYPE', 'KEY_ADDRESS', 'KEY_PATH', 'ALGORITHM', 'ENCODING']) str(o, k, key[k]);
    o.KEY_TYPE = named(M.KeyType, key.KEY_TYPE, 'KeyType');
    if (key.KEY_ROLE) o.KEY_ROLE = named(M.epmKeyRole, key.KEY_ROLE, 'epmKeyRole');
    return o;
  }));
  strs(c, 'MULTIFORMAT_ADDRESS', epm.MULTIFORMAT_ADDRESS);
  c.ENTITY_TYPE = named(M.EntityType, epm.ENTITY_TYPE, 'EntityType');
  const ts = Number(epm.SIGNATURE_TIMESTAMP ?? 0);
  if (ts !== 0) c.SIGNATURE_TIMESTAMP = ts;
  objs(c, 'CHAIN_PROOFS', (epm.CHAIN_PROOFS || []).map((p) => {
    const o = {};
    for (const k of ['CHAIN', 'ADDRESS', 'PUBLIC_KEY', 'KEY_PATH', 'SIGNATURE', 'SIGNED_PAYLOAD', 'ALGORITHM', 'ENCODING']) str(o, k, p[k]);
    return o;
  }));
  objs(c, 'DOMAIN_PROOFS', (epm.DOMAIN_PROOFS || []).map(projectDomainProof));
  // Rule 8 (EPM 1.0.13). Absent in a 1.0.12 record, so it projects as before.
  str(c, 'ORGANIZATION_ID', epm.ORGANIZATION_ID);
  str(c, 'WEBSITE', epm.WEBSITE);
  objs(c, 'EXTERNAL_IDENTIFIERS', (epm.EXTERNAL_IDENTIFIERS || []).map(projectIdentifier));
  if ((epm.ORGANIZATION_ROLES || []).length) c.ORGANIZATION_ROLES = epm.ORGANIZATION_ROLES.map((r) => named(M.epmOrganizationRole, r, 'epmOrganizationRole'));
  str(c, 'PARENT_ORGANIZATION_ID', epm.PARENT_ORGANIZATION_ID);
  if (epm.ORGANIZATION_STATUS) c.ORGANIZATION_STATUS = named(M.epmOrganizationStatus, epm.ORGANIZATION_STATUS, 'epmOrganizationStatus');
  if (epm.LOGO_PROVENANCE) {
    const o = {};
    for (const k of ['SOURCE_URL', 'RETRIEVED_AT', 'SOURCE_SHA256', 'LICENSE', 'TRADEMARK_NOTE', 'ATTRIBUTION']) str(o, k, epm.LOGO_PROVENANCE[k]);
    if (Object.keys(o).length) c.LOGO_PROVENANCE = o;
  }
  objs(c, 'CONTACT_POINTS', (epm.CONTACT_POINTS || []).map((x) => projectContact(x, M)));
  // Rule 9 (EPM 1.0.14 / #3234 / #3356). Absent/default in 1.0.12/1.0.13 records, so they project unchanged.
  const revSeq = Number(epm.REVISION_SEQ ?? 0);
  if (revSeq !== 0) c.REVISION_SEQ = revSeq;
  str(c, 'PREVIOUS_EPM_CID', epm.PREVIOUS_EPM_CID);
  const expMs = Number(epm.EXPIRES_AT_MS ?? 0);
  if (expMs !== 0) c.EXPIRES_AT_MS = expMs;
  if (epm.REVOKED === true) c.REVOKED = true;
  if (epm.TRANSPORT_BINDING_SIGNATURE && epm.TRANSPORT_BINDING_SIGNATURE.length > 0) {
    c.TRANSPORT_BINDING_SIGNATURE = Buffer.from(epm.TRANSPORT_BINDING_SIGNATURE).toString('hex');
  }
  str(c, 'PHOTO_CID', epm.PHOTO_CID);
  // Rule 10 (EPM 1.0.15 / #3233). Absent/empty in 1.0.12/1.0.13/1.0.14 records, so they project unchanged.
  if (epm.ORGANIZATION_SIZE) {
    const o = {};
    if (epm.ORGANIZATION_SIZE.TIER) o.TIER = named(M.epmSizeTier, epm.ORGANIZATION_SIZE.TIER, 'epmSizeTier');
    if (epm.ORGANIZATION_SIZE.BASIS) o.BASIS = named(M.epmSizeBasis, epm.ORGANIZATION_SIZE.BASIS, 'epmSizeBasis');
    const basisVal = Number(epm.ORGANIZATION_SIZE.BASIS_VALUE ?? 0);
    if (basisVal !== 0) o.BASIS_VALUE = basisVal;
    for (const k of ['STATED_VALUE', 'AS_OF', 'SOURCE_URL', 'RETRIEVED_AT']) str(o, k, epm.ORGANIZATION_SIZE[k]);
    if (Object.keys(o).length) c.ORGANIZATION_SIZE = o;
  }
  if (epm.FOUNDING) {
    const o = {};
    const year = Number(epm.FOUNDING.YEAR ?? 0);
    if (year !== 0) o.YEAR = year;
    for (const k of ['STATED_VALUE', 'SOURCE_URL', 'RETRIEVED_AT']) str(o, k, epm.FOUNDING[k]);
    if (Object.keys(o).length) c.FOUNDING = o;
  }
  return c;
}

/** The signing preimage bytes (UTF-8 of the JCS document). SIGNATURE is never projected (rule 3). */
export const preimage = (epm, M) => Buffer.from(jcs(projectEPM(epm, M)), 'utf8');
