import * as flatbuffers from 'flatbuffers';
/**
 * One reefed step of a parachute: the canopy flies this fraction of its
 * full drag area for DURATION_S from the moment it reaches it, then opens
 * to the next step (or fully).
 */
export declare class mplReefStage implements flatbuffers.IUnpackableObject<mplReefStageT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): mplReefStage;
    static getRootAsmplReefStage(bb: flatbuffers.ByteBuffer, obj?: mplReefStage): mplReefStage;
    static getSizePrefixedRootAsmplReefStage(bb: flatbuffers.ByteBuffer, obj?: mplReefStage): mplReefStage;
    /**
     * The drag area flown, as a fraction of the fully open canopy's (0 to 1).
     */
    DRAG_AREA_FRACTION(): number;
    /**
     * How long the step is held, s.
     */
    DURATION_S(): number;
    static startmplReefStage(builder: flatbuffers.Builder): void;
    static addDragAreaFraction(builder: flatbuffers.Builder, DRAG_AREA_FRACTION: number): void;
    static addDurationS(builder: flatbuffers.Builder, DURATION_S: number): void;
    static endmplReefStage(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createmplReefStage(builder: flatbuffers.Builder, DRAG_AREA_FRACTION: number, DURATION_S: number): flatbuffers.Offset;
    unpack(): mplReefStageT;
    unpackTo(_o: mplReefStageT): void;
}
export declare class mplReefStageT implements flatbuffers.IGeneratedObject {
    DRAG_AREA_FRACTION: number;
    DURATION_S: number;
    constructor(DRAG_AREA_FRACTION?: number, DURATION_S?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=mplReefStage.d.ts.map