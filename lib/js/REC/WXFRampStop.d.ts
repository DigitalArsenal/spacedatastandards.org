import * as flatbuffers from 'flatbuffers';
/**
 * One stop of a weather layer's color ramp (#3221). Stops are ordered by
 * ascending POSITION across [DISPLAY_MIN, DISPLAY_MAX] so clients render
 * legends and colormaps directly from the published descriptor record with
 * zero hardcoded ramps.
 */
export declare class WXFRampStop implements flatbuffers.IUnpackableObject<WXFRampStopT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): WXFRampStop;
    static getRootAsWXFRampStop(bb: flatbuffers.ByteBuffer, obj?: WXFRampStop): WXFRampStop;
    static getSizePrefixedRootAsWXFRampStop(bb: flatbuffers.ByteBuffer, obj?: WXFRampStop): WXFRampStop;
    /**
     * Normalized position along [DISPLAY_MIN, DISPLAY_MAX], in [0, 1].
     */
    POSITION(): number;
    /**
     * Packed 8-bit sRGB color with alpha in 0xRRGGBBAA order (R in bits 24-31,
     * G in bits 16-23, B in bits 8-15, A in bits 0-7).
     */
    COLOR_RGBA(): number;
    static startWXFRampStop(builder: flatbuffers.Builder): void;
    static addPosition(builder: flatbuffers.Builder, POSITION: number): void;
    static addColorRgba(builder: flatbuffers.Builder, COLOR_RGBA: number): void;
    static endWXFRampStop(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createWXFRampStop(builder: flatbuffers.Builder, POSITION: number, COLOR_RGBA: number): flatbuffers.Offset;
    unpack(): WXFRampStopT;
    unpackTo(_o: WXFRampStopT): void;
}
export declare class WXFRampStopT implements flatbuffers.IGeneratedObject {
    POSITION: number;
    COLOR_RGBA: number;
    constructor(POSITION?: number, COLOR_RGBA?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=WXFRampStop.d.ts.map