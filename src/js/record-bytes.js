// A record carried in a $REC by its own bytes, and the CID that cites it (stack #3351).
//
// The rule (schema/REC/main.fbs, table Record; AGENTS.md "A record by its own bytes"):
// Record.EXTENDED_VALUE holds the record's root FlatBuffer exactly as written, for any
// standard. standard holds its code, EXTENDED_TYPE is RecordTypeExtended[standard] for a wide
// standard and NONE for a union RecordType member, and value is NONE. Its CID is CIDv1, raw
// codec, sha2-256, over those bytes. A union value is never hashed or re-encoded to match a CID.
// @ts-ignore
import * as flatbuffers from 'flatbuffers';
import { REC } from '../../lib/js/REC/REC.js';
import { RecordType } from '../../lib/js/REC/RecordType.js';
import { RecordTypeExtended } from '../../lib/js/REC/RecordTypeExtended.js';

const CODE = /^[A-Z]{3}$/;
const ordinalOf = (members, code) => (typeof members[code] === 'number' ? members[code] : undefined);
const BASE32 = 'abcdefghijklmnopqrstuvwxyz234567';
const ascii = (bytes) => String.fromCharCode(...bytes);
const hex = (bytes) => Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');

async function sha256(bytes) {
  return new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256', bytes));
}

function cidOfDigest(digest) {
  const id = new Uint8Array(4 + digest.length);
  id.set([0x01, 0x55, 0x12, 0x20]);
  id.set(digest, 4);
  let bits = 0;
  let value = 0;
  let out = 'b';
  for (const byte of id) {
    value = ((value << 8) | byte) & 0xffff;
    bits += 8;
    while (bits >= 5) {
      out += BASE32[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  return bits > 0 ? out + BASE32[(value << (5 - bits)) & 31] : out;
}

/**
 * CIDv1 (raw codec 0x55, sha2-256 multihash, base32 lower with the `b` prefix) of a record's own bytes.
 * @param {Uint8Array} bytes - the record's root FlatBuffer exactly as written
 * @returns {Promise<string>}
 */
export async function recordCid(bytes) {
  return cidOfDigest(await sha256(bytes));
}

// The checks the rule names; throws on the first one that fails.
function checkOwnBytes(record, index) {
  const standard = record.standard();
  const bytes = record.extendedValueArray();
  const where = `$REC RECORDS[${index}]`;
  if (record.value_type() !== RecordType.NONE) throw new Error(`${where}: value is set beside EXTENDED_VALUE`);
  if (!standard || !CODE.test(standard)) throw new Error(`${where}: standard ${JSON.stringify(standard)} is not a three-letter code`);
  if (bytes.length < 8 || ascii(bytes.subarray(4, 8)) !== `$${standard}`) {
    throw new Error(`${where}: EXTENDED_VALUE bytes 4-7 are not "$${standard}"`);
  }
  const extendedType = record.EXTENDED_TYPE();
  const narrow = ordinalOf(RecordType, standard);
  const wide = ordinalOf(RecordTypeExtended, standard);
  if (narrow !== undefined) {
    if (extendedType !== RecordTypeExtended.NONE) throw new Error(`${where}: ${standard} is a union RecordType member, so EXTENDED_TYPE must be NONE, not ${extendedType}`);
  } else if (wide !== undefined) {
    if (extendedType !== wide) throw new Error(`${where}: EXTENDED_TYPE ${extendedType} is not ${standard}'s ${wide}`);
  } else if (extendedType < 256) {
    // The union is full and frozen, so a standard this version does not know is wide.
    throw new Error(`${where}: ${standard} is not a union RecordType member, so EXTENDED_TYPE must be its wide ordinal, not ${extendedType}`);
  }
  return { standard, extendedType, bytes: bytes.slice() };
}

/**
 * Every record a $REC carries by its own bytes, checked against the rule, with its CID and SHA-256.
 * A record in the union form is not listed: it cannot be matched to a CID.
 * @param {Uint8Array} recBytes - a $REC root FlatBuffer (no size prefix)
 * @returns {Promise<Array<{index: number, standard: string, extendedType: number, bytes: Uint8Array, cid: string, sha256: string}>>}
 * @throws on a buffer that is not a $REC, or a Record that breaks the rule
 */
export async function recordsByOwnBytes(recBytes) {
  const bb = new flatbuffers.ByteBuffer(recBytes);
  if (!REC.bufferHasIdentifier(bb)) throw new Error('not a $REC root FlatBuffer');
  const rec = REC.getRootAsREC(bb);
  const found = [];
  for (let index = 0; index < rec.recordsLength(); index += 1) {
    const record = rec.RECORDS(index);
    if (!record.extendedValueLength()) continue;
    const entry = checkOwnBytes(record, index);
    const digest = await sha256(entry.bytes);
    found.push({ index, ...entry, cid: cidOfDigest(digest), sha256: hex(digest) });
  }
  return found;
}

/**
 * The record a citation (XRCArtifact: STANDARD, CID, and SHA256 when set) names, among those a $REC
 * carries by their own bytes. null means the citation is unchecked from this $REC.
 * @param {Uint8Array} recBytes - a $REC root FlatBuffer (no size prefix)
 * @param {{STANDARD: string, CID: string, SHA256?: string|null}} artifact
 * @returns {Promise<{index: number, standard: string, extendedType: number, bytes: Uint8Array, cid: string, sha256: string} | null>}
 */
export async function findCitedRecord(recBytes, artifact) {
  const match = (await recordsByOwnBytes(recBytes)).find((r) => r.cid === artifact.CID && r.standard === artifact.STANDARD);
  if (match && artifact.SHA256 && artifact.SHA256 !== match.sha256) {
    throw new Error(`citation ${artifact.CID}: SHA256 ${artifact.SHA256} is not the bytes' ${match.sha256}`);
  }
  return match || null;
}
