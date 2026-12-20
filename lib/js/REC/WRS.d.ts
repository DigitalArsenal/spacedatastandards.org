import * as flatbuffers from 'flatbuffers';
import { ENC, ENCT } from './ENC.js';
import { WRSPayload, WRSPayloadT } from './WRSPayload.js';
import { wrsKind } from './wrsKind.js';
/**
 * Ephemeral WebRTC Signaling & PTT Floor Control ($WRS)
 */
export declare class WRS implements flatbuffers.IUnpackableObject<WRST> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): WRS;
    static getRootAsWRS(bb: flatbuffers.ByteBuffer, obj?: WRS): WRS;
    static getSizePrefixedRootAsWRS(bb: flatbuffers.ByteBuffer, obj?: WRS): WRS;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Globally unique ephemeral signal identifier.
     */
    SIGNAL_ID(): string;
    SIGNAL_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Room identifier ($SRM.ROOM_ID).
     */
    ROOM_ID(): string;
    ROOM_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Sender signing public key hex.
     */
    FROM_PUBKEY(): string;
    FROM_PUBKEY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Target recipient signing public key hex (empty for room-wide PTT floor broadcasts).
     */
    TO_PUBKEY(): string | null;
    TO_PUBKEY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Signaling or PTT action kind.
     */
    KIND(): wrsKind;
    /**
     * Room content-key epoch used for encryption (0 for public plaintext rooms).
     */
    KEY_EPOCH(): bigint;
    /**
     * Wall-clock emission time in milliseconds since Unix epoch (UTC).
     */
    TIMESTAMP_MS(): bigint;
    /**
     * Expiration window in milliseconds after TIMESTAMP_MS (default 10000 ms).
     */
    TTL_MS(): number;
    /**
     * Signature algorithm identifier ("ml-dsa-65", "ml-dsa-87", "ed25519").
     */
    SIGNATURE_ALGORITHM(): string | null;
    SIGNATURE_ALGORITHM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Plaintext signaling payload (PUBLIC rooms only).
     */
    PAYLOAD(obj?: WRSPayload): WRSPayload | null;
    /**
     * Encryption header ($ENC with SYMMETRIC=AES_256_GCM) for E2EE rooms.
     */
    ENCRYPTION_HEADER(obj?: ENC): ENC | null;
    /**
     * AES-256-GCM ciphertext of serialized WRSPayload with ENCRYPTION_HEADER as AAD.
     */
    CIPHERTEXT(index: number): number | null;
    ciphertextLength(): number;
    ciphertextArray(): Uint8Array | null;
    /**
     * Signature over "$WRS\0" followed by canonical FlatBuffer bytes with SIGNATURE zeroed.
     */
    SIGNATURE(index: number): number | null;
    signatureLength(): number;
    signatureArray(): Uint8Array | null;
    static startWRS(builder: flatbuffers.Builder): void;
    static addSignalId(builder: flatbuffers.Builder, SIGNAL_IDOffset: flatbuffers.Offset): void;
    static addRoomId(builder: flatbuffers.Builder, ROOM_IDOffset: flatbuffers.Offset): void;
    static addFromPubkey(builder: flatbuffers.Builder, FROM_PUBKEYOffset: flatbuffers.Offset): void;
    static addToPubkey(builder: flatbuffers.Builder, TO_PUBKEYOffset: flatbuffers.Offset): void;
    static addKind(builder: flatbuffers.Builder, KIND: wrsKind): void;
    static addKeyEpoch(builder: flatbuffers.Builder, KEY_EPOCH: bigint): void;
    static addTimestampMs(builder: flatbuffers.Builder, TIMESTAMP_MS: bigint): void;
    static addTtlMs(builder: flatbuffers.Builder, TTL_MS: number): void;
    static addSignatureAlgorithm(builder: flatbuffers.Builder, SIGNATURE_ALGORITHMOffset: flatbuffers.Offset): void;
    static addPayload(builder: flatbuffers.Builder, PAYLOADOffset: flatbuffers.Offset): void;
    static addEncryptionHeader(builder: flatbuffers.Builder, ENCRYPTION_HEADEROffset: flatbuffers.Offset): void;
    static addCiphertext(builder: flatbuffers.Builder, CIPHERTEXTOffset: flatbuffers.Offset): void;
    static createCiphertextVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startCiphertextVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSignature(builder: flatbuffers.Builder, SIGNATUREOffset: flatbuffers.Offset): void;
    static createSignatureVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startSignatureVector(builder: flatbuffers.Builder, numElems: number): void;
    static endWRS(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishWRSBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedWRSBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): WRST;
    unpackTo(_o: WRST): void;
}
export declare class WRST implements flatbuffers.IGeneratedObject {
    SIGNAL_ID: string | Uint8Array | null;
    ROOM_ID: string | Uint8Array | null;
    FROM_PUBKEY: string | Uint8Array | null;
    TO_PUBKEY: string | Uint8Array | null;
    KIND: wrsKind;
    KEY_EPOCH: bigint;
    TIMESTAMP_MS: bigint;
    TTL_MS: number;
    SIGNATURE_ALGORITHM: string | Uint8Array | null;
    PAYLOAD: WRSPayloadT | null;
    ENCRYPTION_HEADER: ENCT | null;
    CIPHERTEXT: (number)[];
    SIGNATURE: (number)[];
    constructor(SIGNAL_ID?: string | Uint8Array | null, ROOM_ID?: string | Uint8Array | null, FROM_PUBKEY?: string | Uint8Array | null, TO_PUBKEY?: string | Uint8Array | null, KIND?: wrsKind, KEY_EPOCH?: bigint, TIMESTAMP_MS?: bigint, TTL_MS?: number, SIGNATURE_ALGORITHM?: string | Uint8Array | null, PAYLOAD?: WRSPayloadT | null, ENCRYPTION_HEADER?: ENCT | null, CIPHERTEXT?: (number)[], SIGNATURE?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=WRS.d.ts.map