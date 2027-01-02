import * as flatbuffers from 'flatbuffers';
/**
 * One area-weighted percentile over AREA_VALUE_M2.
 */
export declare class ZNSPercentile implements flatbuffers.IUnpackableObject<ZNSPercentileT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ZNSPercentile;
    static getRootAsZNSPercentile(bb: flatbuffers.ByteBuffer, obj?: ZNSPercentile): ZNSPercentile;
    static getSizePrefixedRootAsZNSPercentile(bb: flatbuffers.ByteBuffer, obj?: ZNSPercentile): ZNSPercentile;
    /**
     * Percentile, 0 to 100.
     */
    PERCENT(): number;
    /**
     * Lower bound, in UNITS. NaN when that end is open.
     */
    LOWER(): number;
    /**
     * Upper bound, in UNITS. NaN when that end is open.
     */
    UPPER(): number;
    static startZNSPercentile(builder: flatbuffers.Builder): void;
    static addPercent(builder: flatbuffers.Builder, PERCENT: number): void;
    static addLower(builder: flatbuffers.Builder, LOWER: number): void;
    static addUpper(builder: flatbuffers.Builder, UPPER: number): void;
    static endZNSPercentile(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createZNSPercentile(builder: flatbuffers.Builder, PERCENT: number, LOWER: number, UPPER: number): flatbuffers.Offset;
    unpack(): ZNSPercentileT;
    unpackTo(_o: ZNSPercentileT): void;
}
export declare class ZNSPercentileT implements flatbuffers.IGeneratedObject {
    PERCENT: number;
    LOWER: number;
    UPPER: number;
    constructor(PERCENT?: number, LOWER?: number, UPPER?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ZNSPercentile.d.ts.map