import * as flatbuffers from 'flatbuffers';
/**
 * Covariance of whole arcs, for observations whose errors are correlated
 * between epochs. Each is the lower triangle, row by row, of a square matrix
 * with six rows per epoch (x, y, z, km; x, y, z rates, km/s) in time order.
 * The two arcs are independent of each other.
 */
export declare class OXCArcCovariance implements flatbuffers.IUnpackableObject<OXCArcCovarianceT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OXCArcCovariance;
    static getRootAsOXCArcCovariance(bb: flatbuffers.ByteBuffer, obj?: OXCArcCovariance): OXCArcCovariance;
    static getSizePrefixedRootAsOXCArcCovariance(bb: flatbuffers.ByteBuffer, obj?: OXCArcCovariance): OXCArcCovariance;
    FIT_LTM(index: number): number | null;
    fitLtmLength(): number;
    fitLtmArray(): Float64Array | null;
    HOLDOUT_LTM(index: number): number | null;
    holdoutLtmLength(): number;
    holdoutLtmArray(): Float64Array | null;
    static startOXCArcCovariance(builder: flatbuffers.Builder): void;
    static addFitLtm(builder: flatbuffers.Builder, FIT_LTMOffset: flatbuffers.Offset): void;
    static createFitLtmVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createFitLtmVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startFitLtmVector(builder: flatbuffers.Builder, numElems: number): void;
    static addHoldoutLtm(builder: flatbuffers.Builder, HOLDOUT_LTMOffset: flatbuffers.Offset): void;
    static createHoldoutLtmVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createHoldoutLtmVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startHoldoutLtmVector(builder: flatbuffers.Builder, numElems: number): void;
    static endOXCArcCovariance(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createOXCArcCovariance(builder: flatbuffers.Builder, FIT_LTMOffset: flatbuffers.Offset, HOLDOUT_LTMOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): OXCArcCovarianceT;
    unpackTo(_o: OXCArcCovarianceT): void;
}
export declare class OXCArcCovarianceT implements flatbuffers.IGeneratedObject {
    FIT_LTM: (number)[];
    HOLDOUT_LTM: (number)[];
    constructor(FIT_LTM?: (number)[], HOLDOUT_LTM?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OXCArcCovariance.d.ts.map