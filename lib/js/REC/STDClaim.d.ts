import * as flatbuffers from 'flatbuffers';
/**
 * One quantitative scientific claim bound to an evidence receipt digest.
 */
export declare class STDClaim implements flatbuffers.IUnpackableObject<STDClaimT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): STDClaim;
    static getRootAsSTDClaim(bb: flatbuffers.ByteBuffer, obj?: STDClaim): STDClaim;
    static getSizePrefixedRootAsSTDClaim(bb: flatbuffers.ByteBuffer, obj?: STDClaim): STDClaim;
    CLAIM_ID(): string | null;
    CLAIM_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    STATEMENT(): string | null;
    STATEMENT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    METRIC_NAME(): string | null;
    METRIC_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    MEASURED_VALUE(): number;
    TOLERANCE(): number;
    UNITS(): string | null;
    UNITS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    FRAME(): string | null;
    FRAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    EPOCH_S(): number;
    EVIDENCE_DIGEST_SHA256(): string | null;
    EVIDENCE_DIGEST_SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    IS_FORECAST(): boolean;
    DATA_AVAILABLE_UTC(): string | null;
    DATA_AVAILABLE_UTC(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    VERIFIED(): boolean;
    static startSTDClaim(builder: flatbuffers.Builder): void;
    static addClaimId(builder: flatbuffers.Builder, CLAIM_IDOffset: flatbuffers.Offset): void;
    static addStatement(builder: flatbuffers.Builder, STATEMENTOffset: flatbuffers.Offset): void;
    static addMetricName(builder: flatbuffers.Builder, METRIC_NAMEOffset: flatbuffers.Offset): void;
    static addMeasuredValue(builder: flatbuffers.Builder, MEASURED_VALUE: number): void;
    static addTolerance(builder: flatbuffers.Builder, TOLERANCE: number): void;
    static addUnits(builder: flatbuffers.Builder, UNITSOffset: flatbuffers.Offset): void;
    static addFrame(builder: flatbuffers.Builder, FRAMEOffset: flatbuffers.Offset): void;
    static addEpochS(builder: flatbuffers.Builder, EPOCH_S: number): void;
    static addEvidenceDigestSha256(builder: flatbuffers.Builder, EVIDENCE_DIGEST_SHA256Offset: flatbuffers.Offset): void;
    static addIsForecast(builder: flatbuffers.Builder, IS_FORECAST: boolean): void;
    static addDataAvailableUtc(builder: flatbuffers.Builder, DATA_AVAILABLE_UTCOffset: flatbuffers.Offset): void;
    static addVerified(builder: flatbuffers.Builder, VERIFIED: boolean): void;
    static endSTDClaim(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSTDClaim(builder: flatbuffers.Builder, CLAIM_IDOffset: flatbuffers.Offset, STATEMENTOffset: flatbuffers.Offset, METRIC_NAMEOffset: flatbuffers.Offset, MEASURED_VALUE: number, TOLERANCE: number, UNITSOffset: flatbuffers.Offset, FRAMEOffset: flatbuffers.Offset, EPOCH_S: number, EVIDENCE_DIGEST_SHA256Offset: flatbuffers.Offset, IS_FORECAST: boolean, DATA_AVAILABLE_UTCOffset: flatbuffers.Offset, VERIFIED: boolean): flatbuffers.Offset;
    unpack(): STDClaimT;
    unpackTo(_o: STDClaimT): void;
}
export declare class STDClaimT implements flatbuffers.IGeneratedObject {
    CLAIM_ID: string | Uint8Array | null;
    STATEMENT: string | Uint8Array | null;
    METRIC_NAME: string | Uint8Array | null;
    MEASURED_VALUE: number;
    TOLERANCE: number;
    UNITS: string | Uint8Array | null;
    FRAME: string | Uint8Array | null;
    EPOCH_S: number;
    EVIDENCE_DIGEST_SHA256: string | Uint8Array | null;
    IS_FORECAST: boolean;
    DATA_AVAILABLE_UTC: string | Uint8Array | null;
    VERIFIED: boolean;
    constructor(CLAIM_ID?: string | Uint8Array | null, STATEMENT?: string | Uint8Array | null, METRIC_NAME?: string | Uint8Array | null, MEASURED_VALUE?: number, TOLERANCE?: number, UNITS?: string | Uint8Array | null, FRAME?: string | Uint8Array | null, EPOCH_S?: number, EVIDENCE_DIGEST_SHA256?: string | Uint8Array | null, IS_FORECAST?: boolean, DATA_AVAILABLE_UTC?: string | Uint8Array | null, VERIFIED?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=STDClaim.d.ts.map