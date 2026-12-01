import * as flatbuffers from 'flatbuffers';
import { OMM, OMMT } from './OMM.js';
import { cdsPatternKind } from './cdsPatternKind.js';
/**
 * One pattern. At the pattern epoch satellite 0 is at its ascending node.
 */
export declare class CDSPattern implements flatbuffers.IUnpackableObject<CDSPatternT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CDSPattern;
    static getRootAsCDSPattern(bb: flatbuffers.ByteBuffer, obj?: CDSPattern): CDSPattern;
    static getSizePrefixedRootAsCDSPattern(bb: flatbuffers.ByteBuffer, obj?: CDSPattern): CDSPattern;
    KIND(): cdsPatternKind;
    /**
     * Number of satellites T. EXPLICIT: the length of RAAN_DEG.
     */
    SATELLITES(): number;
    /**
     * Walker: number of planes P, a divisor of SATELLITES.
     */
    PLANES(): number;
    /**
     * Walker: phasing F, from 0 to PLANES - 1.
     */
    PHASING(): number;
    /**
     * Inclination, degrees, the same for every satellite.
     */
    INCLINATION_DEG(): number;
    /**
     * EXPLICIT: right ascension of each satellite's ascending node, degrees.
     */
    RAAN_DEG(index: number): number | null;
    raanDegLength(): number;
    raanDegArray(): Float64Array | null;
    /**
     * EXPLICIT: each satellite's argument of latitude at the pattern epoch,
     * degrees, in the same order as RAAN_DEG.
     */
    ARGUMENT_OF_LATITUDE_DEG(index: number): number | null;
    argumentOfLatitudeDegLength(): number;
    argumentOfLatitudeDegArray(): Float64Array | null;
    /**
     * ELLIPTICAL: one $OMM per satellite, read as Kepler elements: EPOCH (ISO
     * 8601 UTC), SEMI_MAJOR_AXIS (km; zero: from MEAN_MOTION, rev/day, and
     * BODY.GM), ECCENTRICITY, INCLINATION, RA_OF_ASC_NODE, ARG_OF_PERICENTER and
     * MEAN_ANOMALY (degrees). Other fields are not read. Time zero is the
     * earliest EPOCH.
     */
    ORBITS(index: number, obj?: OMM): OMM | null;
    orbitsLength(): number;
    static startCDSPattern(builder: flatbuffers.Builder): void;
    static addKind(builder: flatbuffers.Builder, KIND: cdsPatternKind): void;
    static addSatellites(builder: flatbuffers.Builder, SATELLITES: number): void;
    static addPlanes(builder: flatbuffers.Builder, PLANES: number): void;
    static addPhasing(builder: flatbuffers.Builder, PHASING: number): void;
    static addInclinationDeg(builder: flatbuffers.Builder, INCLINATION_DEG: number): void;
    static addRaanDeg(builder: flatbuffers.Builder, RAAN_DEGOffset: flatbuffers.Offset): void;
    static createRaanDegVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createRaanDegVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startRaanDegVector(builder: flatbuffers.Builder, numElems: number): void;
    static addArgumentOfLatitudeDeg(builder: flatbuffers.Builder, ARGUMENT_OF_LATITUDE_DEGOffset: flatbuffers.Offset): void;
    static createArgumentOfLatitudeDegVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createArgumentOfLatitudeDegVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startArgumentOfLatitudeDegVector(builder: flatbuffers.Builder, numElems: number): void;
    static addOrbits(builder: flatbuffers.Builder, ORBITSOffset: flatbuffers.Offset): void;
    static createOrbitsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startOrbitsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endCDSPattern(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createCDSPattern(builder: flatbuffers.Builder, KIND: cdsPatternKind, SATELLITES: number, PLANES: number, PHASING: number, INCLINATION_DEG: number, RAAN_DEGOffset: flatbuffers.Offset, ARGUMENT_OF_LATITUDE_DEGOffset: flatbuffers.Offset, ORBITSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): CDSPatternT;
    unpackTo(_o: CDSPatternT): void;
}
export declare class CDSPatternT implements flatbuffers.IGeneratedObject {
    KIND: cdsPatternKind;
    SATELLITES: number;
    PLANES: number;
    PHASING: number;
    INCLINATION_DEG: number;
    RAAN_DEG: (number)[];
    ARGUMENT_OF_LATITUDE_DEG: (number)[];
    ORBITS: (OMMT)[];
    constructor(KIND?: cdsPatternKind, SATELLITES?: number, PLANES?: number, PHASING?: number, INCLINATION_DEG?: number, RAAN_DEG?: (number)[], ARGUMENT_OF_LATITUDE_DEG?: (number)[], ORBITS?: (OMMT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CDSPattern.d.ts.map