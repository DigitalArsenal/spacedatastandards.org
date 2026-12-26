import * as flatbuffers from 'flatbuffers';
/**
 * A computer flown to do work in orbit. NaN, and 0 in the count, mean not stated.
 */
export declare class ComputePayload implements flatbuffers.IUnpackableObject<ComputePayloadT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ComputePayload;
    static getRootAsComputePayload(bb: flatbuffers.ByteBuffer, obj?: ComputePayload): ComputePayload;
    static getSizePrefixedRootAsComputePayload(bb: flatbuffers.ByteBuffer, obj?: ComputePayload): ComputePayload;
    /**
     * Model of the accelerator, as the source names it
     */
    ACCELERATOR_MODEL(): string | null;
    ACCELERATOR_MODEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Number of accelerators
     */
    ACCELERATOR_COUNT(): number;
    /**
     * Highest computing rate of all accelerators, 10^12 operations per second
     */
    PEAK_COMPUTE_TOPS(): number;
    /**
     * Computing rate it can hold through a duty cycle, 10^12 operations per second
     */
    SUSTAINED_COMPUTE_TOPS(): number;
    /**
     * Accelerator memory, gigabytes
     */
    MEMORY_GB(): number;
    /**
     * Radiation-hardening tier, as the source names it
     */
    RAD_HARDENING_TIER(): string | null;
    RAD_HARDENING_TIER(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Highest electrical power, W
     */
    PEAK_POWER_W(): number;
    /**
     * Electrical power through a duty cycle, W
     */
    SUSTAINED_POWER_W(): number;
    /**
     * Heat to reject while computing, W
     */
    THERMAL_DISSIPATION_W(): number;
    /**
     * How long it computes before it must cool, s
     */
    ACTIVE_DUTY_DURATION_S(): number;
    /**
     * How long it cools before it can compute again, s
     */
    COOLDOWN_DURATION_S(): number;
    /**
     * Operating system or runtime on board
     */
    ONBOARD_RUNTIME(): string | null;
    ONBOARD_RUNTIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startComputePayload(builder: flatbuffers.Builder): void;
    static addAcceleratorModel(builder: flatbuffers.Builder, ACCELERATOR_MODELOffset: flatbuffers.Offset): void;
    static addAcceleratorCount(builder: flatbuffers.Builder, ACCELERATOR_COUNT: number): void;
    static addPeakComputeTops(builder: flatbuffers.Builder, PEAK_COMPUTE_TOPS: number): void;
    static addSustainedComputeTops(builder: flatbuffers.Builder, SUSTAINED_COMPUTE_TOPS: number): void;
    static addMemoryGb(builder: flatbuffers.Builder, MEMORY_GB: number): void;
    static addRadHardeningTier(builder: flatbuffers.Builder, RAD_HARDENING_TIEROffset: flatbuffers.Offset): void;
    static addPeakPowerW(builder: flatbuffers.Builder, PEAK_POWER_W: number): void;
    static addSustainedPowerW(builder: flatbuffers.Builder, SUSTAINED_POWER_W: number): void;
    static addThermalDissipationW(builder: flatbuffers.Builder, THERMAL_DISSIPATION_W: number): void;
    static addActiveDutyDurationS(builder: flatbuffers.Builder, ACTIVE_DUTY_DURATION_S: number): void;
    static addCooldownDurationS(builder: flatbuffers.Builder, COOLDOWN_DURATION_S: number): void;
    static addOnboardRuntime(builder: flatbuffers.Builder, ONBOARD_RUNTIMEOffset: flatbuffers.Offset): void;
    static endComputePayload(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createComputePayload(builder: flatbuffers.Builder, ACCELERATOR_MODELOffset: flatbuffers.Offset, ACCELERATOR_COUNT: number, PEAK_COMPUTE_TOPS: number, SUSTAINED_COMPUTE_TOPS: number, MEMORY_GB: number, RAD_HARDENING_TIEROffset: flatbuffers.Offset, PEAK_POWER_W: number, SUSTAINED_POWER_W: number, THERMAL_DISSIPATION_W: number, ACTIVE_DUTY_DURATION_S: number, COOLDOWN_DURATION_S: number, ONBOARD_RUNTIMEOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ComputePayloadT;
    unpackTo(_o: ComputePayloadT): void;
}
export declare class ComputePayloadT implements flatbuffers.IGeneratedObject {
    ACCELERATOR_MODEL: string | Uint8Array | null;
    ACCELERATOR_COUNT: number;
    PEAK_COMPUTE_TOPS: number;
    SUSTAINED_COMPUTE_TOPS: number;
    MEMORY_GB: number;
    RAD_HARDENING_TIER: string | Uint8Array | null;
    PEAK_POWER_W: number;
    SUSTAINED_POWER_W: number;
    THERMAL_DISSIPATION_W: number;
    ACTIVE_DUTY_DURATION_S: number;
    COOLDOWN_DURATION_S: number;
    ONBOARD_RUNTIME: string | Uint8Array | null;
    constructor(ACCELERATOR_MODEL?: string | Uint8Array | null, ACCELERATOR_COUNT?: number, PEAK_COMPUTE_TOPS?: number, SUSTAINED_COMPUTE_TOPS?: number, MEMORY_GB?: number, RAD_HARDENING_TIER?: string | Uint8Array | null, PEAK_POWER_W?: number, SUSTAINED_POWER_W?: number, THERMAL_DISSIPATION_W?: number, ACTIVE_DUTY_DURATION_S?: number, COOLDOWN_DURATION_S?: number, ONBOARD_RUNTIME?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ComputePayload.d.ts.map