// The row <-> record mapping of the spacecraft hardware catalog (stack #3008, spacedatastandards.org#114).
//
// The source is the spacecraft-products module's three sheets (space-data-network-modules #390): the product sheet
// (spacecraft-products.csv), the supplier directory (spacecraft-suppliers.csv) and the civil aerospace file
// (civil-aerospace.csv). Each column is one IDL field, named by upper-casing the column:
//   product  -> $SPC  (the group table that holds the field is found in the IDL, not listed here)
//   supplier -> $SUE
//   civil    -> $CAR
// Special cases: product `source_urls` -> SPC.SOURCES[].URL (each source also has its own date), supplier `profile_ids`
// -> SUE.PRODUCT_IDS, civil `url`..`access_4` -> CAR.EVIDENCE[]. An empty cell is an unset field, never zero.
import { kindOf } from './idl-wire.mjs';

const num = (s) => Number(s);
const names = (s) => s.split('|');

/** Where each product column lives: [path of group tables from SPC, field]. */
export function productColumns(model) {
  const where = new Map();
  for (const [table, def] of model.tables) {
    if (!def.fields.length) continue;
    for (const f of def.fields) {
      if (['SPCSource', 'SPCPhoto', 'SPCModel3D'].includes(table)) continue;
      const hit = where.get(f.name);
      where.set(f.name, hit ? [...hit, table] : [table]);
    }
  }
  return where;
}

function fieldOf(model, table, name) {
  const f = model.tables.get(table).fields.find((x) => x.name === name);
  if (!f) throw new Error(`${table}.${name} is not in the IDL`);
  return f;
}

// IDL enum member name for a cell: power_basis "sun_tracking" -> SUN_TRACKING; the product sheet's own
// "unknown" is the enum's UNSPECIFIED.
const memberOf = (model, enumName, cell) => {
  const e = model.enums.get(enumName);
  const want = cell === 'unknown' ? 'UNSPECIFIED' : cell.toUpperCase();
  const m = e.members.find((x) => x.name === want);
  if (!m) throw new Error(`${enumName} has no member for "${cell}"`);
  return m.value;
};
const cellOf = (model, enumName, value) => {
  const e = model.enums.get(enumName);
  const m = e.members.find((x) => x.value === value);
  return m.name === 'UNSPECIFIED' ? '' : m.name.toLowerCase();
};

/** A product row (the sheet's columns, as strings) and its extra sources -> an SPC value. */
export function productRecord({ model, M, row, sources = [] }) {
  const T = (name, v) => Object.assign(new M[`${name}T`](), v);
  const where = productColumns(model);
  const groups = new Map();
  const root = {};
  for (const [column, cell] of Object.entries(row)) {
    if (column === 'source_urls') continue;
    const field = column.toUpperCase();
    const hit = where.get(field);
    if (!hit || hit.length !== 1) throw new Error(`column ${column} is not exactly one IDL field`);
    const table = hit[0];
    const f = fieldOf(model, table, field);
    const kind = kindOf(model, f.elem);
    let value;
    if (f.vector) {
      if (cell === '') continue;
      value = kind === 'string' ? names(cell) : names(cell).map(num);
    } else if (kind === 'enum') {
      const v = cell === '' && !['KIND', 'ROLE'].includes(field) ? 0 : memberOf(model, f.elem, cell);
      if (v === 0) continue;
      value = v;
    } else {
      if (cell === '') continue;
      value = kind === 'string' ? cell : num(cell);
    }
    if (table === 'SPC') root[field] = value;
    else {
      const g = groups.get(table) ?? {};
      g[field] = value;
      groups.set(table, g);
    }
  }
  // Every cited URL keeps its own source entry with the date the module recorded for it.
  const cited = row.source_urls ? names(row.source_urls) : [];
  if (cited.join('|') !== sources.map((s) => s.url).join('|')) throw new Error(`${row.id}: source_urls and the sources disagree`);
  root.SOURCES = sources.map((s) => T('SPCSource', {
    URL: s.url, RETRIEVED_AT: s.retrievedAt,
    ...(s.publisher && s.publisher !== row.maker ? { PUBLISHER: s.publisher } : {}),
    ...(s.sha256 ? { SHA256: s.sha256 } : {}),
    FIELDS: s.fields ?? [],
  }));
  for (const f of model.tables.get('SPC').fields) {
    const group = f.elem;
    if (kindOf(model, group) === 'table' && group !== 'SPCSource' && groups.has(group)) root[f.name] = T(group, groups.get(group));
  }
  return T('SPC', root);
}

