import * as flatbuffers from 'flatbuffers';
/**
 * Typed orbital plane, phasing, and attraction center of one relay satellite
 * node participating in a multi-body relay constellation design.
 */
export declare class ACHRelayNodePhase implements flatbuffers.IUnpackableObject<ACHRelayNodePhaseT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ACHRelayNodePhase;
    static getRootAsACHRelayNodePhase(bb: flatbuffers.ByteBuffer, obj?: ACHRelayNodePhase): ACHRelayNodePhase;
    static getSizePrefixedRootAsACHRelayNodePhase(bb: flatbuffers.ByteBuffer, obj?: ACHRelayNodePhase): ACHRelayNodePhase;
    /**
     * Stable satellite/node identifier (matching `$OEM`/`$OMM`/`$EGP` member ID).
     */
    NODE_ID(): string | null;
    NODE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Owning constellation group ID (`$EGP.GROUP_ID`), when part of a constellation.
     */
    GROUP_ID(): string | null;
    GROUP_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * NAIF integer code of the satellite's attraction center (e.g., 301 Moon, 399 Earth).
     */
    CENTER_NAIF_ID(): number;
    /**
     * Zero-based orbital plane index within the constellation shell.
     */
    PLANE_INDEX(): number;
    /**
     * Zero-based satellite slot index within its plane.
     */
    SLOT_INDEX(): number;
    /**
     * Right ascension of the ascending node at EPOCH_UTC, degrees.
     */
    RAAN_DEG(): number;
    /**
     * Orbital phase (argument of latitude or mean anomaly) at EPOCH_UTC, degrees.
     */
    PHASE_DEG(): number;
    /**
     * Orbit inclination about CENTER_NAIF_ID, degrees.
     */
    INCLINATION_DEG(): number;
    /**
     * Orbit semi-major axis, km.
     */
    SEMI_MAJOR_AXIS_KM(): number;
    /**
     * Orbit eccentricity (dimensionless).
     */
    ECCENTRICITY(): number;
    /**
     * Argument of pericenter, degrees.
     */
    ARG_OF_PERICENTER_DEG(): number;
    /**
     * True when GEO_LONGITUDE_DEG carries an explicit geosynchronous slot longitude.
     */
    HAS_GEO_LONGITUDE(): boolean;
    /**
     * Sub-satellite east longitude in degrees for GEO relays; meaningful only when HAS_GEO_LONGITUDE is true.
     */
    GEO_LONGITUDE_DEG(): number;
    static startACHRelayNodePhase(builder: flatbuffers.Builder): void;
    static addNodeId(builder: flatbuffers.Builder, NODE_IDOffset: flatbuffers.Offset): void;
    static addGroupId(builder: flatbuffers.Builder, GROUP_IDOffset: flatbuffers.Offset): void;
    static addCenterNaifId(builder: flatbuffers.Builder, CENTER_NAIF_ID: number): void;
    static addPlaneIndex(builder: flatbuffers.Builder, PLANE_INDEX: number): void;
    static addSlotIndex(builder: flatbuffers.Builder, SLOT_INDEX: number): void;
    static addRaanDeg(builder: flatbuffers.Builder, RAAN_DEG: number): void;
    static addPhaseDeg(builder: flatbuffers.Builder, PHASE_DEG: number): void;
    static addInclinationDeg(builder: flatbuffers.Builder, INCLINATION_DEG: number): void;
    static addSemiMajorAxisKm(builder: flatbuffers.Builder, SEMI_MAJOR_AXIS_KM: number): void;
    static addEccentricity(builder: flatbuffers.Builder, ECCENTRICITY: number): void;
    static addArgOfPericenterDeg(builder: flatbuffers.Builder, ARG_OF_PERICENTER_DEG: number): void;
    static addHasGeoLongitude(builder: flatbuffers.Builder, HAS_GEO_LONGITUDE: boolean): void;
    static addGeoLongitudeDeg(builder: flatbuffers.Builder, GEO_LONGITUDE_DEG: number): void;
    static endACHRelayNodePhase(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createACHRelayNodePhase(builder: flatbuffers.Builder, NODE_IDOffset: flatbuffers.Offset, GROUP_IDOffset: flatbuffers.Offset, CENTER_NAIF_ID: number, PLANE_INDEX: number, SLOT_INDEX: number, RAAN_DEG: number, PHASE_DEG: number, INCLINATION_DEG: number, SEMI_MAJOR_AXIS_KM: number, ECCENTRICITY: number, ARG_OF_PERICENTER_DEG: number, HAS_GEO_LONGITUDE: boolean, GEO_LONGITUDE_DEG: number): flatbuffers.Offset;
    unpack(): ACHRelayNodePhaseT;
    unpackTo(_o: ACHRelayNodePhaseT): void;
}
export declare class ACHRelayNodePhaseT implements flatbuffers.IGeneratedObject {
    NODE_ID: string | Uint8Array | null;
    GROUP_ID: string | Uint8Array | null;
    CENTER_NAIF_ID: number;
    PLANE_INDEX: number;
    SLOT_INDEX: number;
    RAAN_DEG: number;
    PHASE_DEG: number;
    INCLINATION_DEG: number;
    SEMI_MAJOR_AXIS_KM: number;
    ECCENTRICITY: number;
    ARG_OF_PERICENTER_DEG: number;
    HAS_GEO_LONGITUDE: boolean;
    GEO_LONGITUDE_DEG: number;
    constructor(NODE_ID?: string | Uint8Array | null, GROUP_ID?: string | Uint8Array | null, CENTER_NAIF_ID?: number, PLANE_INDEX?: number, SLOT_INDEX?: number, RAAN_DEG?: number, PHASE_DEG?: number, INCLINATION_DEG?: number, SEMI_MAJOR_AXIS_KM?: number, ECCENTRICITY?: number, ARG_OF_PERICENTER_DEG?: number, HAS_GEO_LONGITUDE?: boolean, GEO_LONGITUDE_DEG?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ACHRelayNodePhase.d.ts.map