import * as flatbuffers from 'flatbuffers';
import { CTEConsequences, CTEConsequencesT } from './CTEConsequences.js';
import { XRCArtifact, XRCArtifactT } from './XRCArtifact.js';
import { cteEffectReversibility } from './cteEffectReversibility.js';
import { cteLegalReview } from './cteLegalReview.js';
/**
 * Candidate Target Entry
 */
export declare class CTE implements flatbuffers.IUnpackableObject<CTET> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CTE;
    static getRootAsCTE(bb: flatbuffers.ByteBuffer, obj?: CTE): CTE;
    static getSizePrefixedRootAsCTE(bb: flatbuffers.ByteBuffer, obj?: CTE): CTE;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Stable across revisions.
     */
    ID(): string;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * $PLN.ID the entry is part of, the CID of the revision, and PLNTask.ID it supports.
     */
    PLAN_ID(): string;
    PLAN_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    PLAN_CID(): string | null;
    PLAN_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    TASK_ID(): string | null;
    TASK_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * An exercise or planning case unless stated false.
     */
    NOTIONAL(): boolean;
    /**
     * Objective the entry supports, in the plan's words.
     */
    OBJECTIVE(): string | null;
    OBJECTIVE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Desired effect, stated as an effect on a capability or a function, never as a means.
     */
    DESIRED_EFFECT_TEXT(): string | null;
    DESIRED_EFFECT_TEXT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Measured windows: $ACW (STANDARD "ACW") and $MSR (STANDARD "MSR") records, by CID. A reader
     * refuses any other STANDARD.
     */
    WINDOW_REFS(index: number, obj?: XRCArtifact): XRCArtifact | null;
    windowRefsLength(): number;
    /**
     * Measure of effectiveness: how the effect would be judged.
     */
    MOE_TEXT(): string | null;
    MOE_TEXT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    CONSEQUENCES(obj?: CTEConsequences): CTEConsequences | null;
    LEGAL_REVIEW(): cteLegalReview;
    /**
     * Who reviewed, when, and the review's note.
     */
    LEGAL_REVIEWER(): string | null;
    LEGAL_REVIEWER(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    LEGAL_REVIEWED_AT(): string | null;
    LEGAL_REVIEWED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    LEGAL_NOTE(): string | null;
    LEGAL_NOTE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * When the entry was prepared.
     */
    PREPARED_AT(): string | null;
    PREPARED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Whether the effect in DESIRED_EFFECT_TEXT is reversible. UNSPECIFIED: not stated.
     */
    DESIRED_EFFECT_REVERSIBILITY(): cteEffectReversibility;
    static startCTE(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addPlanId(builder: flatbuffers.Builder, PLAN_IDOffset: flatbuffers.Offset): void;
    static addPlanCid(builder: flatbuffers.Builder, PLAN_CIDOffset: flatbuffers.Offset): void;
    static addTaskId(builder: flatbuffers.Builder, TASK_IDOffset: flatbuffers.Offset): void;
    static addNotional(builder: flatbuffers.Builder, NOTIONAL: boolean): void;
    static addObjective(builder: flatbuffers.Builder, OBJECTIVEOffset: flatbuffers.Offset): void;
    static addDesiredEffectText(builder: flatbuffers.Builder, DESIRED_EFFECT_TEXTOffset: flatbuffers.Offset): void;
    static addWindowRefs(builder: flatbuffers.Builder, WINDOW_REFSOffset: flatbuffers.Offset): void;
    static createWindowRefsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startWindowRefsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMoeText(builder: flatbuffers.Builder, MOE_TEXTOffset: flatbuffers.Offset): void;
    static addConsequences(builder: flatbuffers.Builder, CONSEQUENCESOffset: flatbuffers.Offset): void;
    static addLegalReview(builder: flatbuffers.Builder, LEGAL_REVIEW: cteLegalReview): void;
    static addLegalReviewer(builder: flatbuffers.Builder, LEGAL_REVIEWEROffset: flatbuffers.Offset): void;
    static addLegalReviewedAt(builder: flatbuffers.Builder, LEGAL_REVIEWED_ATOffset: flatbuffers.Offset): void;
    static addLegalNote(builder: flatbuffers.Builder, LEGAL_NOTEOffset: flatbuffers.Offset): void;
    static addPreparedAt(builder: flatbuffers.Builder, PREPARED_ATOffset: flatbuffers.Offset): void;
    static addDesiredEffectReversibility(builder: flatbuffers.Builder, DESIRED_EFFECT_REVERSIBILITY: cteEffectReversibility): void;
    static endCTE(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishCTEBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedCTEBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): CTET;
    unpackTo(_o: CTET): void;
}
export declare class CTET implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    PLAN_ID: string | Uint8Array | null;
    PLAN_CID: string | Uint8Array | null;
    TASK_ID: string | Uint8Array | null;
    NOTIONAL: boolean;
    OBJECTIVE: string | Uint8Array | null;
    DESIRED_EFFECT_TEXT: string | Uint8Array | null;
    WINDOW_REFS: (XRCArtifactT)[];
    MOE_TEXT: string | Uint8Array | null;
    CONSEQUENCES: CTEConsequencesT | null;
    LEGAL_REVIEW: cteLegalReview;
    LEGAL_REVIEWER: string | Uint8Array | null;
    LEGAL_REVIEWED_AT: string | Uint8Array | null;
    LEGAL_NOTE: string | Uint8Array | null;
    PREPARED_AT: string | Uint8Array | null;
    DESIRED_EFFECT_REVERSIBILITY: cteEffectReversibility;
    constructor(ID?: string | Uint8Array | null, PLAN_ID?: string | Uint8Array | null, PLAN_CID?: string | Uint8Array | null, TASK_ID?: string | Uint8Array | null, NOTIONAL?: boolean, OBJECTIVE?: string | Uint8Array | null, DESIRED_EFFECT_TEXT?: string | Uint8Array | null, WINDOW_REFS?: (XRCArtifactT)[], MOE_TEXT?: string | Uint8Array | null, CONSEQUENCES?: CTEConsequencesT | null, LEGAL_REVIEW?: cteLegalReview, LEGAL_REVIEWER?: string | Uint8Array | null, LEGAL_REVIEWED_AT?: string | Uint8Array | null, LEGAL_NOTE?: string | Uint8Array | null, PREPARED_AT?: string | Uint8Array | null, DESIRED_EFFECT_REVERSIBILITY?: cteEffectReversibility);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CTE.d.ts.map