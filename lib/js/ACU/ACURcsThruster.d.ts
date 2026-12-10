import * as flatbuffers from 'flatbuffers';
/**
 * One thruster inside an RCS cluster.
 */
export declare class ACURcsThruster implements flatbuffers.IUnpackableObject<ACURcsThrusterT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ACURcsThruster;
    static getRootAsACURcsThruster(bb: flatbuffers.ByteBuffer, obj?: ACURcsThruster): ACURcsThruster;
    static getSizePrefixedRootAsACURcsThruster(bb: flatbuffers.ByteBuffer, obj?: ACURcsThruster): ACURcsThruster;
    THRUSTER_ID(): string | null;
    THRUSTER_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    POS_BODY_X_M(): number;
    POS_BODY_Y_M(): number;
    POS_BODY_Z_M(): number;
    FORCE_DIR_BODY_X(): number;
    FORCE_DIR_BODY_Y(): number;
    FORCE_DIR_BODY_Z(): number;
    MAX_THRUST_N(): number;
    MIN_IMPULSE_BIT_NS(): number;
    ISP_S(): number;
    APPLIED_FORCE_N(): number;
    static startACURcsThruster(builder: flatbuffers.Builder): void;
    static addThrusterId(builder: flatbuffers.Builder, THRUSTER_IDOffset: flatbuffers.Offset): void;
    static addPosBodyXM(builder: flatbuffers.Builder, POS_BODY_X_M: number): void;
    static addPosBodyYM(builder: flatbuffers.Builder, POS_BODY_Y_M: number): void;
    static addPosBodyZM(builder: flatbuffers.Builder, POS_BODY_Z_M: number): void;
    static addForceDirBodyX(builder: flatbuffers.Builder, FORCE_DIR_BODY_X: number): void;
    static addForceDirBodyY(builder: flatbuffers.Builder, FORCE_DIR_BODY_Y: number): void;
    static addForceDirBodyZ(builder: flatbuffers.Builder, FORCE_DIR_BODY_Z: number): void;
    static addMaxThrustN(builder: flatbuffers.Builder, MAX_THRUST_N: number): void;
    static addMinImpulseBitNs(builder: flatbuffers.Builder, MIN_IMPULSE_BIT_NS: number): void;
    static addIspS(builder: flatbuffers.Builder, ISP_S: number): void;
    static addAppliedForceN(builder: flatbuffers.Builder, APPLIED_FORCE_N: number): void;
    static endACURcsThruster(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createACURcsThruster(builder: flatbuffers.Builder, THRUSTER_IDOffset: flatbuffers.Offset, POS_BODY_X_M: number, POS_BODY_Y_M: number, POS_BODY_Z_M: number, FORCE_DIR_BODY_X: number, FORCE_DIR_BODY_Y: number, FORCE_DIR_BODY_Z: number, MAX_THRUST_N: number, MIN_IMPULSE_BIT_NS: number, ISP_S: number, APPLIED_FORCE_N: number): flatbuffers.Offset;
    unpack(): ACURcsThrusterT;
    unpackTo(_o: ACURcsThrusterT): void;
}
export declare class ACURcsThrusterT implements flatbuffers.IGeneratedObject {
    THRUSTER_ID: string | Uint8Array | null;
    POS_BODY_X_M: number;
    POS_BODY_Y_M: number;
    POS_BODY_Z_M: number;
    FORCE_DIR_BODY_X: number;
    FORCE_DIR_BODY_Y: number;
    FORCE_DIR_BODY_Z: number;
    MAX_THRUST_N: number;
    MIN_IMPULSE_BIT_NS: number;
    ISP_S: number;
    APPLIED_FORCE_N: number;
    constructor(THRUSTER_ID?: string | Uint8Array | null, POS_BODY_X_M?: number, POS_BODY_Y_M?: number, POS_BODY_Z_M?: number, FORCE_DIR_BODY_X?: number, FORCE_DIR_BODY_Y?: number, FORCE_DIR_BODY_Z?: number, MAX_THRUST_N?: number, MIN_IMPULSE_BIT_NS?: number, ISP_S?: number, APPLIED_FORCE_N?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ACURcsThruster.d.ts.map