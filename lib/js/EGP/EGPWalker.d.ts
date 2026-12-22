import * as flatbuffers from 'flatbuffers';
import { egpWalkerPattern } from './egpWalkerPattern.js';
/**
 * The Walker definition a constellation group's members are generated from.
 * Angles are in degrees, as an $OMM states them.
 */
export declare class EGPWalker implements flatbuffers.IUnpackableObject<EGPWalkerT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): EGPWalker;
    static getRootAsEGPWalker(bb: flatbuffers.ByteBuffer, obj?: EGPWalker): EGPWalker;
    static getSizePrefixedRootAsEGPWalker(bb: flatbuffers.ByteBuffer, obj?: EGPWalker): EGPWalker;
    PATTERN(): egpWalkerPattern;
    /**
     * T: number of satellites.
     */
    TOTAL_SATELLITES(): number;
    /**
     * P: number of planes.
     */
    PLANES(): number;
    /**
     * F: relative phasing, 0 to PLANES - 1.
     */
    PHASING(): number;
    INCLINATION(): number;
    /**
     * Circular height above the WGS 84 equatorial radius, km.
     */
    ALTITUDE_KM(): number;
    /**
     * CUSTOM only: the right ascension the ascending nodes are spread over.
     */
    RA_OF_ASC_NODE_SPREAD(): number;
    /**
     * Right ascension of the ascending node of the first plane.
     */
    FIRST_RA_OF_ASC_NODE(): number;
    /**
     * Mean anomaly of the first satellite of the first plane.
     */
    FIRST_MEAN_ANOMALY(): number;
    ECCENTRICITY(): number;
    ARG_OF_PERICENTER(): number;
    /**
     * Epoch of the generated elements, ISO 8601 UTC.
     */
    EPOCH(): string | null;
    EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Catalog number of the first satellite; the others follow it in order.
     */
    FIRST_NORAD_CAT_ID(): number;
    /**
     * Attraction center / central body name (e.g., "EARTH", "MOON", "MARS").
     * Empty defaults to Earth (WGS 84) for compatibility with existing records.
     */
    CENTER_NAME(): string | null;
    CENTER_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * NAIF integer code of the attraction center (e.g., 399 Earth, 301 Moon,
     * 499 Mars). 0 means unspecified (default Earth 399).
     */
    CENTER_NAIF_ID(): number;
    /**
     * Equatorial radius of the attraction center in km used when ALTITUDE_KM is
     * measured above a non-WGS-84 central body (e.g., 1737.4 km for Moon).
     * 0 means derive from CENTER_NAIF_ID (or WGS 84 when unset).
     */
    BODY_RADIUS_KM(): number;
    /**
     * Gravitational parameter GM of the attraction center in km^3/s^2.
     * 0 means derive from CENTER_NAIF_ID (or Earth GM when unset).
     */
    GM_KM3_S2(): number;
    static startEGPWalker(builder: flatbuffers.Builder): void;
    static addPattern(builder: flatbuffers.Builder, PATTERN: egpWalkerPattern): void;
    static addTotalSatellites(builder: flatbuffers.Builder, TOTAL_SATELLITES: number): void;
    static addPlanes(builder: flatbuffers.Builder, PLANES: number): void;
    static addPhasing(builder: flatbuffers.Builder, PHASING: number): void;
    static addInclination(builder: flatbuffers.Builder, INCLINATION: number): void;
    static addAltitudeKm(builder: flatbuffers.Builder, ALTITUDE_KM: number): void;
    static addRaOfAscNodeSpread(builder: flatbuffers.Builder, RA_OF_ASC_NODE_SPREAD: number): void;
    static addFirstRaOfAscNode(builder: flatbuffers.Builder, FIRST_RA_OF_ASC_NODE: number): void;
    static addFirstMeanAnomaly(builder: flatbuffers.Builder, FIRST_MEAN_ANOMALY: number): void;
    static addEccentricity(builder: flatbuffers.Builder, ECCENTRICITY: number): void;
    static addArgOfPericenter(builder: flatbuffers.Builder, ARG_OF_PERICENTER: number): void;
    static addEpoch(builder: flatbuffers.Builder, EPOCHOffset: flatbuffers.Offset): void;
    static addFirstNoradCatId(builder: flatbuffers.Builder, FIRST_NORAD_CAT_ID: number): void;
    static addCenterName(builder: flatbuffers.Builder, CENTER_NAMEOffset: flatbuffers.Offset): void;
    static addCenterNaifId(builder: flatbuffers.Builder, CENTER_NAIF_ID: number): void;
    static addBodyRadiusKm(builder: flatbuffers.Builder, BODY_RADIUS_KM: number): void;
    static addGmKm3S2(builder: flatbuffers.Builder, GM_KM3_S2: number): void;
    static endEGPWalker(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createEGPWalker(builder: flatbuffers.Builder, PATTERN: egpWalkerPattern, TOTAL_SATELLITES: number, PLANES: number, PHASING: number, INCLINATION: number, ALTITUDE_KM: number, RA_OF_ASC_NODE_SPREAD: number, FIRST_RA_OF_ASC_NODE: number, FIRST_MEAN_ANOMALY: number, ECCENTRICITY: number, ARG_OF_PERICENTER: number, EPOCHOffset: flatbuffers.Offset, FIRST_NORAD_CAT_ID: number, CENTER_NAMEOffset: flatbuffers.Offset, CENTER_NAIF_ID: number, BODY_RADIUS_KM: number, GM_KM3_S2: number): flatbuffers.Offset;
    unpack(): EGPWalkerT;
    unpackTo(_o: EGPWalkerT): void;
}
export declare class EGPWalkerT implements flatbuffers.IGeneratedObject {
    PATTERN: egpWalkerPattern;
    TOTAL_SATELLITES: number;
    PLANES: number;
    PHASING: number;
    INCLINATION: number;
    ALTITUDE_KM: number;
    RA_OF_ASC_NODE_SPREAD: number;
    FIRST_RA_OF_ASC_NODE: number;
    FIRST_MEAN_ANOMALY: number;
    ECCENTRICITY: number;
    ARG_OF_PERICENTER: number;
    EPOCH: string | Uint8Array | null;
    FIRST_NORAD_CAT_ID: number;
    CENTER_NAME: string | Uint8Array | null;
    CENTER_NAIF_ID: number;
    BODY_RADIUS_KM: number;
    GM_KM3_S2: number;
    constructor(PATTERN?: egpWalkerPattern, TOTAL_SATELLITES?: number, PLANES?: number, PHASING?: number, INCLINATION?: number, ALTITUDE_KM?: number, RA_OF_ASC_NODE_SPREAD?: number, FIRST_RA_OF_ASC_NODE?: number, FIRST_MEAN_ANOMALY?: number, ECCENTRICITY?: number, ARG_OF_PERICENTER?: number, EPOCH?: string | Uint8Array | null, FIRST_NORAD_CAT_ID?: number, CENTER_NAME?: string | Uint8Array | null, CENTER_NAIF_ID?: number, BODY_RADIUS_KM?: number, GM_KM3_S2?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=EGPWalker.d.ts.map