import * as flatbuffers from 'flatbuffers';
import { mplElements, mplElementsT } from './mplElements.js';
/**
 * GroundPass detail: the orbit.
 */
export declare class mplGroundPassSolution implements flatbuffers.IUnpackableObject<mplGroundPassSolutionT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): mplGroundPassSolution;
    static getRootAsmplGroundPassSolution(bb: flatbuffers.ByteBuffer, obj?: mplGroundPassSolution): mplGroundPassSolution;
    static getSizePrefixedRootAsmplGroundPassSolution(bb: flatbuffers.ByteBuffer, obj?: mplGroundPassSolution): mplGroundPassSolution;
    /**
     * Mean elements at the plan's start in TEME (the frame of SGP4's elements):
     * circular, argument of periapsis 0, MEAN_ANOMALY_DEG placing the object.
     */
    ELEMENTS(obj?: mplElements): mplElements | null;
    /**
     * Mean motion, revolutions per day.
     */
    MEAN_MOTION_REV_PER_DAY(): number;
    static startmplGroundPassSolution(builder: flatbuffers.Builder): void;
    static addElements(builder: flatbuffers.Builder, ELEMENTSOffset: flatbuffers.Offset): void;
    static addMeanMotionRevPerDay(builder: flatbuffers.Builder, MEAN_MOTION_REV_PER_DAY: number): void;
    static endmplGroundPassSolution(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createmplGroundPassSolution(builder: flatbuffers.Builder, ELEMENTSOffset: flatbuffers.Offset, MEAN_MOTION_REV_PER_DAY: number): flatbuffers.Offset;
    unpack(): mplGroundPassSolutionT;
    unpackTo(_o: mplGroundPassSolutionT): void;
}
export declare class mplGroundPassSolutionT implements flatbuffers.IGeneratedObject {
    ELEMENTS: mplElementsT | null;
    MEAN_MOTION_REV_PER_DAY: number;
    constructor(ELEMENTS?: mplElementsT | null, MEAN_MOTION_REV_PER_DAY?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=mplGroundPassSolution.d.ts.map