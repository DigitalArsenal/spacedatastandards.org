import * as flatbuffers from 'flatbuffers';
/**
 * One worst point: a local extreme of the measure over time and place whose
 * attained value is within TOLERANCE_DEG of the extreme found. Circular
 * patterns: a local maximum of the n-th nearest angle. ELLIPTICAL: a local
 * minimum of the FOLD-th largest elevation.
 */
export declare class CDSWorstPoint implements flatbuffers.IUnpackableObject<CDSWorstPointT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CDSWorstPoint;
    static getRootAsCDSWorstPoint(bb: flatbuffers.ByteBuffer, obj?: CDSWorstPoint): CDSWorstPoint;
    static getSizePrefixedRootAsCDSWorstPoint(bb: flatbuffers.ByteBuffer, obj?: CDSWorstPoint): CDSWorstPoint;
    /**
     * The measure attained here, degrees: the n-th nearest angle (circular
     * patterns) or the FOLD-th largest elevation above the geodetic horizon
     * (ELLIPTICAL).
     */
    VALUE_DEG(): number;
    /**
     * Circular patterns: the argument of latitude satellite 0 has moved through
     * since the pattern epoch, degrees, within the first REPEAT_SPAN_DEG.
     */
    PHASE_DEG(): number;
    /**
     * Seconds after the pattern epoch (ELLIPTICAL: after time zero); circular
     * patterns: present when GM and an altitude are known.
     */
    TIME_SEC(): number;
    HAS_TIME(): boolean;
    /**
     * Latitude, degrees (ELLIPTICAL: geodetic).
     */
    LATITUDE_DEG(): number;
    /**
     * Inertial longitude (right ascension), degrees.
     */
    RIGHT_ASCENSION_DEG(): number;
    /**
     * Body-fixed longitude, degrees; present when HAS_TIME.
     */
    LONGITUDE_DEG(): number;
    /**
     * Which distinct geometry this point is, from 0 to
     * CDSDesign.WORST_GEOMETRIES - 1. Two worst points are one geometry when a
     * rotation or reflection of the body carries the point and every satellite
     * at its time onto the other point and the satellites at the other's time
     * (a Walker Delta pattern's mirror image in the equator at another phase,
     * for one); they are copies of each other.
     */
    GEOMETRY(): number;
    static startCDSWorstPoint(builder: flatbuffers.Builder): void;
    static addValueDeg(builder: flatbuffers.Builder, VALUE_DEG: number): void;
    static addPhaseDeg(builder: flatbuffers.Builder, PHASE_DEG: number): void;
    static addTimeSec(builder: flatbuffers.Builder, TIME_SEC: number): void;
    static addHasTime(builder: flatbuffers.Builder, HAS_TIME: boolean): void;
    static addLatitudeDeg(builder: flatbuffers.Builder, LATITUDE_DEG: number): void;
    static addRightAscensionDeg(builder: flatbuffers.Builder, RIGHT_ASCENSION_DEG: number): void;
    static addLongitudeDeg(builder: flatbuffers.Builder, LONGITUDE_DEG: number): void;
    static addGeometry(builder: flatbuffers.Builder, GEOMETRY: number): void;
    static endCDSWorstPoint(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createCDSWorstPoint(builder: flatbuffers.Builder, VALUE_DEG: number, PHASE_DEG: number, TIME_SEC: number, HAS_TIME: boolean, LATITUDE_DEG: number, RIGHT_ASCENSION_DEG: number, LONGITUDE_DEG: number, GEOMETRY: number): flatbuffers.Offset;
    unpack(): CDSWorstPointT;
    unpackTo(_o: CDSWorstPointT): void;
}
export declare class CDSWorstPointT implements flatbuffers.IGeneratedObject {
    VALUE_DEG: number;
    PHASE_DEG: number;
    TIME_SEC: number;
    HAS_TIME: boolean;
    LATITUDE_DEG: number;
    RIGHT_ASCENSION_DEG: number;
    LONGITUDE_DEG: number;
    GEOMETRY: number;
    constructor(VALUE_DEG?: number, PHASE_DEG?: number, TIME_SEC?: number, HAS_TIME?: boolean, LATITUDE_DEG?: number, RIGHT_ASCENSION_DEG?: number, LONGITUDE_DEG?: number, GEOMETRY?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CDSWorstPoint.d.ts.map