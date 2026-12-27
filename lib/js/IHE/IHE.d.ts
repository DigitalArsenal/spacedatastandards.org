import * as flatbuffers from 'flatbuffers';
import { IHEEvidenceItem, IHEEvidenceItemT } from './IHEEvidenceItem.js';
import { IHEHypothesisScore, IHEHypothesisScoreT } from './IHEHypothesisScore.js';
import { iheCustodyState } from './iheCustodyState.js';
import { iheHypothesisClass } from './iheHypothesisClass.js';
/**
 * Intent Hypothesis Evaluation record.
 */
export declare class IHE implements flatbuffers.IUnpackableObject<IHET> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): IHE;
    static getRootAsIHE(bb: flatbuffers.ByteBuffer, obj?: IHE): IHE;
    static getSizePrefixedRootAsIHE(bb: flatbuffers.ByteBuffer, obj?: IHE): IHE;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    EVALUATION_ID(): string | null;
    EVALUATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    CHASER_OBJECT_ID(): string | null;
    CHASER_OBJECT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    TARGET_OBJECT_ID(): string | null;
    TARGET_OBJECT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    LEADING_HYPOTHESIS(): iheHypothesisClass;
    LEADING_POSTERIOR(): number;
    ENTROPY_BITS(): number;
    WINDOW_START_EPOCH_S(): number;
    WINDOW_END_EPOCH_S(): number;
    MIN_RANGE_M(): number;
    TOTAL_DELTA_V_M_S(): number;
    MANEUVER_COUNT(): number;
    IS_FORECAST(): boolean;
    DATA_AVAILABLE_UTC(): string | null;
    DATA_AVAILABLE_UTC(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    PROVENANCE_DIGEST_SHA256(): string | null;
    PROVENANCE_DIGEST_SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    ERROR_CODE(): string | null;
    ERROR_CODE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    ERROR_MESSAGE(): string | null;
    ERROR_MESSAGE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    HYPOTHESES(index: number, obj?: IHEHypothesisScore): IHEHypothesisScore | null;
    hypothesesLength(): number;
    EVIDENCE_ITEMS(index: number, obj?: IHEEvidenceItem): IHEEvidenceItem | null;
    evidenceItemsLength(): number;
    NON_CLAIMS(index: number): string;
    NON_CLAIMS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    nonClaimsLength(): number;
    /**
     * The object that the CHASER_OBJECT_ID releases or captures. Appended after
     * the vectors; FlatSQL still projects it.
     */
    SUBSATELLITE_ID(): string | null;
    SUBSATELLITE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Where the subsatellite is at the end of the window
     */
    CUSTODY_STATE(): iheCustodyState;
    static startIHE(builder: flatbuffers.Builder): void;
    static addEvaluationId(builder: flatbuffers.Builder, EVALUATION_IDOffset: flatbuffers.Offset): void;
    static addChaserObjectId(builder: flatbuffers.Builder, CHASER_OBJECT_IDOffset: flatbuffers.Offset): void;
    static addTargetObjectId(builder: flatbuffers.Builder, TARGET_OBJECT_IDOffset: flatbuffers.Offset): void;
    static addLeadingHypothesis(builder: flatbuffers.Builder, LEADING_HYPOTHESIS: iheHypothesisClass): void;
    static addLeadingPosterior(builder: flatbuffers.Builder, LEADING_POSTERIOR: number): void;
    static addEntropyBits(builder: flatbuffers.Builder, ENTROPY_BITS: number): void;
    static addWindowStartEpochS(builder: flatbuffers.Builder, WINDOW_START_EPOCH_S: number): void;
    static addWindowEndEpochS(builder: flatbuffers.Builder, WINDOW_END_EPOCH_S: number): void;
    static addMinRangeM(builder: flatbuffers.Builder, MIN_RANGE_M: number): void;
    static addTotalDeltaVMS(builder: flatbuffers.Builder, TOTAL_DELTA_V_M_S: number): void;
    static addManeuverCount(builder: flatbuffers.Builder, MANEUVER_COUNT: number): void;
    static addIsForecast(builder: flatbuffers.Builder, IS_FORECAST: boolean): void;
    static addDataAvailableUtc(builder: flatbuffers.Builder, DATA_AVAILABLE_UTCOffset: flatbuffers.Offset): void;
    static addProvenanceDigestSha256(builder: flatbuffers.Builder, PROVENANCE_DIGEST_SHA256Offset: flatbuffers.Offset): void;
    static addErrorCode(builder: flatbuffers.Builder, ERROR_CODEOffset: flatbuffers.Offset): void;
    static addErrorMessage(builder: flatbuffers.Builder, ERROR_MESSAGEOffset: flatbuffers.Offset): void;
    static addHypotheses(builder: flatbuffers.Builder, HYPOTHESESOffset: flatbuffers.Offset): void;
    static createHypothesesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startHypothesesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addEvidenceItems(builder: flatbuffers.Builder, EVIDENCE_ITEMSOffset: flatbuffers.Offset): void;
    static createEvidenceItemsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startEvidenceItemsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addNonClaims(builder: flatbuffers.Builder, NON_CLAIMSOffset: flatbuffers.Offset): void;
    static createNonClaimsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startNonClaimsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSubsatelliteId(builder: flatbuffers.Builder, SUBSATELLITE_IDOffset: flatbuffers.Offset): void;
    static addCustodyState(builder: flatbuffers.Builder, CUSTODY_STATE: iheCustodyState): void;
    static endIHE(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishIHEBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedIHEBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createIHE(builder: flatbuffers.Builder, EVALUATION_IDOffset: flatbuffers.Offset, CHASER_OBJECT_IDOffset: flatbuffers.Offset, TARGET_OBJECT_IDOffset: flatbuffers.Offset, LEADING_HYPOTHESIS: iheHypothesisClass, LEADING_POSTERIOR: number, ENTROPY_BITS: number, WINDOW_START_EPOCH_S: number, WINDOW_END_EPOCH_S: number, MIN_RANGE_M: number, TOTAL_DELTA_V_M_S: number, MANEUVER_COUNT: number, IS_FORECAST: boolean, DATA_AVAILABLE_UTCOffset: flatbuffers.Offset, PROVENANCE_DIGEST_SHA256Offset: flatbuffers.Offset, ERROR_CODEOffset: flatbuffers.Offset, ERROR_MESSAGEOffset: flatbuffers.Offset, HYPOTHESESOffset: flatbuffers.Offset, EVIDENCE_ITEMSOffset: flatbuffers.Offset, NON_CLAIMSOffset: flatbuffers.Offset, SUBSATELLITE_IDOffset: flatbuffers.Offset, CUSTODY_STATE: iheCustodyState): flatbuffers.Offset;
    unpack(): IHET;
    unpackTo(_o: IHET): void;
}
export declare class IHET implements flatbuffers.IGeneratedObject {
    EVALUATION_ID: string | Uint8Array | null;
    CHASER_OBJECT_ID: string | Uint8Array | null;
    TARGET_OBJECT_ID: string | Uint8Array | null;
    LEADING_HYPOTHESIS: iheHypothesisClass;
    LEADING_POSTERIOR: number;
    ENTROPY_BITS: number;
    WINDOW_START_EPOCH_S: number;
    WINDOW_END_EPOCH_S: number;
    MIN_RANGE_M: number;
    TOTAL_DELTA_V_M_S: number;
    MANEUVER_COUNT: number;
    IS_FORECAST: boolean;
    DATA_AVAILABLE_UTC: string | Uint8Array | null;
    PROVENANCE_DIGEST_SHA256: string | Uint8Array | null;
    ERROR_CODE: string | Uint8Array | null;
    ERROR_MESSAGE: string | Uint8Array | null;
    HYPOTHESES: (IHEHypothesisScoreT)[];
    EVIDENCE_ITEMS: (IHEEvidenceItemT)[];
    NON_CLAIMS: (string)[];
    SUBSATELLITE_ID: string | Uint8Array | null;
    CUSTODY_STATE: iheCustodyState;
    constructor(EVALUATION_ID?: string | Uint8Array | null, CHASER_OBJECT_ID?: string | Uint8Array | null, TARGET_OBJECT_ID?: string | Uint8Array | null, LEADING_HYPOTHESIS?: iheHypothesisClass, LEADING_POSTERIOR?: number, ENTROPY_BITS?: number, WINDOW_START_EPOCH_S?: number, WINDOW_END_EPOCH_S?: number, MIN_RANGE_M?: number, TOTAL_DELTA_V_M_S?: number, MANEUVER_COUNT?: number, IS_FORECAST?: boolean, DATA_AVAILABLE_UTC?: string | Uint8Array | null, PROVENANCE_DIGEST_SHA256?: string | Uint8Array | null, ERROR_CODE?: string | Uint8Array | null, ERROR_MESSAGE?: string | Uint8Array | null, HYPOTHESES?: (IHEHypothesisScoreT)[], EVIDENCE_ITEMS?: (IHEEvidenceItemT)[], NON_CLAIMS?: (string)[], SUBSATELLITE_ID?: string | Uint8Array | null, CUSTODY_STATE?: iheCustodyState);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=IHE.d.ts.map