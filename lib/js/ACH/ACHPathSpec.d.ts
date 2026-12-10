import * as flatbuffers from 'flatbuffers';
/**
 * One explicit ordered route of directed-link analysis IDs.
 */
export declare class ACHPathSpec implements flatbuffers.IUnpackableObject<ACHPathSpecT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ACHPathSpec;
    static getRootAsACHPathSpec(bb: flatbuffers.ByteBuffer, obj?: ACHPathSpec): ACHPathSpec;
    static getSizePrefixedRootAsACHPathSpec(bb: flatbuffers.ByteBuffer, obj?: ACHPathSpec): ACHPathSpec;
    PATH_ID(): string | null;
    PATH_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    LINK_ANALYSIS_IDS(index: number): string;
    LINK_ANALYSIS_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    linkAnalysisIdsLength(): number;
    static startACHPathSpec(builder: flatbuffers.Builder): void;
    static addPathId(builder: flatbuffers.Builder, PATH_IDOffset: flatbuffers.Offset): void;
    static addLinkAnalysisIds(builder: flatbuffers.Builder, LINK_ANALYSIS_IDSOffset: flatbuffers.Offset): void;
    static createLinkAnalysisIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startLinkAnalysisIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endACHPathSpec(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createACHPathSpec(builder: flatbuffers.Builder, PATH_IDOffset: flatbuffers.Offset, LINK_ANALYSIS_IDSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ACHPathSpecT;
    unpackTo(_o: ACHPathSpecT): void;
}
export declare class ACHPathSpecT implements flatbuffers.IGeneratedObject {
    PATH_ID: string | Uint8Array | null;
    LINK_ANALYSIS_IDS: (string)[];
    constructor(PATH_ID?: string | Uint8Array | null, LINK_ANALYSIS_IDS?: (string)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ACHPathSpec.d.ts.map