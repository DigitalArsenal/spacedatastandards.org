import * as flatbuffers from 'flatbuffers';
/**
 * Simplified or gimbaled Control Moment Gyro triad.
 */
export declare class ACUCmgBank implements flatbuffers.IUnpackableObject<ACUCmgBankT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ACUCmgBank;
    static getRootAsACUCmgBank(bb: flatbuffers.ByteBuffer, obj?: ACUCmgBank): ACUCmgBank;
    static getSizePrefixedRootAsACUCmgBank(bb: flatbuffers.ByteBuffer, obj?: ACUCmgBank): ACUCmgBank;
    MAX_TORQUE_NM(): number;
    MOMENTUM_NMS(): number;
    GIMBAL_RATE_LIMIT_RAD_S(): number;
    TORQUE_TIME_CONSTANT_S(): number;
    APPLIED_TORQUE_X_NM(): number;
    APPLIED_TORQUE_Y_NM(): number;
    APPLIED_TORQUE_Z_NM(): number;
    static startACUCmgBank(builder: flatbuffers.Builder): void;
    static addMaxTorqueNm(builder: flatbuffers.Builder, MAX_TORQUE_NM: number): void;
    static addMomentumNms(builder: flatbuffers.Builder, MOMENTUM_NMS: number): void;
    static addGimbalRateLimitRadS(builder: flatbuffers.Builder, GIMBAL_RATE_LIMIT_RAD_S: number): void;
    static addTorqueTimeConstantS(builder: flatbuffers.Builder, TORQUE_TIME_CONSTANT_S: number): void;
    static addAppliedTorqueXNm(builder: flatbuffers.Builder, APPLIED_TORQUE_X_NM: number): void;
    static addAppliedTorqueYNm(builder: flatbuffers.Builder, APPLIED_TORQUE_Y_NM: number): void;
    static addAppliedTorqueZNm(builder: flatbuffers.Builder, APPLIED_TORQUE_Z_NM: number): void;
    static endACUCmgBank(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createACUCmgBank(builder: flatbuffers.Builder, MAX_TORQUE_NM: number, MOMENTUM_NMS: number, GIMBAL_RATE_LIMIT_RAD_S: number, TORQUE_TIME_CONSTANT_S: number, APPLIED_TORQUE_X_NM: number, APPLIED_TORQUE_Y_NM: number, APPLIED_TORQUE_Z_NM: number): flatbuffers.Offset;
    unpack(): ACUCmgBankT;
    unpackTo(_o: ACUCmgBankT): void;
}
export declare class ACUCmgBankT implements flatbuffers.IGeneratedObject {
    MAX_TORQUE_NM: number;
    MOMENTUM_NMS: number;
    GIMBAL_RATE_LIMIT_RAD_S: number;
    TORQUE_TIME_CONSTANT_S: number;
    APPLIED_TORQUE_X_NM: number;
    APPLIED_TORQUE_Y_NM: number;
    APPLIED_TORQUE_Z_NM: number;
    constructor(MAX_TORQUE_NM?: number, MOMENTUM_NMS?: number, GIMBAL_RATE_LIMIT_RAD_S?: number, TORQUE_TIME_CONSTANT_S?: number, APPLIED_TORQUE_X_NM?: number, APPLIED_TORQUE_Y_NM?: number, APPLIED_TORQUE_Z_NM?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ACUCmgBank.d.ts.map