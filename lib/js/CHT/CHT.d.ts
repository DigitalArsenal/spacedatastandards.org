import * as flatbuffers from 'flatbuffers';
import { CHTBody, CHTBodyT } from './CHTBody.js';
import { ENC, ENCT } from './ENC.js';
import { chtMessageKind } from './chtMessageKind.js';
/**
 * Social Chat & Collaboration Message ($CHT)
 */
export declare class CHT implements flatbuffers.IUnpackableObject<CHTT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CHT;
    static getRootAsCHT(bb: flatbuffers.ByteBuffer, obj?: CHT): CHT;
    static getSizePrefixedRootAsCHT(bb: flatbuffers.ByteBuffer, obj?: CHT): CHT;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Author-scoped unique message identifier: "<16-hex-prefix-of-AUTHOR_PUBKEY>:<ULID>".
     * Prevents cross-author identifier collisions and ensures idempotent deduplication.
     */
    MESSAGE_ID(): string;
    MESSAGE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Room identifier ($SRM.ROOM_ID) this message belongs to.
     */
    ROOM_ID(): string;
    ROOM_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Author signing public key hex.
     */
    AUTHOR_PUBKEY(): string;
    AUTHOR_PUBKEY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Optional IPFS CID of the author's $EPM profile snapshot at publish time.
     */
    AUTHOR_EPM_CID(): string | null;
    AUTHOR_EPM_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Kind of chat message or collaboration event.
     */
    KIND(): chtMessageKind;
    /**
     * Parent root message identifier for threaded replies (empty for top-level messages).
     */
    THREAD_ROOT_ID(): string | null;
    THREAD_ROOT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Referenced message identifier for REACTION, EDIT, or TOMBSTONE.
     */
    TARGET_MESSAGE_ID(): string | null;
    TARGET_MESSAGE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Room content-key epoch used for encryption (0 for public plaintext rooms).
     */
    KEY_EPOCH(): bigint;
    /**
     * Monotonic Lamport logical clock for deterministic total ordering across peers.
     */
    LAMPORT_CLOCK(): bigint;
    /**
     * Unix timestamp in milliseconds when the message was authored.
     */
    CREATED_AT(): bigint;
    /**
     * Signature algorithm identifier ("ed25519", "ml-dsa-65"). Empty defaults to "ed25519".
     */
    SIGNATURE_ALGORITHM(): string | null;
    SIGNATURE_ALGORITHM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Up to 4 causal parent message CIDs (latest known room heads when authored)
     * for Merkle-DAG completeness checks and IPFS Bitswap gap-filling.
     */
    PREV_MESSAGE_CIDS(index: number): string;
    PREV_MESSAGE_CIDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    prevMessageCidsLength(): number;
    /**
     * Plaintext message payload (PUBLIC rooms only).
     */
    BODY(obj?: CHTBody): CHTBody | null;
    /**
     * Encryption header ($ENC with SYMMETRIC=AES_256_GCM) for E2EE rooms.
     */
    ENCRYPTION_HEADER(obj?: ENC): ENC | null;
    /**
     * AES-256-GCM ciphertext of serialized CHTBody with ENCRYPTION_HEADER as AAD.
     */
    CIPHERTEXT(index: number): number | null;
    ciphertextLength(): number;
    ciphertextArray(): Uint8Array | null;
    /**
     * Author signature over "$CHT\0" followed by canonical FlatBuffer bytes with SIGNATURE zeroed.
     */
    SIGNATURE(index: number): number | null;
    signatureLength(): number;
    signatureArray(): Uint8Array | null;
    static startCHT(builder: flatbuffers.Builder): void;
    static addMessageId(builder: flatbuffers.Builder, MESSAGE_IDOffset: flatbuffers.Offset): void;
    static addRoomId(builder: flatbuffers.Builder, ROOM_IDOffset: flatbuffers.Offset): void;
    static addAuthorPubkey(builder: flatbuffers.Builder, AUTHOR_PUBKEYOffset: flatbuffers.Offset): void;
    static addAuthorEpmCid(builder: flatbuffers.Builder, AUTHOR_EPM_CIDOffset: flatbuffers.Offset): void;
    static addKind(builder: flatbuffers.Builder, KIND: chtMessageKind): void;
    static addThreadRootId(builder: flatbuffers.Builder, THREAD_ROOT_IDOffset: flatbuffers.Offset): void;
    static addTargetMessageId(builder: flatbuffers.Builder, TARGET_MESSAGE_IDOffset: flatbuffers.Offset): void;
    static addKeyEpoch(builder: flatbuffers.Builder, KEY_EPOCH: bigint): void;
    static addLamportClock(builder: flatbuffers.Builder, LAMPORT_CLOCK: bigint): void;
    static addCreatedAt(builder: flatbuffers.Builder, CREATED_AT: bigint): void;
    static addSignatureAlgorithm(builder: flatbuffers.Builder, SIGNATURE_ALGORITHMOffset: flatbuffers.Offset): void;
    static addPrevMessageCids(builder: flatbuffers.Builder, PREV_MESSAGE_CIDSOffset: flatbuffers.Offset): void;
    static createPrevMessageCidsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startPrevMessageCidsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addBody(builder: flatbuffers.Builder, BODYOffset: flatbuffers.Offset): void;
    static addEncryptionHeader(builder: flatbuffers.Builder, ENCRYPTION_HEADEROffset: flatbuffers.Offset): void;
    static addCiphertext(builder: flatbuffers.Builder, CIPHERTEXTOffset: flatbuffers.Offset): void;
    static createCiphertextVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startCiphertextVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSignature(builder: flatbuffers.Builder, SIGNATUREOffset: flatbuffers.Offset): void;
    static createSignatureVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startSignatureVector(builder: flatbuffers.Builder, numElems: number): void;
    static endCHT(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishCHTBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedCHTBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): CHTT;
    unpackTo(_o: CHTT): void;
}
export declare class CHTT implements flatbuffers.IGeneratedObject {
    MESSAGE_ID: string | Uint8Array | null;
    ROOM_ID: string | Uint8Array | null;
    AUTHOR_PUBKEY: string | Uint8Array | null;
    AUTHOR_EPM_CID: string | Uint8Array | null;
    KIND: chtMessageKind;
    THREAD_ROOT_ID: string | Uint8Array | null;
    TARGET_MESSAGE_ID: string | Uint8Array | null;
    KEY_EPOCH: bigint;
    LAMPORT_CLOCK: bigint;
    CREATED_AT: bigint;
    SIGNATURE_ALGORITHM: string | Uint8Array | null;
    PREV_MESSAGE_CIDS: (string)[];
    BODY: CHTBodyT | null;
    ENCRYPTION_HEADER: ENCT | null;
    CIPHERTEXT: (number)[];
    SIGNATURE: (number)[];
    constructor(MESSAGE_ID?: string | Uint8Array | null, ROOM_ID?: string | Uint8Array | null, AUTHOR_PUBKEY?: string | Uint8Array | null, AUTHOR_EPM_CID?: string | Uint8Array | null, KIND?: chtMessageKind, THREAD_ROOT_ID?: string | Uint8Array | null, TARGET_MESSAGE_ID?: string | Uint8Array | null, KEY_EPOCH?: bigint, LAMPORT_CLOCK?: bigint, CREATED_AT?: bigint, SIGNATURE_ALGORITHM?: string | Uint8Array | null, PREV_MESSAGE_CIDS?: (string)[], BODY?: CHTBodyT | null, ENCRYPTION_HEADER?: ENCT | null, CIPHERTEXT?: (number)[], SIGNATURE?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CHT.d.ts.map