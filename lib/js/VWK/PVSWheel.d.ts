import * as flatbuffers from 'flatbuffers';
import { PVSVector, PVSVectorT } from './PVSVector.js';
/**
 * One wheel.
 */
export declare class PVSWheel implements flatbuffers.IUnpackableObject<PVSWheelT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVSWheel;
    static getRootAsPVSWheel(bb: flatbuffers.ByteBuffer, obj?: PVSWheel): PVSWheel;
    static getSizePrefixedRootAsPVSWheel(bb: flatbuffers.ByteBuffer, obj?: PVSWheel): PVSWheel;
    /**
     * Hub in body axes, m, with the suspension as it is now.
     */
    POSITION_BODY_M(obj?: PVSVector): PVSVector | null;
    /**
     * Angle turned about the axle, 0 to 2 pi, rad; it grows as the wheel rolls
     * forward.
     */
    ROTATION_RAD(): number;
    /**
     * Positive rolls forward, rad/s.
     */
    ROTATION_RATE_RAD_S(): number;
    /**
     * Positive turns the wheel to the right, rad.
     */
    STEERING_RAD(): number;
    /**
     * Suspension travel, m, from fully extended; positive is compressed.
     */
    SUSPENSION_M(): number;
    CONTACT(): boolean;
    /**
     * Force of the ground on the wheel along the ground's normal, N.
     */
    LOAD_N(): number;
    /**
     * (rim speed - forward speed) / the larger of the two, -1 to 1: positive
     * spins, negative skids.
     */
    SLIP_RATIO(): number;
    /**
     * Angle from where the wheel points to where its hub moves, rad; positive
     * moves to the right.
     */
    SLIP_ANGLE_RAD(): number;
    /**
     * Depth of the wheel's lowest point below the undisturbed ground, m.
     */
    SINKAGE_M(): number;
    /**
     * Torque that drives it, N m; positive drives forward, negative brakes.
     */
    TORQUE_NM(): number;
    static startPVSWheel(builder: flatbuffers.Builder): void;
    static addPositionBodyM(builder: flatbuffers.Builder, POSITION_BODY_MOffset: flatbuffers.Offset): void;
    static addRotationRad(builder: flatbuffers.Builder, ROTATION_RAD: number): void;
    static addRotationRateRadS(builder: flatbuffers.Builder, ROTATION_RATE_RAD_S: number): void;
    static addSteeringRad(builder: flatbuffers.Builder, STEERING_RAD: number): void;
    static addSuspensionM(builder: flatbuffers.Builder, SUSPENSION_M: number): void;
    static addContact(builder: flatbuffers.Builder, CONTACT: boolean): void;
    static addLoadN(builder: flatbuffers.Builder, LOAD_N: number): void;
    static addSlipRatio(builder: flatbuffers.Builder, SLIP_RATIO: number): void;
    static addSlipAngleRad(builder: flatbuffers.Builder, SLIP_ANGLE_RAD: number): void;
    static addSinkageM(builder: flatbuffers.Builder, SINKAGE_M: number): void;
    static addTorqueNm(builder: flatbuffers.Builder, TORQUE_NM: number): void;
    static endPVSWheel(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPVSWheel(builder: flatbuffers.Builder, POSITION_BODY_MOffset: flatbuffers.Offset, ROTATION_RAD: number, ROTATION_RATE_RAD_S: number, STEERING_RAD: number, SUSPENSION_M: number, CONTACT: boolean, LOAD_N: number, SLIP_RATIO: number, SLIP_ANGLE_RAD: number, SINKAGE_M: number, TORQUE_NM: number): flatbuffers.Offset;
    unpack(): PVSWheelT;
    unpackTo(_o: PVSWheelT): void;
}
export declare class PVSWheelT implements flatbuffers.IGeneratedObject {
    POSITION_BODY_M: PVSVectorT | null;
    ROTATION_RAD: number;
    ROTATION_RATE_RAD_S: number;
    STEERING_RAD: number;
    SUSPENSION_M: number;
    CONTACT: boolean;
    LOAD_N: number;
    SLIP_RATIO: number;
    SLIP_ANGLE_RAD: number;
    SINKAGE_M: number;
    TORQUE_NM: number;
    constructor(POSITION_BODY_M?: PVSVectorT | null, ROTATION_RAD?: number, ROTATION_RATE_RAD_S?: number, STEERING_RAD?: number, SUSPENSION_M?: number, CONTACT?: boolean, LOAD_N?: number, SLIP_RATIO?: number, SLIP_ANGLE_RAD?: number, SINKAGE_M?: number, TORQUE_NM?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVSWheel.d.ts.map