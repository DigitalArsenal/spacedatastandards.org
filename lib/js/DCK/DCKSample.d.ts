import * as flatbuffers from 'flatbuffers';
import { dckDockingPhase } from './dckDockingPhase.js';
/**
 * Time-sampled contact / interface load row.
 */
export declare class DCKSample implements flatbuffers.IUnpackableObject<DCKSampleT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): DCKSample;
    static getRootAsDCKSample(bb: flatbuffers.ByteBuffer, obj?: DCKSample): DCKSample;
    static getSizePrefixedRootAsDCKSample(bb: flatbuffers.ByteBuffer, obj?: DCKSample): DCKSample;
    TIME_S(): number;
    PHASE(): dckDockingPhase;
    GAP_M(): number;
    CLOSING_SPEED_M_S(): number;
    INTERFACE_FORCE_N(): number;
    BODY_TORQUE_NM(): number;
    LATERAL_OFFSET_M(): number;
    ANGULAR_ERROR_RAD(): number;
    static startDCKSample(builder: flatbuffers.Builder): void;
    static addTimeS(builder: flatbuffers.Builder, TIME_S: number): void;
    static addPhase(builder: flatbuffers.Builder, PHASE: dckDockingPhase): void;
    static addGapM(builder: flatbuffers.Builder, GAP_M: number): void;
    static addClosingSpeedMS(builder: flatbuffers.Builder, CLOSING_SPEED_M_S: number): void;
    static addInterfaceForceN(builder: flatbuffers.Builder, INTERFACE_FORCE_N: number): void;
    static addBodyTorqueNm(builder: flatbuffers.Builder, BODY_TORQUE_NM: number): void;
    static addLateralOffsetM(builder: flatbuffers.Builder, LATERAL_OFFSET_M: number): void;
    static addAngularErrorRad(builder: flatbuffers.Builder, ANGULAR_ERROR_RAD: number): void;
    static endDCKSample(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createDCKSample(builder: flatbuffers.Builder, TIME_S: number, PHASE: dckDockingPhase, GAP_M: number, CLOSING_SPEED_M_S: number, INTERFACE_FORCE_N: number, BODY_TORQUE_NM: number, LATERAL_OFFSET_M: number, ANGULAR_ERROR_RAD: number): flatbuffers.Offset;
    unpack(): DCKSampleT;
    unpackTo(_o: DCKSampleT): void;
}
export declare class DCKSampleT implements flatbuffers.IGeneratedObject {
    TIME_S: number;
    PHASE: dckDockingPhase;
    GAP_M: number;
    CLOSING_SPEED_M_S: number;
    INTERFACE_FORCE_N: number;
    BODY_TORQUE_NM: number;
    LATERAL_OFFSET_M: number;
    ANGULAR_ERROR_RAD: number;
    constructor(TIME_S?: number, PHASE?: dckDockingPhase, GAP_M?: number, CLOSING_SPEED_M_S?: number, INTERFACE_FORCE_N?: number, BODY_TORQUE_NM?: number, LATERAL_OFFSET_M?: number, ANGULAR_ERROR_RAD?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=DCKSample.d.ts.map