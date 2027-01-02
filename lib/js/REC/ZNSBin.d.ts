import * as flatbuffers from 'flatbuffers';
/**
 * One histogram bin: one interval or class of the layer.
 */
export declare class ZNSBin implements flatbuffers.IUnpackableObject<ZNSBinT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ZNSBin;
    static getRootAsZNSBin(bb: flatbuffers.ByteBuffer, obj?: ZNSBin): ZNSBin;
    static getSizePrefixedRootAsZNSBin(bb: flatbuffers.ByteBuffer, obj?: ZNSBin): ZNSBin;
    /**
     * Lower bound, in UNITS. NaN on an open lower end, and on a class.
     */
    MIN_VALUE(): number;
    /**
     * Upper bound, in UNITS. NaN on an open upper end, and on a class.
     */
    MAX_VALUE(): number;
    /**
     * Whether MIN_VALUE itself falls in this bin.
     */
    MIN_INCLUSIVE(): boolean;
    /**
     * Whether MAX_VALUE itself falls in this bin.
     */
    MAX_INCLUSIVE(): boolean;
    /**
     * Publisher's class name, verbatim. A bin with a name and both bounds NaN is a class.
     */
    CLASS_NAME(): string | null;
    CLASS_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Source color, 0xRRGGBBAA. Meaningful only when COLOR_TABLE_ID is stated.
     */
    COLOR_RGBA(): number;
    /**
     * Ground area in this bin, square meters.
     */
    AREA_M2(): number;
    /**
     * Pixels of this bin that lie at least partly inside the boundary.
     */
    PIXEL_COUNT(): bigint;
    static startZNSBin(builder: flatbuffers.Builder): void;
    static addMinValue(builder: flatbuffers.Builder, MIN_VALUE: number): void;
    static addMaxValue(builder: flatbuffers.Builder, MAX_VALUE: number): void;
    static addMinInclusive(builder: flatbuffers.Builder, MIN_INCLUSIVE: boolean): void;
    static addMaxInclusive(builder: flatbuffers.Builder, MAX_INCLUSIVE: boolean): void;
    static addClassName(builder: flatbuffers.Builder, CLASS_NAMEOffset: flatbuffers.Offset): void;
    static addColorRgba(builder: flatbuffers.Builder, COLOR_RGBA: number): void;
    static addAreaM2(builder: flatbuffers.Builder, AREA_M2: number): void;
    static addPixelCount(builder: flatbuffers.Builder, PIXEL_COUNT: bigint): void;
    static endZNSBin(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createZNSBin(builder: flatbuffers.Builder, MIN_VALUE: number, MAX_VALUE: number, MIN_INCLUSIVE: boolean, MAX_INCLUSIVE: boolean, CLASS_NAMEOffset: flatbuffers.Offset, COLOR_RGBA: number, AREA_M2: number, PIXEL_COUNT: bigint): flatbuffers.Offset;
    unpack(): ZNSBinT;
    unpackTo(_o: ZNSBinT): void;
}
export declare class ZNSBinT implements flatbuffers.IGeneratedObject {
    MIN_VALUE: number;
    MAX_VALUE: number;
    MIN_INCLUSIVE: boolean;
    MAX_INCLUSIVE: boolean;
    CLASS_NAME: string | Uint8Array | null;
    COLOR_RGBA: number;
    AREA_M2: number;
    PIXEL_COUNT: bigint;
    constructor(MIN_VALUE?: number, MAX_VALUE?: number, MIN_INCLUSIVE?: boolean, MAX_INCLUSIVE?: boolean, CLASS_NAME?: string | Uint8Array | null, COLOR_RGBA?: number, AREA_M2?: number, PIXEL_COUNT?: bigint);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ZNSBin.d.ts.map