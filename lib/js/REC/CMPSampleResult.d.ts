import * as flatbuffers from 'flatbuffers';
/**
 * One deterministic sample run result within a campaign.
 */
export declare class CMPSampleResult implements flatbuffers.IUnpackableObject<CMPSampleResultT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CMPSampleResult;
    static getRootAsCMPSampleResult(bb: flatbuffers.ByteBuffer, obj?: CMPSampleResult): CMPSampleResult;
    static getSizePrefixedRootAsCMPSampleResult(bb: flatbuffers.ByteBuffer, obj?: CMPSampleResult): CMPSampleResult;
    SAMPLE_INDEX(): number;
    SEED(): bigint;
    CANDIDATE_ID(): string | null;
    CANDIDATE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    CONVERGED(): boolean;
    VIOLATIONS(): number;
    PRIMARY_METRIC(): number;
    SECONDARY_METRIC(): number;
    CORRECTION_DV_M_S(): number;
    PARAMETER_VALUES(index: number): number | null;
    parameterValuesLength(): number;
    parameterValuesArray(): Float64Array | null;
    METRIC_VALUES(index: number): number | null;
    metricValuesLength(): number;
    metricValuesArray(): Float64Array | null;
    static startCMPSampleResult(builder: flatbuffers.Builder): void;
    static addSampleIndex(builder: flatbuffers.Builder, SAMPLE_INDEX: number): void;
    static addSeed(builder: flatbuffers.Builder, SEED: bigint): void;
    static addCandidateId(builder: flatbuffers.Builder, CANDIDATE_IDOffset: flatbuffers.Offset): void;
    static addConverged(builder: flatbuffers.Builder, CONVERGED: boolean): void;
    static addViolations(builder: flatbuffers.Builder, VIOLATIONS: number): void;
    static addPrimaryMetric(builder: flatbuffers.Builder, PRIMARY_METRIC: number): void;
    static addSecondaryMetric(builder: flatbuffers.Builder, SECONDARY_METRIC: number): void;
    static addCorrectionDvMS(builder: flatbuffers.Builder, CORRECTION_DV_M_S: number): void;
    static addParameterValues(builder: flatbuffers.Builder, PARAMETER_VALUESOffset: flatbuffers.Offset): void;
    static createParameterValuesVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createParameterValuesVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startParameterValuesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMetricValues(builder: flatbuffers.Builder, METRIC_VALUESOffset: flatbuffers.Offset): void;
    static createMetricValuesVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createMetricValuesVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startMetricValuesVector(builder: flatbuffers.Builder, numElems: number): void;
    static endCMPSampleResult(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createCMPSampleResult(builder: flatbuffers.Builder, SAMPLE_INDEX: number, SEED: bigint, CANDIDATE_IDOffset: flatbuffers.Offset, CONVERGED: boolean, VIOLATIONS: number, PRIMARY_METRIC: number, SECONDARY_METRIC: number, CORRECTION_DV_M_S: number, PARAMETER_VALUESOffset: flatbuffers.Offset, METRIC_VALUESOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): CMPSampleResultT;
    unpackTo(_o: CMPSampleResultT): void;
}
export declare class CMPSampleResultT implements flatbuffers.IGeneratedObject {
    SAMPLE_INDEX: number;
    SEED: bigint;
    CANDIDATE_ID: string | Uint8Array | null;
    CONVERGED: boolean;
    VIOLATIONS: number;
    PRIMARY_METRIC: number;
    SECONDARY_METRIC: number;
    CORRECTION_DV_M_S: number;
    PARAMETER_VALUES: (number)[];
    METRIC_VALUES: (number)[];
    constructor(SAMPLE_INDEX?: number, SEED?: bigint, CANDIDATE_ID?: string | Uint8Array | null, CONVERGED?: boolean, VIOLATIONS?: number, PRIMARY_METRIC?: number, SECONDARY_METRIC?: number, CORRECTION_DV_M_S?: number, PARAMETER_VALUES?: (number)[], METRIC_VALUES?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CMPSampleResult.d.ts.map