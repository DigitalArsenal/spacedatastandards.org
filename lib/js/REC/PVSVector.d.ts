import * as flatbuffers from 'flatbuffers';
/**
 * Piloted Vehicle Step (PVS)
 * Description
 * One call to a module that simulates a vehicle somebody steers: an aircraft,
 * a rover, an armored vehicle or a spacecraft. The caller sends an INPUT 60 to 120 times a second
 * (the controls, the surroundings and a time step) and gets an OUTPUT back
 * (the state, the instruments, the wheels and the moving parts). The same
 * record serves every kind; a vehicle leaves out what it does not have.
 * $PVD describes the vehicles a module offers.
 *
 * Exactly one of INPUT and OUTPUT is set.
 *
 * Units are SI and in the field name: m, m/s, m/s**2, rad, rad/s, N, kg, s.
 * Every angle is in radians. Fractions and pilot inputs have no unit.
 *
 * Not stated is not zero. A number that may be unknown defaults to NaN, and an
 * absent struct or table was not stated; 0 is a statement. An empty list or
 * string means the same as an absent one.
 *
 * Axes. All are right-handed.
 * - Body axes: +X forward, +Y to the right, +Z down, fixed to the vehicle.
 *   Their origin is a point fixed to the structure that the module chooses,
 *   and never moves as fuel burns. PVD.MODEL_ORIGIN_M places the 3D model on it.
 * - Fixed axes: they turn with the center. Origin at its center of mass, +Z
 *   along its north pole, +X through its prime meridian. For the Earth they are
 *   the WGS 84 axes; for another body, its IAU axes, as the caller states them
 *   in PVSBody.FIXED_TO_INERTIAL.
 * - Inertial axes: ICRF directions, origin at the center's center of mass.
 * The center is the body whose NAIF ID is given beside the state.
 *
 * Quaternions. A_TO_B takes a vector's components in A to its components in B:
 * v_B = q v_A q*, with W the scalar part.
 *
 * Time. SIM_TIME_S counts SI seconds from the start of the session, at the pace
 * of the simulation, not of the clock on the wall. The epoch is TAI seconds
 * after 2000-01-01T12:00:00 TAI (Julian date 2451545.0 TAI).
 *
 * Kept between calls. A module holds one state for each SESSION_ID. A table or
 * struct in PVSInput that is absent leaves the last one sent in force, so the
 * ground, the air and even the controls are sent only when they change. A
 * module that is sent something it cannot honor refuses the call by name in
 * its invoke response and leaves the state as it was.
 *
 * $GNC is the boundary of autonomous flight software and $ACU its actuators;
 * neither carries a pilot's controls, wheels, instruments or ground. $OEM,
 * $AEM and $ACM hold histories; a flight worth keeping is written to them.
 * Three components along the axes the field names.
 */
export declare class PVSVector implements flatbuffers.IUnpackableObject<PVSVectorT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVSVector;
    X(): number;
    Y(): number;
    Z(): number;
    static sizeOf(): number;
    static createPVSVector(builder: flatbuffers.Builder, X: number, Y: number, Z: number): flatbuffers.Offset;
    unpack(): PVSVectorT;
    unpackTo(_o: PVSVectorT): void;
}
export declare class PVSVectorT implements flatbuffers.IGeneratedObject {
    X: number;
    Y: number;
    Z: number;
    constructor(X?: number, Y?: number, Z?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVSVector.d.ts.map