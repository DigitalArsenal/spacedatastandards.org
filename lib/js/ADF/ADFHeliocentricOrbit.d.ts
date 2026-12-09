import * as flatbuffers from 'flatbuffers';
/**
 * Heliocentric osculating Keplerian elements for a Solar System finding viewer.
 */
export declare class ADFHeliocentricOrbit implements flatbuffers.IUnpackableObject<ADFHeliocentricOrbitT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ADFHeliocentricOrbit;
    static getRootAsADFHeliocentricOrbit(bb: flatbuffers.ByteBuffer, obj?: ADFHeliocentricOrbit): ADFHeliocentricOrbit;
    static getSizePrefixedRootAsADFHeliocentricOrbit(bb: flatbuffers.ByteBuffer, obj?: ADFHeliocentricOrbit): ADFHeliocentricOrbit;
    /**
     * Semi-major axis, astronomical units.
     */
    SEMI_MAJOR_AXIS_AU(): number;
    /**
     * Orbital eccentricity (dimensionless).
     */
    ECCENTRICITY(): number;
    /**
     * Orbital inclination to the ecliptic, degrees.
     */
    INCLINATION_DEG(): number;
    /**
     * Longitude of the ascending node, degrees.
     */
    ASCENDING_NODE_DEG(): number;
    /**
     * Argument of perihelion, degrees.
     */
    ARG_OF_PERIHELION_DEG(): number;
    /**
     * Mean anomaly at EPOCH_JD, degrees.
     */
    MEAN_ANOMALY_DEG(): number;
    /**
     * Mean daily motion, degrees per day; meaningful when HAS_MEAN_MOTION.
     */
    MEAN_MOTION_DEG_DAY(): number;
    /**
     * True when MEAN_MOTION_DEG_DAY is populated.
     */
    HAS_MEAN_MOTION(): boolean;
    /**
     * Osculating element epoch, Julian Date (TT/TDB).
     */
    EPOCH_JD(): number;
    /**
     * Observation epoch Julian Dates associated with the orbit solution.
     */
    OBSERVATION_JDS(index: number): number | null;
    observationJdsLength(): number;
    observationJdsArray(): Float64Array | null;
    static startADFHeliocentricOrbit(builder: flatbuffers.Builder): void;
    static addSemiMajorAxisAu(builder: flatbuffers.Builder, SEMI_MAJOR_AXIS_AU: number): void;
    static addEccentricity(builder: flatbuffers.Builder, ECCENTRICITY: number): void;
    static addInclinationDeg(builder: flatbuffers.Builder, INCLINATION_DEG: number): void;
    static addAscendingNodeDeg(builder: flatbuffers.Builder, ASCENDING_NODE_DEG: number): void;
    static addArgOfPerihelionDeg(builder: flatbuffers.Builder, ARG_OF_PERIHELION_DEG: number): void;
    static addMeanAnomalyDeg(builder: flatbuffers.Builder, MEAN_ANOMALY_DEG: number): void;
    static addMeanMotionDegDay(builder: flatbuffers.Builder, MEAN_MOTION_DEG_DAY: number): void;
    static addHasMeanMotion(builder: flatbuffers.Builder, HAS_MEAN_MOTION: boolean): void;
    static addEpochJd(builder: flatbuffers.Builder, EPOCH_JD: number): void;
    static addObservationJds(builder: flatbuffers.Builder, OBSERVATION_JDSOffset: flatbuffers.Offset): void;
    static createObservationJdsVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createObservationJdsVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startObservationJdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endADFHeliocentricOrbit(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createADFHeliocentricOrbit(builder: flatbuffers.Builder, SEMI_MAJOR_AXIS_AU: number, ECCENTRICITY: number, INCLINATION_DEG: number, ASCENDING_NODE_DEG: number, ARG_OF_PERIHELION_DEG: number, MEAN_ANOMALY_DEG: number, MEAN_MOTION_DEG_DAY: number, HAS_MEAN_MOTION: boolean, EPOCH_JD: number, OBSERVATION_JDSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ADFHeliocentricOrbitT;
    unpackTo(_o: ADFHeliocentricOrbitT): void;
}
export declare class ADFHeliocentricOrbitT implements flatbuffers.IGeneratedObject {
    SEMI_MAJOR_AXIS_AU: number;
    ECCENTRICITY: number;
    INCLINATION_DEG: number;
    ASCENDING_NODE_DEG: number;
    ARG_OF_PERIHELION_DEG: number;
    MEAN_ANOMALY_DEG: number;
    MEAN_MOTION_DEG_DAY: number;
    HAS_MEAN_MOTION: boolean;
    EPOCH_JD: number;
    OBSERVATION_JDS: (number)[];
    constructor(SEMI_MAJOR_AXIS_AU?: number, ECCENTRICITY?: number, INCLINATION_DEG?: number, ASCENDING_NODE_DEG?: number, ARG_OF_PERIHELION_DEG?: number, MEAN_ANOMALY_DEG?: number, MEAN_MOTION_DEG_DAY?: number, HAS_MEAN_MOTION?: boolean, EPOCH_JD?: number, OBSERVATION_JDS?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ADFHeliocentricOrbit.d.ts.map