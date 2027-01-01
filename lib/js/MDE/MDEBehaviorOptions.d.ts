import * as flatbuffers from 'flatbuffers';
/**
 * Settings of fitting behaviour models and predicting burns from them.
 */
export declare class MDEBehaviorOptions implements flatbuffers.IUnpackableObject<MDEBehaviorOptionsT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): MDEBehaviorOptions;
    static getRootAsMDEBehaviorOptions(bb: flatbuffers.ByteBuffer, obj?: MDEBehaviorOptions): MDEBehaviorOptions;
    static getSizePrefixedRootAsMDEBehaviorOptions(bb: flatbuffers.ByteBuffer, obj?: MDEBehaviorOptions): MDEBehaviorOptions;
    /**
     * Nothing later than this is used in a fit, Unix ms; 0 = all input.
     */
    FIT_EPOCH_MS(): bigint;
    /**
     * Window of the predicted $MNV records, Unix ms; both 0 = fit only.
     */
    PREDICT_FROM_MS(): bigint;
    PREDICT_TO_MS(): bigint;
    static startMDEBehaviorOptions(builder: flatbuffers.Builder): void;
    static addFitEpochMs(builder: flatbuffers.Builder, FIT_EPOCH_MS: bigint): void;
    static addPredictFromMs(builder: flatbuffers.Builder, PREDICT_FROM_MS: bigint): void;
    static addPredictToMs(builder: flatbuffers.Builder, PREDICT_TO_MS: bigint): void;
    static endMDEBehaviorOptions(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createMDEBehaviorOptions(builder: flatbuffers.Builder, FIT_EPOCH_MS: bigint, PREDICT_FROM_MS: bigint, PREDICT_TO_MS: bigint): flatbuffers.Offset;
    unpack(): MDEBehaviorOptionsT;
    unpackTo(_o: MDEBehaviorOptionsT): void;
}
export declare class MDEBehaviorOptionsT implements flatbuffers.IGeneratedObject {
    FIT_EPOCH_MS: bigint;
    PREDICT_FROM_MS: bigint;
    PREDICT_TO_MS: bigint;
    constructor(FIT_EPOCH_MS?: bigint, PREDICT_FROM_MS?: bigint, PREDICT_TO_MS?: bigint);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=MDEBehaviorOptions.d.ts.map