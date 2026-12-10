import * as flatbuffers from 'flatbuffers';
/**
 * One sampled time-series slice carried for deterministic scientific review.
 */
export declare class STDSeries implements flatbuffers.IUnpackableObject<STDSeriesT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): STDSeries;
    static getRootAsSTDSeries(bb: flatbuffers.ByteBuffer, obj?: STDSeries): STDSeries;
    static getSizePrefixedRootAsSTDSeries(bb: flatbuffers.ByteBuffer, obj?: STDSeries): STDSeries;
    SERIES_ID(): string | null;
    SERIES_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    TABLE_NAME(): string | null;
    TABLE_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    UNITS(): string | null;
    UNITS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    FRAME(): string | null;
    FRAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SOURCE_DIGEST_SHA256(): string | null;
    SOURCE_DIGEST_SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    EPOCHS_S(index: number): number | null;
    epochsSLength(): number;
    epochsSArray(): Float64Array | null;
    VALUES(index: number): number | null;
    valuesLength(): number;
    valuesArray(): Float64Array | null;
    static startSTDSeries(builder: flatbuffers.Builder): void;
    static addSeriesId(builder: flatbuffers.Builder, SERIES_IDOffset: flatbuffers.Offset): void;
    static addTableName(builder: flatbuffers.Builder, TABLE_NAMEOffset: flatbuffers.Offset): void;
    static addUnits(builder: flatbuffers.Builder, UNITSOffset: flatbuffers.Offset): void;
    static addFrame(builder: flatbuffers.Builder, FRAMEOffset: flatbuffers.Offset): void;
    static addSourceDigestSha256(builder: flatbuffers.Builder, SOURCE_DIGEST_SHA256Offset: flatbuffers.Offset): void;
    static addEpochsS(builder: flatbuffers.Builder, EPOCHS_SOffset: flatbuffers.Offset): void;
    static createEpochsSVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createEpochsSVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startEpochsSVector(builder: flatbuffers.Builder, numElems: number): void;
    static addValues(builder: flatbuffers.Builder, VALUESOffset: flatbuffers.Offset): void;
    static createValuesVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createValuesVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startValuesVector(builder: flatbuffers.Builder, numElems: number): void;
    static endSTDSeries(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSTDSeries(builder: flatbuffers.Builder, SERIES_IDOffset: flatbuffers.Offset, TABLE_NAMEOffset: flatbuffers.Offset, UNITSOffset: flatbuffers.Offset, FRAMEOffset: flatbuffers.Offset, SOURCE_DIGEST_SHA256Offset: flatbuffers.Offset, EPOCHS_SOffset: flatbuffers.Offset, VALUESOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): STDSeriesT;
    unpackTo(_o: STDSeriesT): void;
}
export declare class STDSeriesT implements flatbuffers.IGeneratedObject {
    SERIES_ID: string | Uint8Array | null;
    TABLE_NAME: string | Uint8Array | null;
    UNITS: string | Uint8Array | null;
    FRAME: string | Uint8Array | null;
    SOURCE_DIGEST_SHA256: string | Uint8Array | null;
    EPOCHS_S: (number)[];
    VALUES: (number)[];
    constructor(SERIES_ID?: string | Uint8Array | null, TABLE_NAME?: string | Uint8Array | null, UNITS?: string | Uint8Array | null, FRAME?: string | Uint8Array | null, SOURCE_DIGEST_SHA256?: string | Uint8Array | null, EPOCHS_S?: (number)[], VALUES?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=STDSeries.d.ts.map