import * as flatbuffers from 'flatbuffers';
import { CDSPattern, CDSPatternT } from './CDSPattern.js';
import { cdsPatternKind } from './cdsPatternKind.js';
/**
 * The space DESIGN searches. Every satellite count, every pattern kind, every
 * plane count dividing the satellite count and every phasing in it is
 * searched; nothing is sampled or capped.
 */
export declare class CDSSearch implements flatbuffers.IUnpackableObject<CDSSearchT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CDSSearch;
    static getRootAsCDSSearch(bb: flatbuffers.ByteBuffer, obj?: CDSSearch): CDSSearch;
    static getSizePrefixedRootAsCDSSearch(bb: flatbuffers.ByteBuffer, obj?: CDSSearch): CDSSearch;
    /**
     * Smallest satellite count T searched.
     */
    MIN_SATELLITES(): number;
    /**
     * Largest satellite count T searched.
     */
    MAX_SATELLITES(): number;
    /**
     * Walker kinds searched. Empty: WALKER_DELTA and WALKER_STAR.
     */
    PATTERN_KINDS(index: number): cdsPatternKind | null;
    patternKindsLength(): number;
    patternKindsArray(): Uint8Array | null;
    /**
     * Explicit patterns searched beside the Walker kinds, each at its own
     * satellite count, with the inclination searched; their own
     * INCLINATION_DEG is ignored.
     */
    EXPLICIT_PATTERNS(index: number, obj?: CDSPattern): CDSPattern | null;
    explicitPatternsLength(): number;
    /**
     * Inclination range searched, degrees. A pattern at 180 - i covers as the
     * same pattern at i flown backward, so 0 to 90 covers every inclination.
     */
    MIN_INCLINATION_DEG(): number;
    MAX_INCLINATION_DEG(): number;
    /**
     * Altitude range a design may fly at, meters above RADIUS_M. A design whose
     * lowest altitude is above MAX_ALTITUDE_M is reported with FEASIBLE false.
     */
    MIN_ALTITUDE_M(): number;
    MAX_ALTITUDE_M(): number;
    HAS_ALTITUDE_RANGE(): boolean;
    /**
     * An ELLIPTICAL pattern whose satellites keep their ascending nodes,
     * arguments of perigee and mean anomalies (and their one EPOCH) while one
     * inclination (MIN_INCLINATION_DEG to MAX_INCLINATION_DEG), one eccentricity
     * and one period, shared by all, are searched for the largest minimum look
     * angle. When present, DESIGN searches only this family, two-body, and
     * answers with one CDSSatelliteCount.
     */
    ELLIPTICAL_FAMILY(obj?: CDSPattern): CDSPattern | null;
    /**
     * ELLIPTICAL_FAMILY: eccentricity range searched.
     */
    MIN_ECCENTRICITY(): number;
    MAX_ECCENTRICITY(): number;
    /**
     * ELLIPTICAL_FAMILY: period range searched, seconds; equal values fix it.
     */
    MIN_PERIOD_SEC(): number;
    MAX_PERIOD_SEC(): number;
    static startCDSSearch(builder: flatbuffers.Builder): void;
    static addMinSatellites(builder: flatbuffers.Builder, MIN_SATELLITES: number): void;
    static addMaxSatellites(builder: flatbuffers.Builder, MAX_SATELLITES: number): void;
    static addPatternKinds(builder: flatbuffers.Builder, PATTERN_KINDSOffset: flatbuffers.Offset): void;
    static createPatternKindsVector(builder: flatbuffers.Builder, data: cdsPatternKind[]): flatbuffers.Offset;
    static startPatternKindsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addExplicitPatterns(builder: flatbuffers.Builder, EXPLICIT_PATTERNSOffset: flatbuffers.Offset): void;
    static createExplicitPatternsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startExplicitPatternsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMinInclinationDeg(builder: flatbuffers.Builder, MIN_INCLINATION_DEG: number): void;
    static addMaxInclinationDeg(builder: flatbuffers.Builder, MAX_INCLINATION_DEG: number): void;
    static addMinAltitudeM(builder: flatbuffers.Builder, MIN_ALTITUDE_M: number): void;
    static addMaxAltitudeM(builder: flatbuffers.Builder, MAX_ALTITUDE_M: number): void;
    static addHasAltitudeRange(builder: flatbuffers.Builder, HAS_ALTITUDE_RANGE: boolean): void;
    static addEllipticalFamily(builder: flatbuffers.Builder, ELLIPTICAL_FAMILYOffset: flatbuffers.Offset): void;
    static addMinEccentricity(builder: flatbuffers.Builder, MIN_ECCENTRICITY: number): void;
    static addMaxEccentricity(builder: flatbuffers.Builder, MAX_ECCENTRICITY: number): void;
    static addMinPeriodSec(builder: flatbuffers.Builder, MIN_PERIOD_SEC: number): void;
    static addMaxPeriodSec(builder: flatbuffers.Builder, MAX_PERIOD_SEC: number): void;
    static endCDSSearch(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): CDSSearchT;
    unpackTo(_o: CDSSearchT): void;
}
export declare class CDSSearchT implements flatbuffers.IGeneratedObject {
    MIN_SATELLITES: number;
    MAX_SATELLITES: number;
    PATTERN_KINDS: (cdsPatternKind)[];
    EXPLICIT_PATTERNS: (CDSPatternT)[];
    MIN_INCLINATION_DEG: number;
    MAX_INCLINATION_DEG: number;
    MIN_ALTITUDE_M: number;
    MAX_ALTITUDE_M: number;
    HAS_ALTITUDE_RANGE: boolean;
    ELLIPTICAL_FAMILY: CDSPatternT | null;
    MIN_ECCENTRICITY: number;
    MAX_ECCENTRICITY: number;
    MIN_PERIOD_SEC: number;
    MAX_PERIOD_SEC: number;
    constructor(MIN_SATELLITES?: number, MAX_SATELLITES?: number, PATTERN_KINDS?: (cdsPatternKind)[], EXPLICIT_PATTERNS?: (CDSPatternT)[], MIN_INCLINATION_DEG?: number, MAX_INCLINATION_DEG?: number, MIN_ALTITUDE_M?: number, MAX_ALTITUDE_M?: number, HAS_ALTITUDE_RANGE?: boolean, ELLIPTICAL_FAMILY?: CDSPatternT | null, MIN_ECCENTRICITY?: number, MAX_ECCENTRICITY?: number, MIN_PERIOD_SEC?: number, MAX_PERIOD_SEC?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CDSSearch.d.ts.map