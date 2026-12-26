import * as flatbuffers from 'flatbuffers';
import { helPowerKind } from './helPowerKind.js';
/**
 * How a rotorcraft charges and hops. NaN, and -1 in a count, mean not stated.
 */
export declare class HELHopDutyCycle implements flatbuffers.IUnpackableObject<HELHopDutyCycleT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): HELHopDutyCycle;
    static getRootAsHELHopDutyCycle(bb: flatbuffers.ByteBuffer, obj?: HELHopDutyCycle): HELHopDutyCycle;
    static getSizePrefixedRootAsHELHopDutyCycle(bb: flatbuffers.ByteBuffer, obj?: HELHopDutyCycle): HELHopDutyCycle;
    /**
     * Where its power comes from.
     */
    POWER_SOURCE(): helPowerKind;
    /**
     * Heat given by the radioisotope generator, W.
     */
    RTG_THERMAL_W(): number;
    /**
     * Electric power given by the radioisotope generator, W.
     */
    RTG_ELECTRIC_W(): number;
    /**
     * Energy the battery holds when full, Wh.
     */
    BATTERY_CAPACITY_WH(): number;
    /**
     * Time to charge the battery between hops, hours.
     */
    RECHARGE_DURATION_HR(): number;
    /**
     * Longest hop over the ground, km.
     */
    MAX_HOP_RANGE_KM(): number;
    /**
     * Longest hop in time, minutes.
     */
    MAX_HOP_DURATION_MIN(): number;
    /**
     * Number of rotors.
     */
    ROTOR_COUNT(): number;
    /**
     * Number of coaxial pairs among them. 0 is a rotorcraft without pairs.
     */
    COAXIAL_PAIRS(): number;
    static startHELHopDutyCycle(builder: flatbuffers.Builder): void;
    static addPowerSource(builder: flatbuffers.Builder, POWER_SOURCE: helPowerKind): void;
    static addRtgThermalW(builder: flatbuffers.Builder, RTG_THERMAL_W: number): void;
    static addRtgElectricW(builder: flatbuffers.Builder, RTG_ELECTRIC_W: number): void;
    static addBatteryCapacityWh(builder: flatbuffers.Builder, BATTERY_CAPACITY_WH: number): void;
    static addRechargeDurationHr(builder: flatbuffers.Builder, RECHARGE_DURATION_HR: number): void;
    static addMaxHopRangeKm(builder: flatbuffers.Builder, MAX_HOP_RANGE_KM: number): void;
    static addMaxHopDurationMin(builder: flatbuffers.Builder, MAX_HOP_DURATION_MIN: number): void;
    static addRotorCount(builder: flatbuffers.Builder, ROTOR_COUNT: number): void;
    static addCoaxialPairs(builder: flatbuffers.Builder, COAXIAL_PAIRS: number): void;
    static endHELHopDutyCycle(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createHELHopDutyCycle(builder: flatbuffers.Builder, POWER_SOURCE: helPowerKind, RTG_THERMAL_W: number, RTG_ELECTRIC_W: number, BATTERY_CAPACITY_WH: number, RECHARGE_DURATION_HR: number, MAX_HOP_RANGE_KM: number, MAX_HOP_DURATION_MIN: number, ROTOR_COUNT: number, COAXIAL_PAIRS: number): flatbuffers.Offset;
    unpack(): HELHopDutyCycleT;
    unpackTo(_o: HELHopDutyCycleT): void;
}
export declare class HELHopDutyCycleT implements flatbuffers.IGeneratedObject {
    POWER_SOURCE: helPowerKind;
    RTG_THERMAL_W: number;
    RTG_ELECTRIC_W: number;
    BATTERY_CAPACITY_WH: number;
    RECHARGE_DURATION_HR: number;
    MAX_HOP_RANGE_KM: number;
    MAX_HOP_DURATION_MIN: number;
    ROTOR_COUNT: number;
    COAXIAL_PAIRS: number;
    constructor(POWER_SOURCE?: helPowerKind, RTG_THERMAL_W?: number, RTG_ELECTRIC_W?: number, BATTERY_CAPACITY_WH?: number, RECHARGE_DURATION_HR?: number, MAX_HOP_RANGE_KM?: number, MAX_HOP_DURATION_MIN?: number, ROTOR_COUNT?: number, COAXIAL_PAIRS?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=HELHopDutyCycle.d.ts.map