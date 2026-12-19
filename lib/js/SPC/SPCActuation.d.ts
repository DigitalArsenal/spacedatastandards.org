import * as flatbuffers from 'flatbuffers';
/**
 * Reaction wheels and other momentum devices.
 */
export declare class SPCActuation implements flatbuffers.IUnpackableObject<SPCActuationT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SPCActuation;
    static getRootAsSPCActuation(bb: flatbuffers.ByteBuffer, obj?: SPCActuation): SPCActuation;
    static getSizePrefixedRootAsSPCActuation(bb: flatbuffers.ByteBuffer, obj?: SPCActuation): SPCActuation;
    TORQUE_MNM(): number;
    MOMENTUM_MNMS(): number;
    SPEED_RPM(): number;
    static startSPCActuation(builder: flatbuffers.Builder): void;
    static addTorqueMnm(builder: flatbuffers.Builder, TORQUE_MNM: number): void;
    static addMomentumMnms(builder: flatbuffers.Builder, MOMENTUM_MNMS: number): void;
    static addSpeedRpm(builder: flatbuffers.Builder, SPEED_RPM: number): void;
    static endSPCActuation(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSPCActuation(builder: flatbuffers.Builder, TORQUE_MNM: number, MOMENTUM_MNMS: number, SPEED_RPM: number): flatbuffers.Offset;
    unpack(): SPCActuationT;
    unpackTo(_o: SPCActuationT): void;
}
export declare class SPCActuationT implements flatbuffers.IGeneratedObject {
    TORQUE_MNM: number;
    MOMENTUM_MNMS: number;
    SPEED_RPM: number;
    constructor(TORQUE_MNM?: number, MOMENTUM_MNMS?: number, SPEED_RPM?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SPCActuation.d.ts.map