import * as flatbuffers from 'flatbuffers';
/**
 * One deployable landing-gear leg configuration and peak load telemetry.
 */
export declare class DCKLandingLeg implements flatbuffers.IUnpackableObject<DCKLandingLegT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): DCKLandingLeg;
    static getRootAsDCKLandingLeg(bb: flatbuffers.ByteBuffer, obj?: DCKLandingLeg): DCKLandingLeg;
    static getSizePrefixedRootAsDCKLandingLeg(bb: flatbuffers.ByteBuffer, obj?: DCKLandingLeg): DCKLandingLeg;
    LEG_ID(): string | null;
    LEG_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    FOOTPAD_BODY_X_M(): number;
    FOOTPAD_BODY_Y_M(): number;
    FOOTPAD_BODY_Z_M(): number;
    STIFFNESS_N_M(): number;
    DAMPING_N_S_M(): number;
    MAX_STROKE_M(): number;
    MAX_AXIAL_LOAD_N(): number;
    PEAK_LOAD_N(): number;
    LIMIT_EXCEEDED(): boolean;
    static startDCKLandingLeg(builder: flatbuffers.Builder): void;
    static addLegId(builder: flatbuffers.Builder, LEG_IDOffset: flatbuffers.Offset): void;
    static addFootpadBodyXM(builder: flatbuffers.Builder, FOOTPAD_BODY_X_M: number): void;
    static addFootpadBodyYM(builder: flatbuffers.Builder, FOOTPAD_BODY_Y_M: number): void;
    static addFootpadBodyZM(builder: flatbuffers.Builder, FOOTPAD_BODY_Z_M: number): void;
    static addStiffnessNM(builder: flatbuffers.Builder, STIFFNESS_N_M: number): void;
    static addDampingNSM(builder: flatbuffers.Builder, DAMPING_N_S_M: number): void;
    static addMaxStrokeM(builder: flatbuffers.Builder, MAX_STROKE_M: number): void;
    static addMaxAxialLoadN(builder: flatbuffers.Builder, MAX_AXIAL_LOAD_N: number): void;
    static addPeakLoadN(builder: flatbuffers.Builder, PEAK_LOAD_N: number): void;
    static addLimitExceeded(builder: flatbuffers.Builder, LIMIT_EXCEEDED: boolean): void;
    static endDCKLandingLeg(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createDCKLandingLeg(builder: flatbuffers.Builder, LEG_IDOffset: flatbuffers.Offset, FOOTPAD_BODY_X_M: number, FOOTPAD_BODY_Y_M: number, FOOTPAD_BODY_Z_M: number, STIFFNESS_N_M: number, DAMPING_N_S_M: number, MAX_STROKE_M: number, MAX_AXIAL_LOAD_N: number, PEAK_LOAD_N: number, LIMIT_EXCEEDED: boolean): flatbuffers.Offset;
    unpack(): DCKLandingLegT;
    unpackTo(_o: DCKLandingLegT): void;
}
export declare class DCKLandingLegT implements flatbuffers.IGeneratedObject {
    LEG_ID: string | Uint8Array | null;
    FOOTPAD_BODY_X_M: number;
    FOOTPAD_BODY_Y_M: number;
    FOOTPAD_BODY_Z_M: number;
    STIFFNESS_N_M: number;
    DAMPING_N_S_M: number;
    MAX_STROKE_M: number;
    MAX_AXIAL_LOAD_N: number;
    PEAK_LOAD_N: number;
    LIMIT_EXCEEDED: boolean;
    constructor(LEG_ID?: string | Uint8Array | null, FOOTPAD_BODY_X_M?: number, FOOTPAD_BODY_Y_M?: number, FOOTPAD_BODY_Z_M?: number, STIFFNESS_N_M?: number, DAMPING_N_S_M?: number, MAX_STROKE_M?: number, MAX_AXIAL_LOAD_N?: number, PEAK_LOAD_N?: number, LIMIT_EXCEEDED?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=DCKLandingLeg.d.ts.map