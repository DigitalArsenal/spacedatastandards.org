import * as flatbuffers from 'flatbuffers';
/**
 * One retrieval of the source identified by the enclosing PVN.
 */
export declare class PVNSourceReceipt implements flatbuffers.IUnpackableObject<PVNSourceReceiptT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVNSourceReceipt;
    static getRootAsPVNSourceReceipt(bb: flatbuffers.ByteBuffer, obj?: PVNSourceReceipt): PVNSourceReceipt;
    static getSizePrefixedRootAsPVNSourceReceipt(bb: flatbuffers.ByteBuffer, obj?: PVNSourceReceipt): PVNSourceReceipt;
    /**
     * RFC 3339 UTC time of retrieval with three fractional digits.
     */
    RETRIEVED_AT(): string | null;
    RETRIEVED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * SHA-256 of the exact bytes retrieved, in 64 lowercase hexadecimal characters.
     */
    SOURCE_SHA256(): string | null;
    SOURCE_SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Number of bytes covered by SOURCE_SHA256, including only the bytes
     * received for a range request.
     */
    SOURCE_BYTES(): bigint;
    /**
     * Public location of the retrieved material, free of access credentials.
     */
    SOURCE_URL(): string | null;
    SOURCE_URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Verbatim revision, edition or update marker when the source supplies one.
     */
    SOURCE_VERSION(): string | null;
    SOURCE_VERSION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startPVNSourceReceipt(builder: flatbuffers.Builder): void;
    static addRetrievedAt(builder: flatbuffers.Builder, RETRIEVED_ATOffset: flatbuffers.Offset): void;
    static addSourceSha256(builder: flatbuffers.Builder, SOURCE_SHA256Offset: flatbuffers.Offset): void;
    static addSourceBytes(builder: flatbuffers.Builder, SOURCE_BYTES: bigint): void;
    static addSourceUrl(builder: flatbuffers.Builder, SOURCE_URLOffset: flatbuffers.Offset): void;
    static addSourceVersion(builder: flatbuffers.Builder, SOURCE_VERSIONOffset: flatbuffers.Offset): void;
    static endPVNSourceReceipt(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPVNSourceReceipt(builder: flatbuffers.Builder, RETRIEVED_ATOffset: flatbuffers.Offset, SOURCE_SHA256Offset: flatbuffers.Offset, SOURCE_BYTES: bigint, SOURCE_URLOffset: flatbuffers.Offset, SOURCE_VERSIONOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): PVNSourceReceiptT;
    unpackTo(_o: PVNSourceReceiptT): void;
}
export declare class PVNSourceReceiptT implements flatbuffers.IGeneratedObject {
    RETRIEVED_AT: string | Uint8Array | null;
    SOURCE_SHA256: string | Uint8Array | null;
    SOURCE_BYTES: bigint;
    SOURCE_URL: string | Uint8Array | null;
    SOURCE_VERSION: string | Uint8Array | null;
    constructor(RETRIEVED_AT?: string | Uint8Array | null, SOURCE_SHA256?: string | Uint8Array | null, SOURCE_BYTES?: bigint, SOURCE_URL?: string | Uint8Array | null, SOURCE_VERSION?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVNSourceReceipt.d.ts.map