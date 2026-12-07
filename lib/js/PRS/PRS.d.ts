import * as flatbuffers from 'flatbuffers';
import { ENC, ENCT } from './ENC.js';
import { PRSPayload, PRSPayloadT } from './PRSPayload.js';
/**
 * Ephemeral Room Presence & Presenter State ($PRS)
 */
export declare class PRS implements flatbuffers.IUnpackableObject<PRST> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PRS;
    static getRootAsPRS(bb: flatbuffers.ByteBuffer, obj?: PRS): PRS;
    static getSizePrefixedRootAsPRS(bb: flatbuffers.ByteBuffer, obj?: PRS): PRS;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Room identifier ($SRM.ROOM_ID).
     */
    ROOM_ID(): string;
    ROOM_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Author signing public key hex.
     */
    AUTHOR_PUBKEY(): string;
    AUTHOR_PUBKEY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Room content-key epoch used for encryption (0 for public plaintext rooms).
     */
    KEY_EPOCH(): bigint;
    /**
     * Unix timestamp in milliseconds when this presence frame was emitted.
     */
    TIMESTAMP_MS(): bigint;
    /**
     * Expiration window in milliseconds after TIMESTAMP_MS (default 15000 ms).
     */
    TTL_MS(): number;
    /**
     * Signature algorithm identifier ("ed25519", "ml-dsa-65"). Empty defaults to "ed25519".
     */
    SIGNATURE_ALGORITHM(): string | null;
    SIGNATURE_ALGORITHM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Plaintext presence payload (PUBLIC rooms only).
     */
    PAYLOAD(obj?: PRSPayload): PRSPayload | null;
    /**
     * Encryption header ($ENC with SYMMETRIC=AES_256_GCM) for E2EE rooms.
     */
    ENCRYPTION_HEADER(obj?: ENC): ENC | null;
    /**
     * AES-256-GCM ciphertext of serialized PRSPayload with ENCRYPTION_HEADER as AAD.
     */
    CIPHERTEXT(index: number): number | null;
    ciphertextLength(): number;
    ciphertextArray(): Uint8Array | null;
    /**
     * Author signature over "$PRS\0" followed by canonical FlatBuffer bytes with SIGNATURE zeroed.
     */
    SIGNATURE(index: number): number | null;
    signatureLength(): number;
    signatureArray(): Uint8Array | null;
    static startPRS(builder: flatbuffers.Builder): void;
    static addRoomId(builder: flatbuffers.Builder, ROOM_IDOffset: flatbuffers.Offset): void;
    static addAuthorPubkey(builder: flatbuffers.Builder, AUTHOR_PUBKEYOffset: flatbuffers.Offset): void;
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
    static endPRS(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishPRSBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedPRSBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): PRST;
    unpackTo(_o: PRST): void;
}
export declare class PRST implements flatbuffers.IGeneratedObject {
    ROOM_ID: string | Uint8Array | null;
    AUTHOR_PUBKEY: string | Uint8Array | null;
    KEY_EPOCH: bigint;
    TIMESTAMP_MS: bigint;
    TTL_MS: number;
    SIGNATURE_ALGORITHM: string | Uint8Array | null;
    PAYLOAD: PRSPayloadT | null;
    ENCRYPTION_HEADER: ENCT | null;
    CIPHERTEXT: (number)[];
    SIGNATURE: (number)[];
    constructor(ROOM_ID?: string | Uint8Array | null, AUTHOR_PUBKEY?: string | Uint8Array | null, KEY_EPOCH?: bigint, TIMESTAMP_MS?: bigint, TTL_MS?: number, SIGNATURE_ALGORITHM?: string | Uint8Array | null, PAYLOAD?: PRSPayloadT | null, ENCRYPTION_HEADER?: ENCT | null, CIPHERTEXT?: (number)[], SIGNATURE?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PRS.d.ts.map