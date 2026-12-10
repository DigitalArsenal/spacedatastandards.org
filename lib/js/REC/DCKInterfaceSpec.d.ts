import * as flatbuffers from 'flatbuffers';
/**
 * Contact, latch, and hard-mate interface parameters.
 */
export declare class DCKInterfaceSpec implements flatbuffers.IUnpackableObject<DCKInterfaceSpecT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): DCKInterfaceSpec;
    static getRootAsDCKInterfaceSpec(bb: flatbuffers.ByteBuffer, obj?: DCKInterfaceSpec): DCKInterfaceSpec;
    static getSizePrefixedRootAsDCKInterfaceSpec(bb: flatbuffers.ByteBuffer, obj?: DCKInterfaceSpec): DCKInterfaceSpec;
    CONTACT_STIFFNESS_N_M(): number;
    CONTACT_DAMPING_N_S_M(): number;
    MAX_COMPRESSION_M(): number;
    LATCH_ENABLED(): boolean;
    LATCH_MAX_LATERAL_M(): number;
    LATCH_MAX_ANGLE_RAD(): number;
    LATCH_MAX_SPEED_M_S(): number;
    LATCH_MAX_RATE_RAD_S(): number;
    LATCH_STIFFNESS_N_M(): number;
    LATCH_DAMPING_N_S_M(): number;
    LATCH_RELEASE_FORCE_N(): number;
    HARD_MATE_ENABLED(): boolean;
    HARD_MATE_DWELL_S(): number;
    HARD_MATE_POS_TOL_M(): number;
    HARD_MATE_ANG_TOL_RAD(): number;
    COMMANDED_CAPTURE_REQUIRED(): boolean;
    static startDCKInterfaceSpec(builder: flatbuffers.Builder): void;
    static addContactStiffnessNM(builder: flatbuffers.Builder, CONTACT_STIFFNESS_N_M: number): void;
    static addContactDampingNSM(builder: flatbuffers.Builder, CONTACT_DAMPING_N_S_M: number): void;
    static addMaxCompressionM(builder: flatbuffers.Builder, MAX_COMPRESSION_M: number): void;
    static addLatchEnabled(builder: flatbuffers.Builder, LATCH_ENABLED: boolean): void;
    static addLatchMaxLateralM(builder: flatbuffers.Builder, LATCH_MAX_LATERAL_M: number): void;
    static addLatchMaxAngleRad(builder: flatbuffers.Builder, LATCH_MAX_ANGLE_RAD: number): void;
    static addLatchMaxSpeedMS(builder: flatbuffers.Builder, LATCH_MAX_SPEED_M_S: number): void;
    static addLatchMaxRateRadS(builder: flatbuffers.Builder, LATCH_MAX_RATE_RAD_S: number): void;
    static addLatchStiffnessNM(builder: flatbuffers.Builder, LATCH_STIFFNESS_N_M: number): void;
    static addLatchDampingNSM(builder: flatbuffers.Builder, LATCH_DAMPING_N_S_M: number): void;
    static addLatchReleaseForceN(builder: flatbuffers.Builder, LATCH_RELEASE_FORCE_N: number): void;
    static addHardMateEnabled(builder: flatbuffers.Builder, HARD_MATE_ENABLED: boolean): void;
    static addHardMateDwellS(builder: flatbuffers.Builder, HARD_MATE_DWELL_S: number): void;
    static addHardMatePosTolM(builder: flatbuffers.Builder, HARD_MATE_POS_TOL_M: number): void;
    static addHardMateAngTolRad(builder: flatbuffers.Builder, HARD_MATE_ANG_TOL_RAD: number): void;
    static addCommandedCaptureRequired(builder: flatbuffers.Builder, COMMANDED_CAPTURE_REQUIRED: boolean): void;
    static endDCKInterfaceSpec(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createDCKInterfaceSpec(builder: flatbuffers.Builder, CONTACT_STIFFNESS_N_M: number, CONTACT_DAMPING_N_S_M: number, MAX_COMPRESSION_M: number, LATCH_ENABLED: boolean, LATCH_MAX_LATERAL_M: number, LATCH_MAX_ANGLE_RAD: number, LATCH_MAX_SPEED_M_S: number, LATCH_MAX_RATE_RAD_S: number, LATCH_STIFFNESS_N_M: number, LATCH_DAMPING_N_S_M: number, LATCH_RELEASE_FORCE_N: number, HARD_MATE_ENABLED: boolean, HARD_MATE_DWELL_S: number, HARD_MATE_POS_TOL_M: number, HARD_MATE_ANG_TOL_RAD: number, COMMANDED_CAPTURE_REQUIRED: boolean): flatbuffers.Offset;
    unpack(): DCKInterfaceSpecT;
    unpackTo(_o: DCKInterfaceSpecT): void;
}
export declare class DCKInterfaceSpecT implements flatbuffers.IGeneratedObject {
    CONTACT_STIFFNESS_N_M: number;
    CONTACT_DAMPING_N_S_M: number;
    MAX_COMPRESSION_M: number;
    LATCH_ENABLED: boolean;
    LATCH_MAX_LATERAL_M: number;
    LATCH_MAX_ANGLE_RAD: number;
    LATCH_MAX_SPEED_M_S: number;
    LATCH_MAX_RATE_RAD_S: number;
    LATCH_STIFFNESS_N_M: number;
    LATCH_DAMPING_N_S_M: number;
    LATCH_RELEASE_FORCE_N: number;
    HARD_MATE_ENABLED: boolean;
    HARD_MATE_DWELL_S: number;
    HARD_MATE_POS_TOL_M: number;
    HARD_MATE_ANG_TOL_RAD: number;
    COMMANDED_CAPTURE_REQUIRED: boolean;
    constructor(CONTACT_STIFFNESS_N_M?: number, CONTACT_DAMPING_N_S_M?: number, MAX_COMPRESSION_M?: number, LATCH_ENABLED?: boolean, LATCH_MAX_LATERAL_M?: number, LATCH_MAX_ANGLE_RAD?: number, LATCH_MAX_SPEED_M_S?: number, LATCH_MAX_RATE_RAD_S?: number, LATCH_STIFFNESS_N_M?: number, LATCH_DAMPING_N_S_M?: number, LATCH_RELEASE_FORCE_N?: number, HARD_MATE_ENABLED?: boolean, HARD_MATE_DWELL_S?: number, HARD_MATE_POS_TOL_M?: number, HARD_MATE_ANG_TOL_RAD?: number, COMMANDED_CAPTURE_REQUIRED?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=DCKInterfaceSpec.d.ts.map