import * as flatbuffers from 'flatbuffers';
/**
 * One predictive draw: a prediction of the observed vector and its covariance.
 */
export declare class OXCDraw implements flatbuffers.IUnpackableObject<OXCDrawT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OXCDraw;
    static getRootAsOXCDraw(bb: flatbuffers.ByteBuffer, obj?: OXCDraw): OXCDraw;
    static getSizePrefixedRootAsOXCDraw(bb: flatbuffers.ByteBuffer, obj?: OXCDraw): OXCDraw;
    /**
     * Relative weight, above zero; the weights need not sum to 1.
     */
    WEIGHT(): number;
    /**
     * One value per sample.
     */
    PREDICTION(index: number): number | null;
    predictionLength(): number;
    predictionArray(): Float64Array | null;
    /**
     * Lower triangle, row by row, of the draw's covariance.
     */
    COVARIANCE_LTM(index: number): number | null;
    covarianceLtmLength(): number;
    covarianceLtmArray(): Float64Array | null;
    static startOXCDraw(builder: flatbuffers.Builder): void;
    static addWeight(builder: flatbuffers.Builder, WEIGHT: number): void;
    static addPrediction(builder: flatbuffers.Builder, PREDICTIONOffset: flatbuffers.Offset): void;
    static createPredictionVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createPredictionVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startPredictionVector(builder: flatbuffers.Builder, numElems: number): void;
    static addCovarianceLtm(builder: flatbuffers.Builder, COVARIANCE_LTMOffset: flatbuffers.Offset): void;
    static createCovarianceLtmVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createCovarianceLtmVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startCovarianceLtmVector(builder: flatbuffers.Builder, numElems: number): void;
    static endOXCDraw(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createOXCDraw(builder: flatbuffers.Builder, WEIGHT: number, PREDICTIONOffset: flatbuffers.Offset, COVARIANCE_LTMOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): OXCDrawT;
    unpackTo(_o: OXCDrawT): void;
}
export declare class OXCDrawT implements flatbuffers.IGeneratedObject {
    WEIGHT: number;
    PREDICTION: (number)[];
    COVARIANCE_LTM: (number)[];
    constructor(WEIGHT?: number, PREDICTION?: (number)[], COVARIANCE_LTM?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OXCDraw.d.ts.map