import * as flatbuffers from 'flatbuffers';
/**
 * One interval of the block when the measure's condition did not hold.
 */
export declare class MSRGap implements flatbuffers.IUnpackableObject<MSRGapT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): MSRGap;
    static getRootAsMSRGap(bb: flatbuffers.ByteBuffer, obj?: MSRGap): MSRGap;
    static getSizePrefixedRootAsMSRGap(bb: flatbuffers.ByteBuffer, obj?: MSRGap): MSRGap;
    /**
     * Its edges, cut at the block's edges.
     */
    START_TIME(): string | null;
    START_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    STOP_TIME(): string | null;
    STOP_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * STOP_TIME minus START_TIME, in seconds.
     */
    DURATION_S(): number;
    static startMSRGap(builder: flatbuffers.Builder): void;
    static addStartTime(builder: flatbuffers.Builder, START_TIMEOffset: flatbuffers.Offset): void;
    static addStopTime(builder: flatbuffers.Builder, STOP_TIMEOffset: flatbuffers.Offset): void;
    static addDurationS(builder: flatbuffers.Builder, DURATION_S: number): void;
    static endMSRGap(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createMSRGap(builder: flatbuffers.Builder, START_TIMEOffset: flatbuffers.Offset, STOP_TIMEOffset: flatbuffers.Offset, DURATION_S: number): flatbuffers.Offset;
    unpack(): MSRGapT;
    unpackTo(_o: MSRGapT): void;
}
export declare class MSRGapT implements flatbuffers.IGeneratedObject {
    START_TIME: string | Uint8Array | null;
    STOP_TIME: string | Uint8Array | null;
    DURATION_S: number;
    constructor(START_TIME?: string | Uint8Array | null, STOP_TIME?: string | Uint8Array | null, DURATION_S?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=MSRGap.d.ts.map