import * as flatbuffers from 'flatbuffers';
import { ppsDeployableType } from './ppsDeployableType.js';
/**
 * The solar array.
 */
export declare class ppsSolarArray implements flatbuffers.IUnpackableObject<ppsSolarArrayT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ppsSolarArray;
    static getRootAsppsSolarArray(bb: flatbuffers.ByteBuffer, obj?: ppsSolarArray): ppsSolarArray;
    static getSizePrefixedRootAsppsSolarArray(bb: flatbuffers.ByteBuffer, obj?: ppsSolarArray): ppsSolarArray;
    /**
     * Active area, m^2.
     */
    AREA_M2(): number;
    /**
     * Cell efficiency at the operating temperature, 0-1; 0 = the
     * simulator's default.
     */
    EFFICIENCY(): number;
    /**
     * Solar irradiance at 1 AU, W/m^2; 0 = 1361.
     */
    SOLAR_CONSTANT_W_M2(): number;
    /**
     * Array normal in body axes, unit vector, 3 values; empty = the
     * simulator's default.
     */
    NORMAL_BODY(index: number): number | null;
    normalBodyLength(): number;
    normalBodyArray(): Float64Array | null;
    /**
     * Fractional loss of output per year; 0 = none.
     */
    DEGRADATION_PER_YEAR(): number;
    /**
     * How the array deploys, and whether it can be stowed again.
     */
    DEPLOYABLE_TYPE(): ppsDeployableType;
    /**
     * Active area when fully deployed, m^2; 0 = AREA_M2. The area in use at a
     * sample is this times its extension fraction.
     */
    FULL_AREA_M2(): number;
    /**
     * Rated number of deploy and retract cycles; 0 = not stated, or an array
     * that deploys once.
     */
    RATED_DEPLOY_CYCLES(): number;
    /**
     * Commanded extension of the array, 0 (stowed) to 1 (fully deployed), one
     * per output sample and so parallel to ppsTelemetry.ELAPSED_S; empty =
     * fully deployed throughout.
     */
    EXTENSION_FRACTION(index: number): number | null;
    extensionFractionLength(): number;
    extensionFractionArray(): Float64Array | null;
    static startppsSolarArray(builder: flatbuffers.Builder): void;
    static addAreaM2(builder: flatbuffers.Builder, AREA_M2: number): void;
    static addEfficiency(builder: flatbuffers.Builder, EFFICIENCY: number): void;
    static addSolarConstantWM2(builder: flatbuffers.Builder, SOLAR_CONSTANT_W_M2: number): void;
    static addNormalBody(builder: flatbuffers.Builder, NORMAL_BODYOffset: flatbuffers.Offset): void;
    static createNormalBodyVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createNormalBodyVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startNormalBodyVector(builder: flatbuffers.Builder, numElems: number): void;
    static addDegradationPerYear(builder: flatbuffers.Builder, DEGRADATION_PER_YEAR: number): void;
    static addDeployableType(builder: flatbuffers.Builder, DEPLOYABLE_TYPE: ppsDeployableType): void;
    static addFullAreaM2(builder: flatbuffers.Builder, FULL_AREA_M2: number): void;
    static addRatedDeployCycles(builder: flatbuffers.Builder, RATED_DEPLOY_CYCLES: number): void;
    static addExtensionFraction(builder: flatbuffers.Builder, EXTENSION_FRACTIONOffset: flatbuffers.Offset): void;
    static createExtensionFractionVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createExtensionFractionVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startExtensionFractionVector(builder: flatbuffers.Builder, numElems: number): void;
    static endppsSolarArray(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createppsSolarArray(builder: flatbuffers.Builder, AREA_M2: number, EFFICIENCY: number, SOLAR_CONSTANT_W_M2: number, NORMAL_BODYOffset: flatbuffers.Offset, DEGRADATION_PER_YEAR: number, DEPLOYABLE_TYPE: ppsDeployableType, FULL_AREA_M2: number, RATED_DEPLOY_CYCLES: number, EXTENSION_FRACTIONOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ppsSolarArrayT;
    unpackTo(_o: ppsSolarArrayT): void;
}
export declare class ppsSolarArrayT implements flatbuffers.IGeneratedObject {
    AREA_M2: number;
    EFFICIENCY: number;
    SOLAR_CONSTANT_W_M2: number;
    NORMAL_BODY: (number)[];
    DEGRADATION_PER_YEAR: number;
    DEPLOYABLE_TYPE: ppsDeployableType;
    FULL_AREA_M2: number;
    RATED_DEPLOY_CYCLES: number;
    EXTENSION_FRACTION: (number)[];
    constructor(AREA_M2?: number, EFFICIENCY?: number, SOLAR_CONSTANT_W_M2?: number, NORMAL_BODY?: (number)[], DEGRADATION_PER_YEAR?: number, DEPLOYABLE_TYPE?: ppsDeployableType, FULL_AREA_M2?: number, RATED_DEPLOY_CYCLES?: number, EXTENSION_FRACTION?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ppsSolarArray.d.ts.map