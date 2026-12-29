import * as flatbuffers from 'flatbuffers';
import { ENGINE_TYPE } from './ENGINE_TYPE.js';
import { ROCFigureSource, ROCFigureSourceT } from './ROCFigureSource.js';
/**
 * Engine Details
 */
export declare class ENGINE implements flatbuffers.IUnpackableObject<ENGINET> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ENGINE;
    static getRootAsENGINE(bb: flatbuffers.ByteBuffer, obj?: ENGINE): ENGINE;
    static getSizePrefixedRootAsENGINE(bb: flatbuffers.ByteBuffer, obj?: ENGINE): ENGINE;
    /**
     * Engine Name
     */
    ENGINE_NAME(): string | null;
    ENGINE_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Type of Engine
     */
    TYPE(): ENGINE_TYPE;
    /**
     * Thrust Produced by the Engine (in Newtons)
     */
    THRUST(): number;
    /**
     * Number of engines like this one that burn together in the stage. -1: not
     * stated.
     */
    COUNT(): number;
    /**
     * Thrust at sea level, N.
     */
    THRUST_SEA_LEVEL_N(): number;
    /**
     * Thrust in vacuum, N.
     */
    THRUST_VACUUM_N(): number;
    /**
     * Specific impulse at sea level (101325 Pa), s.
     */
    SPECIFIC_IMPULSE_SEA_LEVEL_S(): number;
    /**
     * Specific impulse in vacuum, s.
     */
    SPECIFIC_IMPULSE_VACUUM_S(): number;
    /**
     * Inner diameter of the nozzle at its exit plane, m.
     */
    NOZZLE_EXIT_DIAMETER_M(): number;
    /**
     * Static pressure of the exhaust at the exit plane, Pa.
     */
    NOZZLE_EXIT_PRESSURE_PA(): number;
    /**
     * Static temperature of the exhaust at the exit plane, K.
     */
    EXHAUST_EXIT_TEMPERATURE_K(): number;
    /**
     * Ratio of specific heats of the exhaust during its expansion.
     */
    EXHAUST_SPECIFIC_HEAT_RATIO(): number;
    /**
     * Heat released per kg of propellant once the exhaust has burned completely
     * in air, water as vapour, J/kg.
     */
    EXHAUST_HEAT_RELEASE_J_PER_KG(): number;
    /**
     * Oxidizer, such as "LOX", "N2O4" or "AP". For a solid motor, the oxidizer
     * of the grain.
     */
    OXIDIZER(): string | null;
    OXIDIZER(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Fuel, such as "RP-1", "LH2", "CH4" or "Al/PBAN".
     */
    FUEL(): string | null;
    FUEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Soot (black carbon) in the exhaust at the exit plane, kg per kg of
     * propellant, any turbine exhaust included.
     */
    SOOT_MASS_FRACTION(): number;
    /**
     * Alumina (Al2O3) in the exhaust, kg per kg of propellant.
     */
    ALUMINA_MASS_FRACTION(): number;
    /**
     * Water vapour in the exhaust at the exit plane, kg per kg of propellant.
     */
    WATER_MASS_FRACTION(): number;
    /**
     * Water vapour once the exhaust's hydrogen has burned completely in air, kg
     * per kg of propellant. It exceeds WATER_MASS_FRACTION by the oxygen taken
     * from the air.
     */
    WATER_AFTERBURNED_MASS_FRACTION(): number;
    /**
     * Sources of the figures from COUNT on.
     */
    FIGURE_SOURCES(index: number, obj?: ROCFigureSource): ROCFigureSource | null;
    figureSourcesLength(): number;
    /**
     * Minimum sustainable throttle fraction [0, 1]. NaN: not stated.
     */
    MIN_THROTTLE_FRACTION(): number;
    /**
     * Maximum thrust-vectoring gimbal deflection half-angle, degrees. NaN: not stated.
     */
    MAX_GIMBAL_DEG(): number;
    /**
     * Maximum gimbal slew rate, degrees/s. NaN: not stated.
     */
    GIMBAL_RATE_DEG_S(): number;
    /**
     * Rated in-flight engine restart count (0 = single burn). -1: not stated.
     */
    MAX_RESTARTS(): number;
    /**
     * Dry mass of one engine assembly, kg. NaN: not stated.
     */
    DRY_MASS_KG(): number;
    /**
     * Published unit cost of one engine, USD. NaN: not stated.
     */
    UNIT_COST_USD(): number;
    /**
     * Calendar year of UNIT_COST_USD. -1: not stated.
     */
    COST_YEAR(): number;
    static startENGINE(builder: flatbuffers.Builder): void;
    static addEngineName(builder: flatbuffers.Builder, ENGINE_NAMEOffset: flatbuffers.Offset): void;
    static addType(builder: flatbuffers.Builder, TYPE: ENGINE_TYPE): void;
    static addThrust(builder: flatbuffers.Builder, THRUST: number): void;
    static addCount(builder: flatbuffers.Builder, COUNT: number): void;
    static addThrustSeaLevelN(builder: flatbuffers.Builder, THRUST_SEA_LEVEL_N: number): void;
    static addThrustVacuumN(builder: flatbuffers.Builder, THRUST_VACUUM_N: number): void;
    static addSpecificImpulseSeaLevelS(builder: flatbuffers.Builder, SPECIFIC_IMPULSE_SEA_LEVEL_S: number): void;
    static addSpecificImpulseVacuumS(builder: flatbuffers.Builder, SPECIFIC_IMPULSE_VACUUM_S: number): void;
    static addNozzleExitDiameterM(builder: flatbuffers.Builder, NOZZLE_EXIT_DIAMETER_M: number): void;
    static addNozzleExitPressurePa(builder: flatbuffers.Builder, NOZZLE_EXIT_PRESSURE_PA: number): void;
    static addExhaustExitTemperatureK(builder: flatbuffers.Builder, EXHAUST_EXIT_TEMPERATURE_K: number): void;
    static addExhaustSpecificHeatRatio(builder: flatbuffers.Builder, EXHAUST_SPECIFIC_HEAT_RATIO: number): void;
    static addExhaustHeatReleaseJPerKg(builder: flatbuffers.Builder, EXHAUST_HEAT_RELEASE_J_PER_KG: number): void;
    static addOxidizer(builder: flatbuffers.Builder, OXIDIZEROffset: flatbuffers.Offset): void;
    static addFuel(builder: flatbuffers.Builder, FUELOffset: flatbuffers.Offset): void;
    static addSootMassFraction(builder: flatbuffers.Builder, SOOT_MASS_FRACTION: number): void;
    static addAluminaMassFraction(builder: flatbuffers.Builder, ALUMINA_MASS_FRACTION: number): void;
    static addWaterMassFraction(builder: flatbuffers.Builder, WATER_MASS_FRACTION: number): void;
    static addWaterAfterburnedMassFraction(builder: flatbuffers.Builder, WATER_AFTERBURNED_MASS_FRACTION: number): void;
    static addFigureSources(builder: flatbuffers.Builder, FIGURE_SOURCESOffset: flatbuffers.Offset): void;
    static createFigureSourcesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startFigureSourcesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMinThrottleFraction(builder: flatbuffers.Builder, MIN_THROTTLE_FRACTION: number): void;
    static addMaxGimbalDeg(builder: flatbuffers.Builder, MAX_GIMBAL_DEG: number): void;
    static addGimbalRateDegS(builder: flatbuffers.Builder, GIMBAL_RATE_DEG_S: number): void;
    static addMaxRestarts(builder: flatbuffers.Builder, MAX_RESTARTS: number): void;
    static addDryMassKg(builder: flatbuffers.Builder, DRY_MASS_KG: number): void;
    static addUnitCostUsd(builder: flatbuffers.Builder, UNIT_COST_USD: number): void;
    static addCostYear(builder: flatbuffers.Builder, COST_YEAR: number): void;
    static endENGINE(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createENGINE(builder: flatbuffers.Builder, ENGINE_NAMEOffset: flatbuffers.Offset, TYPE: ENGINE_TYPE, THRUST: number, COUNT: number, THRUST_SEA_LEVEL_N: number, THRUST_VACUUM_N: number, SPECIFIC_IMPULSE_SEA_LEVEL_S: number, SPECIFIC_IMPULSE_VACUUM_S: number, NOZZLE_EXIT_DIAMETER_M: number, NOZZLE_EXIT_PRESSURE_PA: number, EXHAUST_EXIT_TEMPERATURE_K: number, EXHAUST_SPECIFIC_HEAT_RATIO: number, EXHAUST_HEAT_RELEASE_J_PER_KG: number, OXIDIZEROffset: flatbuffers.Offset, FUELOffset: flatbuffers.Offset, SOOT_MASS_FRACTION: number, ALUMINA_MASS_FRACTION: number, WATER_MASS_FRACTION: number, WATER_AFTERBURNED_MASS_FRACTION: number, FIGURE_SOURCESOffset: flatbuffers.Offset, MIN_THROTTLE_FRACTION: number, MAX_GIMBAL_DEG: number, GIMBAL_RATE_DEG_S: number, MAX_RESTARTS: number, DRY_MASS_KG: number, UNIT_COST_USD: number, COST_YEAR: number): flatbuffers.Offset;
    unpack(): ENGINET;
    unpackTo(_o: ENGINET): void;
}
export declare class ENGINET implements flatbuffers.IGeneratedObject {
    ENGINE_NAME: string | Uint8Array | null;
    TYPE: ENGINE_TYPE;
    THRUST: number;
    COUNT: number;
    THRUST_SEA_LEVEL_N: number;
    THRUST_VACUUM_N: number;
    SPECIFIC_IMPULSE_SEA_LEVEL_S: number;
    SPECIFIC_IMPULSE_VACUUM_S: number;
    NOZZLE_EXIT_DIAMETER_M: number;
    NOZZLE_EXIT_PRESSURE_PA: number;
    EXHAUST_EXIT_TEMPERATURE_K: number;
    EXHAUST_SPECIFIC_HEAT_RATIO: number;
    EXHAUST_HEAT_RELEASE_J_PER_KG: number;
    OXIDIZER: string | Uint8Array | null;
    FUEL: string | Uint8Array | null;
    SOOT_MASS_FRACTION: number;
    ALUMINA_MASS_FRACTION: number;
    WATER_MASS_FRACTION: number;
    WATER_AFTERBURNED_MASS_FRACTION: number;
    FIGURE_SOURCES: (ROCFigureSourceT)[];
    MIN_THROTTLE_FRACTION: number;
    MAX_GIMBAL_DEG: number;
    GIMBAL_RATE_DEG_S: number;
    MAX_RESTARTS: number;
    DRY_MASS_KG: number;
    UNIT_COST_USD: number;
    COST_YEAR: number;
    constructor(ENGINE_NAME?: string | Uint8Array | null, TYPE?: ENGINE_TYPE, THRUST?: number, COUNT?: number, THRUST_SEA_LEVEL_N?: number, THRUST_VACUUM_N?: number, SPECIFIC_IMPULSE_SEA_LEVEL_S?: number, SPECIFIC_IMPULSE_VACUUM_S?: number, NOZZLE_EXIT_DIAMETER_M?: number, NOZZLE_EXIT_PRESSURE_PA?: number, EXHAUST_EXIT_TEMPERATURE_K?: number, EXHAUST_SPECIFIC_HEAT_RATIO?: number, EXHAUST_HEAT_RELEASE_J_PER_KG?: number, OXIDIZER?: string | Uint8Array | null, FUEL?: string | Uint8Array | null, SOOT_MASS_FRACTION?: number, ALUMINA_MASS_FRACTION?: number, WATER_MASS_FRACTION?: number, WATER_AFTERBURNED_MASS_FRACTION?: number, FIGURE_SOURCES?: (ROCFigureSourceT)[], MIN_THROTTLE_FRACTION?: number, MAX_GIMBAL_DEG?: number, GIMBAL_RATE_DEG_S?: number, MAX_RESTARTS?: number, DRY_MASS_KG?: number, UNIT_COST_USD?: number, COST_YEAR?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ENGINE.d.ts.map