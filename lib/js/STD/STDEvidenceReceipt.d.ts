import * as flatbuffers from 'flatbuffers';
import { stdExtremumKind } from './stdExtremumKind.js';
import { stdQueryKind } from './stdQueryKind.js';
/**
 * One digest-bound scientific review evidence query receipt.
 */
export declare class STDEvidenceReceipt implements flatbuffers.IUnpackableObject<STDEvidenceReceiptT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): STDEvidenceReceipt;
    static getRootAsSTDEvidenceReceipt(bb: flatbuffers.ByteBuffer, obj?: STDEvidenceReceipt): STDEvidenceReceipt;
    static getSizePrefixedRootAsSTDEvidenceReceipt(bb: flatbuffers.ByteBuffer, obj?: STDEvidenceReceipt): STDEvidenceReceipt;
    RECEIPT_ID(): string | null;
    RECEIPT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    QUERY_KIND(): stdQueryKind;
    EXTREMUM_KIND(): stdExtremumKind;
    TABLE_NAME(): string | null;
    TABLE_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SERIES_NAME(): string | null;
    SERIES_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    UNITS(): string | null;
    UNITS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    FRAME(): string | null;
    FRAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    TARGET_EPOCH_S(): number;
    MATCHED_EPOCH_S(): number;
    BRACKET_LO_EPOCH_S(): number;
    BRACKET_HI_EPOCH_S(): number;
    VALUE(): number;
    BRACKET_LO_VALUE(): number;
    BRACKET_HI_VALUE(): number;
    DELTA_VALUE(): number;
    DECIMAL_PLACES(): number;
    FORMATTED_VALUE(): string | null;
    FORMATTED_VALUE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SOURCE_DIGEST_SHA256(): string | null;
    SOURCE_DIGEST_SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    RECEIPT_DIGEST_SHA256(): string | null;
    RECEIPT_DIGEST_SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startSTDEvidenceReceipt(builder: flatbuffers.Builder): void;
    static addReceiptId(builder: flatbuffers.Builder, RECEIPT_IDOffset: flatbuffers.Offset): void;
    static addQueryKind(builder: flatbuffers.Builder, QUERY_KIND: stdQueryKind): void;
    static addExtremumKind(builder: flatbuffers.Builder, EXTREMUM_KIND: stdExtremumKind): void;
    static addTableName(builder: flatbuffers.Builder, TABLE_NAMEOffset: flatbuffers.Offset): void;
    static addSeriesName(builder: flatbuffers.Builder, SERIES_NAMEOffset: flatbuffers.Offset): void;
    static addUnits(builder: flatbuffers.Builder, UNITSOffset: flatbuffers.Offset): void;
    static addFrame(builder: flatbuffers.Builder, FRAMEOffset: flatbuffers.Offset): void;
    static addTargetEpochS(builder: flatbuffers.Builder, TARGET_EPOCH_S: number): void;
    static addMatchedEpochS(builder: flatbuffers.Builder, MATCHED_EPOCH_S: number): void;
    static addBracketLoEpochS(builder: flatbuffers.Builder, BRACKET_LO_EPOCH_S: number): void;
    static addBracketHiEpochS(builder: flatbuffers.Builder, BRACKET_HI_EPOCH_S: number): void;
    static addValue(builder: flatbuffers.Builder, VALUE: number): void;
    static addBracketLoValue(builder: flatbuffers.Builder, BRACKET_LO_VALUE: number): void;
    static addBracketHiValue(builder: flatbuffers.Builder, BRACKET_HI_VALUE: number): void;
    static addDeltaValue(builder: flatbuffers.Builder, DELTA_VALUE: number): void;
    static addDecimalPlaces(builder: flatbuffers.Builder, DECIMAL_PLACES: number): void;
    static addFormattedValue(builder: flatbuffers.Builder, FORMATTED_VALUEOffset: flatbuffers.Offset): void;
    static addSourceDigestSha256(builder: flatbuffers.Builder, SOURCE_DIGEST_SHA256Offset: flatbuffers.Offset): void;
    static addReceiptDigestSha256(builder: flatbuffers.Builder, RECEIPT_DIGEST_SHA256Offset: flatbuffers.Offset): void;
    static endSTDEvidenceReceipt(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSTDEvidenceReceipt(builder: flatbuffers.Builder, RECEIPT_IDOffset: flatbuffers.Offset, QUERY_KIND: stdQueryKind, EXTREMUM_KIND: stdExtremumKind, TABLE_NAMEOffset: flatbuffers.Offset, SERIES_NAMEOffset: flatbuffers.Offset, UNITSOffset: flatbuffers.Offset, FRAMEOffset: flatbuffers.Offset, TARGET_EPOCH_S: number, MATCHED_EPOCH_S: number, BRACKET_LO_EPOCH_S: number, BRACKET_HI_EPOCH_S: number, VALUE: number, BRACKET_LO_VALUE: number, BRACKET_HI_VALUE: number, DELTA_VALUE: number, DECIMAL_PLACES: number, FORMATTED_VALUEOffset: flatbuffers.Offset, SOURCE_DIGEST_SHA256Offset: flatbuffers.Offset, RECEIPT_DIGEST_SHA256Offset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): STDEvidenceReceiptT;
    unpackTo(_o: STDEvidenceReceiptT): void;
}
export declare class STDEvidenceReceiptT implements flatbuffers.IGeneratedObject {
    RECEIPT_ID: string | Uint8Array | null;
    QUERY_KIND: stdQueryKind;
    EXTREMUM_KIND: stdExtremumKind;
    TABLE_NAME: string | Uint8Array | null;
    SERIES_NAME: string | Uint8Array | null;
    UNITS: string | Uint8Array | null;
    FRAME: string | Uint8Array | null;
    TARGET_EPOCH_S: number;
    MATCHED_EPOCH_S: number;
    BRACKET_LO_EPOCH_S: number;
    BRACKET_HI_EPOCH_S: number;
    VALUE: number;
    BRACKET_LO_VALUE: number;
    BRACKET_HI_VALUE: number;
    DELTA_VALUE: number;
    DECIMAL_PLACES: number;
    FORMATTED_VALUE: string | Uint8Array | null;
    SOURCE_DIGEST_SHA256: string | Uint8Array | null;
    RECEIPT_DIGEST_SHA256: string | Uint8Array | null;
    constructor(RECEIPT_ID?: string | Uint8Array | null, QUERY_KIND?: stdQueryKind, EXTREMUM_KIND?: stdExtremumKind, TABLE_NAME?: string | Uint8Array | null, SERIES_NAME?: string | Uint8Array | null, UNITS?: string | Uint8Array | null, FRAME?: string | Uint8Array | null, TARGET_EPOCH_S?: number, MATCHED_EPOCH_S?: number, BRACKET_LO_EPOCH_S?: number, BRACKET_HI_EPOCH_S?: number, VALUE?: number, BRACKET_LO_VALUE?: number, BRACKET_HI_VALUE?: number, DELTA_VALUE?: number, DECIMAL_PLACES?: number, FORMATTED_VALUE?: string | Uint8Array | null, SOURCE_DIGEST_SHA256?: string | Uint8Array | null, RECEIPT_DIGEST_SHA256?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=STDEvidenceReceipt.d.ts.map