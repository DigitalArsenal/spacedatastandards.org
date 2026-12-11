import * as flatbuffers from 'flatbuffers';
/**
 * Exact bytes and when they became available to the evidence-producing
 * system. CID uses CIDv1/raw/sha2-256; a record includes its size prefix.
 * -1 means unknown, never a substitute for an epoch or file modification
 * time. The producer must retain the acquisition/publication receipt.
 */
export declare class XMTAvailableContent implements flatbuffers.IUnpackableObject<XMTAvailableContentT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): XMTAvailableContent;
    static getRootAsXMTAvailableContent(bb: flatbuffers.ByteBuffer, obj?: XMTAvailableContent): XMTAvailableContent;
    static getSizePrefixedRootAsXMTAvailableContent(bb: flatbuffers.ByteBuffer, obj?: XMTAvailableContent): XMTAvailableContent;
    CID(): string | null;
    CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    AVAILABLE_AT_MS(): bigint;
    static startXMTAvailableContent(builder: flatbuffers.Builder): void;
    static addCid(builder: flatbuffers.Builder, CIDOffset: flatbuffers.Offset): void;
    static addAvailableAtMs(builder: flatbuffers.Builder, AVAILABLE_AT_MS: bigint): void;
    static endXMTAvailableContent(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createXMTAvailableContent(builder: flatbuffers.Builder, CIDOffset: flatbuffers.Offset, AVAILABLE_AT_MS: bigint): flatbuffers.Offset;
    unpack(): XMTAvailableContentT;
    unpackTo(_o: XMTAvailableContentT): void;
}
export declare class XMTAvailableContentT implements flatbuffers.IGeneratedObject {
    CID: string | Uint8Array | null;
    AVAILABLE_AT_MS: bigint;
    constructor(CID?: string | Uint8Array | null, AVAILABLE_AT_MS?: bigint);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=XMTAvailableContent.d.ts.map