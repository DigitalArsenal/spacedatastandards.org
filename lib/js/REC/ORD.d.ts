import * as flatbuffers from 'flatbuffers';
import { ENC, ENCT } from './ENC.js';
import { ORDPayload, ORDPayloadT } from './ORDPayload.js';
import { ordKind } from './ordKind.js';
import { ordPatchScope } from './ordPatchScope.js';
/**
 * Signed Operational Order, Live Patch & Exercise Inject ($ORD)
 */
export declare class ORD implements flatbuffers.IUnpackableObject<ORDT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ORD;
    static getRootAsORD(bb: flatbuffers.ByteBuffer, obj?: ORD): ORD;
    static getSizePrefixedRootAsORD(bb: flatbuffers.ByteBuffer, obj?: ORD): ORD;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Globally unique author-scoped order identifier ("<16-hex-pubkey-prefix>:<ULID>").
     */
    ORDER_ID(): string;
    ORDER_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Operational session identifier ($OPS.SESSION_ID).
     */
    SESSION_ID(): string;
    SESSION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Room or faction compartment identifier ($SRM.ROOM_ID) this order is scoped to.
     */
    ROOM_ID(): string;
    ROOM_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Faction identifier ($OPS.FACTIONS[].FACTION_ID; empty for free-collab).
     */
    FACTION_ID(): string | null;
    FACTION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Issuer signing public key hex.
     */
    ISSUER_PUBKEY(): string;
    ISSUER_PUBKEY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Optional CID of the issuer's $EPM profile or $DVA device attestation.
     */
    ISSUER_EPM_CID(): string | null;
    ISSUER_EPM_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Command kind.
     */
    KIND(): ordKind;
    /**
     * Mutation scope key when KIND == SCENARIO_PATCH.
     */
    PATCH_SCOPE(): ordPatchScope;
    /**
     * Target entity identifier exposed in outer header for indexing (empty when hidden in E2EE).
     */
    ENTITY_ID(): string | null;
    ENTITY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Wargame turn sequence number (0 for continuous non-turn sessions).
     */
    TURN_SEQ(): bigint;
    /**
     * Causal Lamport clock for deterministic zero-tie CRDT ordering.
     */
    LAMPORT_CLOCK(): bigint;
    /**
     * Simulation epoch in milliseconds since Unix epoch (TAI) when this order takes effect.
     */
    EFFECTIVE_EPOCH_TAI_MS(): bigint;
    /**
     * Wall-clock creation timestamp in milliseconds since Unix epoch (UTC).
     */
    CREATED_AT(): bigint;
    /**
     * Room content-key epoch used for encryption (0 for public plaintext rooms).
     */
    KEY_EPOCH(): bigint;
    /**
     * Referenced prior ORDER_ID when KIND is TURN_REVEAL or CANCEL_ORDER.
     */
    REF_ORDER_ID(): string | null;
    REF_ORDER_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Signature algorithm identifier ("ml-dsa-65", "ml-dsa-87", "ed25519").
     */
    SIGNATURE_ALGORITHM(): string | null;
    SIGNATURE_ALGORITHM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Up to 4 causal parent order CIDs for Merkle-DAG gap-fill.
     */
    PREV_ORDER_CIDS(index: number): string;
    PREV_ORDER_CIDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    prevOrderCidsLength(): number;
    /**
     * 32-byte SHA-256 commitment digest for TURN_COMMIT:
     * SHA-256("SDN-ORD-COMMIT\0" || SESSION_ID || be64(TURN_SEQ) || serialized(ORDPayload) || REVEAL_NONCE || RNG_SEED_SHARE).
     */
    COMMIT_HASH_SHA256(index: number): number | null;
    commitHashSha256Length(): number;
    commitHashSha256Array(): Uint8Array | null;
    /**
     * Plaintext order payload (PUBLIC rooms only).
     */
    PAYLOAD(obj?: ORDPayload): ORDPayload | null;
    /**
     * Encryption header ($ENC with SYMMETRIC=AES_256_GCM) for private/compartmented rooms.
     */
    ENCRYPTION_HEADER(obj?: ENC): ENC | null;
    /**
     * AES-256-GCM ciphertext of serialized ORDPayload with ENCRYPTION_HEADER as AAD.
     */
    CIPHERTEXT(index: number): number | null;
    ciphertextLength(): number;
    ciphertextArray(): Uint8Array | null;
    /**
     * Signature over "$ORD\0" followed by canonical FlatBuffer bytes with SIGNATURE zeroed.
     */
    SIGNATURE(index: number): number | null;
    signatureLength(): number;
    signatureArray(): Uint8Array | null;
    static startORD(builder: flatbuffers.Builder): void;
    static addOrderId(builder: flatbuffers.Builder, ORDER_IDOffset: flatbuffers.Offset): void;
    static addSessionId(builder: flatbuffers.Builder, SESSION_IDOffset: flatbuffers.Offset): void;
    static addRoomId(builder: flatbuffers.Builder, ROOM_IDOffset: flatbuffers.Offset): void;
    static addFactionId(builder: flatbuffers.Builder, FACTION_IDOffset: flatbuffers.Offset): void;
    static addIssuerPubkey(builder: flatbuffers.Builder, ISSUER_PUBKEYOffset: flatbuffers.Offset): void;
    static addIssuerEpmCid(builder: flatbuffers.Builder, ISSUER_EPM_CIDOffset: flatbuffers.Offset): void;
    static addKind(builder: flatbuffers.Builder, KIND: ordKind): void;
    static addPatchScope(builder: flatbuffers.Builder, PATCH_SCOPE: ordPatchScope): void;
    static addEntityId(builder: flatbuffers.Builder, ENTITY_IDOffset: flatbuffers.Offset): void;
    static addTurnSeq(builder: flatbuffers.Builder, TURN_SEQ: bigint): void;
    static addLamportClock(builder: flatbuffers.Builder, LAMPORT_CLOCK: bigint): void;
    static addEffectiveEpochTaiMs(builder: flatbuffers.Builder, EFFECTIVE_EPOCH_TAI_MS: bigint): void;
    static addCreatedAt(builder: flatbuffers.Builder, CREATED_AT: bigint): void;
    static addKeyEpoch(builder: flatbuffers.Builder, KEY_EPOCH: bigint): void;
    static addRefOrderId(builder: flatbuffers.Builder, REF_ORDER_IDOffset: flatbuffers.Offset): void;
    static addSignatureAlgorithm(builder: flatbuffers.Builder, SIGNATURE_ALGORITHMOffset: flatbuffers.Offset): void;
    static addPrevOrderCids(builder: flatbuffers.Builder, PREV_ORDER_CIDSOffset: flatbuffers.Offset): void;
    static createPrevOrderCidsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startPrevOrderCidsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addCommitHashSha256(builder: flatbuffers.Builder, COMMIT_HASH_SHA256Offset: flatbuffers.Offset): void;
    static createCommitHashSha256Vector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startCommitHashSha256Vector(builder: flatbuffers.Builder, numElems: number): void;
    static addPayload(builder: flatbuffers.Builder, PAYLOADOffset: flatbuffers.Offset): void;
    static addEncryptionHeader(builder: flatbuffers.Builder, ENCRYPTION_HEADEROffset: flatbuffers.Offset): void;
    static addCiphertext(builder: flatbuffers.Builder, CIPHERTEXTOffset: flatbuffers.Offset): void;
    static createCiphertextVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startCiphertextVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSignature(builder: flatbuffers.Builder, SIGNATUREOffset: flatbuffers.Offset): void;
    static createSignatureVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startSignatureVector(builder: flatbuffers.Builder, numElems: number): void;
    static endORD(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishORDBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedORDBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): ORDT;
    unpackTo(_o: ORDT): void;
}
export declare class ORDT implements flatbuffers.IGeneratedObject {
    ORDER_ID: string | Uint8Array | null;
    SESSION_ID: string | Uint8Array | null;
    ROOM_ID: string | Uint8Array | null;
    FACTION_ID: string | Uint8Array | null;
    ISSUER_PUBKEY: string | Uint8Array | null;
    ISSUER_EPM_CID: string | Uint8Array | null;
    KIND: ordKind;
    PATCH_SCOPE: ordPatchScope;
    ENTITY_ID: string | Uint8Array | null;
    TURN_SEQ: bigint;
    LAMPORT_CLOCK: bigint;
    EFFECTIVE_EPOCH_TAI_MS: bigint;
    CREATED_AT: bigint;
    KEY_EPOCH: bigint;
    REF_ORDER_ID: string | Uint8Array | null;
    SIGNATURE_ALGORITHM: string | Uint8Array | null;
    PREV_ORDER_CIDS: (string)[];
    COMMIT_HASH_SHA256: (number)[];
    PAYLOAD: ORDPayloadT | null;
    ENCRYPTION_HEADER: ENCT | null;
    CIPHERTEXT: (number)[];
    SIGNATURE: (number)[];
    constructor(ORDER_ID?: string | Uint8Array | null, SESSION_ID?: string | Uint8Array | null, ROOM_ID?: string | Uint8Array | null, FACTION_ID?: string | Uint8Array | null, ISSUER_PUBKEY?: string | Uint8Array | null, ISSUER_EPM_CID?: string | Uint8Array | null, KIND?: ordKind, PATCH_SCOPE?: ordPatchScope, ENTITY_ID?: string | Uint8Array | null, TURN_SEQ?: bigint, LAMPORT_CLOCK?: bigint, EFFECTIVE_EPOCH_TAI_MS?: bigint, CREATED_AT?: bigint, KEY_EPOCH?: bigint, REF_ORDER_ID?: string | Uint8Array | null, SIGNATURE_ALGORITHM?: string | Uint8Array | null, PREV_ORDER_CIDS?: (string)[], COMMIT_HASH_SHA256?: (number)[], PAYLOAD?: ORDPayloadT | null, ENCRYPTION_HEADER?: ENCT | null, CIPHERTEXT?: (number)[], SIGNATURE?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ORD.d.ts.map