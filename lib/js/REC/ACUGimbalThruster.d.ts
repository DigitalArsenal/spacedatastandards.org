import * as flatbuffers from 'flatbuffers';
/**
 * Gimbaled main thruster specification and state.
 */
export declare class ACUGimbalThruster implements flatbuffers.IUnpackableObject<ACUGimbalThrusterT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ACUGimbalThruster;
    static getRootAsACUGimbalThruster(bb: flatbuffers.ByteBuffer, obj?: ACUGimbalThruster): ACUGimbalThruster;
    static getSizePrefixedRootAsACUGimbalThruster(bb: flatbuffers.ByteBuffer, obj?: ACUGimbalThruster): ACUGimbalThruster;
    NEUTRAL_PLUME_X(): number;
    NEUTRAL_PLUME_Y(): number;
    NEUTRAL_PLUME_Z(): number;
    POS_BODY_X_M(): number;
    POS_BODY_Y_M(): number;
    POS_BODY_Z_M(): number;
    MAX_GIMBAL_ANGLE_RAD(): number;
    MAX_GIMBAL_RATE_RAD_S(): number;
    RESPONSE_TIME_CONSTANT_S(): number;
    CURRENT_PLUME_X(): number;
    CURRENT_PLUME_Y(): number;
    CURRENT_PLUME_Z(): number;
    GIMBAL_ANGLE_RAD(): number;
    RATE_LIMITED(): boolean;
    static startACUGimbalThruster(builder: flatbuffers.Builder): void;
    static addNeutralPlumeX(builder: flatbuffers.Builder, NEUTRAL_PLUME_X: number): void;
    static addNeutralPlumeY(builder: flatbuffers.Builder, NEUTRAL_PLUME_Y: number): void;
    static addNeutralPlumeZ(builder: flatbuffers.Builder, NEUTRAL_PLUME_Z: number): void;
    static addPosBodyXM(builder: flatbuffers.Builder, POS_BODY_X_M: number): void;
    static addPosBodyYM(builder: flatbuffers.Builder, POS_BODY_Y_M: number): void;
    static addPosBodyZM(builder: flatbuffers.Builder, POS_BODY_Z_M: number): void;
    static addMaxGimbalAngleRad(builder: flatbuffers.Builder, MAX_GIMBAL_ANGLE_RAD: number): void;
    static addMaxGimbalRateRadS(builder: flatbuffers.Builder, MAX_GIMBAL_RATE_RAD_S: number): void;
    static addResponseTimeConstantS(builder: flatbuffers.Builder, RESPONSE_TIME_CONSTANT_S: number): void;
    static addCurrentPlumeX(builder: flatbuffers.Builder, CURRENT_PLUME_X: number): void;
    static addCurrentPlumeY(builder: flatbuffers.Builder, CURRENT_PLUME_Y: number): void;
    static addCurrentPlumeZ(builder: flatbuffers.Builder, CURRENT_PLUME_Z: number): void;
    static addGimbalAngleRad(builder: flatbuffers.Builder, GIMBAL_ANGLE_RAD: number): void;
    static addRateLimited(builder: flatbuffers.Builder, RATE_LIMITED: boolean): void;
    static endACUGimbalThruster(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createACUGimbalThruster(builder: flatbuffers.Builder, NEUTRAL_PLUME_X: number, NEUTRAL_PLUME_Y: number, NEUTRAL_PLUME_Z: number, POS_BODY_X_M: number, POS_BODY_Y_M: number, POS_BODY_Z_M: number, MAX_GIMBAL_ANGLE_RAD: number, MAX_GIMBAL_RATE_RAD_S: number, RESPONSE_TIME_CONSTANT_S: number, CURRENT_PLUME_X: number, CURRENT_PLUME_Y: number, CURRENT_PLUME_Z: number, GIMBAL_ANGLE_RAD: number, RATE_LIMITED: boolean): flatbuffers.Offset;
    unpack(): ACUGimbalThrusterT;
    unpackTo(_o: ACUGimbalThrusterT): void;
}
export declare class ACUGimbalThrusterT implements flatbuffers.IGeneratedObject {
    NEUTRAL_PLUME_X: number;
    NEUTRAL_PLUME_Y: number;
    NEUTRAL_PLUME_Z: number;
    POS_BODY_X_M: number;
    POS_BODY_Y_M: number;
    POS_BODY_Z_M: number;
    MAX_GIMBAL_ANGLE_RAD: number;
    MAX_GIMBAL_RATE_RAD_S: number;
    RESPONSE_TIME_CONSTANT_S: number;
    CURRENT_PLUME_X: number;
    CURRENT_PLUME_Y: number;
    CURRENT_PLUME_Z: number;
    GIMBAL_ANGLE_RAD: number;
    RATE_LIMITED: boolean;
    constructor(NEUTRAL_PLUME_X?: number, NEUTRAL_PLUME_Y?: number, NEUTRAL_PLUME_Z?: number, POS_BODY_X_M?: number, POS_BODY_Y_M?: number, POS_BODY_Z_M?: number, MAX_GIMBAL_ANGLE_RAD?: number, MAX_GIMBAL_RATE_RAD_S?: number, RESPONSE_TIME_CONSTANT_S?: number, CURRENT_PLUME_X?: number, CURRENT_PLUME_Y?: number, CURRENT_PLUME_Z?: number, GIMBAL_ANGLE_RAD?: number, RATE_LIMITED?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ACUGimbalThruster.d.ts.map