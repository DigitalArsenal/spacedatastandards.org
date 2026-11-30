import * as flatbuffers from 'flatbuffers';
import { SPW, SPWT } from './SPW.js';
import { WXF, WXFT } from './WXF.js';
import { mplDispersion, mplDispersionT } from './mplDispersion.js';
import { mplOrbit, mplOrbitT } from './mplOrbit.js';
import { mplParachute, mplParachuteT } from './mplParachute.js';
import { mplTrajectory, mplTrajectoryT } from './mplTrajectory.js';
/**
 * Deorbit: the plan's object brought down at a ground point by its own
 * burn. The burn's epoch and the cross-track part of its impulse (in the
 * object's RIC axes at the burn) are solved with the in-track part held, by
 * a corrector that flies every candidate: the coast from INITIAL through the
 * burn down to HANDOVER_ALTITUDE_KM on the caller's propagator (the full
 * force model: drag and solar radiation pressure on the stated vehicle,
 * SPACE_WEATHER), then the atmospheric phase to END_ALTITUDE_KM. A request
 * with COAST stated is the flight of one burn (BURNS[0], the burn flown); the
 * atmospheric phase flies NRLMSISE-00 driven by SPACE_WEATHER above 86 km and
 * the US Standard Atmosphere 1976 below. Every vehicle number is stated
 * (none has a default) and VEHICLE_SOURCE says where they come from. Times
 * are seconds from the plan's start (PLAN_EPOCH_MS).
 */
