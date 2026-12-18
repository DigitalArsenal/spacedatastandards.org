import * as flatbuffers from 'flatbuffers';
import { AVL, AVLT } from './AVL.js';
import { lamAreaEstimateRole } from './lamAreaEstimateRole.js';
import { lamBranchKind } from './lamBranchKind.js';
import { lamHazardMatchBasis } from './lamHazardMatchBasis.js';
import { lamNoticeState } from './lamNoticeState.js';
/**
 * One hazard notice linked to this launch, with the evidence for the link.
 */
export declare class lamHazardArea implements flatbuffers.IUnpackableObject<lamHazardAreaT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): lamHazardArea;
    static getRootAslamHazardArea(bb: flatbuffers.ByteBuffer, obj?: lamHazardArea): lamHazardArea;
    static getSizePrefixedRootAslamHazardArea(bb: flatbuffers.ByteBuffer, obj?: lamHazardArea): lamHazardArea;
    /**
     * The notice volume, as the notice source published it. Its ID, NOTAM_ID,
     * FIR and SOURCE identify the notice.
     */
    NOTICE(obj?: AVL): AVL | null;
    /**
     * Every basis the link rests on.
     */
    MATCH_BASIS(index: number): lamHazardMatchBasis | null;
    matchBasisLength(): number;
    matchBasisArray(): Int8Array | null;
    /**
     * The words of the notice text the link matched, space terms and names,
     * as they appear in RAW_TEXT.
     */
    MATCHED_TERMS(index: number): string;
    MATCHED_TERMS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    matchedTermsLength(): number;
    /**
     * Confidence that the notice is for this launch, 0 to 1. NaN when unstated.
     */
    CONFIDENCE(): number;
    /**
     * Initial geodesic azimuth on WGS 84 from the pad (LAUNCH_DATA.SITE) to
     * the centroid of the volume's outer rings, in degrees clockwise from true
     * north, [0, 360). NaN when unstated.
     */
    BEARING_FROM_PAD_DEG(): number;
    /**
     * Geodesic distance on WGS 84 from the pad to the same centroid, in
     * meters. NaN when unstated.
     */
    DISTANCE_FROM_PAD_M(): number;
    /**
     * Whether the notice still stands.
     */
    NOTICE_STATE(): lamNoticeState;
    /**
     * The part of the flight the area is assigned to.
     */
    BRANCH_KIND(): lamBranchKind;
    /**
     * BRANCH_ID of the entry in BRANCHES the area is assigned to, whose KIND
     * equals BRANCH_KIND. Absent for ASCENT_CORRIDOR and while no branch is
     * estimated.
     */
    BRANCH_ID(): string | null;
    BRANCH_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * How the trajectory estimate used the area.
     */
    ESTIMATE_ROLE(): lamAreaEstimateRole;
    static startlamHazardArea(builder: flatbuffers.Builder): void;
    static addNotice(builder: flatbuffers.Builder, NOTICEOffset: flatbuffers.Offset): void;
    static addMatchBasis(builder: flatbuffers.Builder, MATCH_BASISOffset: flatbuffers.Offset): void;
    static createMatchBasisVector(builder: flatbuffers.Builder, data: lamHazardMatchBasis[]): flatbuffers.Offset;
    static startMatchBasisVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMatchedTerms(builder: flatbuffers.Builder, MATCHED_TERMSOffset: flatbuffers.Offset): void;
    static createMatchedTermsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startMatchedTermsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addConfidence(builder: flatbuffers.Builder, CONFIDENCE: number): void;
    static addBearingFromPadDeg(builder: flatbuffers.Builder, BEARING_FROM_PAD_DEG: number): void;
    static addDistanceFromPadM(builder: flatbuffers.Builder, DISTANCE_FROM_PAD_M: number): void;
    static addNoticeState(builder: flatbuffers.Builder, NOTICE_STATE: lamNoticeState): void;
    static addBranchKind(builder: flatbuffers.Builder, BRANCH_KIND: lamBranchKind): void;
    static addBranchId(builder: flatbuffers.Builder, BRANCH_IDOffset: flatbuffers.Offset): void;
    static addEstimateRole(builder: flatbuffers.Builder, ESTIMATE_ROLE: lamAreaEstimateRole): void;
    static endlamHazardArea(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createlamHazardArea(builder: flatbuffers.Builder, NOTICEOffset: flatbuffers.Offset, MATCH_BASISOffset: flatbuffers.Offset, MATCHED_TERMSOffset: flatbuffers.Offset, CONFIDENCE: number, BEARING_FROM_PAD_DEG: number, DISTANCE_FROM_PAD_M: number, NOTICE_STATE: lamNoticeState, BRANCH_KIND: lamBranchKind, BRANCH_IDOffset: flatbuffers.Offset, ESTIMATE_ROLE: lamAreaEstimateRole): flatbuffers.Offset;
    unpack(): lamHazardAreaT;
    unpackTo(_o: lamHazardAreaT): void;
}
export declare class lamHazardAreaT implements flatbuffers.IGeneratedObject {
    NOTICE: AVLT | null;
    MATCH_BASIS: (lamHazardMatchBasis)[];
    MATCHED_TERMS: (string)[];
    CONFIDENCE: number;
    BEARING_FROM_PAD_DEG: number;
    DISTANCE_FROM_PAD_M: number;
    NOTICE_STATE: lamNoticeState;
    BRANCH_KIND: lamBranchKind;
    BRANCH_ID: string | Uint8Array | null;
    ESTIMATE_ROLE: lamAreaEstimateRole;
    constructor(NOTICE?: AVLT | null, MATCH_BASIS?: (lamHazardMatchBasis)[], MATCHED_TERMS?: (string)[], CONFIDENCE?: number, BEARING_FROM_PAD_DEG?: number, DISTANCE_FROM_PAD_M?: number, NOTICE_STATE?: lamNoticeState, BRANCH_KIND?: lamBranchKind, BRANCH_ID?: string | Uint8Array | null, ESTIMATE_ROLE?: lamAreaEstimateRole);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=lamHazardArea.d.ts.map