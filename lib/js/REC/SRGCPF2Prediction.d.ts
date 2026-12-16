import * as flatbuffers from 'flatbuffers';
/**
 * Identity stated by the listing for a Consolidated Prediction Format
 * version 2 file. The resource carries the provider's file identifier
 * and the prediction interval in COVERAGE.TEMPORAL (UTC). Match these
 * fields to the H1 and H2 records before accepting the downloaded file.
 */
export declare class SRGCPF2Prediction implements flatbuffers.IUnpackableObject<SRGCPF2PredictionT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SRGCPF2Prediction;
    static getRootAsSRGCPF2Prediction(bb: flatbuffers.ByteBuffer, obj?: SRGCPF2Prediction): SRGCPF2Prediction;
    static getSizePrefixedRootAsSRGCPF2Prediction(bb: flatbuffers.ByteBuffer, obj?: SRGCPF2Prediction): SRGCPF2Prediction;
    /**
     * Prediction provider code in H1.
     */
    AGENCY(): string;
    AGENCY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * ILRS satellite identifier in H2, preserving any leading zeros.
     */
    ILRS_ID(): string;
    ILRS_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Ephemeris sequence number in H1. A negative value means unknown.
     */
    EPHEMERIS_SEQUENCE(): number;
    /**
     * Daily sequence number in H1. Zero is valid, -1 means unknown.
     */
    DAILY_SEQUENCE(): number;
    static startSRGCPF2Prediction(builder: flatbuffers.Builder): void;
    static addAgency(builder: flatbuffers.Builder, AGENCYOffset: flatbuffers.Offset): void;
    static addIlrsId(builder: flatbuffers.Builder, ILRS_IDOffset: flatbuffers.Offset): void;
    static addEphemerisSequence(builder: flatbuffers.Builder, EPHEMERIS_SEQUENCE: number): void;
    static addDailySequence(builder: flatbuffers.Builder, DAILY_SEQUENCE: number): void;
    static endSRGCPF2Prediction(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSRGCPF2Prediction(builder: flatbuffers.Builder, AGENCYOffset: flatbuffers.Offset, ILRS_IDOffset: flatbuffers.Offset, EPHEMERIS_SEQUENCE: number, DAILY_SEQUENCE: number): flatbuffers.Offset;
    unpack(): SRGCPF2PredictionT;
    unpackTo(_o: SRGCPF2PredictionT): void;
}
export declare class SRGCPF2PredictionT implements flatbuffers.IGeneratedObject {
    AGENCY: string | Uint8Array | null;
    ILRS_ID: string | Uint8Array | null;
    EPHEMERIS_SEQUENCE: number;
    DAILY_SEQUENCE: number;
    constructor(AGENCY?: string | Uint8Array | null, ILRS_ID?: string | Uint8Array | null, EPHEMERIS_SEQUENCE?: number, DAILY_SEQUENCE?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SRGCPF2Prediction.d.ts.map