import * as flatbuffers from 'flatbuffers';
import { CDSDesign, CDSDesignT } from './CDSDesign.js';
/**
 * DESIGN's answer for one satellite count.
 */
export declare class CDSSatelliteCount implements flatbuffers.IUnpackableObject<CDSSatelliteCountT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CDSSatelliteCount;
    static getRootAsCDSSatelliteCount(bb: flatbuffers.ByteBuffer, obj?: CDSSatelliteCount): CDSSatelliteCount;
    static getSizePrefixedRootAsCDSSatelliteCount(bb: flatbuffers.ByteBuffer, obj?: CDSSatelliteCount): CDSSatelliteCount;
    SATELLITES(): number;
    /**
     * The pattern with the smallest RMAX_DEG among those not COLLIDING;
     * absent when every pattern collides.
     */
    BEST(obj?: CDSDesign): CDSDesign | null;
    /**
     * Certified: every pattern of the search space at this satellite count that
     * is not COLLIDING has RMAX,n at or above this, degrees. At most
     * TOLERANCE_DEG below BEST.RMAX_DEG.
     */
    SEARCH_LOWER_BOUND_DEG(): number;
    /**
     * Patterns searched (each with its inclination range).
     */
    PATTERNS_SEARCHED(): number;
    /**
     * Patterns excluded because they collide.
     */
    PATTERNS_COLLIDING(): number;
    /**
     * Colliding patterns whose RMAX_DEG is below BEST.RMAX_DEG, each at its
     * own best inclination.
     */
    BETTER_COLLIDING(index: number, obj?: CDSDesign): CDSDesign | null;
    betterCollidingLength(): number;
    /**
     * BEST's altitude lies in the search's altitude range. ELLIPTICAL_FAMILY:
     * BEST meets GOAL.MIN_ELEVATION_DEG (zero when the goal has none).
     */
    FEASIBLE(): boolean;
    /**
     * ELLIPTICAL_FAMILY, certified: no member of the family in the searched
     * ranges has a minimum look angle above this, degrees. At most
     * TOLERANCE_DEG above BEST.LOOK_ANGLE_LOWER_DEG.
     */
    SEARCH_UPPER_BOUND_DEG(): number;
    static startCDSSatelliteCount(builder: flatbuffers.Builder): void;
    static addSatellites(builder: flatbuffers.Builder, SATELLITES: number): void;
    static addBest(builder: flatbuffers.Builder, BESTOffset: flatbuffers.Offset): void;
    static addSearchLowerBoundDeg(builder: flatbuffers.Builder, SEARCH_LOWER_BOUND_DEG: number): void;
    static addPatternsSearched(builder: flatbuffers.Builder, PATTERNS_SEARCHED: number): void;
    static addPatternsColliding(builder: flatbuffers.Builder, PATTERNS_COLLIDING: number): void;
    static addBetterColliding(builder: flatbuffers.Builder, BETTER_COLLIDINGOffset: flatbuffers.Offset): void;
    static createBetterCollidingVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startBetterCollidingVector(builder: flatbuffers.Builder, numElems: number): void;
    static addFeasible(builder: flatbuffers.Builder, FEASIBLE: boolean): void;
    static addSearchUpperBoundDeg(builder: flatbuffers.Builder, SEARCH_UPPER_BOUND_DEG: number): void;
    static endCDSSatelliteCount(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): CDSSatelliteCountT;
    unpackTo(_o: CDSSatelliteCountT): void;
}
export declare class CDSSatelliteCountT implements flatbuffers.IGeneratedObject {
    SATELLITES: number;
    BEST: CDSDesignT | null;
    SEARCH_LOWER_BOUND_DEG: number;
    PATTERNS_SEARCHED: number;
    PATTERNS_COLLIDING: number;
    BETTER_COLLIDING: (CDSDesignT)[];
    FEASIBLE: boolean;
    SEARCH_UPPER_BOUND_DEG: number;
    constructor(SATELLITES?: number, BEST?: CDSDesignT | null, SEARCH_LOWER_BOUND_DEG?: number, PATTERNS_SEARCHED?: number, PATTERNS_COLLIDING?: number, BETTER_COLLIDING?: (CDSDesignT)[], FEASIBLE?: boolean, SEARCH_UPPER_BOUND_DEG?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CDSSatelliteCount.d.ts.map