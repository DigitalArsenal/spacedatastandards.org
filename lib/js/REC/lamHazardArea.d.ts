import * as flatbuffers from 'flatbuffers';
import { AVL, AVLT } from './AVL.js';
import { lamAreaEstimateRole } from './lamAreaEstimateRole.js';
import { lamBranchKind } from './lamBranchKind.js';
import { lamHazardMatchBasis } from './lamHazardMatchBasis.js';
import { lamHazardPolygon, lamHazardPolygonT } from './lamHazardPolygon.js';
import { lamNoticeState } from './lamNoticeState.js';
/**
 * One hazard notice linked to this launch, with the evidence for the link.
 * The link facts are per notice; where each polygon lies and how it is
 * assigned are per polygon, in POLYGONS.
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
     * Superseded by POLYGONS from SDS 1.346.0; writers leave it unset. When
     * POLYGONS has no entries: the initial geodesic azimuth on WGS 84 from the
     * pad (LAUNCH_DATA.SITE) to the centroid of all of the volume's outer
     * rings, in degrees clockwise from true north, [0, 360). NaN when unstated.
     */
    BEARING_FROM_PAD_DEG(): number;
    /**
     * Superseded by POLYGONS from SDS 1.346.0; writers leave it unset. When
     * POLYGONS has no entries: the geodesic distance on WGS 84 from the pad to
     * the same centroid, in meters. NaN when unstated.
     */
    DISTANCE_FROM_PAD_M(): number;
    /**
     * Whether the notice still stands.
     */
    NOTICE_STATE(): lamNoticeState;
    /**
     * Superseded by POLYGONS from SDS 1.346.0; writers leave it unset. When
     * POLYGONS has no entries: the part of the flight the whole notice is
     * assigned to.
     */
    BRANCH_KIND(): lamBranchKind;
    /**
     * Superseded by POLYGONS from SDS 1.346.0; writers leave it unset. When
     * POLYGONS has no entries: BRANCH_ID of the entry in BRANCHES the whole
     * notice is assigned to.
     */
    BRANCH_ID(): string | null;
    BRANCH_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Superseded by POLYGONS from SDS 1.346.0; writers leave it unset. When
     * POLYGONS has no entries: how the trajectory estimate used the whole
     * notice.
     */
    ESTIMATE_ROLE(): lamAreaEstimateRole;
    /**
     * Where each polygon of NOTICE lies and how it is assigned: one entry per
     * polygon, POLYGON_COUNT entries in ascending POLYGON_INDEX, a notice with
     * one polygon included. A reader of an area whose POLYGONS has no entries
     * (written by SDS 1.345.0) takes the notice-level fields as placing the
     * whole notice.
     */
    POLYGONS(index: number, obj?: lamHazardPolygon): lamHazardPolygon | null;
    polygonsLength(): number;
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
    static addPolygons(builder: flatbuffers.Builder, POLYGONSOffset: flatbuffers.Offset): void;
    static createPolygonsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startPolygonsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endlamHazardArea(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createlamHazardArea(builder: flatbuffers.Builder, NOTICEOffset: flatbuffers.Offset, MATCH_BASISOffset: flatbuffers.Offset, MATCHED_TERMSOffset: flatbuffers.Offset, CONFIDENCE: number, BEARING_FROM_PAD_DEG: number, DISTANCE_FROM_PAD_M: number, NOTICE_STATE: lamNoticeState, BRANCH_KIND: lamBranchKind, BRANCH_IDOffset: flatbuffers.Offset, ESTIMATE_ROLE: lamAreaEstimateRole, POLYGONSOffset: flatbuffers.Offset): flatbuffers.Offset;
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
    POLYGONS: (lamHazardPolygonT)[];
    constructor(NOTICE?: AVLT | null, MATCH_BASIS?: (lamHazardMatchBasis)[], MATCHED_TERMS?: (string)[], CONFIDENCE?: number, BEARING_FROM_PAD_DEG?: number, DISTANCE_FROM_PAD_M?: number, NOTICE_STATE?: lamNoticeState, BRANCH_KIND?: lamBranchKind, BRANCH_ID?: string | Uint8Array | null, ESTIMATE_ROLE?: lamAreaEstimateRole, POLYGONS?: (lamHazardPolygonT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=lamHazardArea.d.ts.map