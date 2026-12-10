import * as flatbuffers from 'flatbuffers';
import { cmpDistributionKind } from './cmpDistributionKind.js';
/**
 * One dispersed or swept input parameter specification.
 */
export declare class CMPParameterSpec implements flatbuffers.IUnpackableObject<CMPParameterSpecT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CMPParameterSpec;
    static getRootAsCMPParameterSpec(bb: flatbuffers.ByteBuffer, obj?: CMPParameterSpec): CMPParameterSpec;
    static getSizePrefixedRootAsCMPParameterSpec(bb: flatbuffers.ByteBuffer, obj?: CMPParameterSpec): CMPParameterSpec;
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    UNITS(): string | null;
    UNITS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    DISTRIBUTION(): cmpDistributionKind;
    NOMINAL(): number;
    SIGMA_OR_HALF_WIDTH(): number;
    MIN_VALUE(): number;
    MAX_VALUE(): number;
    GRID_LEVELS(): number;
    DISCRETE_VALUES(index: number): number | null;
    discreteValuesLength(): number;
    discreteValuesArray(): Float64Array | null;
    static startCMPParameterSpec(builder: flatbuffers.Builder): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addUnits(builder: flatbuffers.Builder, UNITSOffset: flatbuffers.Offset): void;
    static addDistribution(builder: flatbuffers.Builder, DISTRIBUTION: cmpDistributionKind): void;
    static addNominal(builder: flatbuffers.Builder, NOMINAL: number): void;
    static addSigmaOrHalfWidth(builder: flatbuffers.Builder, SIGMA_OR_HALF_WIDTH: number): void;
    static addMinValue(builder: flatbuffers.Builder, MIN_VALUE: number): void;
    static addMaxValue(builder: flatbuffers.Builder, MAX_VALUE: number): void;
    static addGridLevels(builder: flatbuffers.Builder, GRID_LEVELS: number): void;
    static addDiscreteValues(builder: flatbuffers.Builder, DISCRETE_VALUESOffset: flatbuffers.Offset): void;
    static createDiscreteValuesVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createDiscreteValuesVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startDiscreteValuesVector(builder: flatbuffers.Builder, numElems: number): void;
    static endCMPParameterSpec(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createCMPParameterSpec(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset, UNITSOffset: flatbuffers.Offset, DISTRIBUTION: cmpDistributionKind, NOMINAL: number, SIGMA_OR_HALF_WIDTH: number, MIN_VALUE: number, MAX_VALUE: number, GRID_LEVELS: number, DISCRETE_VALUESOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): CMPParameterSpecT;
    unpackTo(_o: CMPParameterSpecT): void;
}
export declare class CMPParameterSpecT implements flatbuffers.IGeneratedObject {
    NAME: string | Uint8Array | null;
    UNITS: string | Uint8Array | null;
    DISTRIBUTION: cmpDistributionKind;
    NOMINAL: number;
    SIGMA_OR_HALF_WIDTH: number;
    MIN_VALUE: number;
    MAX_VALUE: number;
    GRID_LEVELS: number;
    DISCRETE_VALUES: (number)[];
    constructor(NAME?: string | Uint8Array | null, UNITS?: string | Uint8Array | null, DISTRIBUTION?: cmpDistributionKind, NOMINAL?: number, SIGMA_OR_HALF_WIDTH?: number, MIN_VALUE?: number, MAX_VALUE?: number, GRID_LEVELS?: number, DISCRETE_VALUES?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CMPParameterSpec.d.ts.map