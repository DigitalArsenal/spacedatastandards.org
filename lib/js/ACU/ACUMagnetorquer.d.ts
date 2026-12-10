import * as flatbuffers from 'flatbuffers';
/**
 * Three-axis magnetorquer triad specification and realization.
 */
export declare class ACUMagnetorquer implements flatbuffers.IUnpackableObject<ACUMagnetorquerT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ACUMagnetorquer;
    static getRootAsACUMagnetorquer(bb: flatbuffers.ByteBuffer, obj?: ACUMagnetorquer): ACUMagnetorquer;
    static getSizePrefixedRootAsACUMagnetorquer(bb: flatbuffers.ByteBuffer, obj?: ACUMagnetorquer): ACUMagnetorquer;
    MAX_DIPOLE_X_A_M2(): number;
    MAX_DIPOLE_Y_A_M2(): number;
    MAX_DIPOLE_Z_A_M2(): number;
    B_FIELD_BODY_X_T(): number;
    B_FIELD_BODY_Y_T(): number;
    B_FIELD_BODY_Z_T(): number;
    CMD_DIPOLE_X_A_M2(): number;
    CMD_DIPOLE_Y_A_M2(): number;
    CMD_DIPOLE_Z_A_M2(): number;
    APPLIED_TORQUE_X_NM(): number;
    APPLIED_TORQUE_Y_NM(): number;
    APPLIED_TORQUE_Z_NM(): number;
    static startACUMagnetorquer(builder: flatbuffers.Builder): void;
    static addMaxDipoleXAM2(builder: flatbuffers.Builder, MAX_DIPOLE_X_A_M2: number): void;
    static addMaxDipoleYAM2(builder: flatbuffers.Builder, MAX_DIPOLE_Y_A_M2: number): void;
    static addMaxDipoleZAM2(builder: flatbuffers.Builder, MAX_DIPOLE_Z_A_M2: number): void;
    static addBFieldBodyXT(builder: flatbuffers.Builder, B_FIELD_BODY_X_T: number): void;
    static addBFieldBodyYT(builder: flatbuffers.Builder, B_FIELD_BODY_Y_T: number): void;
    static addBFieldBodyZT(builder: flatbuffers.Builder, B_FIELD_BODY_Z_T: number): void;
    static addCmdDipoleXAM2(builder: flatbuffers.Builder, CMD_DIPOLE_X_A_M2: number): void;
    static addCmdDipoleYAM2(builder: flatbuffers.Builder, CMD_DIPOLE_Y_A_M2: number): void;
    static addCmdDipoleZAM2(builder: flatbuffers.Builder, CMD_DIPOLE_Z_A_M2: number): void;
    static addAppliedTorqueXNm(builder: flatbuffers.Builder, APPLIED_TORQUE_X_NM: number): void;
    static addAppliedTorqueYNm(builder: flatbuffers.Builder, APPLIED_TORQUE_Y_NM: number): void;
    static addAppliedTorqueZNm(builder: flatbuffers.Builder, APPLIED_TORQUE_Z_NM: number): void;
    static endACUMagnetorquer(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createACUMagnetorquer(builder: flatbuffers.Builder, MAX_DIPOLE_X_A_M2: number, MAX_DIPOLE_Y_A_M2: number, MAX_DIPOLE_Z_A_M2: number, B_FIELD_BODY_X_T: number, B_FIELD_BODY_Y_T: number, B_FIELD_BODY_Z_T: number, CMD_DIPOLE_X_A_M2: number, CMD_DIPOLE_Y_A_M2: number, CMD_DIPOLE_Z_A_M2: number, APPLIED_TORQUE_X_NM: number, APPLIED_TORQUE_Y_NM: number, APPLIED_TORQUE_Z_NM: number): flatbuffers.Offset;
    unpack(): ACUMagnetorquerT;
    unpackTo(_o: ACUMagnetorquerT): void;
}
export declare class ACUMagnetorquerT implements flatbuffers.IGeneratedObject {
    MAX_DIPOLE_X_A_M2: number;
    MAX_DIPOLE_Y_A_M2: number;
    MAX_DIPOLE_Z_A_M2: number;
    B_FIELD_BODY_X_T: number;
    B_FIELD_BODY_Y_T: number;
    B_FIELD_BODY_Z_T: number;
    CMD_DIPOLE_X_A_M2: number;
    CMD_DIPOLE_Y_A_M2: number;
    CMD_DIPOLE_Z_A_M2: number;
    APPLIED_TORQUE_X_NM: number;
    APPLIED_TORQUE_Y_NM: number;
    APPLIED_TORQUE_Z_NM: number;
    constructor(MAX_DIPOLE_X_A_M2?: number, MAX_DIPOLE_Y_A_M2?: number, MAX_DIPOLE_Z_A_M2?: number, B_FIELD_BODY_X_T?: number, B_FIELD_BODY_Y_T?: number, B_FIELD_BODY_Z_T?: number, CMD_DIPOLE_X_A_M2?: number, CMD_DIPOLE_Y_A_M2?: number, CMD_DIPOLE_Z_A_M2?: number, APPLIED_TORQUE_X_NM?: number, APPLIED_TORQUE_Y_NM?: number, APPLIED_TORQUE_Z_NM?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ACUMagnetorquer.d.ts.map