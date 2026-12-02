import * as flatbuffers from 'flatbuffers';
import { PVN, PVNT } from './PVN.js';
/**
 * Small-body Close Approach
 */
export declare class SCA implements flatbuffers.IUnpackableObject<SCAT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SCA;
    static getRootAsSCA(bb: flatbuffers.ByteBuffer, obj?: SCA): SCA;
    static getSizePrefixedRootAsSCA(bb: flatbuffers.ByteBuffer, obj?: SCA): SCA;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Primary designation of the small body as the source gives it: the number of a numbered body
     * (e.g. "99942"), else its provisional designation (e.g. "2026 WZ4"), or the temporary
     * designation of an unconfirmed candidate (e.g. "P21xYzA").
     */
    DESIGNATION(): string | null;
    DESIGNATION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Minor-planet number; 0 when the body is not numbered.
     */
    NUMBER(): number;
    /**
     * Full name as the source gives it (e.g. "99942 Apophis (2004 MN4)").
     */
    FULL_NAME(): string | null;
    FULL_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * True for a candidate that is not yet confirmed as a new object (no designation assigned, no
     * $SBD). Its approach is the closest among the orbits that fit its observations, and it has no
     * time.
     */
    UNCONFIRMED(): boolean;
    /**
     * Orbit solution the approach was computed from, as the source names it (JPL: the SBDB orbit
     * ID, e.g. "2" for JPL#2).
     */
    ORBIT_ID(): string | null;
    ORBIT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Body passed, as the source names it (e.g. "Earth", "Moon").
     */
    BODY(): string | null;
    BODY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * NAIF integer ID of BODY (Earth 399, Moon 301); 0 when not stated.
     */
    BODY_NAIF_ID(): number;
    /**
     * Time system of TCA (CCSDS TIME_SYSTEM), e.g. "TDB".
     */
    TIME_SYSTEM(): string | null;
    TIME_SYSTEM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Time of closest approach, ISO 8601 in TIME_SYSTEM. Empty for an unconfirmed candidate.
     */
    TCA(): string | null;
    TCA(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Time of closest approach as a Julian date in TIME_SYSTEM, the source's own value (keeps the
     * source's precision).
     */
    TCA_JD(): number;
    /**
     * Uncertainty of TCA at three sigma, s (CAD t_sigma_f).
     */
    TCA_UNCERTAINTY_3SIGMA(): number;
    /**
     * TCA_UNCERTAINTY_3SIGMA is an upper bound: the source states only that it is below that value
     * (CAD "< 00:01": below one minute).
     */
    TCA_UNCERTAINTY_IS_BOUND(): boolean;
    /**
     * Nominal distance between the centres of the small body and BODY at TCA, km.
     */
    NOMINAL_DISTANCE(): number;
    /**
     * Minimum possible distance at TCA, km (CAD: the 3-sigma lower bound). For an unconfirmed
     * candidate, the closest approach among the orbits that fit its observations.
     */
    MIN_DISTANCE(): number;
    /**
     * Maximum possible distance at TCA, km (CAD: the 3-sigma upper bound).
     */
    MAX_DISTANCE(): number;
    /**
     * Speed of the small body relative to BODY at TCA, km/s.
     */
    RELATIVE_VELOCITY(): number;
    /**
     * Speed of the small body relative to a massless BODY (hyperbolic excess speed, v-infinity),
     * km/s.
     */
    V_INFINITY(): number;
    /**
     * Absolute magnitude H.
     */
    ABSOLUTE_MAGNITUDE(): number;
    /**
     * Diameter, km, when the source gives a measured one.
     */
    DIAMETER(): number;
    /**
     * One-sigma uncertainty of DIAMETER, km.
     */
    DIAMETER_SIGMA(): number;
    /**
     * Unconfirmed candidate: observations its orbits were fitted to.
     */
    OBSERVATION_COUNT(): number;
    /**
     * Unconfirmed candidate: observed arc, days.
     */
    ORBIT_ARC(): number;
    /**
     * Unconfirmed candidate: score, 0 to 100, that it is a near-Earth object (JPL Scout neoScore).
     */
    NEO_SCORE(): number;
    /**
     * Unconfirmed candidate: score, 0 to 100, that it is a potentially hazardous asteroid (JPL
     * Scout phaScore).
     */
    PHA_SCORE(): number;
    /**
     * Unconfirmed candidate: impact rating, 0 (negligible) to 4 (JPL Scout rating); -1 when not
     * stated.
     */
    IMPACT_RATING(): number;
    /**
     * Unconfirmed candidate: time the source last computed its orbits, ISO 8601 UTC.
     */
    SOLUTION_EPOCH(): string | null;
    SOLUTION_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Where the record comes from and the terms it travels under.
     */
    PROVENANCE(obj?: PVN): PVN | null;
    static startSCA(builder: flatbuffers.Builder): void;
    static addDesignation(builder: flatbuffers.Builder, DESIGNATIONOffset: flatbuffers.Offset): void;
    static addNumber(builder: flatbuffers.Builder, NUMBER: number): void;
    static addFullName(builder: flatbuffers.Builder, FULL_NAMEOffset: flatbuffers.Offset): void;
    static addUnconfirmed(builder: flatbuffers.Builder, UNCONFIRMED: boolean): void;
    static addOrbitId(builder: flatbuffers.Builder, ORBIT_IDOffset: flatbuffers.Offset): void;
    static addBody(builder: flatbuffers.Builder, BODYOffset: flatbuffers.Offset): void;
    static addBodyNaifId(builder: flatbuffers.Builder, BODY_NAIF_ID: number): void;
    static addTimeSystem(builder: flatbuffers.Builder, TIME_SYSTEMOffset: flatbuffers.Offset): void;
    static addTca(builder: flatbuffers.Builder, TCAOffset: flatbuffers.Offset): void;
    static addTcaJd(builder: flatbuffers.Builder, TCA_JD: number): void;
    static addTcaUncertainty3Sigma(builder: flatbuffers.Builder, TCA_UNCERTAINTY_3SIGMA: number): void;
    static addTcaUncertaintyIsBound(builder: flatbuffers.Builder, TCA_UNCERTAINTY_IS_BOUND: boolean): void;
    static addNominalDistance(builder: flatbuffers.Builder, NOMINAL_DISTANCE: number): void;
    static addMinDistance(builder: flatbuffers.Builder, MIN_DISTANCE: number): void;
    static addMaxDistance(builder: flatbuffers.Builder, MAX_DISTANCE: number): void;
    static addRelativeVelocity(builder: flatbuffers.Builder, RELATIVE_VELOCITY: number): void;
    static addVInfinity(builder: flatbuffers.Builder, V_INFINITY: number): void;
    static addAbsoluteMagnitude(builder: flatbuffers.Builder, ABSOLUTE_MAGNITUDE: number): void;
    static addDiameter(builder: flatbuffers.Builder, DIAMETER: number): void;
    static addDiameterSigma(builder: flatbuffers.Builder, DIAMETER_SIGMA: number): void;
    static addObservationCount(builder: flatbuffers.Builder, OBSERVATION_COUNT: number): void;
    static addOrbitArc(builder: flatbuffers.Builder, ORBIT_ARC: number): void;
    static addNeoScore(builder: flatbuffers.Builder, NEO_SCORE: number): void;
    static addPhaScore(builder: flatbuffers.Builder, PHA_SCORE: number): void;
    static addImpactRating(builder: flatbuffers.Builder, IMPACT_RATING: number): void;
    static addSolutionEpoch(builder: flatbuffers.Builder, SOLUTION_EPOCHOffset: flatbuffers.Offset): void;
    static addProvenance(builder: flatbuffers.Builder, PROVENANCEOffset: flatbuffers.Offset): void;
    static endSCA(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishSCABuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedSCABuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): SCAT;
    unpackTo(_o: SCAT): void;
}
export declare class SCAT implements flatbuffers.IGeneratedObject {
    DESIGNATION: string | Uint8Array | null;
    NUMBER: number;
    FULL_NAME: string | Uint8Array | null;
    UNCONFIRMED: boolean;
    ORBIT_ID: string | Uint8Array | null;
    BODY: string | Uint8Array | null;
    BODY_NAIF_ID: number;
    TIME_SYSTEM: string | Uint8Array | null;
    TCA: string | Uint8Array | null;
    TCA_JD: number;
    TCA_UNCERTAINTY_3SIGMA: number;
    TCA_UNCERTAINTY_IS_BOUND: boolean;
    NOMINAL_DISTANCE: number;
    MIN_DISTANCE: number;
    MAX_DISTANCE: number;
    RELATIVE_VELOCITY: number;
    V_INFINITY: number;
    ABSOLUTE_MAGNITUDE: number;
    DIAMETER: number;
    DIAMETER_SIGMA: number;
    OBSERVATION_COUNT: number;
    ORBIT_ARC: number;
    NEO_SCORE: number;
    PHA_SCORE: number;
    IMPACT_RATING: number;
    SOLUTION_EPOCH: string | Uint8Array | null;
    PROVENANCE: PVNT | null;
    constructor(DESIGNATION?: string | Uint8Array | null, NUMBER?: number, FULL_NAME?: string | Uint8Array | null, UNCONFIRMED?: boolean, ORBIT_ID?: string | Uint8Array | null, BODY?: string | Uint8Array | null, BODY_NAIF_ID?: number, TIME_SYSTEM?: string | Uint8Array | null, TCA?: string | Uint8Array | null, TCA_JD?: number, TCA_UNCERTAINTY_3SIGMA?: number, TCA_UNCERTAINTY_IS_BOUND?: boolean, NOMINAL_DISTANCE?: number, MIN_DISTANCE?: number, MAX_DISTANCE?: number, RELATIVE_VELOCITY?: number, V_INFINITY?: number, ABSOLUTE_MAGNITUDE?: number, DIAMETER?: number, DIAMETER_SIGMA?: number, OBSERVATION_COUNT?: number, ORBIT_ARC?: number, NEO_SCORE?: number, PHA_SCORE?: number, IMPACT_RATING?: number, SOLUTION_EPOCH?: string | Uint8Array | null, PROVENANCE?: PVNT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SCA.d.ts.map