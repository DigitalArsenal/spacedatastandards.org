import * as flatbuffers from 'flatbuffers';
/**
 * One wheel as it is built. A nose wheel and a main wheel differ.
 */
export declare class PVDWheel implements flatbuffers.IUnpackableObject<PVDWheelT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVDWheel;
    static getRootAsPVDWheel(bb: flatbuffers.ByteBuffer, obj?: PVDWheel): PVDWheel;
    static getSizePrefixedRootAsPVDWheel(bb: flatbuffers.ByteBuffer, obj?: PVDWheel): PVDWheel;
    /**
     * Not loaded, half of the tyre's outer diameter, m. NaN when the source gives
     * none.
     */
    RADIUS_M(): number;
    /**
     * Of the tyre, m. NaN when the source gives none.
     */
    WIDTH_M(): number;
    static startPVDWheel(builder: flatbuffers.Builder): void;
    static addRadiusM(builder: flatbuffers.Builder, RADIUS_M: number): void;
    static addWidthM(builder: flatbuffers.Builder, WIDTH_M: number): void;
    static endPVDWheel(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPVDWheel(builder: flatbuffers.Builder, RADIUS_M: number, WIDTH_M: number): flatbuffers.Offset;
    unpack(): PVDWheelT;
    unpackTo(_o: PVDWheelT): void;
}
export declare class PVDWheelT implements flatbuffers.IGeneratedObject {
    RADIUS_M: number;
    WIDTH_M: number;
    constructor(RADIUS_M?: number, WIDTH_M?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVDWheel.d.ts.map