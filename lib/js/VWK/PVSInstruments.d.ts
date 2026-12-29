import * as flatbuffers from 'flatbuffers';
import { PVSVector, PVSVectorT } from './PVSVector.js';
import { pvsAltitudeDatum } from './pvsAltitudeDatum.js';
/**
 * What the pilot's instruments show, computed by the module.
 */
export declare class PVSInstruments implements flatbuffers.IUnpackableObject<PVSInstrumentsT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVSInstruments;
    static getRootAsPVSInstruments(bb: flatbuffers.ByteBuffer, obj?: PVSInstruments): PVSInstruments;
    static getSizePrefixedRootAsPVSInstruments(bb: flatbuffers.ByteBuffer, obj?: PVSInstruments): PVSInstruments;
    INDICATED_AIRSPEED_M_S(): number;
    TRUE_AIRSPEED_M_S(): number;
    MACH(): number;
    /**
     * Speed over the ground, level with it, m/s, never negative.
     */
    GROUND_SPEED_M_S(): number;
    /**
     * Speed along body +X relative to the ground, m/s; negative is backward.
     */
    FORWARD_SPEED_M_S(): number;
    /**
     * Positive climbs, m/s.
     */
    VERTICAL_SPEED_M_S(): number;
    /**
     * Height of the body origin above ALTITUDE_DATUM, m; for the Earth, above
     * sea level.
     */
    ALTITUDE_M(): number;
    ALTITUDE_DATUM(): pvsAltitudeDatum;
    /**
     * Height of the vehicle's lowest point above the ground patch, m.
     */
    HEIGHT_ABOVE_GROUND_M(): number;
    /**
     * Positive when the air comes from below the nose, rad.
     */
    ANGLE_OF_ATTACK_RAD(): number;
    /**
     * Positive when the air comes from the right of the nose, rad.
     */
    SIDESLIP_RAD(): number;
    /**
     * Along body -Z, in units of 9.80665 m/s**2, without gravity: 1 in level
     * flight on the Earth, 0 in free fall.
     */
    LOAD_FACTOR_G(): number;
    /**
     * Direction of the nose, clockwise from true north, 0 to 2 pi, rad.
     */
    HEADING_RAD(): number;
    /**
     * Nose above the horizon, -pi/2 to pi/2, rad.
     */
    PITCH_RAD(): number;
    /**
     * Right side down is positive, -pi to pi, rad.
     */
    ROLL_RAD(): number;
    /**
     * Direction of motion over the ground, clockwise from true north, 0 to 2 pi,
     * rad; NaN at rest.
     */
    TRACK_RAD(): number;
    /**
     * Vehicle with everything on board, kg.
     */
    MASS_KG(): number;
    /**
     * Fuel and oxidizer on board, kg; NaN for a vehicle without them.
     */
    FUEL_KG(): number;
    /**
     * Fuel or battery left, 0 to 1 of a full load.
     */
    FUEL_FRACTION(): number;
    /**
     * Speed change the fuel left can still give in vacuum, m/s; infinite for a
     * vehicle with PVD.FUEL_UNLIMITED.
     */
    DELTA_V_LEFT_M_S(): number;
    /**
     * Lowest and highest point of the present orbit above the center's
     * equatorial radius, m. The highest is infinite on an escape path.
     */
    PERIAPSIS_ALTITUDE_M(): number;
    APOAPSIS_ALTITUDE_M(): number;
    /**
     * Time until the vehicle is next there, s.
     */
    TIME_TO_PERIAPSIS_S(): number;
    TIME_TO_APOAPSIS_S(): number;
    /**
     * Speed relative to the center, along inertial axes, m/s, never negative.
     */
    INERTIAL_SPEED_M_S(): number;
    /**
     * From the vehicle to the center of mass of TARGET_NAIF_ID, m.
     */
    TARGET_DISTANCE_M(): number;
    /**
     * Speed relative to it, m/s, never negative.
     */
    TARGET_SPEED_M_S(): number;
    /**
     * Until TRANSFER_TO_TARGET is in orbit there, s.
     */
    TIME_TO_ARRIVAL_S(): number;
    /**
     * Freestream aerodynamic dynamic pressure, Pa.
     */
    DYNAMIC_PRESSURE_PA(): number;
    /**
     * Convective stagnation heat flux (Sutton-Graves), W/m^2.
     */
    STAGNATION_HEAT_FLUX_W_M2(): number;
    /**
     * Active flight stage index (0 = liftoff stage); -1 when unstaged.
     */
    ACTIVE_STAGE_INDEX(): number;
    /**
     * Current thrust-to-weight ratio relative to local gravity.
     */
    TWR_CURRENT(): number;
    /**
     * Unit navball direction vectors in body axes (computed in WASM, zero JS orbital math).
     */
    PROGRADE_BODY(obj?: PVSVector): PVSVector | null;
    RADIAL_OUT_BODY(obj?: PVSVector): PVSVector | null;
    NORMAL_BODY(obj?: PVSVector): PVSVector | null;
    TARGET_BODY(obj?: PVSVector): PVSVector | null;
    static startPVSInstruments(builder: flatbuffers.Builder): void;
    static addIndicatedAirspeedMS(builder: flatbuffers.Builder, INDICATED_AIRSPEED_M_S: number): void;
    static addTrueAirspeedMS(builder: flatbuffers.Builder, TRUE_AIRSPEED_M_S: number): void;
    static addMach(builder: flatbuffers.Builder, MACH: number): void;
    static addGroundSpeedMS(builder: flatbuffers.Builder, GROUND_SPEED_M_S: number): void;
    static addForwardSpeedMS(builder: flatbuffers.Builder, FORWARD_SPEED_M_S: number): void;
    static addVerticalSpeedMS(builder: flatbuffers.Builder, VERTICAL_SPEED_M_S: number): void;
    static addAltitudeM(builder: flatbuffers.Builder, ALTITUDE_M: number): void;
    static addAltitudeDatum(builder: flatbuffers.Builder, ALTITUDE_DATUM: pvsAltitudeDatum): void;
    static addHeightAboveGroundM(builder: flatbuffers.Builder, HEIGHT_ABOVE_GROUND_M: number): void;
    static addAngleOfAttackRad(builder: flatbuffers.Builder, ANGLE_OF_ATTACK_RAD: number): void;
    static addSideslipRad(builder: flatbuffers.Builder, SIDESLIP_RAD: number): void;
    static addLoadFactorG(builder: flatbuffers.Builder, LOAD_FACTOR_G: number): void;
    static addHeadingRad(builder: flatbuffers.Builder, HEADING_RAD: number): void;
    static addPitchRad(builder: flatbuffers.Builder, PITCH_RAD: number): void;
    static addRollRad(builder: flatbuffers.Builder, ROLL_RAD: number): void;
    static addTrackRad(builder: flatbuffers.Builder, TRACK_RAD: number): void;
    static addMassKg(builder: flatbuffers.Builder, MASS_KG: number): void;
    static addFuelKg(builder: flatbuffers.Builder, FUEL_KG: number): void;
    static addFuelFraction(builder: flatbuffers.Builder, FUEL_FRACTION: number): void;
    static addDeltaVLeftMS(builder: flatbuffers.Builder, DELTA_V_LEFT_M_S: number): void;
    static addPeriapsisAltitudeM(builder: flatbuffers.Builder, PERIAPSIS_ALTITUDE_M: number): void;
    static addApoapsisAltitudeM(builder: flatbuffers.Builder, APOAPSIS_ALTITUDE_M: number): void;
    static addTimeToPeriapsisS(builder: flatbuffers.Builder, TIME_TO_PERIAPSIS_S: number): void;
    static addTimeToApoapsisS(builder: flatbuffers.Builder, TIME_TO_APOAPSIS_S: number): void;
    static addInertialSpeedMS(builder: flatbuffers.Builder, INERTIAL_SPEED_M_S: number): void;
    static addTargetDistanceM(builder: flatbuffers.Builder, TARGET_DISTANCE_M: number): void;
    static addTargetSpeedMS(builder: flatbuffers.Builder, TARGET_SPEED_M_S: number): void;
    static addTimeToArrivalS(builder: flatbuffers.Builder, TIME_TO_ARRIVAL_S: number): void;
    static addDynamicPressurePa(builder: flatbuffers.Builder, DYNAMIC_PRESSURE_PA: number): void;
    static addStagnationHeatFluxWM2(builder: flatbuffers.Builder, STAGNATION_HEAT_FLUX_W_M2: number): void;
    static addActiveStageIndex(builder: flatbuffers.Builder, ACTIVE_STAGE_INDEX: number): void;
    static addTwrCurrent(builder: flatbuffers.Builder, TWR_CURRENT: number): void;
    static addProgradeBody(builder: flatbuffers.Builder, PROGRADE_BODYOffset: flatbuffers.Offset): void;
    static addRadialOutBody(builder: flatbuffers.Builder, RADIAL_OUT_BODYOffset: flatbuffers.Offset): void;
    static addNormalBody(builder: flatbuffers.Builder, NORMAL_BODYOffset: flatbuffers.Offset): void;
    static addTargetBody(builder: flatbuffers.Builder, TARGET_BODYOffset: flatbuffers.Offset): void;
    static endPVSInstruments(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): PVSInstrumentsT;
    unpackTo(_o: PVSInstrumentsT): void;
}
export declare class PVSInstrumentsT implements flatbuffers.IGeneratedObject {
    INDICATED_AIRSPEED_M_S: number;
    TRUE_AIRSPEED_M_S: number;
    MACH: number;
    GROUND_SPEED_M_S: number;
    FORWARD_SPEED_M_S: number;
    VERTICAL_SPEED_M_S: number;
    ALTITUDE_M: number;
    ALTITUDE_DATUM: pvsAltitudeDatum;
    HEIGHT_ABOVE_GROUND_M: number;
    ANGLE_OF_ATTACK_RAD: number;
    SIDESLIP_RAD: number;
    LOAD_FACTOR_G: number;
    HEADING_RAD: number;
    PITCH_RAD: number;
    ROLL_RAD: number;
    TRACK_RAD: number;
    MASS_KG: number;
    FUEL_KG: number;
    FUEL_FRACTION: number;
    DELTA_V_LEFT_M_S: number;
    PERIAPSIS_ALTITUDE_M: number;
    APOAPSIS_ALTITUDE_M: number;
    TIME_TO_PERIAPSIS_S: number;
    TIME_TO_APOAPSIS_S: number;
    INERTIAL_SPEED_M_S: number;
    TARGET_DISTANCE_M: number;
    TARGET_SPEED_M_S: number;
    TIME_TO_ARRIVAL_S: number;
    DYNAMIC_PRESSURE_PA: number;
    STAGNATION_HEAT_FLUX_W_M2: number;
    ACTIVE_STAGE_INDEX: number;
    TWR_CURRENT: number;
    PROGRADE_BODY: PVSVectorT | null;
    RADIAL_OUT_BODY: PVSVectorT | null;
    NORMAL_BODY: PVSVectorT | null;
    TARGET_BODY: PVSVectorT | null;
    constructor(INDICATED_AIRSPEED_M_S?: number, TRUE_AIRSPEED_M_S?: number, MACH?: number, GROUND_SPEED_M_S?: number, FORWARD_SPEED_M_S?: number, VERTICAL_SPEED_M_S?: number, ALTITUDE_M?: number, ALTITUDE_DATUM?: pvsAltitudeDatum, HEIGHT_ABOVE_GROUND_M?: number, ANGLE_OF_ATTACK_RAD?: number, SIDESLIP_RAD?: number, LOAD_FACTOR_G?: number, HEADING_RAD?: number, PITCH_RAD?: number, ROLL_RAD?: number, TRACK_RAD?: number, MASS_KG?: number, FUEL_KG?: number, FUEL_FRACTION?: number, DELTA_V_LEFT_M_S?: number, PERIAPSIS_ALTITUDE_M?: number, APOAPSIS_ALTITUDE_M?: number, TIME_TO_PERIAPSIS_S?: number, TIME_TO_APOAPSIS_S?: number, INERTIAL_SPEED_M_S?: number, TARGET_DISTANCE_M?: number, TARGET_SPEED_M_S?: number, TIME_TO_ARRIVAL_S?: number, DYNAMIC_PRESSURE_PA?: number, STAGNATION_HEAT_FLUX_W_M2?: number, ACTIVE_STAGE_INDEX?: number, TWR_CURRENT?: number, PROGRADE_BODY?: PVSVectorT | null, RADIAL_OUT_BODY?: PVSVectorT | null, NORMAL_BODY?: PVSVectorT | null, TARGET_BODY?: PVSVectorT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVSInstruments.d.ts.map