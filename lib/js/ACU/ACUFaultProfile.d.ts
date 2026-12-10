import * as flatbuffers from 'flatbuffers';
/**
 * Fault and degradation overlay applied after base actuator realization.
 */
export declare class ACUFaultProfile implements flatbuffers.IUnpackableObject<ACUFaultProfileT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ACUFaultProfile;
    static getRootAsACUFaultProfile(bb: flatbuffers.ByteBuffer, obj?: ACUFaultProfile): ACUFaultProfile;
    static getSizePrefixedRootAsACUFaultProfile(bb: flatbuffers.ByteBuffer, obj?: ACUFaultProfile): ACUFaultProfile;
    STUCK_OFF(): boolean;
    THRUST_SCALE(): number;
    TORQUE_SCALE(): number;
    THRUST_BIAS_ECI_X_M_S2(): number;
    THRUST_BIAS_ECI_Y_M_S2(): number;
    THRUST_BIAS_ECI_Z_M_S2(): number;
    TORQUE_BIAS_BODY_X_NM(): number;
    TORQUE_BIAS_BODY_Y_NM(): number;
    TORQUE_BIAS_BODY_Z_NM(): number;
    static startACUFaultProfile(builder: flatbuffers.Builder): void;
    static addStuckOff(builder: flatbuffers.Builder, STUCK_OFF: boolean): void;
    static addThrustScale(builder: flatbuffers.Builder, THRUST_SCALE: number): void;
    static addTorqueScale(builder: flatbuffers.Builder, TORQUE_SCALE: number): void;
    static addThrustBiasEciXMS2(builder: flatbuffers.Builder, THRUST_BIAS_ECI_X_M_S2: number): void;
    static addThrustBiasEciYMS2(builder: flatbuffers.Builder, THRUST_BIAS_ECI_Y_M_S2: number): void;
    static addThrustBiasEciZMS2(builder: flatbuffers.Builder, THRUST_BIAS_ECI_Z_M_S2: number): void;
    static addTorqueBiasBodyXNm(builder: flatbuffers.Builder, TORQUE_BIAS_BODY_X_NM: number): void;
    static addTorqueBiasBodyYNm(builder: flatbuffers.Builder, TORQUE_BIAS_BODY_Y_NM: number): void;
    static addTorqueBiasBodyZNm(builder: flatbuffers.Builder, TORQUE_BIAS_BODY_Z_NM: number): void;
    static endACUFaultProfile(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createACUFaultProfile(builder: flatbuffers.Builder, STUCK_OFF: boolean, THRUST_SCALE: number, TORQUE_SCALE: number, THRUST_BIAS_ECI_X_M_S2: number, THRUST_BIAS_ECI_Y_M_S2: number, THRUST_BIAS_ECI_Z_M_S2: number, TORQUE_BIAS_BODY_X_NM: number, TORQUE_BIAS_BODY_Y_NM: number, TORQUE_BIAS_BODY_Z_NM: number): flatbuffers.Offset;
    unpack(): ACUFaultProfileT;
    unpackTo(_o: ACUFaultProfileT): void;
}
export declare class ACUFaultProfileT implements flatbuffers.IGeneratedObject {
    STUCK_OFF: boolean;
    THRUST_SCALE: number;
    TORQUE_SCALE: number;
    THRUST_BIAS_ECI_X_M_S2: number;
    THRUST_BIAS_ECI_Y_M_S2: number;
    THRUST_BIAS_ECI_Z_M_S2: number;
    TORQUE_BIAS_BODY_X_NM: number;
    TORQUE_BIAS_BODY_Y_NM: number;
    TORQUE_BIAS_BODY_Z_NM: number;
    constructor(STUCK_OFF?: boolean, THRUST_SCALE?: number, TORQUE_SCALE?: number, THRUST_BIAS_ECI_X_M_S2?: number, THRUST_BIAS_ECI_Y_M_S2?: number, THRUST_BIAS_ECI_Z_M_S2?: number, TORQUE_BIAS_BODY_X_NM?: number, TORQUE_BIAS_BODY_Y_NM?: number, TORQUE_BIAS_BODY_Z_NM?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ACUFaultProfile.d.ts.map