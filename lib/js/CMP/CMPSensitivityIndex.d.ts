import * as flatbuffers from 'flatbuffers';
/**
 * Global sensitivity index (Morris elementary effects and Sobol variance decomposition).
 */
export declare class CMPSensitivityIndex implements flatbuffers.IUnpackableObject<CMPSensitivityIndexT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CMPSensitivityIndex;
    static getRootAsCMPSensitivityIndex(bb: flatbuffers.ByteBuffer, obj?: CMPSensitivityIndex): CMPSensitivityIndex;
    static getSizePrefixedRootAsCMPSensitivityIndex(bb: flatbuffers.ByteBuffer, obj?: CMPSensitivityIndex): CMPSensitivityIndex;
    PARAMETER_NAME(): string | null;
    PARAMETER_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    METRIC_NAME(): string | null;
    METRIC_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    MORRIS_MU_STAR(): number;
    MORRIS_SIGMA(): number;
    SOBOL_FIRST_ORDER(): number;
    SOBOL_TOTAL_ORDER(): number;
    RANK(): number;
    static startCMPSensitivityIndex(builder: flatbuffers.Builder): void;
    static addParameterName(builder: flatbuffers.Builder, PARAMETER_NAMEOffset: flatbuffers.Offset): void;
    static addMetricName(builder: flatbuffers.Builder, METRIC_NAMEOffset: flatbuffers.Offset): void;
    static addMorrisMuStar(builder: flatbuffers.Builder, MORRIS_MU_STAR: number): void;
    static addMorrisSigma(builder: flatbuffers.Builder, MORRIS_SIGMA: number): void;
    static addSobolFirstOrder(builder: flatbuffers.Builder, SOBOL_FIRST_ORDER: number): void;
    static addSobolTotalOrder(builder: flatbuffers.Builder, SOBOL_TOTAL_ORDER: number): void;
    static addRank(builder: flatbuffers.Builder, RANK: number): void;
    static endCMPSensitivityIndex(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createCMPSensitivityIndex(builder: flatbuffers.Builder, PARAMETER_NAMEOffset: flatbuffers.Offset, METRIC_NAMEOffset: flatbuffers.Offset, MORRIS_MU_STAR: number, MORRIS_SIGMA: number, SOBOL_FIRST_ORDER: number, SOBOL_TOTAL_ORDER: number, RANK: number): flatbuffers.Offset;
    unpack(): CMPSensitivityIndexT;
    unpackTo(_o: CMPSensitivityIndexT): void;
}
export declare class CMPSensitivityIndexT implements flatbuffers.IGeneratedObject {
    PARAMETER_NAME: string | Uint8Array | null;
    METRIC_NAME: string | Uint8Array | null;
    MORRIS_MU_STAR: number;
    MORRIS_SIGMA: number;
    SOBOL_FIRST_ORDER: number;
    SOBOL_TOTAL_ORDER: number;
    RANK: number;
    constructor(PARAMETER_NAME?: string | Uint8Array | null, METRIC_NAME?: string | Uint8Array | null, MORRIS_MU_STAR?: number, MORRIS_SIGMA?: number, SOBOL_FIRST_ORDER?: number, SOBOL_TOTAL_ORDER?: number, RANK?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CMPSensitivityIndex.d.ts.map