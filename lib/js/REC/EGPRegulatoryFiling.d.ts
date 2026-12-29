import * as flatbuffers from 'flatbuffers';
import { egpFilingStatus } from './egpFilingStatus.js';
/**
 * One regulatory application or authorization record governing a constellation group.
 */
export declare class EGPRegulatoryFiling implements flatbuffers.IUnpackableObject<EGPRegulatoryFilingT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): EGPRegulatoryFiling;
    static getRootAsEGPRegulatoryFiling(bb: flatbuffers.ByteBuffer, obj?: EGPRegulatoryFiling): EGPRegulatoryFiling;
    static getSizePrefixedRootAsEGPRegulatoryFiling(bb: flatbuffers.ByteBuffer, obj?: EGPRegulatoryFiling): EGPRegulatoryFiling;
    /**
     * Issuing regulatory authority code (e.g. "FCC", "ITU", "OFCOM").
     */
    AUTHORITY(): string;
    AUTHORITY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Official filing or dossier identifier (e.g. "SAT-LOA-...").
     */
    FILE_NUMBER(): string | null;
    FILE_NUMBER(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional call sign or network designator assigned by the authority.
     */
    CALL_SIGN(): string | null;
    CALL_SIGN(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Lifecycle status of the filing.
     */
    STATUS(): egpFilingStatus;
    /**
     * ISO 8601 UTC date or timestamp the filing was submitted.
     */
    FILING_DATE(): string | null;
    FILING_DATE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * ISO 8601 UTC date or timestamp of the regulatory action, if decided.
     */
    DECISION_DATE(): string | null;
    DECISION_DATE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional `$EPM.ORGANIZATION_ID` of the filing applicant.
     */
    APPLICANT_EPM_ID(): string | null;
    APPLICANT_EPM_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Maximum authorized or requested spacecraft count across all shells (0 = unstated).
     */
    MAX_SATELLITES(): number;
    /**
     * Requested or authorized RF/optical frequency band tags (e.g. "S", "Ku", "Ka", "Optical").
     */
    BANDS(index: number): string;
    BANDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    bandsLength(): number;
    /**
     * Public URL of the primary regulatory filing document.
     */
    SOURCE_URL(): string | null;
    SOURCE_URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Concise factual note about envelope conditions or waivers.
     */
    NOTES(): string | null;
    NOTES(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startEGPRegulatoryFiling(builder: flatbuffers.Builder): void;
    static addAuthority(builder: flatbuffers.Builder, AUTHORITYOffset: flatbuffers.Offset): void;
    static addFileNumber(builder: flatbuffers.Builder, FILE_NUMBEROffset: flatbuffers.Offset): void;
    static addCallSign(builder: flatbuffers.Builder, CALL_SIGNOffset: flatbuffers.Offset): void;
    static addStatus(builder: flatbuffers.Builder, STATUS: egpFilingStatus): void;
    static addFilingDate(builder: flatbuffers.Builder, FILING_DATEOffset: flatbuffers.Offset): void;
    static addDecisionDate(builder: flatbuffers.Builder, DECISION_DATEOffset: flatbuffers.Offset): void;
    static addApplicantEpmId(builder: flatbuffers.Builder, APPLICANT_EPM_IDOffset: flatbuffers.Offset): void;
    static addMaxSatellites(builder: flatbuffers.Builder, MAX_SATELLITES: number): void;
    static addBands(builder: flatbuffers.Builder, BANDSOffset: flatbuffers.Offset): void;
    static createBandsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startBandsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSourceUrl(builder: flatbuffers.Builder, SOURCE_URLOffset: flatbuffers.Offset): void;
    static addNotes(builder: flatbuffers.Builder, NOTESOffset: flatbuffers.Offset): void;
    static endEGPRegulatoryFiling(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createEGPRegulatoryFiling(builder: flatbuffers.Builder, AUTHORITYOffset: flatbuffers.Offset, FILE_NUMBEROffset: flatbuffers.Offset, CALL_SIGNOffset: flatbuffers.Offset, STATUS: egpFilingStatus, FILING_DATEOffset: flatbuffers.Offset, DECISION_DATEOffset: flatbuffers.Offset, APPLICANT_EPM_IDOffset: flatbuffers.Offset, MAX_SATELLITES: number, BANDSOffset: flatbuffers.Offset, SOURCE_URLOffset: flatbuffers.Offset, NOTESOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): EGPRegulatoryFilingT;
    unpackTo(_o: EGPRegulatoryFilingT): void;
}
export declare class EGPRegulatoryFilingT implements flatbuffers.IGeneratedObject {
    AUTHORITY: string | Uint8Array | null;
    FILE_NUMBER: string | Uint8Array | null;
    CALL_SIGN: string | Uint8Array | null;
    STATUS: egpFilingStatus;
    FILING_DATE: string | Uint8Array | null;
    DECISION_DATE: string | Uint8Array | null;
    APPLICANT_EPM_ID: string | Uint8Array | null;
    MAX_SATELLITES: number;
    BANDS: (string)[];
    SOURCE_URL: string | Uint8Array | null;
    NOTES: string | Uint8Array | null;
    constructor(AUTHORITY?: string | Uint8Array | null, FILE_NUMBER?: string | Uint8Array | null, CALL_SIGN?: string | Uint8Array | null, STATUS?: egpFilingStatus, FILING_DATE?: string | Uint8Array | null, DECISION_DATE?: string | Uint8Array | null, APPLICANT_EPM_ID?: string | Uint8Array | null, MAX_SATELLITES?: number, BANDS?: (string)[], SOURCE_URL?: string | Uint8Array | null, NOTES?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=EGPRegulatoryFiling.d.ts.map