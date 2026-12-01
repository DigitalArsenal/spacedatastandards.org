import * as flatbuffers from 'flatbuffers';
/**
 * The central body. The coverage angle is measured on a sphere of RADIUS_M;
 * the look angle on the ellipsoid of RADIUS_M and POLAR_RADIUS_M.
 */
export declare class CDSBody implements flatbuffers.IUnpackableObject<CDSBodyT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CDSBody;
    static getRootAsCDSBody(bb: flatbuffers.ByteBuffer, obj?: CDSBody): CDSBody;
    static getSizePrefixedRootAsCDSBody(bb: flatbuffers.ByteBuffer, obj?: CDSBody): CDSBody;
    /**
     * Name, for example "Earth".
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Radius of the sphere the coverage is measured on, meters; for an
     * ellipsoid, its equatorial semi-axis (the $SCV ellipsoid SEMI_MAJOR_M).
     * Required, greater than zero.
     */
    RADIUS_M(): number;
    /**
     * Gravitational parameter, m^3 s^-2. Zero: no orbit period and no times in
     * seconds are reported.
     */
    GM_M3_S2(): number;
    /**
     * Rotation rate about the inertial +Z axis, rad/s. Used only to give the
     * worst point's body-fixed longitude, with the prime meridian at right
     * ascension zero at the pattern epoch. Coverage of the whole body or of a
     * latitude band does not depend on it.
     */
    SPIN_RATE_RAD_S(): number;
    /**
     * Polar semi-axis, meters. ELLIPTICAL patterns measure elevation above the
     * geodetic horizon of the ellipsoid of RADIUS_M and POLAR_RADIUS_M (the plane
     * normal to it at the point). Zero: a sphere of RADIUS_M.
     */
    POLAR_RADIUS_M(): number;
    /**
     * Unnormalized second zonal harmonic, for PROPAGATION J2_SECULAR (WGS 84:
     * 0.00108262998905).
     */
    J2(): number;
    static startCDSBody(builder: flatbuffers.Builder): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addRadiusM(builder: flatbuffers.Builder, RADIUS_M: number): void;
    static addGmM3S2(builder: flatbuffers.Builder, GM_M3_S2: number): void;
    static addSpinRateRadS(builder: flatbuffers.Builder, SPIN_RATE_RAD_S: number): void;
    static addPolarRadiusM(builder: flatbuffers.Builder, POLAR_RADIUS_M: number): void;
    static addJ2(builder: flatbuffers.Builder, J2: number): void;
    static endCDSBody(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createCDSBody(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset, RADIUS_M: number, GM_M3_S2: number, SPIN_RATE_RAD_S: number, POLAR_RADIUS_M: number, J2: number): flatbuffers.Offset;
    unpack(): CDSBodyT;
    unpackTo(_o: CDSBodyT): void;
}
export declare class CDSBodyT implements flatbuffers.IGeneratedObject {
    NAME: string | Uint8Array | null;
    RADIUS_M: number;
    GM_M3_S2: number;
    SPIN_RATE_RAD_S: number;
    POLAR_RADIUS_M: number;
    J2: number;
    constructor(NAME?: string | Uint8Array | null, RADIUS_M?: number, GM_M3_S2?: number, SPIN_RATE_RAD_S?: number, POLAR_RADIUS_M?: number, J2?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CDSBody.d.ts.map