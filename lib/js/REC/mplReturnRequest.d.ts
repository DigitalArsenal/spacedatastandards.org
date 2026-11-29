import * as flatbuffers from 'flatbuffers';
import { mplTrajectory, mplTrajectoryT } from './mplTrajectory.js';
/**
 * Return: a body released from the plan's object (a return capsule) and
 * brought down at a ground point. The release is solved as a deorbit is
 * planned: the release time and the impulse in the object's RIC axes at the
 * release, with the impulse's in-track part held and the release time and
 * cross-track part solved; the earliest release in the window within
 * MAX_DELTA_V_KM_S is the plan. A flight of a release (COAST stated) starts
 * its atmospheric phase where the coast first descends through
 * HANDOVER_ALTITUDE_KM and ends at END_ALTITUDE_KM. Times are seconds from
 * the plan's start (PLAN_EPOCH_MS).
 */
export declare class mplReturnRequest implements flatbuffers.IUnpackableObject<mplReturnRequestT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): mplReturnRequest;
    static getRootAsmplReturnRequest(bb: flatbuffers.ByteBuffer, obj?: mplReturnRequest): mplReturnRequest;
    static getSizePrefixedRootAsmplReturnRequest(bb: flatbuffers.ByteBuffer, obj?: mplReturnRequest): mplReturnRequest;
    /**
     * The object's states over the search window (the earliest to the latest
     * release), AXES = EarthFixed.
     */
    HOST(obj?: mplTrajectory): mplTrajectory | null;
    /**
     * A flight: the released body's states from the release on, on the
     * caller's propagator, AXES = EarthFixed. Empty for a plan.
     */
    COAST(obj?: mplTrajectory): mplTrajectory | null;
    /**
     * The chosen point, geodetic (WGS 84), deg.
     */
    TARGET_LATITUDE_DEG(): number;
    TARGET_LONGITUDE_DEG(): number;
    /**
     * The body's mass, kg.
     */
    MASS_KG(): number;
    /**
     * The body's aerodynamic reference area, m^2.
     */
    REFERENCE_AREA_M2(): number;
    /**
     * The body's hypersonic drag coefficient on REFERENCE_AREA_M2.
     */
    DRAG_COEFFICIENT(): number;
    /**
     * The body's hypersonic trim lift-to-drag ratio: 0 = ballistic; above 0 a
     * lifting body whose bank is steered to the chosen point.
     */
    LIFT_TO_DRAG(): number;
    /**
     * The nose radius the stagnation-point heating is evaluated at, m.
     */
    NOSE_RADIUS_M(): number;
    /**
     * The altitude the atmospheric phase starts at, km (400,000 ft, the entry
     * interface of crewed returns).
     */
    HANDOVER_ALTITUDE_KM(): number;
    /**
     * The altitude the simulated phase ends at, km (a parachute deployment).
     */
    END_ALTITUDE_KM(): number;
    /**
     * The impulse's in-track part, km/s, signed (a retrograde impulse is
     * negative); held while the release time and cross-track part are solved.
     */
    DEORBIT_IN_TRACK_KM_S(): number;
    /**
     * The impulse's magnitude limit, km/s.
     */
    MAX_DELTA_V_KM_S(): number;
    /**
     * A lifting body is planned on the vertical part of its lift at this bank,
     * deg, so that its steered flight keeps margin both ways.
     */
    PLANNING_BANK_DEG(): number;
    /**
     * The earliest release considered, s; read only when HAS_SCAN_FROM.
     */
    SCAN_FROM_S(): number;
    HAS_SCAN_FROM(): boolean;
    /**
     * A correction, read only when HAS_CORRECTION: the aim of the previous plan
     * and the point the caller's flight of it ended at (geodetic, deg). The aim
     * moves by that miss, so the solution closes on the caller's propagator.
     */
    AIM_LATITUDE_DEG(): number;
    AIM_LONGITUDE_DEG(): number;
    END_LATITUDE_DEG(): number;
    END_LONGITUDE_DEG(): number;
    HAS_CORRECTION(): boolean;
    static startmplReturnRequest(builder: flatbuffers.Builder): void;
    static addHost(builder: flatbuffers.Builder, HOSTOffset: flatbuffers.Offset): void;
    static addCoast(builder: flatbuffers.Builder, COASTOffset: flatbuffers.Offset): void;
    static addTargetLatitudeDeg(builder: flatbuffers.Builder, TARGET_LATITUDE_DEG: number): void;
    static addTargetLongitudeDeg(builder: flatbuffers.Builder, TARGET_LONGITUDE_DEG: number): void;
    static addMassKg(builder: flatbuffers.Builder, MASS_KG: number): void;
    static addReferenceAreaM2(builder: flatbuffers.Builder, REFERENCE_AREA_M2: number): void;
    static addDragCoefficient(builder: flatbuffers.Builder, DRAG_COEFFICIENT: number): void;
    static addLiftToDrag(builder: flatbuffers.Builder, LIFT_TO_DRAG: number): void;
    static addNoseRadiusM(builder: flatbuffers.Builder, NOSE_RADIUS_M: number): void;
    static addHandoverAltitudeKm(builder: flatbuffers.Builder, HANDOVER_ALTITUDE_KM: number): void;
    static addEndAltitudeKm(builder: flatbuffers.Builder, END_ALTITUDE_KM: number): void;
    static addDeorbitInTrackKmS(builder: flatbuffers.Builder, DEORBIT_IN_TRACK_KM_S: number): void;
    static addMaxDeltaVKmS(builder: flatbuffers.Builder, MAX_DELTA_V_KM_S: number): void;
    static addPlanningBankDeg(builder: flatbuffers.Builder, PLANNING_BANK_DEG: number): void;
    static addScanFromS(builder: flatbuffers.Builder, SCAN_FROM_S: number): void;
    static addHasScanFrom(builder: flatbuffers.Builder, HAS_SCAN_FROM: boolean): void;
    static addAimLatitudeDeg(builder: flatbuffers.Builder, AIM_LATITUDE_DEG: number): void;
    static addAimLongitudeDeg(builder: flatbuffers.Builder, AIM_LONGITUDE_DEG: number): void;
    static addEndLatitudeDeg(builder: flatbuffers.Builder, END_LATITUDE_DEG: number): void;
    static addEndLongitudeDeg(builder: flatbuffers.Builder, END_LONGITUDE_DEG: number): void;
    static addHasCorrection(builder: flatbuffers.Builder, HAS_CORRECTION: boolean): void;
    static endmplReturnRequest(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): mplReturnRequestT;
    unpackTo(_o: mplReturnRequestT): void;
}
export declare class mplReturnRequestT implements flatbuffers.IGeneratedObject {
    HOST: mplTrajectoryT | null;
    COAST: mplTrajectoryT | null;
    TARGET_LATITUDE_DEG: number;
    TARGET_LONGITUDE_DEG: number;
    MASS_KG: number;
    REFERENCE_AREA_M2: number;
    DRAG_COEFFICIENT: number;
    LIFT_TO_DRAG: number;
    NOSE_RADIUS_M: number;
    HANDOVER_ALTITUDE_KM: number;
    END_ALTITUDE_KM: number;
    DEORBIT_IN_TRACK_KM_S: number;
    MAX_DELTA_V_KM_S: number;
    PLANNING_BANK_DEG: number;
    SCAN_FROM_S: number;
    HAS_SCAN_FROM: boolean;
    AIM_LATITUDE_DEG: number;
    AIM_LONGITUDE_DEG: number;
    END_LATITUDE_DEG: number;
    END_LONGITUDE_DEG: number;
    HAS_CORRECTION: boolean;
    constructor(HOST?: mplTrajectoryT | null, COAST?: mplTrajectoryT | null, TARGET_LATITUDE_DEG?: number, TARGET_LONGITUDE_DEG?: number, MASS_KG?: number, REFERENCE_AREA_M2?: number, DRAG_COEFFICIENT?: number, LIFT_TO_DRAG?: number, NOSE_RADIUS_M?: number, HANDOVER_ALTITUDE_KM?: number, END_ALTITUDE_KM?: number, DEORBIT_IN_TRACK_KM_S?: number, MAX_DELTA_V_KM_S?: number, PLANNING_BANK_DEG?: number, SCAN_FROM_S?: number, HAS_SCAN_FROM?: boolean, AIM_LATITUDE_DEG?: number, AIM_LONGITUDE_DEG?: number, END_LATITUDE_DEG?: number, END_LONGITUDE_DEG?: number, HAS_CORRECTION?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=mplReturnRequest.d.ts.map