/** The inverse: an SPC value -> the sheet's columns as strings. Only decimal text may differ from the row. */
export function productRow({ model, record, columns }) {
  const out = Object.fromEntries(columns.map((c) => [c, '']));
  const take = (table, value) => {
    for (const f of model.tables.get(table).fields) {
      if (f.name === 'SOURCES' || kindOf(model, f.elem) === 'table') continue;
      const column = f.name.toLowerCase();
      if (!(column in out)) throw new Error(`${table}.${f.name} has no column`);
      const kind = kindOf(model, f.elem);
      const v = value?.[f.name];
      if (f.vector) { out[column] = v && v.length ? v.join('|') : ''; continue; }
      if (kind === 'enum') { out[column] = column === 'power_basis' && !v ? 'unknown' : v ? cellOf(model, f.elem, v) : ''; continue; }
      if (kind === 'string') { out[column] = v ?? ''; continue; }
      const unset = v === undefined || v === null || Number.isNaN(v) || (f.def === '-1' && v === -1);
      out[column] = unset ? '' : String(v);
    }
  };
  take('SPC', record);
  for (const f of model.tables.get('SPC').fields) {
    if (kindOf(model, f.elem) === 'table' && !['SPCSource', 'SPCPhoto', 'SPCModel3D'].includes(f.elem)) take(f.elem, record[f.name]);
  }
  out.source_urls = record.SOURCES.map((s) => s.URL).join('|');
  return out;
}

export function supplierRecord({ M, row }) {
  const v = { SUPPLIER: row.supplier, OFFERING: row.offering, URL: row.url, RETRIEVED_UTC: row.retrieved_utc };
  for (const k of ['country', 'category', 'status', 'supplier_organization_id']) if (row[k]) v[k.toUpperCase()] = row[k];
  if (row.profile_ids) v.PRODUCT_IDS = names(row.profile_ids);
  return Object.assign(new M.SUET(), v);
}
export function supplierRow({ record }) {
  return { supplier: record.SUPPLIER, country: record.COUNTRY ?? '', category: record.CATEGORY ?? '', offering: record.OFFERING,
    status: record.STATUS ?? '', url: record.URL, retrieved_utc: record.RETRIEVED_UTC, profile_ids: (record.PRODUCT_IDS ?? []).join('|'),
    supplier_organization_id: record.SUPPLIER_ORGANIZATION_ID ?? '' };
}

const CIVIL_STRINGS = ['id', 'category', 'provider', 'operator', 'country', 'model', 'variant', 'status', 'application', 'measurement',
  'dimensions', 'dimension_basis', 'mass', 'payload', 'payload_basis', 'crew', 'electrical', 'environment', 'mounting', 'conditions',
  'published_utc'];
const CIVIL_NUMBERS = ['length_m', 'wingspan_m', 'height_m', 'diameter_m', 'diameter_min_m', 'diameter_max_m', 'payload_limit_kg', 'payload_reference_kg'];
export function civilRecord({ model, M, row }) {
  const v = { KIND: memberOf(model, 'carKind', row.kind) };
  for (const k of CIVIL_STRINGS) if (row[k]) v[k.toUpperCase()] = row[k];
  for (const k of CIVIL_NUMBERS) if (row[k]) v[k.toUpperCase()] = num(row[k]);
  v.EVIDENCE = ['', '_2', '_3', '_4'].filter((s) => row[`url${s}`]).map((s) => Object.assign(new M.CAREvidenceT(), {
    URL: row[`url${s}`], RETRIEVED_UTC: row[`retrieved_utc${s}`], LOCATOR: row[`locator${s}`], ACCESS: row[`access${s}`],
  }));
  return Object.assign(new M.CART(), v);
}
export function civilRow({ model, record, columns }) {
  const out = Object.fromEntries(columns.map((c) => [c, '']));
  out.kind = cellOf(model, 'carKind', record.KIND);
  for (const k of CIVIL_STRINGS) out[k] = record[k.toUpperCase()] ?? '';
  for (const k of CIVIL_NUMBERS) { const v = record[k.toUpperCase()]; out[k] = Number.isNaN(v) ? '' : String(v); }
  record.EVIDENCE.forEach((e, i) => {
    const s = i ? `_${i + 1}` : '';
    Object.assign(out, { [`url${s}`]: e.URL, [`retrieved_utc${s}`]: e.RETRIEVED_UTC, [`locator${s}`]: e.LOCATOR ?? '', [`access${s}`]: e.ACCESS ?? '' });
  });
  return out;
}
