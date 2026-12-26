import * as flatbuffers from 'flatbuffers';
import { PVN, PVNT } from './PVN.js';
import { fblEventOriginClass } from './fblEventOriginClass.js';
import { fblSourceNetwork } from './fblSourceNetwork.js';
/**
 * Atmospheric Fireball / Bolide Event
 */
export declare class FBL implements flatbuffers.IUnpackableObject<FBLT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): FBL;
    static getRootAsFBL(bb: flatbuffers.ByteBuffer, obj?: FBL): FBL;
    static getSizePrefixedRootAsFBL(bb: flatbuffers.ByteBuffer, obj?: FBL): FBL;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Stable source-scoped event identifier (e.g. "cneos:2026-10-04T03:14:45Z").
     */
    EVENT_ID(): string;
    EVENT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Reporting network classification.
     */
    NETWORK(): fblSourceNetwork;
    /**
     * Reporting network or catalog name, verbatim.
     */
    NETWORK_NAME(): string | null;
    NETWORK_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Peak brightness / impact epoch in RFC 3339 UTC.
     */
    PEAK_TIME_UTC(): string;
    PEAK_TIME_UTC(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Peak brightness / impact epoch in UTC Unix milliseconds.
     */
    PEAK_TIME_MS(): bigint;
    /**
     * Associated meteor shower IAU code or name (e.g. "GEM", "Geminids", "Sporadic").
     */
    SHOWER_NAME(): string | null;
    SHOWER_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * True when the event belongs to a recognized meteor shower (false for sporadics).
     */
    IS_SHOWER_MEMBER(): boolean;
    /**
     * WGS84 geodetic latitude of peak brightness, degrees north (+N, -S).
     */
    LATITUDE_DEG(): number;
    /**
     * WGS84 geodetic longitude of peak brightness, degrees east (+E, -W).
     */
    LONGITUDE_DEG(): number;
    /**
     * True when LATITUDE_DEG and LONGITUDE_DEG are populated.
     */
    HAS_LOCATION(): boolean;
    /**
     * Geodetic altitude of peak brightness, km.
     */
    ALTITUDE_KM(): number;
    /**
     * True when ALTITUDE_KM is populated.
     */
    HAS_ALTITUDE(): boolean;
    /**
     * Atmospheric entry / pre-impact speed magnitude, km/s.
     */
    SPEED_KM_S(): number;
    /**
     * True when SPEED_KM_S is populated.
     */
    HAS_SPEED(): boolean;
    /**
     * Pre-impact geocentric Earth-fixed velocity X component (ECEF), km/s.
     */
    VX_KM_S(): number;
    /**
     * Pre-impact geocentric Earth-fixed velocity Y component (ECEF), km/s.
     */
    VY_KM_S(): number;
    /**
     * Pre-impact geocentric Earth-fixed velocity Z component (ECEF), km/s.
     */
    VZ_KM_S(): number;
    /**
     * True when VX_KM_S, VY_KM_S, VZ_KM_S are populated.
     */
    HAS_VELOCITY_VECTOR(): boolean;
    /**
     * Total optical radiated energy, joules (CNEOS energy * 1e10 J).
     */
    RADIATED_ENERGY_J(): number;
    /**
     * True when RADIATED_ENERGY_J is populated.
     */
    HAS_RADIATED_ENERGY(): boolean;
    /**
     * Calculated total impact energy, kilotons of TNT (CNEOS impact-e).
     */
    IMPACT_ENERGY_KT(): number;
    /**
     * True when IMPACT_ENERGY_KT is populated.
     */
    HAS_IMPACT_ENERGY(): boolean;
    /**
     * Peak visual absolute magnitude (for optical all-sky networks).
     */
    PEAK_MAGNITUDE(): number;
    /**
     * True when PEAK_MAGNITUDE is populated.
     */
    HAS_PEAK_MAGNITUDE(): boolean;
    /**
     * Luminous flight duration, seconds.
     */
    DURATION_S(): number;
    /**
     * True when DURATION_S is populated.
     */
    HAS_DURATION(): boolean;
    /**
     * Geocentric radiant right ascension (J2000), degrees.
     */
    RADIANT_RA_DEG(): number;
    /**
     * Geocentric radiant declination (J2000), degrees.
     */
    RADIANT_DEC_DEG(): number;
    /**
     * True when RADIANT_RA_DEG and RADIANT_DEC_DEG are populated.
     */
    HAS_RADIANT(): boolean;
    /**
     * Heliocentric osculating semi-major axis, AU.
     */
    ORBIT_SEMI_MAJOR_AXIS_AU(): number;
    /**
     * Heliocentric osculating eccentricity, dimensionless.
     */
    ORBIT_ECCENTRICITY(): number;
    /**
     * Heliocentric osculating inclination (ecliptic J2000), degrees.
     */
    ORBIT_INCLINATION_DEG(): number;
    /**
     * Heliocentric longitude of ascending node (ecliptic J2000), degrees.
     */
    ORBIT_ASC_NODE_DEG(): number;
    /**
     * Heliocentric argument of perihelion (ecliptic J2000), degrees.
     */
    ORBIT_ARG_PERIHELION_DEG(): number;
    /**
     * Heliocentric perihelion distance q, AU.
     */
    ORBIT_PERIHELION_AU(): number;
    /**
     * True when heliocentric orbital elements are populated.
     */
    HAS_ORBIT(): boolean;
    /**
     * Number of observing camera stations (0 when unstated).
     */
    STATION_COUNT(): number;
    /**
     * CID of the original source bytes this record was parsed from.
     */
    SOURCE_CID(): string | null;
    SOURCE_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * SHA-256 of the original source bytes, lowercase hex.
     */
    SOURCE_DIGEST(): string | null;
    SOURCE_DIGEST(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * When the source bytes were retrieved, RFC 3339 UTC.
     */
    RETRIEVED_AT(): string | null;
    RETRIEVED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Per-record source, provider, software, license terms, and lineage.
     */
    PROVENANCE(obj?: PVN): PVN | null;
    /**
     * What the event was.
     */
    EVENT_ORIGIN(): fblEventOriginClass;
    /**
     * Uncertainty of PEAK_TIME_UTC, 1-sigma, seconds. NaN means not stated.
     */
    PEAK_TIME_UNCERTAINTY_S(): number;
    static startFBL(builder: flatbuffers.Builder): void;
    static addEventId(builder: flatbuffers.Builder, EVENT_IDOffset: flatbuffers.Offset): void;
    static addNetwork(builder: flatbuffers.Builder, NETWORK: fblSourceNetwork): void;
    static addNetworkName(builder: flatbuffers.Builder, NETWORK_NAMEOffset: flatbuffers.Offset): void;
    static addPeakTimeUtc(builder: flatbuffers.Builder, PEAK_TIME_UTCOffset: flatbuffers.Offset): void;
    static addPeakTimeMs(builder: flatbuffers.Builder, PEAK_TIME_MS: bigint): void;
    static addShowerName(builder: flatbuffers.Builder, SHOWER_NAMEOffset: flatbuffers.Offset): void;
    static addIsShowerMember(builder: flatbuffers.Builder, IS_SHOWER_MEMBER: boolean): void;
    static addLatitudeDeg(builder: flatbuffers.Builder, LATITUDE_DEG: number): void;
    static addLongitudeDeg(builder: flatbuffers.Builder, LONGITUDE_DEG: number): void;
    static addHasLocation(builder: flatbuffers.Builder, HAS_LOCATION: boolean): void;
    static addAltitudeKm(builder: flatbuffers.Builder, ALTITUDE_KM: number): void;
    static addHasAltitude(builder: flatbuffers.Builder, HAS_ALTITUDE: boolean): void;
    static addSpeedKmS(builder: flatbuffers.Builder, SPEED_KM_S: number): void;
    static addHasSpeed(builder: flatbuffers.Builder, HAS_SPEED: boolean): void;
    static addVxKmS(builder: flatbuffers.Builder, VX_KM_S: number): void;
    static addVyKmS(builder: flatbuffers.Builder, VY_KM_S: number): void;
    static addVzKmS(builder: flatbuffers.Builder, VZ_KM_S: number): void;
    static addHasVelocityVector(builder: flatbuffers.Builder, HAS_VELOCITY_VECTOR: boolean): void;
    static addRadiatedEnergyJ(builder: flatbuffers.Builder, RADIATED_ENERGY_J: number): void;
    static addHasRadiatedEnergy(builder: flatbuffers.Builder, HAS_RADIATED_ENERGY: boolean): void;
    static addImpactEnergyKt(builder: flatbuffers.Builder, IMPACT_ENERGY_KT: number): void;
    static addHasImpactEnergy(builder: flatbuffers.Builder, HAS_IMPACT_ENERGY: boolean): void;
    static addPeakMagnitude(builder: flatbuffers.Builder, PEAK_MAGNITUDE: number): void;
    static addHasPeakMagnitude(builder: flatbuffers.Builder, HAS_PEAK_MAGNITUDE: boolean): void;
    static addDurationS(builder: flatbuffers.Builder, DURATION_S: number): void;
    static addHasDuration(builder: flatbuffers.Builder, HAS_DURATION: boolean): void;
    static addRadiantRaDeg(builder: flatbuffers.Builder, RADIANT_RA_DEG: number): void;
    static addRadiantDecDeg(builder: flatbuffers.Builder, RADIANT_DEC_DEG: number): void;
    static addHasRadiant(builder: flatbuffers.Builder, HAS_RADIANT: boolean): void;
    static addOrbitSemiMajorAxisAu(builder: flatbuffers.Builder, ORBIT_SEMI_MAJOR_AXIS_AU: number): void;
    static addOrbitEccentricity(builder: flatbuffers.Builder, ORBIT_ECCENTRICITY: number): void;
    static addOrbitInclinationDeg(builder: flatbuffers.Builder, ORBIT_INCLINATION_DEG: number): void;
    static addOrbitAscNodeDeg(builder: flatbuffers.Builder, ORBIT_ASC_NODE_DEG: number): void;
    static addOrbitArgPerihelionDeg(builder: flatbuffers.Builder, ORBIT_ARG_PERIHELION_DEG: number): void;
    static addOrbitPerihelionAu(builder: flatbuffers.Builder, ORBIT_PERIHELION_AU: number): void;
    static addHasOrbit(builder: flatbuffers.Builder, HAS_ORBIT: boolean): void;
    static addStationCount(builder: flatbuffers.Builder, STATION_COUNT: number): void;
    static addSourceCid(builder: flatbuffers.Builder, SOURCE_CIDOffset: flatbuffers.Offset): void;
    static addSourceDigest(builder: flatbuffers.Builder, SOURCE_DIGESTOffset: flatbuffers.Offset): void;
    static addRetrievedAt(builder: flatbuffers.Builder, RETRIEVED_ATOffset: flatbuffers.Offset): void;
    static addProvenance(builder: flatbuffers.Builder, PROVENANCEOffset: flatbuffers.Offset): void;
    static addEventOrigin(builder: flatbuffers.Builder, EVENT_ORIGIN: fblEventOriginClass): void;
    static addPeakTimeUncertaintyS(builder: flatbuffers.Builder, PEAK_TIME_UNCERTAINTY_S: number): void;
    static endFBL(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishFBLBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedFBLBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): FBLT;
    unpackTo(_o: FBLT): void;
}
export declare class FBLT implements flatbuffers.IGeneratedObject {
    EVENT_ID: string | Uint8Array | null;
    NETWORK: fblSourceNetwork;
    NETWORK_NAME: string | Uint8Array | null;
    PEAK_TIME_UTC: string | Uint8Array | null;
    PEAK_TIME_MS: bigint;
    SHOWER_NAME: string | Uint8Array | null;
    IS_SHOWER_MEMBER: boolean;
    LATITUDE_DEG: number;
    LONGITUDE_DEG: number;
    HAS_LOCATION: boolean;
    ALTITUDE_KM: number;
    HAS_ALTITUDE: boolean;
    SPEED_KM_S: number;
    HAS_SPEED: boolean;
    VX_KM_S: number;
    VY_KM_S: number;
    VZ_KM_S: number;
    HAS_VELOCITY_VECTOR: boolean;
    RADIATED_ENERGY_J: number;
    HAS_RADIATED_ENERGY: boolean;
    IMPACT_ENERGY_KT: number;
    HAS_IMPACT_ENERGY: boolean;
    PEAK_MAGNITUDE: number;
    HAS_PEAK_MAGNITUDE: boolean;
    DURATION_S: number;
    HAS_DURATION: boolean;
    RADIANT_RA_DEG: number;
    RADIANT_DEC_DEG: number;
    HAS_RADIANT: boolean;
    ORBIT_SEMI_MAJOR_AXIS_AU: number;
    ORBIT_ECCENTRICITY: number;
    ORBIT_INCLINATION_DEG: number;
    ORBIT_ASC_NODE_DEG: number;
    ORBIT_ARG_PERIHELION_DEG: number;
    ORBIT_PERIHELION_AU: number;
    HAS_ORBIT: boolean;
    STATION_COUNT: number;
    SOURCE_CID: string | Uint8Array | null;
    SOURCE_DIGEST: string | Uint8Array | null;
    RETRIEVED_AT: string | Uint8Array | null;
    PROVENANCE: PVNT | null;
    EVENT_ORIGIN: fblEventOriginClass;
    PEAK_TIME_UNCERTAINTY_S: number;
    constructor(EVENT_ID?: string | Uint8Array | null, NETWORK?: fblSourceNetwork, NETWORK_NAME?: string | Uint8Array | null, PEAK_TIME_UTC?: string | Uint8Array | null, PEAK_TIME_MS?: bigint, SHOWER_NAME?: string | Uint8Array | null, IS_SHOWER_MEMBER?: boolean, LATITUDE_DEG?: number, LONGITUDE_DEG?: number, HAS_LOCATION?: boolean, ALTITUDE_KM?: number, HAS_ALTITUDE?: boolean, SPEED_KM_S?: number, HAS_SPEED?: boolean, VX_KM_S?: number, VY_KM_S?: number, VZ_KM_S?: number, HAS_VELOCITY_VECTOR?: boolean, RADIATED_ENERGY_J?: number, HAS_RADIATED_ENERGY?: boolean, IMPACT_ENERGY_KT?: number, HAS_IMPACT_ENERGY?: boolean, PEAK_MAGNITUDE?: number, HAS_PEAK_MAGNITUDE?: boolean, DURATION_S?: number, HAS_DURATION?: boolean, RADIANT_RA_DEG?: number, RADIANT_DEC_DEG?: number, HAS_RADIANT?: boolean, ORBIT_SEMI_MAJOR_AXIS_AU?: number, ORBIT_ECCENTRICITY?: number, ORBIT_INCLINATION_DEG?: number, ORBIT_ASC_NODE_DEG?: number, ORBIT_ARG_PERIHELION_DEG?: number, ORBIT_PERIHELION_AU?: number, HAS_ORBIT?: boolean, STATION_COUNT?: number, SOURCE_CID?: string | Uint8Array | null, SOURCE_DIGEST?: string | Uint8Array | null, RETRIEVED_AT?: string | Uint8Array | null, PROVENANCE?: PVNT | null, EVENT_ORIGIN?: fblEventOriginClass, PEAK_TIME_UNCERTAINTY_S?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=FBL.d.ts.map