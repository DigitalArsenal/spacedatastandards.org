import * as flatbuffers from 'flatbuffers';
import { PVSQuaternion, PVSQuaternionT } from './PVSQuaternion.js';
import { PVSVector, PVSVectorT } from './PVSVector.js';
import { SHC, SHCT } from './SHC.js';
/**
 * A body that attracts the vehicle, at the start of the call it is sent on. From
 * there it moves on by VELOCITY_INERTIAL_M_S and turns on by SPIN_RATE_RAD_S,
 * through later calls too, until it is sent again. GM, spin, radii, atmosphere
 * and gravity field are sent once: left out later, those last stated for the same
 * NAIF_ID hold for the session.
 */
export declare class PVSBody implements flatbuffers.IUnpackableObject<PVSBodyT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVSBody;
    static getRootAsPVSBody(bb: flatbuffers.ByteBuffer, obj?: PVSBody): PVSBody;
    static getSizePrefixedRootAsPVSBody(bb: flatbuffers.ByteBuffer, obj?: PVSBody): PVSBody;
    NAIF_ID(): number;
    /**
     * Gravitational parameter, m**3/s**2.
     */
    GM_M3_S2(): number;
    /**
     * Relative to the center (PVSInput.CENTER_NAIF_ID), along inertial axes, m
     * and m/s. Absent for the center itself.
     */
    POSITION_INERTIAL_M(obj?: PVSVector): PVSVector | null;
    VELOCITY_INERTIAL_M_S(obj?: PVSVector): PVSVector | null;
    /**
     * The same at the end of the call, relative to where the center is then, for a
     * call that covers minutes. Both or neither. The body then follows the cubic
     * through the two states, and goes on from the second one.
     */
    END_POSITION_INERTIAL_M(obj?: PVSVector): PVSVector | null;
    END_VELOCITY_INERTIAL_M_S(obj?: PVSVector): PVSVector | null;
    /**
     * The body's own fixed axes. Required for the center.
     */
    FIXED_TO_INERTIAL(obj?: PVSQuaternion): PVSQuaternion | null;
    /**
     * Turn rate about its north pole, rad/s; positive is eastward.
     */
    SPIN_RATE_RAD_S(): number;
    /**
     * Reference ellipsoid, m; equal for a sphere.
     */
    EQUATORIAL_RADIUS_M(): number;
    POLAR_RADIUS_M(): number;
    /**
     * Height of the top of its atmosphere above the equatorial radius, m; 0 is no
     * atmosphere.
     */
    ATMOSPHERE_TOP_M(): number;
    /**
     * Gravity field in the body's fixed axes, as a $SHC with its own GM, which then
     * counts instead of GM_M3_S2. Absent: a point mass.
     */
    GRAVITY_FIELD(obj?: SHC): SHC | null;
    static startPVSBody(builder: flatbuffers.Builder): void;
    static addNaifId(builder: flatbuffers.Builder, NAIF_ID: number): void;
    static addGmM3S2(builder: flatbuffers.Builder, GM_M3_S2: number): void;
    static addPositionInertialM(builder: flatbuffers.Builder, POSITION_INERTIAL_MOffset: flatbuffers.Offset): void;
    static addVelocityInertialMS(builder: flatbuffers.Builder, VELOCITY_INERTIAL_M_SOffset: flatbuffers.Offset): void;
    static addEndPositionInertialM(builder: flatbuffers.Builder, END_POSITION_INERTIAL_MOffset: flatbuffers.Offset): void;
    static addEndVelocityInertialMS(builder: flatbuffers.Builder, END_VELOCITY_INERTIAL_M_SOffset: flatbuffers.Offset): void;
    static addFixedToInertial(builder: flatbuffers.Builder, FIXED_TO_INERTIALOffset: flatbuffers.Offset): void;
    static addSpinRateRadS(builder: flatbuffers.Builder, SPIN_RATE_RAD_S: number): void;
    static addEquatorialRadiusM(builder: flatbuffers.Builder, EQUATORIAL_RADIUS_M: number): void;
    static addPolarRadiusM(builder: flatbuffers.Builder, POLAR_RADIUS_M: number): void;
    static addAtmosphereTopM(builder: flatbuffers.Builder, ATMOSPHERE_TOP_M: number): void;
    static addGravityField(builder: flatbuffers.Builder, GRAVITY_FIELDOffset: flatbuffers.Offset): void;
    static endPVSBody(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): PVSBodyT;
    unpackTo(_o: PVSBodyT): void;
}
export declare class PVSBodyT implements flatbuffers.IGeneratedObject {
    NAIF_ID: number;
    GM_M3_S2: number;
    POSITION_INERTIAL_M: PVSVectorT | null;
    VELOCITY_INERTIAL_M_S: PVSVectorT | null;
    END_POSITION_INERTIAL_M: PVSVectorT | null;
    END_VELOCITY_INERTIAL_M_S: PVSVectorT | null;
    FIXED_TO_INERTIAL: PVSQuaternionT | null;
    SPIN_RATE_RAD_S: number;
    EQUATORIAL_RADIUS_M: number;
    POLAR_RADIUS_M: number;
    ATMOSPHERE_TOP_M: number;
    GRAVITY_FIELD: SHCT | null;
    constructor(NAIF_ID?: number, GM_M3_S2?: number, POSITION_INERTIAL_M?: PVSVectorT | null, VELOCITY_INERTIAL_M_S?: PVSVectorT | null, END_POSITION_INERTIAL_M?: PVSVectorT | null, END_VELOCITY_INERTIAL_M_S?: PVSVectorT | null, FIXED_TO_INERTIAL?: PVSQuaternionT | null, SPIN_RATE_RAD_S?: number, EQUATORIAL_RADIUS_M?: number, POLAR_RADIUS_M?: number, ATMOSPHERE_TOP_M?: number, GRAVITY_FIELD?: SHCT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVSBody.d.ts.map