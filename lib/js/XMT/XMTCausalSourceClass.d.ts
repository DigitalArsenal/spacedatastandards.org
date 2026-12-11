import * as flatbuffers from 'flatbuffers';
/**
 * Source identifiers belonging to one registered source class. Classes
 * are tested in order; an unlisted source has class "third-party".
 */
export declare class XMTCausalSourceClass implements flatbuffers.IUnpackableObject<XMTCausalSourceClassT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): XMTCausalSourceClass;
    static getRootAsXMTCausalSourceClass(bb: flatbuffers.ByteBuffer, obj?: XMTCausalSourceClass): XMTCausalSourceClass;
    static getSizePrefixedRootAsXMTCausalSourceClass(bb: flatbuffers.ByteBuffer, obj?: XMTCausalSourceClass): XMTCausalSourceClass;
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SOURCE_IDS(index: number): string;
    SOURCE_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    sourceIdsLength(): number;
    static startXMTCausalSourceClass(builder: flatbuffers.Builder): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addSourceIds(builder: flatbuffers.Builder, SOURCE_IDSOffset: flatbuffers.Offset): void;
    static createSourceIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSourceIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endXMTCausalSourceClass(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createXMTCausalSourceClass(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset, SOURCE_IDSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): XMTCausalSourceClassT;
    unpackTo(_o: XMTCausalSourceClassT): void;
}
export declare class XMTCausalSourceClassT implements flatbuffers.IGeneratedObject {
    NAME: string | Uint8Array | null;
    SOURCE_IDS: (string)[];
    constructor(NAME?: string | Uint8Array | null, SOURCE_IDS?: (string)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=XMTCausalSourceClass.d.ts.map