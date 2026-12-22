import * as flatbuffers from 'flatbuffers';
/**
 * The difference between two scores of the same observations on the same
 * draws, and its Monte Carlo standard error. It says nothing about a
 * threshold.
 */
export declare class OXCDrawMargin implements flatbuffers.IUnpackableObject<OXCDrawMarginT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OXCDrawMargin;
    static getRootAsOXCDrawMargin(bb: flatbuffers.ByteBuffer, obj?: OXCDrawMargin): OXCDrawMargin;
    static getSizePrefixedRootAsOXCDrawMargin(bb: flatbuffers.ByteBuffer, obj?: OXCDrawMargin): OXCDrawMargin;
    ARC_ID(): string | null;
    ARC_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * LOG_SCORE of the first less that of the second.
     */
    LOG_SCORE_MARGIN(): number;
    STANDARD_ERROR(): number;
    DRAW_COUNT(): number;
    static startOXCDrawMargin(builder: flatbuffers.Builder): void;
    static addArcId(builder: flatbuffers.Builder, ARC_IDOffset: flatbuffers.Offset): void;
    static addLogScoreMargin(builder: flatbuffers.Builder, LOG_SCORE_MARGIN: number): void;
    static addStandardError(builder: flatbuffers.Builder, STANDARD_ERROR: number): void;
    static addDrawCount(builder: flatbuffers.Builder, DRAW_COUNT: number): void;
    static endOXCDrawMargin(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createOXCDrawMargin(builder: flatbuffers.Builder, ARC_IDOffset: flatbuffers.Offset, LOG_SCORE_MARGIN: number, STANDARD_ERROR: number, DRAW_COUNT: number): flatbuffers.Offset;
    unpack(): OXCDrawMarginT;
    unpackTo(_o: OXCDrawMarginT): void;
}
export declare class OXCDrawMarginT implements flatbuffers.IGeneratedObject {
    ARC_ID: string | Uint8Array | null;
    LOG_SCORE_MARGIN: number;
    STANDARD_ERROR: number;
    DRAW_COUNT: number;
    constructor(ARC_ID?: string | Uint8Array | null, LOG_SCORE_MARGIN?: number, STANDARD_ERROR?: number, DRAW_COUNT?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OXCDrawMargin.d.ts.map