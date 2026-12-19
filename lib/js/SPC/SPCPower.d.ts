import * as flatbuffers from 'flatbuffers';
import { spcPowerBasis } from './spcPowerBasis.js';
/**
 * Power draw, allowance, generation and storage, in W, Wh, Ah and A.
 */
export declare class SPCPower implements flatbuffers.IUnpackableObject<SPCPowerT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SPCPower;
    static getRootAsSPCPower(bb: flatbuffers.ByteBuffer, obj?: SPCPower): SPCPower;
    static getSizePrefixedRootAsSPCPower(bb: flatbuffers.ByteBuffer, obj?: SPCPower): SPCPower;
    POWER_BASIS(): spcPowerBasis;
    /**
     * The mode the load figures belong to (Imaging, Idle, Nominal ...).
     */
    OPERATING_MODE(): string | null;
    OPERATING_MODE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Bus: payload power. Average allocation, peak, and ranges where only bounds are stated.
     */
    AVERAGE_W(): number;
    AVERAGE_MIN_W(): number;
    AVERAGE_MAX_W(): number;
    PEAK_W(): number;
    PEAK_MIN_W(): number;
    PEAK_MAX_W(): number;
    /**
     * Payload allowance under POWER_BASIS and CONDITIONS.
     */
    PAYLOAD_LIMIT_W(): number;
    /**
     * Energy available to the payload over a complete orbit.
     */
    PAYLOAD_ORBIT_WH(): number;
    /**
     * The platform's own consumption.
     */
    PLATFORM_AVERAGE_W(): number;
    PLATFORM_PEAK_W(): number;
    /**
     * Part: electrical load by mode.
     */
    IDLE_W(): number;
    ACTIVE_W(): number;
    ACTIVE_MAX_W(): number;
    READOUT_W(): number;
    READOUT_MAX_W(): number;
    /**
     * Generation, and what it is measured as (bol, solar_peak, orbit_average ...).
     */
    GENERATION_W(): number;
    GENERATION_BASIS(): string | null;
    GENERATION_BASIS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Storage. Nameplate charge and nominal voltage give no usable energy budget.
     */
    BATTERY_WH(): number;
    BATTERY_MIN_WH(): number;
    BATTERY_MAX_WH(): number;
    BATTERY_AH(): number;
    BATTERY_NOMINAL_V(): number;
    /**
     * Power conversion and charging limits.
     */
    OUTPUT_MAX_W(): number;
    CHARGE_MAX_W(): number;
    DISCHARGE_MAX_A(): number;
    CHARGE_MIN_C(): number;
    CHARGE_MAX_C(): number;
    CHARGE_RECOMMENDED_A(): number;
    static startSPCPower(builder: flatbuffers.Builder): void;
    static addPowerBasis(builder: flatbuffers.Builder, POWER_BASIS: spcPowerBasis): void;
    static addOperatingMode(builder: flatbuffers.Builder, OPERATING_MODEOffset: flatbuffers.Offset): void;
    static addAverageW(builder: flatbuffers.Builder, AVERAGE_W: number): void;
    static addAverageMinW(builder: flatbuffers.Builder, AVERAGE_MIN_W: number): void;
    static addAverageMaxW(builder: flatbuffers.Builder, AVERAGE_MAX_W: number): void;
    static addPeakW(builder: flatbuffers.Builder, PEAK_W: number): void;
    static addPeakMinW(builder: flatbuffers.Builder, PEAK_MIN_W: number): void;
    static addPeakMaxW(builder: flatbuffers.Builder, PEAK_MAX_W: number): void;
    static addPayloadLimitW(builder: flatbuffers.Builder, PAYLOAD_LIMIT_W: number): void;
    static addPayloadOrbitWh(builder: flatbuffers.Builder, PAYLOAD_ORBIT_WH: number): void;
    static addPlatformAverageW(builder: flatbuffers.Builder, PLATFORM_AVERAGE_W: number): void;
    static addPlatformPeakW(builder: flatbuffers.Builder, PLATFORM_PEAK_W: number): void;
    static addIdleW(builder: flatbuffers.Builder, IDLE_W: number): void;
    static addActiveW(builder: flatbuffers.Builder, ACTIVE_W: number): void;
    static addActiveMaxW(builder: flatbuffers.Builder, ACTIVE_MAX_W: number): void;
    static addReadoutW(builder: flatbuffers.Builder, READOUT_W: number): void;
    static addReadoutMaxW(builder: flatbuffers.Builder, READOUT_MAX_W: number): void;
    static addGenerationW(builder: flatbuffers.Builder, GENERATION_W: number): void;
    static addGenerationBasis(builder: flatbuffers.Builder, GENERATION_BASISOffset: flatbuffers.Offset): void;
    static addBatteryWh(builder: flatbuffers.Builder, BATTERY_WH: number): void;
    static addBatteryMinWh(builder: flatbuffers.Builder, BATTERY_MIN_WH: number): void;
    static addBatteryMaxWh(builder: flatbuffers.Builder, BATTERY_MAX_WH: number): void;
    static addBatteryAh(builder: flatbuffers.Builder, BATTERY_AH: number): void;
    static addBatteryNominalV(builder: flatbuffers.Builder, BATTERY_NOMINAL_V: number): void;
    static addOutputMaxW(builder: flatbuffers.Builder, OUTPUT_MAX_W: number): void;
    static addChargeMaxW(builder: flatbuffers.Builder, CHARGE_MAX_W: number): void;
    static addDischargeMaxA(builder: flatbuffers.Builder, DISCHARGE_MAX_A: number): void;
    static addChargeMinC(builder: flatbuffers.Builder, CHARGE_MIN_C: number): void;
    static addChargeMaxC(builder: flatbuffers.Builder, CHARGE_MAX_C: number): void;
    static addChargeRecommendedA(builder: flatbuffers.Builder, CHARGE_RECOMMENDED_A: number): void;
    static endSPCPower(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSPCPower(builder: flatbuffers.Builder, POWER_BASIS: spcPowerBasis, OPERATING_MODEOffset: flatbuffers.Offset, AVERAGE_W: number, AVERAGE_MIN_W: number, AVERAGE_MAX_W: number, PEAK_W: number, PEAK_MIN_W: number, PEAK_MAX_W: number, PAYLOAD_LIMIT_W: number, PAYLOAD_ORBIT_WH: number, PLATFORM_AVERAGE_W: number, PLATFORM_PEAK_W: number, IDLE_W: number, ACTIVE_W: number, ACTIVE_MAX_W: number, READOUT_W: number, READOUT_MAX_W: number, GENERATION_W: number, GENERATION_BASISOffset: flatbuffers.Offset, BATTERY_WH: number, BATTERY_MIN_WH: number, BATTERY_MAX_WH: number, BATTERY_AH: number, BATTERY_NOMINAL_V: number, OUTPUT_MAX_W: number, CHARGE_MAX_W: number, DISCHARGE_MAX_A: number, CHARGE_MIN_C: number, CHARGE_MAX_C: number, CHARGE_RECOMMENDED_A: number): flatbuffers.Offset;
    unpack(): SPCPowerT;
    unpackTo(_o: SPCPowerT): void;
}
export declare class SPCPowerT implements flatbuffers.IGeneratedObject {
    POWER_BASIS: spcPowerBasis;
    OPERATING_MODE: string | Uint8Array | null;
    AVERAGE_W: number;
    AVERAGE_MIN_W: number;
    AVERAGE_MAX_W: number;
    PEAK_W: number;
    PEAK_MIN_W: number;
    PEAK_MAX_W: number;
    PAYLOAD_LIMIT_W: number;
    PAYLOAD_ORBIT_WH: number;
    PLATFORM_AVERAGE_W: number;
    PLATFORM_PEAK_W: number;
    IDLE_W: number;
    ACTIVE_W: number;
    ACTIVE_MAX_W: number;
    READOUT_W: number;
    READOUT_MAX_W: number;
    GENERATION_W: number;
    GENERATION_BASIS: string | Uint8Array | null;
    BATTERY_WH: number;
    BATTERY_MIN_WH: number;
    BATTERY_MAX_WH: number;
    BATTERY_AH: number;
    BATTERY_NOMINAL_V: number;
    OUTPUT_MAX_W: number;
    CHARGE_MAX_W: number;
    DISCHARGE_MAX_A: number;
    CHARGE_MIN_C: number;
    CHARGE_MAX_C: number;
    CHARGE_RECOMMENDED_A: number;
    constructor(POWER_BASIS?: spcPowerBasis, OPERATING_MODE?: string | Uint8Array | null, AVERAGE_W?: number, AVERAGE_MIN_W?: number, AVERAGE_MAX_W?: number, PEAK_W?: number, PEAK_MIN_W?: number, PEAK_MAX_W?: number, PAYLOAD_LIMIT_W?: number, PAYLOAD_ORBIT_WH?: number, PLATFORM_AVERAGE_W?: number, PLATFORM_PEAK_W?: number, IDLE_W?: number, ACTIVE_W?: number, ACTIVE_MAX_W?: number, READOUT_W?: number, READOUT_MAX_W?: number, GENERATION_W?: number, GENERATION_BASIS?: string | Uint8Array | null, BATTERY_WH?: number, BATTERY_MIN_WH?: number, BATTERY_MAX_WH?: number, BATTERY_AH?: number, BATTERY_NOMINAL_V?: number, OUTPUT_MAX_W?: number, CHARGE_MAX_W?: number, DISCHARGE_MAX_A?: number, CHARGE_MIN_C?: number, CHARGE_MAX_C?: number, CHARGE_RECOMMENDED_A?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SPCPower.d.ts.map