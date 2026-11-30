import * as flatbuffers from 'flatbuffers';
/**
 * Deorbit detail: where a flight of the burn ends. The burn is BURNS[0]
 * (PURPOSE = DEORBIT, AXES = RIC), the corrector's evidence SOLVER, the
 * atmospheric phase TRAJECTORY (AXES = EarthFixed) and its entry figures a
 * $REM.
 */
export declare class mplDeorbitSolution implements flatbuffers.IUnpackableObject<mplDeorbitSolutionT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): mplDeorbitSolution;
    static getRootAsmplDeorbitSolution(bb: flatbuffers.ByteBuffer, obj?: mplDeorbitSolution): mplDeorbitSolution;
    static getSizePrefixedRootAsmplDeorbitSolution(bb: flatbuffers.ByteBuffer, obj?: mplDeorbitSolution): mplDeorbitSolution;
    /**
     * From the plan's start to the hand-over to the atmospheric phase, s.
     */
    HANDOVER_OFFSET_S(): number;
    /**
     * The hand-over state, AXES = EarthFixed, 6 values (km, km/s).
     */
    HANDOVER_STATE(index: number): number | null;
    handoverStateLength(): number;
    handoverStateArray(): Float64Array | null;
    /**
     * The Earth-relative flight-path angle (deg, negative descending) and
     * speed (km/s) at the hand-over.
     */
    HANDOVER_FLIGHT_PATH_ANGLE_DEG(): number;
    HANDOVER_SPEED_KM_S(): number;
    /**
     * From the plan's start to the end of the simulated phase, s.
     */
    END_OFFSET_S(): number;
    /**
     * Where the simulated phase ends, geodetic (WGS 84), deg.
     */
    END_LATITUDE_DEG(): number;
    END_LONGITUDE_DEG(): number;
    /**
     * The end point's great-circle distance from the chosen point, km.
     */
    MISS_KM(): number;
    /**
     * The end point less the chosen point in the local axes of the chosen
     * point, along the flight's ground heading at the end (positive = beyond
     * the point) and across it (positive = right of the heading), km: the
     * corrector's goals.
     */
    DOWNRANGE_MISS_KM(): number;
    CROSSRANGE_MISS_KM(): number;
    /**
     * The entry guidance flown: "predictor-corrector" or "ballistic".
     */
    GUIDANCE(): string | null;
    GUIDANCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Bank reversals the steered flight made.
     */
    BANK_REVERSALS(): number;
    /**
     * The atmosphere the atmospheric phase flew, with its drivers.
     */
    ATMOSPHERE(): string | null;
    ATMOSPHERE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * With PARACHUTES: from the plan's start to the first stage's deploy, s,
     * and where it deployed, geodetic (WGS 84), deg. The end above is then
     * the landing.
     */
    DEPLOY_OFFSET_S(): number;
    DEPLOY_LATITUDE_DEG(): number;
    DEPLOY_LONGITUDE_DEG(): number;
    /**
     * Where the steering aimed the deploy point at its last cycle (the chosen
     * point less the drift it predicted under the canopies in WINDS),
     * geodetic (WGS 84), deg.
     */
    AIM_LATITUDE_DEG(): number;
    AIM_LONGITUDE_DEG(): number;
    /**
     * The drift under the canopies, the landing less the deploy point, east
     * and north in the local axes of the deploy point, km: as flown, and as
     * the steering predicted it at its last cycle.
     */
    DRIFT_EAST_KM(): number;
    DRIFT_NORTH_KM(): number;
    PREDICTED_DRIFT_EAST_KM(): number;
    PREDICTED_DRIFT_NORTH_KM(): number;
    /**
     * The vertical speed at the landing, m/s (positive down).
     */
    LANDING_VERTICAL_SPEED_M_S(): number;
    /**
     * The winds the flight flew through, with their sources.
     */
    WINDS(): string | null;
    WINDS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startmplDeorbitSolution(builder: flatbuffers.Builder): void;
    static addHandoverOffsetS(builder: flatbuffers.Builder, HANDOVER_OFFSET_S: number): void;
    static addHandoverState(builder: flatbuffers.Builder, HANDOVER_STATEOffset: flatbuffers.Offset): void;
    static createHandoverStateVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createHandoverStateVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startHandoverStateVector(builder: flatbuffers.Builder, numElems: number): void;
    static addHandoverFlightPathAngleDeg(builder: flatbuffers.Builder, HANDOVER_FLIGHT_PATH_ANGLE_DEG: number): void;
    static addHandoverSpeedKmS(builder: flatbuffers.Builder, HANDOVER_SPEED_KM_S: number): void;
    static addEndOffsetS(builder: flatbuffers.Builder, END_OFFSET_S: number): void;
    static addEndLatitudeDeg(builder: flatbuffers.Builder, END_LATITUDE_DEG: number): void;
    static addEndLongitudeDeg(builder: flatbuffers.Builder, END_LONGITUDE_DEG: number): void;
    static addMissKm(builder: flatbuffers.Builder, MISS_KM: number): void;
    static addDownrangeMissKm(builder: flatbuffers.Builder, DOWNRANGE_MISS_KM: number): void;
    static addCrossrangeMissKm(builder: flatbuffers.Builder, CROSSRANGE_MISS_KM: number): void;
    static addGuidance(builder: flatbuffers.Builder, GUIDANCEOffset: flatbuffers.Offset): void;
    static addBankReversals(builder: flatbuffers.Builder, BANK_REVERSALS: number): void;
    static addAtmosphere(builder: flatbuffers.Builder, ATMOSPHEREOffset: flatbuffers.Offset): void;
    static addDeployOffsetS(builder: flatbuffers.Builder, DEPLOY_OFFSET_S: number): void;
    static addDeployLatitudeDeg(builder: flatbuffers.Builder, DEPLOY_LATITUDE_DEG: number): void;
    static addDeployLongitudeDeg(builder: flatbuffers.Builder, DEPLOY_LONGITUDE_DEG: number): void;
    static addAimLatitudeDeg(builder: flatbuffers.Builder, AIM_LATITUDE_DEG: number): void;
    static addAimLongitudeDeg(builder: flatbuffers.Builder, AIM_LONGITUDE_DEG: number): void;
    static addDriftEastKm(builder: flatbuffers.Builder, DRIFT_EAST_KM: number): void;
    static addDriftNorthKm(builder: flatbuffers.Builder, DRIFT_NORTH_KM: number): void;
    static addPredictedDriftEastKm(builder: flatbuffers.Builder, PREDICTED_DRIFT_EAST_KM: number): void;
    static addPredictedDriftNorthKm(builder: flatbuffers.Builder, PREDICTED_DRIFT_NORTH_KM: number): void;
    static addLandingVerticalSpeedMS(builder: flatbuffers.Builder, LANDING_VERTICAL_SPEED_M_S: number): void;
    static addWinds(builder: flatbuffers.Builder, WINDSOffset: flatbuffers.Offset): void;
    static endmplDeorbitSolution(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createmplDeorbitSolution(builder: flatbuffers.Builder, HANDOVER_OFFSET_S: number, HANDOVER_STATEOffset: flatbuffers.Offset, HANDOVER_FLIGHT_PATH_ANGLE_DEG: number, HANDOVER_SPEED_KM_S: number, END_OFFSET_S: number, END_LATITUDE_DEG: number, END_LONGITUDE_DEG: number, MISS_KM: number, DOWNRANGE_MISS_KM: number, CROSSRANGE_MISS_KM: number, GUIDANCEOffset: flatbuffers.Offset, BANK_REVERSALS: number, ATMOSPHEREOffset: flatbuffers.Offset, DEPLOY_OFFSET_S: number, DEPLOY_LATITUDE_DEG: number, DEPLOY_LONGITUDE_DEG: number, AIM_LATITUDE_DEG: number, AIM_LONGITUDE_DEG: number, DRIFT_EAST_KM: number, DRIFT_NORTH_KM: number, PREDICTED_DRIFT_EAST_KM: number, PREDICTED_DRIFT_NORTH_KM: number, LANDING_VERTICAL_SPEED_M_S: number, WINDSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): mplDeorbitSolutionT;
    unpackTo(_o: mplDeorbitSolutionT): void;
}
export declare class mplDeorbitSolutionT implements flatbuffers.IGeneratedObject {
    HANDOVER_OFFSET_S: number;
    HANDOVER_STATE: (number)[];
    HANDOVER_FLIGHT_PATH_ANGLE_DEG: number;
    HANDOVER_SPEED_KM_S: number;
    END_OFFSET_S: number;
    END_LATITUDE_DEG: number;
    END_LONGITUDE_DEG: number;
    MISS_KM: number;
    DOWNRANGE_MISS_KM: number;
    CROSSRANGE_MISS_KM: number;
    GUIDANCE: string | Uint8Array | null;
    BANK_REVERSALS: number;
    ATMOSPHERE: string | Uint8Array | null;
    DEPLOY_OFFSET_S: number;
    DEPLOY_LATITUDE_DEG: number;
    DEPLOY_LONGITUDE_DEG: number;
    AIM_LATITUDE_DEG: number;
    AIM_LONGITUDE_DEG: number;
    DRIFT_EAST_KM: number;
    DRIFT_NORTH_KM: number;
    PREDICTED_DRIFT_EAST_KM: number;
    PREDICTED_DRIFT_NORTH_KM: number;
    LANDING_VERTICAL_SPEED_M_S: number;
    WINDS: string | Uint8Array | null;
    constructor(HANDOVER_OFFSET_S?: number, HANDOVER_STATE?: (number)[], HANDOVER_FLIGHT_PATH_ANGLE_DEG?: number, HANDOVER_SPEED_KM_S?: number, END_OFFSET_S?: number, END_LATITUDE_DEG?: number, END_LONGITUDE_DEG?: number, MISS_KM?: number, DOWNRANGE_MISS_KM?: number, CROSSRANGE_MISS_KM?: number, GUIDANCE?: string | Uint8Array | null, BANK_REVERSALS?: number, ATMOSPHERE?: string | Uint8Array | null, DEPLOY_OFFSET_S?: number, DEPLOY_LATITUDE_DEG?: number, DEPLOY_LONGITUDE_DEG?: number, AIM_LATITUDE_DEG?: number, AIM_LONGITUDE_DEG?: number, DRIFT_EAST_KM?: number, DRIFT_NORTH_KM?: number, PREDICTED_DRIFT_EAST_KM?: number, PREDICTED_DRIFT_NORTH_KM?: number, LANDING_VERTICAL_SPEED_M_S?: number, WINDS?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=mplDeorbitSolution.d.ts.map