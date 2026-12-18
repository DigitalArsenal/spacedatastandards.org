import * as flatbuffers from 'flatbuffers';
import { lamAreaEstimateRole } from './lamAreaEstimateRole.js';
import { lamBranchKind } from './lamBranchKind.js';
/**
 * One polygon of a linked hazard notice: where it lies from the pad, the part
 * of the flight it is assigned to, and how the trajectory estimate used it.
 */
export declare class lamHazardPolygon implements flatbuffers.IUnpackableObject<lamHazardPolygonT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): lamHazardPolygon;
    static getRootAslamHazardPolygon(bb: flatbuffers.ByteBuffer, obj?: lamHazardPolygon): lamHazardPolygon;
    static getSizePrefixedRootAslamHazardPolygon(bb: flatbuffers.ByteBuffer, obj?: lamHazardPolygon): lamHazardPolygon;
    /**
     * The polygon of NOTICE this entry places: the value its rings carry in
     * RING_POLYGON_INDEXES, in [0, POLYGON_COUNT).
     */
    POLYGON_INDEX(): number;
    /**
     * Initial geodesic azimuth on WGS 84 from the pad (LAUNCH_DATA.SITE) to
     * the centroid of this polygon's OUTER rings, in degrees clockwise from
     * true north, [0, 360). NaN when unstated.
     */
    BEARING_FROM_PAD_DEG(): number;
    /**
     * Geodesic distance on WGS 84 from the pad to the same centroid, in
     * meters. NaN when unstated.
     */
    DISTANCE_FROM_PAD_M(): number;
    /**
     * The part of the flight the polygon is assigned to.
     */
    BRANCH_KIND(): lamBranchKind;
    /**
     * BRANCH_ID of the entry in BRANCHES the polygon is assigned to, whose
     * KIND equals BRANCH_KIND. Absent for ASCENT_CORRIDOR and while no branch
     * is estimated.
     */
    BRANCH_ID(): string | null;
    BRANCH_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * How the trajectory estimate used the polygon.
     */
    ESTIMATE_ROLE(): lamAreaEstimateRole;
    static startlamHazardPolygon(builder: flatbuffers.Builder): void;
    static addPolygonIndex(builder: flatbuffers.Builder, POLYGON_INDEX: number): void;
    static addBearingFromPadDeg(builder: flatbuffers.Builder, BEARING_FROM_PAD_DEG: number): void;
    static addDistanceFromPadM(builder: flatbuffers.Builder, DISTANCE_FROM_PAD_M: number): void;
    static addBranchKind(builder: flatbuffers.Builder, BRANCH_KIND: lamBranchKind): void;
    static addBranchId(builder: flatbuffers.Builder, BRANCH_IDOffset: flatbuffers.Offset): void;
    static addEstimateRole(builder: flatbuffers.Builder, ESTIMATE_ROLE: lamAreaEstimateRole): void;
    static endlamHazardPolygon(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createlamHazardPolygon(builder: flatbuffers.Builder, POLYGON_INDEX: number, BEARING_FROM_PAD_DEG: number, DISTANCE_FROM_PAD_M: number, BRANCH_KIND: lamBranchKind, BRANCH_IDOffset: flatbuffers.Offset, ESTIMATE_ROLE: lamAreaEstimateRole): flatbuffers.Offset;
    unpack(): lamHazardPolygonT;
    unpackTo(_o: lamHazardPolygonT): void;
}
export declare class lamHazardPolygonT implements flatbuffers.IGeneratedObject {
    POLYGON_INDEX: number;
    BEARING_FROM_PAD_DEG: number;
    DISTANCE_FROM_PAD_M: number;
    BRANCH_KIND: lamBranchKind;
    BRANCH_ID: string | Uint8Array | null;
    ESTIMATE_ROLE: lamAreaEstimateRole;
    constructor(POLYGON_INDEX?: number, BEARING_FROM_PAD_DEG?: number, DISTANCE_FROM_PAD_M?: number, BRANCH_KIND?: lamBranchKind, BRANCH_ID?: string | Uint8Array | null, ESTIMATE_ROLE?: lamAreaEstimateRole);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=lamHazardPolygon.d.ts.map