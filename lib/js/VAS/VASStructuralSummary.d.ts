import * as flatbuffers from 'flatbuffers';
/**
 * Compiled aerodynamic stability and structural/thermal margin summary.
 */
export declare class VASStructuralSummary implements flatbuffers.IUnpackableObject<VASStructuralSummaryT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): VASStructuralSummary;
    static getRootAsVASStructuralSummary(bb: flatbuffers.ByteBuffer, obj?: VASStructuralSummary): VASStructuralSummary;
    static getSizePrefixedRootAsVASStructuralSummary(bb: flatbuffers.ByteBuffer, obj?: VASStructuralSummary): VASStructuralSummary;
    /**
     * Minimum Margin of Safety across all joints and stages (negative = structural failure).
     */
    MIN_MARGIN_OF_SAFETY(): number;
    /**
     * PART_INSTANCE_ID governing MIN_MARGIN_OF_SAFETY.
     */
    CRITICAL_PART_INSTANCE_ID(): string | null;
    CRITICAL_PART_INSTANCE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Peak evaluated dynamic pressure, Pa.
     */
    MAX_Q_PA(): number;
    /**
     * Aerodynamic static stability margin in reference calibers (positive = stable).
     */
    STATIC_STABILITY_MARGIN_CAL(): number;
    /**
     * Center of pressure axial station in assembly frame, m.
     */
    CP_AXIAL_M(): number;
    /**
     * Peak evaluated root bending moment, N*m.
     */
    MAX_BENDING_MOMENT_NM(): number;
    /**
     * Peak evaluated axial compressive load, N.
     */
    MAX_AXIAL_LOAD_N(): number;
    /**
     * Per-part structural utilization ratios aligned 1:1 with VAS.PARTS ([0..1+]).
     */
    PART_STRESS_RATIOS(index: number): number | null;
    partStressRatiosLength(): number;
    partStressRatiosArray(): Float32Array | null;
    /**
     * Per-part thermal utilization ratios aligned 1:1 with VAS.PARTS ([0..1+]).
     */
    PART_THERMAL_RATIOS(index: number): number | null;
    partThermalRatiosLength(): number;
    partThermalRatiosArray(): Float32Array | null;
    static startVASStructuralSummary(builder: flatbuffers.Builder): void;
    static addMinMarginOfSafety(builder: flatbuffers.Builder, MIN_MARGIN_OF_SAFETY: number): void;
    static addCriticalPartInstanceId(builder: flatbuffers.Builder, CRITICAL_PART_INSTANCE_IDOffset: flatbuffers.Offset): void;
    static addMaxQPa(builder: flatbuffers.Builder, MAX_Q_PA: number): void;
    static addStaticStabilityMarginCal(builder: flatbuffers.Builder, STATIC_STABILITY_MARGIN_CAL: number): void;
    static addCpAxialM(builder: flatbuffers.Builder, CP_AXIAL_M: number): void;
    static addMaxBendingMomentNm(builder: flatbuffers.Builder, MAX_BENDING_MOMENT_NM: number): void;
    static addMaxAxialLoadN(builder: flatbuffers.Builder, MAX_AXIAL_LOAD_N: number): void;
    static addPartStressRatios(builder: flatbuffers.Builder, PART_STRESS_RATIOSOffset: flatbuffers.Offset): void;
    static createPartStressRatiosVector(builder: flatbuffers.Builder, data: number[] | Float32Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createPartStressRatiosVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startPartStressRatiosVector(builder: flatbuffers.Builder, numElems: number): void;
    static addPartThermalRatios(builder: flatbuffers.Builder, PART_THERMAL_RATIOSOffset: flatbuffers.Offset): void;
    static createPartThermalRatiosVector(builder: flatbuffers.Builder, data: number[] | Float32Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createPartThermalRatiosVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startPartThermalRatiosVector(builder: flatbuffers.Builder, numElems: number): void;
    static endVASStructuralSummary(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createVASStructuralSummary(builder: flatbuffers.Builder, MIN_MARGIN_OF_SAFETY: number, CRITICAL_PART_INSTANCE_IDOffset: flatbuffers.Offset, MAX_Q_PA: number, STATIC_STABILITY_MARGIN_CAL: number, CP_AXIAL_M: number, MAX_BENDING_MOMENT_NM: number, MAX_AXIAL_LOAD_N: number, PART_STRESS_RATIOSOffset: flatbuffers.Offset, PART_THERMAL_RATIOSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): VASStructuralSummaryT;
    unpackTo(_o: VASStructuralSummaryT): void;
}
export declare class VASStructuralSummaryT implements flatbuffers.IGeneratedObject {
    MIN_MARGIN_OF_SAFETY: number;
    CRITICAL_PART_INSTANCE_ID: string | Uint8Array | null;
    MAX_Q_PA: number;
    STATIC_STABILITY_MARGIN_CAL: number;
    CP_AXIAL_M: number;
    MAX_BENDING_MOMENT_NM: number;
    MAX_AXIAL_LOAD_N: number;
    PART_STRESS_RATIOS: (number)[];
    PART_THERMAL_RATIOS: (number)[];
    constructor(MIN_MARGIN_OF_SAFETY?: number, CRITICAL_PART_INSTANCE_ID?: string | Uint8Array | null, MAX_Q_PA?: number, STATIC_STABILITY_MARGIN_CAL?: number, CP_AXIAL_M?: number, MAX_BENDING_MOMENT_NM?: number, MAX_AXIAL_LOAD_N?: number, PART_STRESS_RATIOS?: (number)[], PART_THERMAL_RATIOS?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=VASStructuralSummary.d.ts.map