import * as flatbuffers from 'flatbuffers';
import { iheEvidencePolarity } from './iheEvidencePolarity.js';
/**
 * One cited quantitative evidence item entering hypothesis scoring.
 */
export declare class IHEEvidenceItem implements flatbuffers.IUnpackableObject<IHEEvidenceItemT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): IHEEvidenceItem;
    static getRootAsIHEEvidenceItem(bb: flatbuffers.ByteBuffer, obj?: IHEEvidenceItem): IHEEvidenceItem;
    static getSizePrefixedRootAsIHEEvidenceItem(bb: flatbuffers.ByteBuffer, obj?: IHEEvidenceItem): IHEEvidenceItem;
    EVIDENCE_ID(): string | null;
    EVIDENCE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SOURCE_STANDARD(): string | null;
    SOURCE_STANDARD(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    METRIC_NAME(): string | null;
    METRIC_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    METRIC_VALUE(): number;
    UNITS(): string | null;
    UNITS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    EPOCH_S(): number;
    POLARITY(): iheEvidencePolarity;
    LOG_LIKELIHOOD_RATIO(): number;
    SUMMARY(): string | null;
    SUMMARY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startIHEEvidenceItem(builder: flatbuffers.Builder): void;
    static addEvidenceId(builder: flatbuffers.Builder, EVIDENCE_IDOffset: flatbuffers.Offset): void;
    static addSourceStandard(builder: flatbuffers.Builder, SOURCE_STANDARDOffset: flatbuffers.Offset): void;
    static addMetricName(builder: flatbuffers.Builder, METRIC_NAMEOffset: flatbuffers.Offset): void;
    static addMetricValue(builder: flatbuffers.Builder, METRIC_VALUE: number): void;
    static addUnits(builder: flatbuffers.Builder, UNITSOffset: flatbuffers.Offset): void;
    static addEpochS(builder: flatbuffers.Builder, EPOCH_S: number): void;
    static addPolarity(builder: flatbuffers.Builder, POLARITY: iheEvidencePolarity): void;
    static addLogLikelihoodRatio(builder: flatbuffers.Builder, LOG_LIKELIHOOD_RATIO: number): void;
    static addSummary(builder: flatbuffers.Builder, SUMMARYOffset: flatbuffers.Offset): void;
    static endIHEEvidenceItem(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createIHEEvidenceItem(builder: flatbuffers.Builder, EVIDENCE_IDOffset: flatbuffers.Offset, SOURCE_STANDARDOffset: flatbuffers.Offset, METRIC_NAMEOffset: flatbuffers.Offset, METRIC_VALUE: number, UNITSOffset: flatbuffers.Offset, EPOCH_S: number, POLARITY: iheEvidencePolarity, LOG_LIKELIHOOD_RATIO: number, SUMMARYOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): IHEEvidenceItemT;
    unpackTo(_o: IHEEvidenceItemT): void;
}
export declare class IHEEvidenceItemT implements flatbuffers.IGeneratedObject {
    EVIDENCE_ID: string | Uint8Array | null;
    SOURCE_STANDARD: string | Uint8Array | null;
    METRIC_NAME: string | Uint8Array | null;
    METRIC_VALUE: number;
    UNITS: string | Uint8Array | null;
    EPOCH_S: number;
    POLARITY: iheEvidencePolarity;
    LOG_LIKELIHOOD_RATIO: number;
    SUMMARY: string | Uint8Array | null;
    constructor(EVIDENCE_ID?: string | Uint8Array | null, SOURCE_STANDARD?: string | Uint8Array | null, METRIC_NAME?: string | Uint8Array | null, METRIC_VALUE?: number, UNITS?: string | Uint8Array | null, EPOCH_S?: number, POLARITY?: iheEvidencePolarity, LOG_LIKELIHOOD_RATIO?: number, SUMMARY?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=IHEEvidenceItem.d.ts.map