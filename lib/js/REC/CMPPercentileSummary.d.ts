import * as flatbuffers from 'flatbuffers';
/**
 * Empirical distribution and quantile summary for one campaign output metric.
 */
export declare class CMPPercentileSummary implements flatbuffers.IUnpackableObject<CMPPercentileSummaryT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CMPPercentileSummary;
    static getRootAsCMPPercentileSummary(bb: flatbuffers.ByteBuffer, obj?: CMPPercentileSummary): CMPPercentileSummary;
    static getSizePrefixedRootAsCMPPercentileSummary(bb: flatbuffers.ByteBuffer, obj?: CMPPercentileSummary): CMPPercentileSummary;
    METRIC_NAME(): string | null;
    METRIC_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    UNITS(): string | null;
    UNITS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    MEAN(): number;
    STD_DEV(): number;
    MIN_VALUE(): number;
    P05(): number;
    P50(): number;
    P95(): number;
    P99(): number;
    MAX_VALUE(): number;
    static startCMPPercentileSummary(builder: flatbuffers.Builder): void;
    static addMetricName(builder: flatbuffers.Builder, METRIC_NAMEOffset: flatbuffers.Offset): void;
    static addUnits(builder: flatbuffers.Builder, UNITSOffset: flatbuffers.Offset): void;
    static addMean(builder: flatbuffers.Builder, MEAN: number): void;
    static addStdDev(builder: flatbuffers.Builder, STD_DEV: number): void;
    static addMinValue(builder: flatbuffers.Builder, MIN_VALUE: number): void;
    static addP05(builder: flatbuffers.Builder, P05: number): void;
    static addP50(builder: flatbuffers.Builder, P50: number): void;
    static addP95(builder: flatbuffers.Builder, P95: number): void;
    static addP99(builder: flatbuffers.Builder, P99: number): void;
    static addMaxValue(builder: flatbuffers.Builder, MAX_VALUE: number): void;
    static endCMPPercentileSummary(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createCMPPercentileSummary(builder: flatbuffers.Builder, METRIC_NAMEOffset: flatbuffers.Offset, UNITSOffset: flatbuffers.Offset, MEAN: number, STD_DEV: number, MIN_VALUE: number, P05: number, P50: number, P95: number, P99: number, MAX_VALUE: number): flatbuffers.Offset;
    unpack(): CMPPercentileSummaryT;
    unpackTo(_o: CMPPercentileSummaryT): void;
}
export declare class CMPPercentileSummaryT implements flatbuffers.IGeneratedObject {
    METRIC_NAME: string | Uint8Array | null;
    UNITS: string | Uint8Array | null;
    MEAN: number;
    STD_DEV: number;
    MIN_VALUE: number;
    P05: number;
    P50: number;
    P95: number;
    P99: number;
    MAX_VALUE: number;
    constructor(METRIC_NAME?: string | Uint8Array | null, UNITS?: string | Uint8Array | null, MEAN?: number, STD_DEV?: number, MIN_VALUE?: number, P05?: number, P50?: number, P95?: number, P99?: number, MAX_VALUE?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CMPPercentileSummary.d.ts.map