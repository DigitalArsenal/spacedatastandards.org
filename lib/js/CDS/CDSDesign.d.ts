import * as flatbuffers from 'flatbuffers';
import { CDSPattern, CDSPatternT } from './CDSPattern.js';
import { CDSWorstPoint, CDSWorstPointT } from './CDSWorstPoint.js';
import { cdsBoundKind } from './cdsBoundKind.js';
/**
 * One pattern's worst-case coverage geometry.
 */
export declare class CDSDesign implements flatbuffers.IUnpackableObject<CDSDesignT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CDSDesign;
    static getRootAsCDSDesign(bb: flatbuffers.ByteBuffer, obj?: CDSDesign): CDSDesign;
    static getSizePrefixedRootAsCDSDesign(bb: flatbuffers.ByteBuffer, obj?: CDSDesign): CDSDesign;
    /**
     * The pattern, inclination included.
     */
    PATTERN(obj?: CDSPattern): CDSPattern | null;
    FOLD(): number;
    /**
     * RMAX,n, degrees: a certified upper bound on the largest angle from any
     * point of the region to its n-th nearest sub-satellite point over all
     * times. At most TOLERANCE_DEG above RMAX_LOWER_DEG.
     */
    RMAX_DEG(): number;
    /**
     * The largest angle actually found at one time and place, degrees.
     */
    RMAX_LOWER_DEG(): number;
    /**
     * The span of the reference satellite's argument of latitude that holds
     * every geometry of the pattern, degrees: 360/T for WALKER_DELTA, 360/S for
     * patterns with S equally spaced satellites in each plane, else 360.
     */
    REPEAT_SPAN_DEG(): number;
    /**
     * When the worst point occurs: the argument of latitude satellite 0 has
     * moved through since the pattern epoch, degrees. WORST_POINTS lists every
     * worst point.
     */
    WORST_PHASE_DEG(): number;
    /**
     * The same, seconds after the pattern epoch; present when GM and an
     * altitude are known.
     */
    WORST_TIME_SEC(): number;
    HAS_WORST_TIME(): boolean;
    /**
     * Where the worst point is: latitude, degrees.
     */
    WORST_LATITUDE_DEG(): number;
    /**
     * Inertial longitude (right ascension) of the worst point, degrees.
     */
    WORST_RIGHT_ASCENSION_DEG(): number;
    /**
     * Body-fixed longitude of the worst point, degrees; present when
     * HAS_WORST_TIME.
     */
    WORST_LONGITUDE_DEG(): number;
    /**
     * DMin: the smallest angle between any two satellites over all times,
     * degrees, from the closed form of each pair's separation.
     */
    DMIN_DEG(): number;
    /**
     * DMIN_DEG is below the request's MIN_SEPARATION_DEG.
     */
    COLLIDING(): boolean;
    /**
     * Lowest altitude above RADIUS_M at which the footprint reaches RMAX_DEG
     * under the sensor binding, meters: Walker's cos(d + e) / cos e = R / r for
     * an elevation mask e, and R sin(eta + d) / sin(eta) = r for a nadir cone
     * of half-angle eta. Absent when no altitude reaches it.
     */
    ALTITUDE_M(): number;
    HAS_ALTITUDE(): boolean;
    /**
     * Orbit period at ALTITUDE_M, seconds; present when GM and an altitude are
     * known.
     */
    PERIOD_SEC(): number;
    /**
     * Proven lower bound on the satellite count of any constellation whose
     * footprints of angular radius RMAX_DEG meet the goal at one instant.
     */
    BOUND_SATELLITES(): number;
    BOUND_KIND(): cdsBoundKind;
    /**
     * SATELLITES - BOUND_SATELLITES.
     */
    GAP(): number;
    /**
     * Number of exact geometry evaluations (one pattern at one time) spent;
     * ELLIPTICAL: elevation evaluations at one time and one surface point.
     */
    EVALUATIONS(): bigint;
    /**
     * ELLIPTICAL: the minimum look angle found, degrees: the FOLD-th largest
     * elevation above the geodetic horizon at WORST_TIME_SEC and the worst
     * point, an attained value. The true minimum over the region and over time
     * lies in [LOOK_ANGLE_LOWER_DEG, LOOK_ANGLE_DEG].
     */
    LOOK_ANGLE_DEG(): number;
    /**
     * ELLIPTICAL: certified lower bound on the minimum look angle, degrees, at
     * most TOLERANCE_DEG below LOOK_ANGLE_DEG.
     */
    LOOK_ANGLE_LOWER_DEG(): number;
    /**
     * LOOK_ANGLE_DEG and LOOK_ANGLE_LOWER_DEG are set (ELLIPTICAL patterns).
     */
    HAS_LOOK_ANGLE(): boolean;
    /**
     * ELLIPTICAL with GOAL.HAS_MIN_ELEVATION: LOOK_ANGLE_LOWER_DEG is at or
     * above GOAL.MIN_ELEVATION_DEG.
     */
    MEETS_GOAL(): boolean;
    /**
     * Every worst point, not capped: each local extreme of the measure (over
     * the first REPEAT_SPAN_DEG for circular patterns, over the span measured
     * for ELLIPTICAL ones) whose attained value is within TOLERANCE_DEG of the
     * extreme found, copies included, each refined to its local extreme. The
     * first is the one nearest the point the WORST_* fields name; the rest
     * follow, most extreme first. The search that finds them drops only times
     * and places proven to stay more than TOLERANCE_DEG from the extreme found.
     */
    WORST_POINTS(index: number, obj?: CDSWorstPoint): CDSWorstPoint | null;
    worstPointsLength(): number;
    /**
     * The number of distinct geometries among WORST_POINTS: tied points that
     * are copies of each other count once.
     */
    WORST_GEOMETRIES(): number;
    static startCDSDesign(builder: flatbuffers.Builder): void;
    static addPattern(builder: flatbuffers.Builder, PATTERNOffset: flatbuffers.Offset): void;
    static addFold(builder: flatbuffers.Builder, FOLD: number): void;
    static addRmaxDeg(builder: flatbuffers.Builder, RMAX_DEG: number): void;
    static addRmaxLowerDeg(builder: flatbuffers.Builder, RMAX_LOWER_DEG: number): void;
    static addRepeatSpanDeg(builder: flatbuffers.Builder, REPEAT_SPAN_DEG: number): void;
    static addWorstPhaseDeg(builder: flatbuffers.Builder, WORST_PHASE_DEG: number): void;
    static addWorstTimeSec(builder: flatbuffers.Builder, WORST_TIME_SEC: number): void;
    static addHasWorstTime(builder: flatbuffers.Builder, HAS_WORST_TIME: boolean): void;
    static addWorstLatitudeDeg(builder: flatbuffers.Builder, WORST_LATITUDE_DEG: number): void;
    static addWorstRightAscensionDeg(builder: flatbuffers.Builder, WORST_RIGHT_ASCENSION_DEG: number): void;
    static addWorstLongitudeDeg(builder: flatbuffers.Builder, WORST_LONGITUDE_DEG: number): void;
    static addDminDeg(builder: flatbuffers.Builder, DMIN_DEG: number): void;
    static addColliding(builder: flatbuffers.Builder, COLLIDING: boolean): void;
    static addAltitudeM(builder: flatbuffers.Builder, ALTITUDE_M: number): void;
    static addHasAltitude(builder: flatbuffers.Builder, HAS_ALTITUDE: boolean): void;
    static addPeriodSec(builder: flatbuffers.Builder, PERIOD_SEC: number): void;
    static addBoundSatellites(builder: flatbuffers.Builder, BOUND_SATELLITES: number): void;
    static addBoundKind(builder: flatbuffers.Builder, BOUND_KIND: cdsBoundKind): void;
    static addGap(builder: flatbuffers.Builder, GAP: number): void;
    static addEvaluations(builder: flatbuffers.Builder, EVALUATIONS: bigint): void;
    static addLookAngleDeg(builder: flatbuffers.Builder, LOOK_ANGLE_DEG: number): void;
    static addLookAngleLowerDeg(builder: flatbuffers.Builder, LOOK_ANGLE_LOWER_DEG: number): void;
    static addHasLookAngle(builder: flatbuffers.Builder, HAS_LOOK_ANGLE: boolean): void;
    static addMeetsGoal(builder: flatbuffers.Builder, MEETS_GOAL: boolean): void;
    static addWorstPoints(builder: flatbuffers.Builder, WORST_POINTSOffset: flatbuffers.Offset): void;
    static createWorstPointsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startWorstPointsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addWorstGeometries(builder: flatbuffers.Builder, WORST_GEOMETRIES: number): void;
    static endCDSDesign(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createCDSDesign(builder: flatbuffers.Builder, PATTERNOffset: flatbuffers.Offset, FOLD: number, RMAX_DEG: number, RMAX_LOWER_DEG: number, REPEAT_SPAN_DEG: number, WORST_PHASE_DEG: number, WORST_TIME_SEC: number, HAS_WORST_TIME: boolean, WORST_LATITUDE_DEG: number, WORST_RIGHT_ASCENSION_DEG: number, WORST_LONGITUDE_DEG: number, DMIN_DEG: number, COLLIDING: boolean, ALTITUDE_M: number, HAS_ALTITUDE: boolean, PERIOD_SEC: number, BOUND_SATELLITES: number, BOUND_KIND: cdsBoundKind, GAP: number, EVALUATIONS: bigint, LOOK_ANGLE_DEG: number, LOOK_ANGLE_LOWER_DEG: number, HAS_LOOK_ANGLE: boolean, MEETS_GOAL: boolean, WORST_POINTSOffset: flatbuffers.Offset, WORST_GEOMETRIES: number): flatbuffers.Offset;
    unpack(): CDSDesignT;
    unpackTo(_o: CDSDesignT): void;
}
export declare class CDSDesignT implements flatbuffers.IGeneratedObject {
    PATTERN: CDSPatternT | null;
    FOLD: number;
    RMAX_DEG: number;
    RMAX_LOWER_DEG: number;
    REPEAT_SPAN_DEG: number;
    WORST_PHASE_DEG: number;
    WORST_TIME_SEC: number;
    HAS_WORST_TIME: boolean;
    WORST_LATITUDE_DEG: number;
    WORST_RIGHT_ASCENSION_DEG: number;
    WORST_LONGITUDE_DEG: number;
    DMIN_DEG: number;
    COLLIDING: boolean;
    ALTITUDE_M: number;
    HAS_ALTITUDE: boolean;
    PERIOD_SEC: number;
    BOUND_SATELLITES: number;
    BOUND_KIND: cdsBoundKind;
    GAP: number;
    EVALUATIONS: bigint;
    LOOK_ANGLE_DEG: number;
    LOOK_ANGLE_LOWER_DEG: number;
    HAS_LOOK_ANGLE: boolean;
    MEETS_GOAL: boolean;
    WORST_POINTS: (CDSWorstPointT)[];
    WORST_GEOMETRIES: number;
    constructor(PATTERN?: CDSPatternT | null, FOLD?: number, RMAX_DEG?: number, RMAX_LOWER_DEG?: number, REPEAT_SPAN_DEG?: number, WORST_PHASE_DEG?: number, WORST_TIME_SEC?: number, HAS_WORST_TIME?: boolean, WORST_LATITUDE_DEG?: number, WORST_RIGHT_ASCENSION_DEG?: number, WORST_LONGITUDE_DEG?: number, DMIN_DEG?: number, COLLIDING?: boolean, ALTITUDE_M?: number, HAS_ALTITUDE?: boolean, PERIOD_SEC?: number, BOUND_SATELLITES?: number, BOUND_KIND?: cdsBoundKind, GAP?: number, EVALUATIONS?: bigint, LOOK_ANGLE_DEG?: number, LOOK_ANGLE_LOWER_DEG?: number, HAS_LOOK_ANGLE?: boolean, MEETS_GOAL?: boolean, WORST_POINTS?: (CDSWorstPointT)[], WORST_GEOMETRIES?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CDSDesign.d.ts.map