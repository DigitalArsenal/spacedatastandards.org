import * as flatbuffers from 'flatbuffers';
import { XMTMeasuredError, XMTMeasuredErrorT } from './XMTMeasuredError.js';
import { XMTProductSelection, XMTProductSelectionT } from './XMTProductSelection.js';
import { xmtRecommendationBasis } from './xmtRecommendationBasis.js';
import { xmtReferenceCategory } from './xmtReferenceCategory.js';
/**
 * The cross-theory choice for one lead interval. Multiple ordered,
 * nonoverlapping intervals correspond to CAT.RECOMMENDED. The rule's
 * selected product and the valid product actually available after runtime
 * step-down remain distinct; empty AVAILABLE_PRODUCT means no answer.
 */
export declare class XMTCausalRecommendation implements flatbuffers.IUnpackableObject<XMTCausalRecommendationT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): XMTCausalRecommendation;
    static getRootAsXMTCausalRecommendation(bb: flatbuffers.ByteBuffer, obj?: XMTCausalRecommendation): XMTCausalRecommendation;
    static getSizePrefixedRootAsXMTCausalRecommendation(bb: flatbuffers.ByteBuffer, obj?: XMTCausalRecommendation): XMTCausalRecommendation;
    LEAD_START_HOURS(): number;
    LEAD_END_HOURS(): number;
    SELECTED_PRODUCT(): string | null;
    SELECTED_PRODUCT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    AVAILABLE_PRODUCT(): string | null;
    AVAILABLE_PRODUCT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    BASIS(): xmtRecommendationBasis;
    CELL(): string | null;
    CELL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    REFERENCE_CLASS(): xmtReferenceCategory;
    /**
     * Qualified common prediction/reference windows, not raw row count.
     */
    SAMPLES(): number;
    /**
     * Derived per-product statistics on the same paired windows.
     */
    SCORES(index: number, obj?: XMTMeasuredError): XMTMeasuredError | null;
    scoresLength(): number;
    /**
     * Exact record and covariance label of AVAILABLE_PRODUCT, when present.
     */
    AVAILABLE(obj?: XMTProductSelection): XMTProductSelection | null;
    /**
     * Matches CATRecommendation.MEASURED: the exact serving policy has passed
     * its held-out validation, not merely acquired historical score rows.
     * The catalog-serve/6 consumer keeps this false: neither a tuning freeze
     * nor an untyped receipt supplies an admitted held-out verdict.
     */
    MEASURED(): boolean;
    static startXMTCausalRecommendation(builder: flatbuffers.Builder): void;
    static addLeadStartHours(builder: flatbuffers.Builder, LEAD_START_HOURS: number): void;
    static addLeadEndHours(builder: flatbuffers.Builder, LEAD_END_HOURS: number): void;
    static addSelectedProduct(builder: flatbuffers.Builder, SELECTED_PRODUCTOffset: flatbuffers.Offset): void;
    static addAvailableProduct(builder: flatbuffers.Builder, AVAILABLE_PRODUCTOffset: flatbuffers.Offset): void;
    static addBasis(builder: flatbuffers.Builder, BASIS: xmtRecommendationBasis): void;
    static addCell(builder: flatbuffers.Builder, CELLOffset: flatbuffers.Offset): void;
    static addReferenceClass(builder: flatbuffers.Builder, REFERENCE_CLASS: xmtReferenceCategory): void;
    static addSamples(builder: flatbuffers.Builder, SAMPLES: number): void;
    static addScores(builder: flatbuffers.Builder, SCORESOffset: flatbuffers.Offset): void;
    static createScoresVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startScoresVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAvailable(builder: flatbuffers.Builder, AVAILABLEOffset: flatbuffers.Offset): void;
    static addMeasured(builder: flatbuffers.Builder, MEASURED: boolean): void;
    static endXMTCausalRecommendation(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): XMTCausalRecommendationT;
    unpackTo(_o: XMTCausalRecommendationT): void;
}
export declare class XMTCausalRecommendationT implements flatbuffers.IGeneratedObject {
    LEAD_START_HOURS: number;
    LEAD_END_HOURS: number;
    SELECTED_PRODUCT: string | Uint8Array | null;
    AVAILABLE_PRODUCT: string | Uint8Array | null;
    BASIS: xmtRecommendationBasis;
    CELL: string | Uint8Array | null;
    REFERENCE_CLASS: xmtReferenceCategory;
    SAMPLES: number;
    SCORES: (XMTMeasuredErrorT)[];
    AVAILABLE: XMTProductSelectionT | null;
    MEASURED: boolean;
    constructor(LEAD_START_HOURS?: number, LEAD_END_HOURS?: number, SELECTED_PRODUCT?: string | Uint8Array | null, AVAILABLE_PRODUCT?: string | Uint8Array | null, BASIS?: xmtRecommendationBasis, CELL?: string | Uint8Array | null, REFERENCE_CLASS?: xmtReferenceCategory, SAMPLES?: number, SCORES?: (XMTMeasuredErrorT)[], AVAILABLE?: XMTProductSelectionT | null, MEASURED?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=XMTCausalRecommendation.d.ts.map