export declare class mplDeorbitRequest implements flatbuffers.IUnpackableObject<mplDeorbitRequestT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): mplDeorbitRequest;
    static getRootAsmplDeorbitRequest(bb: flatbuffers.ByteBuffer, obj?: mplDeorbitRequest): mplDeorbitRequest;
    static getSizePrefixedRootAsmplDeorbitRequest(bb: flatbuffers.ByteBuffer, obj?: mplDeorbitRequest): mplDeorbitRequest;
    /**
     * The object's state at the plan's start, inertial in the plan's
     * REFERENCE_FRAME (km, km/s).
     */
    INITIAL(obj?: mplOrbit): mplOrbit | null;
    /**
     * A flight: the object's states from the burn on, on the caller's
     * propagator, AXES = EarthFixed; they descend through
     * HANDOVER_ALTITUDE_KM. Empty for a plan.
     */
    COAST(obj?: mplTrajectory): mplTrajectory | null;
    /**
     * The chosen point, geodetic (WGS 84), deg.
     */
    TARGET_LATITUDE_DEG(): number;
    TARGET_LONGITUDE_DEG(): number;
    /**
     * The vehicle's mass after the burn, kg.
     */
    MASS_KG(): number;
    /**
     * The aerodynamic and radiation-pressure reference area, m^2.
     */
    REFERENCE_AREA_M2(): number;
    /**
     * The drag coefficient on REFERENCE_AREA_M2, for the coast and the
     * atmospheric phase.
     */
    DRAG_COEFFICIENT(): number;
    /**
     * The trim lift-to-drag ratio: 0 = ballistic; above 0 a lifting body whose
     * bank is steered to the chosen point.
     */
    LIFT_TO_DRAG(): number;
    /**
     * The nose radius the stagnation-point heating is evaluated at, m.
     */
    NOSE_RADIUS_M(): number;
    /**
     * The radiation-pressure coefficient of the coast's cannonball, on
     * REFERENCE_AREA_M2.
     */
    REFLECTIVITY_COEFFICIENT(): number;
    /**
     * Where the vehicle numbers come from (a document, a record, the
     * operator); a planner refuses an empty one.
     */
    VEHICLE_SOURCE(): string | null;
    VEHICLE_SOURCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The altitude the atmospheric phase starts at, km (400,000 ft, the entry
     * interface of crewed returns).
     */
    HANDOVER_ALTITUDE_KM(): number;
    /**
     * The altitude the simulated phase ends at, km; 0 = the WGS 84 ellipsoid.
     */
    END_ALTITUDE_KM(): number;
    /**
     * The impulse's in-track part, km/s, signed (a retrograde burn is
     * negative); held while the burn's epoch and cross-track part are solved.
     */
    DEORBIT_IN_TRACK_KM_S(): number;
    /**
     * The impulse's magnitude limit, km/s; 0 = not limited.
     */
    MAX_DELTA_V_KM_S(): number;
    /**
     * The earliest and the latest burn considered, s.
     */
    EARLIEST_BURN_S(): number;
    LATEST_BURN_S(): number;
    /**
     * Daily space weather, observed then forecast, from the day before the
     * burn to the day of the end.
     */
    SPACE_WEATHER(index: number, obj?: SPW): SPW | null;
    spaceWeatherLength(): number;
    /**
     * The bank a lifting body's burn is planned at, deg (0 to 90); read only
     * when HAS_PLANNING_BANK. A planning flight flies the vertical part of the
     * lift at this bank (LIFT_TO_DRAG cos(bank), no side force), unsteered,
     * so the burn planned on it leaves the steered flight margin both ways,
     * as RETURN_FLIGHT.PLANNING_BANK_DEG does for a return. Without it a
     * lifting body's bank is steered to the chosen point.
     */
    PLANNING_BANK_DEG(): number;
    HAS_PLANNING_BANK(): boolean;
    /**
     * A flight's dispersion from the stated atmosphere: the density flown
     * through, as a multiple of the model's (NRLMSISE-00 driven by
     * SPACE_WEATHER above 86 km, the US Standard Atmosphere 1976 below).
     * The steering is not told it: it predicts on the model and learns the
     * ratio from the drag it senses. 1 flies the model; above 0.
     */
    FLOWN_DENSITY_SCALE(): number;
    /**
     * A flight's dispersion from the stated vehicle: its L/D as flown, as a
     * multiple of LIFT_TO_DRAG (the L/D the steering is told, which it
     * corrects from the lift it senses). 1 flies LIFT_TO_DRAG; above 0.
     */
    FLOWN_LIFT_TO_DRAG_SCALE(): number;
    /**
     * The descent under parachutes, stages in deploy order. With them the
     * steered entry ends where the first stage deploys (its DEPLOY_HEIGHT_M
     * above END_ALTITUDE_KM), the stages fly the vehicle down to
     * END_ALTITUDE_KM (then the landing ground's height above the WGS 84
     * ellipsoid: sea level is the geoid's height there), and the steering
     * aims the deploy point so the drift under the canopies in WINDS ends on
     * the chosen point. Empty: no parachutes.
     */
    PARACHUTES(index: number, obj?: mplParachute): mplParachute | null;
    parachutesLength(): number;
    /**
     * Where the parachute numbers come from; required with PARACHUTES.
     */
    PARACHUTE_SOURCE(): string | null;
    PARACHUTE_SOURCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Where END_ALTITUDE_KM comes from (the terrain model at the point, or
     * sea level as the geoid's height there); required with PARACHUTES.
     */
    END_ALTITUDE_SOURCE(): string | null;
    END_ALTITUDE_SOURCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The winds the planning and the steering know (a forecast), as $WXF
     * fields on regular latitude-longitude grids at one or more valid times:
     * the eastward and northward wind and the geopotential height on pressure
     * levels (WindU, WindV, GeopotentialHeight; LEVEL_KIND PressureLevel) and
     * the 10 m winds (WindU10m, WindV10m). The air moves with them below the
     * top level; above it, HWM14 when UPPER_WINDS_HWM14, else still air.
     * Empty: still air turning with the Earth.
     */
    WINDS(index: number, obj?: WXF): WXF | null;
    windsLength(): number;
    /**
     * The winds the flight flies through, when they differ from what the
     * planning and the steering know (the analysis against the forecast);
     * the same fields as WINDS. Empty: WINDS.
     */
    FLOWN_WINDS(index: number, obj?: WXF): WXF | null;
    flownWindsLength(): number;
    /**
     * Above the top level of WINDS (and FLOWN_WINDS), the air moves with the
     * Horizontal Wind Model 2014 (Drob et al. 2015) driven by the 3-hour ap
     * of SPACE_WEATHER.
     */
    UPPER_WINDS_HWM14(): boolean;
    /**
     * A footprint: the flight flown again with errors drawn from these
     * distributions (see mplDispersion). Read by a footprint only.
     */
    DISPERSION(obj?: mplDispersion): mplDispersion | null;
    static startmplDeorbitRequest(builder: flatbuffers.Builder): void;
    static addInitial(builder: flatbuffers.Builder, INITIALOffset: flatbuffers.Offset): void;
    static addCoast(builder: flatbuffers.Builder, COASTOffset: flatbuffers.Offset): void;
    static addTargetLatitudeDeg(builder: flatbuffers.Builder, TARGET_LATITUDE_DEG: number): void;
    static addTargetLongitudeDeg(builder: flatbuffers.Builder, TARGET_LONGITUDE_DEG: number): void;
    static addMassKg(builder: flatbuffers.Builder, MASS_KG: number): void;
    static addReferenceAreaM2(builder: flatbuffers.Builder, REFERENCE_AREA_M2: number): void;
    static addDragCoefficient(builder: flatbuffers.Builder, DRAG_COEFFICIENT: number): void;
    static addLiftToDrag(builder: flatbuffers.Builder, LIFT_TO_DRAG: number): void;
    static addNoseRadiusM(builder: flatbuffers.Builder, NOSE_RADIUS_M: number): void;
    static addReflectivityCoefficient(builder: flatbuffers.Builder, REFLECTIVITY_COEFFICIENT: number): void;
    static addVehicleSource(builder: flatbuffers.Builder, VEHICLE_SOURCEOffset: flatbuffers.Offset): void;
    static addHandoverAltitudeKm(builder: flatbuffers.Builder, HANDOVER_ALTITUDE_KM: number): void;
    static addEndAltitudeKm(builder: flatbuffers.Builder, END_ALTITUDE_KM: number): void;
    static addDeorbitInTrackKmS(builder: flatbuffers.Builder, DEORBIT_IN_TRACK_KM_S: number): void;
    static addMaxDeltaVKmS(builder: flatbuffers.Builder, MAX_DELTA_V_KM_S: number): void;
    static addEarliestBurnS(builder: flatbuffers.Builder, EARLIEST_BURN_S: number): void;
    static addLatestBurnS(builder: flatbuffers.Builder, LATEST_BURN_S: number): void;
    static addSpaceWeather(builder: flatbuffers.Builder, SPACE_WEATHEROffset: flatbuffers.Offset): void;
    static createSpaceWeatherVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSpaceWeatherVector(builder: flatbuffers.Builder, numElems: number): void;
    static addPlanningBankDeg(builder: flatbuffers.Builder, PLANNING_BANK_DEG: number): void;
    static addHasPlanningBank(builder: flatbuffers.Builder, HAS_PLANNING_BANK: boolean): void;
    static addFlownDensityScale(builder: flatbuffers.Builder, FLOWN_DENSITY_SCALE: number): void;
    static addFlownLiftToDragScale(builder: flatbuffers.Builder, FLOWN_LIFT_TO_DRAG_SCALE: number): void;
    static addParachutes(builder: flatbuffers.Builder, PARACHUTESOffset: flatbuffers.Offset): void;
    static createParachutesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startParachutesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addParachuteSource(builder: flatbuffers.Builder, PARACHUTE_SOURCEOffset: flatbuffers.Offset): void;
    static addEndAltitudeSource(builder: flatbuffers.Builder, END_ALTITUDE_SOURCEOffset: flatbuffers.Offset): void;
    static addWinds(builder: flatbuffers.Builder, WINDSOffset: flatbuffers.Offset): void;
    static createWindsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startWindsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addFlownWinds(builder: flatbuffers.Builder, FLOWN_WINDSOffset: flatbuffers.Offset): void;
    static createFlownWindsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startFlownWindsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addUpperWindsHwm14(builder: flatbuffers.Builder, UPPER_WINDS_HWM14: boolean): void;
    static addDispersion(builder: flatbuffers.Builder, DISPERSIONOffset: flatbuffers.Offset): void;
    static endmplDeorbitRequest(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): mplDeorbitRequestT;
    unpackTo(_o: mplDeorbitRequestT): void;
}
export declare class mplDeorbitRequestT implements flatbuffers.IGeneratedObject {
    INITIAL: mplOrbitT | null;
    COAST: mplTrajectoryT | null;
    TARGET_LATITUDE_DEG: number;
    TARGET_LONGITUDE_DEG: number;
    MASS_KG: number;
    REFERENCE_AREA_M2: number;
    DRAG_COEFFICIENT: number;
    LIFT_TO_DRAG: number;
    NOSE_RADIUS_M: number;
    REFLECTIVITY_COEFFICIENT: number;
    VEHICLE_SOURCE: string | Uint8Array | null;
    HANDOVER_ALTITUDE_KM: number;
    END_ALTITUDE_KM: number;
    DEORBIT_IN_TRACK_KM_S: number;
    MAX_DELTA_V_KM_S: number;
    EARLIEST_BURN_S: number;
    LATEST_BURN_S: number;
    SPACE_WEATHER: (SPWT)[];
    PLANNING_BANK_DEG: number;
    HAS_PLANNING_BANK: boolean;
    FLOWN_DENSITY_SCALE: number;
    FLOWN_LIFT_TO_DRAG_SCALE: number;
    PARACHUTES: (mplParachuteT)[];
    PARACHUTE_SOURCE: string | Uint8Array | null;
    END_ALTITUDE_SOURCE: string | Uint8Array | null;
    WINDS: (WXFT)[];
    FLOWN_WINDS: (WXFT)[];
    UPPER_WINDS_HWM14: boolean;
    DISPERSION: mplDispersionT | null;
    constructor(INITIAL?: mplOrbitT | null, COAST?: mplTrajectoryT | null, TARGET_LATITUDE_DEG?: number, TARGET_LONGITUDE_DEG?: number, MASS_KG?: number, REFERENCE_AREA_M2?: number, DRAG_COEFFICIENT?: number, LIFT_TO_DRAG?: number, NOSE_RADIUS_M?: number, REFLECTIVITY_COEFFICIENT?: number, VEHICLE_SOURCE?: string | Uint8Array | null, HANDOVER_ALTITUDE_KM?: number, END_ALTITUDE_KM?: number, DEORBIT_IN_TRACK_KM_S?: number, MAX_DELTA_V_KM_S?: number, EARLIEST_BURN_S?: number, LATEST_BURN_S?: number, SPACE_WEATHER?: (SPWT)[], PLANNING_BANK_DEG?: number, HAS_PLANNING_BANK?: boolean, FLOWN_DENSITY_SCALE?: number, FLOWN_LIFT_TO_DRAG_SCALE?: number, PARACHUTES?: (mplParachuteT)[], PARACHUTE_SOURCE?: string | Uint8Array | null, END_ALTITUDE_SOURCE?: string | Uint8Array | null, WINDS?: (WXFT)[], FLOWN_WINDS?: (WXFT)[], UPPER_WINDS_HWM14?: boolean, DISPERSION?: mplDispersionT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=mplDeorbitRequest.d.ts.map