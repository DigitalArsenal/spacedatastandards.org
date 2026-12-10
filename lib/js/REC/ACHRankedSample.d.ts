import * as flatbuffers from 'flatbuffers';
/**
 * Preferred path sample at a retained epoch (maximizing minimum path margin).
 */
export declare class ACHRankedSample implements flatbuffers.IUnpackableObject<ACHRankedSampleT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ACHRankedSample;
    static getRootAsACHRankedSample(bb: flatbuffers.ByteBuffer, obj?: ACHRankedSample): ACHRankedSample;
    static getSizePrefixedRootAsACHRankedSample(bb: flatbuffers.ByteBuffer, obj?: ACHRankedSample): ACHRankedSample;
    TIME_S(): number;
    BEST_PATH_ID(): string | null;
    BEST_PATH_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    MIN_MARGIN_DB(): number;
    AVAILABLE_PATH_COUNT(): number;
    static startACHRankedSample(builder: flatbuffers.Builder): void;
    static addTimeS(builder: flatbuffers.Builder, TIME_S: number): void;
    static addBestPathId(builder: flatbuffers.Builder, BEST_PATH_IDOffset: flatbuffers.Offset): void;
    static addMinMarginDb(builder: flatbuffers.Builder, MIN_MARGIN_DB: number): void;
    static addAvailablePathCount(builder: flatbuffers.Builder, AVAILABLE_PATH_COUNT: number): void;
    static endACHRankedSample(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createACHRankedSample(builder: flatbuffers.Builder, TIME_S: number, BEST_PATH_IDOffset: flatbuffers.Offset, MIN_MARGIN_DB: number, AVAILABLE_PATH_COUNT: number): flatbuffers.Offset;
    unpack(): ACHRankedSampleT;
    unpackTo(_o: ACHRankedSampleT): void;
}
export declare class ACHRankedSampleT implements flatbuffers.IGeneratedObject {
    TIME_S: number;
    BEST_PATH_ID: string | Uint8Array | null;
    MIN_MARGIN_DB: number;
    AVAILABLE_PATH_COUNT: number;
    constructor(TIME_S?: number, BEST_PATH_ID?: string | Uint8Array | null, MIN_MARGIN_DB?: number, AVAILABLE_PATH_COUNT?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ACHRankedSample.d.ts.map