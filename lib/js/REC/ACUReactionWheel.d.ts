import * as flatbuffers from 'flatbuffers';
/**
 * One reaction wheel specification and live state.
 */
export declare class ACUReactionWheel implements flatbuffers.IUnpackableObject<ACUReactionWheelT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ACUReactionWheel;
    static getRootAsACUReactionWheel(bb: flatbuffers.ByteBuffer, obj?: ACUReactionWheel): ACUReactionWheel;
    static getSizePrefixedRootAsACUReactionWheel(bb: flatbuffers.ByteBuffer, obj?: ACUReactionWheel): ACUReactionWheel;
    WHEEL_ID(): string | null;
    WHEEL_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    AXIS_BODY_X(): number;
    AXIS_BODY_Y(): number;
    AXIS_BODY_Z(): number;
    MAX_TORQUE_NM(): number;
    MAX_MOMENTUM_NMS(): number;
    WHEEL_INERTIA_KG_M2(): number;
    MAX_SPEED_RAD_S(): number;
    TORQUE_TIME_CONSTANT_S(): number;
    VISCOUS_FRICTION_NMS(): number;
    COULOMB_FRICTION_NM(): number;
    SPEED_RAD_S(): number;
    MOMENTUM_NMS(): number;
    MOTOR_TORQUE_NM(): number;
    SATURATED(): boolean;
    static startACUReactionWheel(builder: flatbuffers.Builder): void;
    static addWheelId(builder: flatbuffers.Builder, WHEEL_IDOffset: flatbuffers.Offset): void;
    static addAxisBodyX(builder: flatbuffers.Builder, AXIS_BODY_X: number): void;
    static addAxisBodyY(builder: flatbuffers.Builder, AXIS_BODY_Y: number): void;
    static addAxisBodyZ(builder: flatbuffers.Builder, AXIS_BODY_Z: number): void;
    static addMaxTorqueNm(builder: flatbuffers.Builder, MAX_TORQUE_NM: number): void;
    static addMaxMomentumNms(builder: flatbuffers.Builder, MAX_MOMENTUM_NMS: number): void;
    static addWheelInertiaKgM2(builder: flatbuffers.Builder, WHEEL_INERTIA_KG_M2: number): void;
    static addMaxSpeedRadS(builder: flatbuffers.Builder, MAX_SPEED_RAD_S: number): void;
    static addTorqueTimeConstantS(builder: flatbuffers.Builder, TORQUE_TIME_CONSTANT_S: number): void;
    static addViscousFrictionNms(builder: flatbuffers.Builder, VISCOUS_FRICTION_NMS: number): void;
    static addCoulombFrictionNm(builder: flatbuffers.Builder, COULOMB_FRICTION_NM: number): void;
    static addSpeedRadS(builder: flatbuffers.Builder, SPEED_RAD_S: number): void;
    static addMomentumNms(builder: flatbuffers.Builder, MOMENTUM_NMS: number): void;
    static addMotorTorqueNm(builder: flatbuffers.Builder, MOTOR_TORQUE_NM: number): void;
    static addSaturated(builder: flatbuffers.Builder, SATURATED: boolean): void;
    static endACUReactionWheel(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createACUReactionWheel(builder: flatbuffers.Builder, WHEEL_IDOffset: flatbuffers.Offset, AXIS_BODY_X: number, AXIS_BODY_Y: number, AXIS_BODY_Z: number, MAX_TORQUE_NM: number, MAX_MOMENTUM_NMS: number, WHEEL_INERTIA_KG_M2: number, MAX_SPEED_RAD_S: number, TORQUE_TIME_CONSTANT_S: number, VISCOUS_FRICTION_NMS: number, COULOMB_FRICTION_NM: number, SPEED_RAD_S: number, MOMENTUM_NMS: number, MOTOR_TORQUE_NM: number, SATURATED: boolean): flatbuffers.Offset;
    unpack(): ACUReactionWheelT;
    unpackTo(_o: ACUReactionWheelT): void;
}
export declare class ACUReactionWheelT implements flatbuffers.IGeneratedObject {
    WHEEL_ID: string | Uint8Array | null;
    AXIS_BODY_X: number;
    AXIS_BODY_Y: number;
    AXIS_BODY_Z: number;
    MAX_TORQUE_NM: number;
    MAX_MOMENTUM_NMS: number;
    WHEEL_INERTIA_KG_M2: number;
    MAX_SPEED_RAD_S: number;
    TORQUE_TIME_CONSTANT_S: number;
    VISCOUS_FRICTION_NMS: number;
    COULOMB_FRICTION_NM: number;
    SPEED_RAD_S: number;
    MOMENTUM_NMS: number;
    MOTOR_TORQUE_NM: number;
    SATURATED: boolean;
    constructor(WHEEL_ID?: string | Uint8Array | null, AXIS_BODY_X?: number, AXIS_BODY_Y?: number, AXIS_BODY_Z?: number, MAX_TORQUE_NM?: number, MAX_MOMENTUM_NMS?: number, WHEEL_INERTIA_KG_M2?: number, MAX_SPEED_RAD_S?: number, TORQUE_TIME_CONSTANT_S?: number, VISCOUS_FRICTION_NMS?: number, COULOMB_FRICTION_NM?: number, SPEED_RAD_S?: number, MOMENTUM_NMS?: number, MOTOR_TORQUE_NM?: number, SATURATED?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ACUReactionWheel.d.ts.map