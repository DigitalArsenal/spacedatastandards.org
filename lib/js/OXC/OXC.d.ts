import * as flatbuffers from 'flatbuffers';
import { OXCArcCovariance, OXCArcCovarianceT } from './OXCArcCovariance.js';
import { OXCComparison, OXCComparisonT } from './OXCComparison.js';
import { OXCDrawMargin, OXCDrawMarginT } from './OXCDrawMargin.js';
import { OXCDrawRequest, OXCDrawRequestT } from './OXCDrawRequest.js';
import { OXCDrawScore, OXCDrawScoreT } from './OXCDrawScore.js';
/**
 * Orbit Explanation Comparison
 */
export declare class OXC implements flatbuffers.IUnpackableObject<OXCT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OXC;
    static getRootAsOXC(bb: flatbuffers.ByteBuffer, obj?: OXC): OXC;
    static getSizePrefixedRootAsOXC(bb: flatbuffers.ByteBuffer, obj?: OXC): OXC;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Identifier the producer gives the record; empty when it gives none.
     */
    COMPARISON_ID(): string | null;
    COMPARISON_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    ARC_COVARIANCE(obj?: OXCArcCovariance): OXCArcCovariance | null;
    COMPARISON(obj?: OXCComparison): OXCComparison | null;
    DRAW_REQUEST(obj?: OXCDrawRequest): OXCDrawRequest | null;
    DRAW_SCORE(obj?: OXCDrawScore): OXCDrawScore | null;
    DRAW_MARGIN(obj?: OXCDrawMargin): OXCDrawMargin | null;
    static startOXC(builder: flatbuffers.Builder): void;
    static addComparisonId(builder: flatbuffers.Builder, COMPARISON_IDOffset: flatbuffers.Offset): void;
    static addArcCovariance(builder: flatbuffers.Builder, ARC_COVARIANCEOffset: flatbuffers.Offset): void;
    static addComparison(builder: flatbuffers.Builder, COMPARISONOffset: flatbuffers.Offset): void;
    static addDrawRequest(builder: flatbuffers.Builder, DRAW_REQUESTOffset: flatbuffers.Offset): void;
    static addDrawScore(builder: flatbuffers.Builder, DRAW_SCOREOffset: flatbuffers.Offset): void;
    static addDrawMargin(builder: flatbuffers.Builder, DRAW_MARGINOffset: flatbuffers.Offset): void;
    static endOXC(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishOXCBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedOXCBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): OXCT;
    unpackTo(_o: OXCT): void;
}
export declare class OXCT implements flatbuffers.IGeneratedObject {
    COMPARISON_ID: string | Uint8Array | null;
    ARC_COVARIANCE: OXCArcCovarianceT | null;
    COMPARISON: OXCComparisonT | null;
    DRAW_REQUEST: OXCDrawRequestT | null;
    DRAW_SCORE: OXCDrawScoreT | null;
    DRAW_MARGIN: OXCDrawMarginT | null;
    constructor(COMPARISON_ID?: string | Uint8Array | null, ARC_COVARIANCE?: OXCArcCovarianceT | null, COMPARISON?: OXCComparisonT | null, DRAW_REQUEST?: OXCDrawRequestT | null, DRAW_SCORE?: OXCDrawScoreT | null, DRAW_MARGIN?: OXCDrawMarginT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OXC.d.ts.map