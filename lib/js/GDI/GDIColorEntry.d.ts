import * as flatbuffers from 'flatbuffers';
/**
 * One color of a published color table and what the publisher says it stands for.
 * A bound that is not stated (NaN) is open: only MAX_VALUE means every value below it,
 * only MIN_VALUE every value above it, neither means the color has no numeric value.
 * An open bound's INCLUSIVE flag has no meaning; writers never store an infinity.
 * A single value has MIN_VALUE equal to MAX_VALUE, both included.
 */
export declare class GDIColorEntry implements flatbuffers.IUnpackableObject<GDIColorEntryT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): GDIColorEntry;
    static getRootAsGDIColorEntry(bb: flatbuffers.ByteBuffer, obj?: GDIColorEntry): GDIColorEntry;
    static getSizePrefixedRootAsGDIColorEntry(bb: flatbuffers.ByteBuffer, obj?: GDIColorEntry): GDIColorEntry;
    /**
     * Exact 8-bit sRGB color as drawn, packed 0xRRGGBBAA. AA is 00 for a color the
     * publisher draws transparent, otherwise FF.
     */
    COLOR_RGBA(): number;
    /**
     * Whether the color stands for missing data.
     */
    NO_DATA(): boolean;
    /**
     * Lower bound of the values drawn in this color, in UNITS of the table.
     */
    MIN_VALUE(): number;
    /**
     * Upper bound of the values drawn in this color, in UNITS of the table.
     */
    MAX_VALUE(): number;
    /**
     * Whether MIN_VALUE itself is drawn in this color.
     */
    MIN_INCLUSIVE(): boolean;
    /**
     * Whether MAX_VALUE itself is drawn in this color.
     */
    MAX_INCLUSIVE(): boolean;
    /**
     * The publisher's name for a class or a flag, verbatim (e.g. "Water"). Absent means not stated.
     */
    CLASS_NAME(): string | null;
    CLASS_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startGDIColorEntry(builder: flatbuffers.Builder): void;
    static addColorRgba(builder: flatbuffers.Builder, COLOR_RGBA: number): void;
    static addNoData(builder: flatbuffers.Builder, NO_DATA: boolean): void;
    static addMinValue(builder: flatbuffers.Builder, MIN_VALUE: number): void;
    static addMaxValue(builder: flatbuffers.Builder, MAX_VALUE: number): void;
    static addMinInclusive(builder: flatbuffers.Builder, MIN_INCLUSIVE: boolean): void;
    static addMaxInclusive(builder: flatbuffers.Builder, MAX_INCLUSIVE: boolean): void;
    static addClassName(builder: flatbuffers.Builder, CLASS_NAMEOffset: flatbuffers.Offset): void;
    static endGDIColorEntry(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createGDIColorEntry(builder: flatbuffers.Builder, COLOR_RGBA: number, NO_DATA: boolean, MIN_VALUE: number, MAX_VALUE: number, MIN_INCLUSIVE: boolean, MAX_INCLUSIVE: boolean, CLASS_NAMEOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): GDIColorEntryT;
    unpackTo(_o: GDIColorEntryT): void;
}
export declare class GDIColorEntryT implements flatbuffers.IGeneratedObject {
    COLOR_RGBA: number;
    NO_DATA: boolean;
    MIN_VALUE: number;
    MAX_VALUE: number;
    MIN_INCLUSIVE: boolean;
    MAX_INCLUSIVE: boolean;
    CLASS_NAME: string | Uint8Array | null;
    constructor(COLOR_RGBA?: number, NO_DATA?: boolean, MIN_VALUE?: number, MAX_VALUE?: number, MIN_INCLUSIVE?: boolean, MAX_INCLUSIVE?: boolean, CLASS_NAME?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=GDIColorEntry.d.ts.map