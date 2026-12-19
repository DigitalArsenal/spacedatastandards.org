import * as flatbuffers from 'flatbuffers';
/**
 * Thermal limits and heat transport.
 */
export declare class SPCThermal implements flatbuffers.IUnpackableObject<SPCThermalT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SPCThermal;
    static getRootAsSPCThermal(bb: flatbuffers.ByteBuffer, obj?: SPCThermal): SPCThermal;
    static getSizePrefixedRootAsSPCThermal(bb: flatbuffers.ByteBuffer, obj?: SPCThermal): SPCThermal;
    /**
     * Operating temperature range.
     */
    MIN_C(): number;
    MAX_C(): number;
    /**
     * Heat produced by the installed device.
     */
    DISSIPATION_W(): number;
    /**
     * Cooler: cooling power at COLD_TIP_K with rejection at REJECT_C.
     */
    COOLING_W(): number;
    COLD_TIP_K(): number;
    REJECT_C(): number;
    /**
     * Maximum heat carried along a thermal path.
     */
    TRANSFER_MAX_W(): number;
    /**
     * Payload heat the platform can reject under the stated conditions.
     */
    REJECTION_LIMIT_W(): number;
    static startSPCThermal(builder: flatbuffers.Builder): void;
    static addMinC(builder: flatbuffers.Builder, MIN_C: number): void;
    static addMaxC(builder: flatbuffers.Builder, MAX_C: number): void;
    static addDissipationW(builder: flatbuffers.Builder, DISSIPATION_W: number): void;
    static addCoolingW(builder: flatbuffers.Builder, COOLING_W: number): void;
    static addColdTipK(builder: flatbuffers.Builder, COLD_TIP_K: number): void;
    static addRejectC(builder: flatbuffers.Builder, REJECT_C: number): void;
    static addTransferMaxW(builder: flatbuffers.Builder, TRANSFER_MAX_W: number): void;
    static addRejectionLimitW(builder: flatbuffers.Builder, REJECTION_LIMIT_W: number): void;
    static endSPCThermal(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSPCThermal(builder: flatbuffers.Builder, MIN_C: number, MAX_C: number, DISSIPATION_W: number, COOLING_W: number, COLD_TIP_K: number, REJECT_C: number, TRANSFER_MAX_W: number, REJECTION_LIMIT_W: number): flatbuffers.Offset;
    unpack(): SPCThermalT;
    unpackTo(_o: SPCThermalT): void;
}
export declare class SPCThermalT implements flatbuffers.IGeneratedObject {
    MIN_C: number;
    MAX_C: number;
    DISSIPATION_W: number;
    COOLING_W: number;
    COLD_TIP_K: number;
    REJECT_C: number;
    TRANSFER_MAX_W: number;
    REJECTION_LIMIT_W: number;
    constructor(MIN_C?: number, MAX_C?: number, DISSIPATION_W?: number, COOLING_W?: number, COLD_TIP_K?: number, REJECT_C?: number, TRANSFER_MAX_W?: number, REJECTION_LIMIT_W?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SPCThermal.d.ts.map