import * as flatbuffers from 'flatbuffers';
import { CelestialFrame } from './CelestialFrame.js';
import { PVSBreakupEvent, PVSBreakupEventT } from './PVSBreakupEvent.js';
import { PVSBuoyancyState, PVSBuoyancyStateT } from './PVSBuoyancyState.js';
import { PVSCatchState, PVSCatchStateT } from './PVSCatchState.js';
import { PVSControls, PVSControlsT } from './PVSControls.js';
import { PVSEngine, PVSEngineT } from './PVSEngine.js';
import { PVSInstruments, PVSInstrumentsT } from './PVSInstruments.js';
import { PVSParachuteState, PVSParachuteStateT } from './PVSParachuteState.js';
import { PVSPart, PVSPartT } from './PVSPart.js';
import { PVSQuaternion, PVSQuaternionT } from './PVSQuaternion.js';
import { PVSShot, PVSShotT } from './PVSShot.js';
import { PVSStageSeparationEvent, PVSStageSeparationEventT } from './PVSStageSeparationEvent.js';
import { PVSVector, PVSVectorT } from './PVSVector.js';
import { PVSWeaponState, PVSWeaponStateT } from './PVSWeaponState.js';
import { PVSWheel, PVSWheelT } from './PVSWheel.js';
import { pvsAirBasis } from './pvsAirBasis.js';
import { pvsPhase } from './pvsPhase.js';
import { pvsTransferPhase } from './pvsTransferPhase.js';
import { pvsWarning } from './pvsWarning.js';
/**
 * What the module answers: the state at SIM_TIME_S.
 */
export declare class PVSOutput implements flatbuffers.IUnpackableObject<PVSOutputT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVSOutput;
    static getRootAsPVSOutput(bb: flatbuffers.ByteBuffer, obj?: PVSOutput): PVSOutput;
    static getSizePrefixedRootAsPVSOutput(bb: flatbuffers.ByteBuffer, obj?: PVSOutput): PVSOutput;
    SIM_TIME_S(): number;
    /**
     * TAI seconds after 2000-01-01T12:00:00 TAI.
     */
    EPOCH_TAI_S(): number;
    /**
     * NAIF ID of the body whose gravity rules here, the center of every state in
     * this table. It changes when the vehicle passes from one body to another.
     */
    CENTER_NAIF_ID(): number;
    /**
     * WGS84 for the Earth, else FIXED_CB.
     */
    FIXED_FRAME(): CelestialFrame;
    INERTIAL_FRAME(): CelestialFrame;
    /**
     * Body origin in the center's fixed axes, m.
     */
    POSITION_FIXED_M(obj?: PVSVector): PVSVector | null;
    /**
     * Relative to the turning center, along its fixed axes, m/s.
     */
    VELOCITY_FIXED_M_S(obj?: PVSVector): PVSVector | null;
    /**
     * Body origin relative to the center, along inertial axes, m and m/s.
     */
    POSITION_INERTIAL_M(obj?: PVSVector): PVSVector | null;
    VELOCITY_INERTIAL_M_S(obj?: PVSVector): PVSVector | null;
    BODY_TO_FIXED(obj?: PVSQuaternion): PVSQuaternion | null;
    BODY_TO_INERTIAL(obj?: PVSQuaternion): PVSQuaternion | null;
    /**
     * Turn rate relative to inertial axes, along body axes, rad/s: +X rolls right,
     * +Y raises the nose, +Z turns the nose right.
     */
    BODY_RATES_RAD_S(obj?: PVSVector): PVSVector | null;
    /**
     * Acceleration of the body origin relative to the center, gravity included,
     * along inertial axes, m/s**2.
     */
    ACCELERATION_INERTIAL_M_S2(obj?: PVSVector): PVSVector | null;
    /**
     * What an accelerometer at the body origin reads, along body axes, m/s**2:
     * everything but gravity. At rest on level ground, Z is negative.
     */
    SPECIFIC_FORCE_BODY_M_S2(obj?: PVSVector): PVSVector | null;
    PHASE(): pvsPhase;
    INSTRUMENTS(obj?: PVSInstruments): PVSInstruments | null;
    /**
     * Each in an order that stays the same for the whole session.
     */
    ENGINES(index: number, obj?: PVSEngine): PVSEngine | null;
    enginesLength(): number;
    WHEELS(index: number, obj?: PVSWheel): PVSWheel | null;
    wheelsLength(): number;
    PARTS(index: number, obj?: PVSPart): PVSPart | null;
    partsLength(): number;
    /**
     * Those in force now, the most urgent first. Empty is none.
     */
    WARNINGS(index: number): pvsWarning | null;
    warningsLength(): number;
    warningsArray(): Uint8Array | null;
    /**
     * The controls in force, with what the module set itself: the trim and throttle
     * of a TRIMMED_FLIGHT start, or an ASSIST that ended. What an assist does with
     * the stick is not in it, so sending it back changes nothing.
     */
    CONTROLS(obj?: PVSControls): PVSControls | null;
    TRANSFER_PHASE(): pvsTransferPhase;
    AIR_BASIS(): pvsAirBasis;
    /**
     * PVSGround.PATCH_ID in use; 0 is none.
     */
    GROUND_PATCH_ID(): number;
    /**
     * Everything the module needs to go on from here, in its own form. Only when
     * WANT_CHECKPOINT was set.
     */
    CHECKPOINT(index: number): number | null;
    checkpointLength(): number;
    checkpointArray(): Uint8Array | null;
    WEAPONS(index: number, obj?: PVSWeaponState): PVSWeaponState | null;
    weaponsLength(): number;
    /**
     * Every shot fired during this call. Empty is none.
     */
    SHOTS(index: number, obj?: PVSShot): PVSShot | null;
    shotsLength(): number;
    /**
     * Stage, booster, or fairing separations occurring during this step.
     */
    STAGE_SEPARATION_EVENTS(index: number, obj?: PVSStageSeparationEvent): PVSStageSeparationEvent | null;
    stageSeparationEventsLength(): number;
    /**
     * Lightweight structural/thermal/impact failure triggers feeding $BLT/$DMG.
     */
    BREAKUP_EVENTS(index: number, obj?: PVSBreakupEvent): PVSBreakupEvent | null;
    breakupEventsLength(): number;
    /**
     * Live parachute canopy states for single-draw ParachuteBatch rendering.
     */
    PARACHUTE_STATES(index: number, obj?: PVSParachuteState): PVSParachuteState | null;
    parachuteStatesLength(): number;
    /**
     * Ocean splashdown buoyancy and uprighting state when over water.
     */
    BUOYANCY_STATE(obj?: PVSBuoyancyState): PVSBuoyancyState | null;
    /**
     * Booster tower catch corridor and capture state.
     */
    CATCH_STATE(obj?: PVSCatchState): PVSCatchState | null;
    /**
     * True while pad hold-down clamps mechanically restrain the vehicle.
     */
    CLAMPS_LOCKED(): boolean;
    static startPVSOutput(builder: flatbuffers.Builder): void;
    static addSimTimeS(builder: flatbuffers.Builder, SIM_TIME_S: number): void;
    static addEpochTaiS(builder: flatbuffers.Builder, EPOCH_TAI_S: number): void;
    static addCenterNaifId(builder: flatbuffers.Builder, CENTER_NAIF_ID: number): void;
    static addFixedFrame(builder: flatbuffers.Builder, FIXED_FRAME: CelestialFrame): void;
    static addInertialFrame(builder: flatbuffers.Builder, INERTIAL_FRAME: CelestialFrame): void;
    static addPositionFixedM(builder: flatbuffers.Builder, POSITION_FIXED_MOffset: flatbuffers.Offset): void;
    static addVelocityFixedMS(builder: flatbuffers.Builder, VELOCITY_FIXED_M_SOffset: flatbuffers.Offset): void;
    static addPositionInertialM(builder: flatbuffers.Builder, POSITION_INERTIAL_MOffset: flatbuffers.Offset): void;
    static addVelocityInertialMS(builder: flatbuffers.Builder, VELOCITY_INERTIAL_M_SOffset: flatbuffers.Offset): void;
    static addBodyToFixed(builder: flatbuffers.Builder, BODY_TO_FIXEDOffset: flatbuffers.Offset): void;
    static addBodyToInertial(builder: flatbuffers.Builder, BODY_TO_INERTIALOffset: flatbuffers.Offset): void;
    static addBodyRatesRadS(builder: flatbuffers.Builder, BODY_RATES_RAD_SOffset: flatbuffers.Offset): void;
    static addAccelerationInertialMS2(builder: flatbuffers.Builder, ACCELERATION_INERTIAL_M_S2Offset: flatbuffers.Offset): void;
    static addSpecificForceBodyMS2(builder: flatbuffers.Builder, SPECIFIC_FORCE_BODY_M_S2Offset: flatbuffers.Offset): void;
    static addPhase(builder: flatbuffers.Builder, PHASE: pvsPhase): void;
    static addInstruments(builder: flatbuffers.Builder, INSTRUMENTSOffset: flatbuffers.Offset): void;
    static addEngines(builder: flatbuffers.Builder, ENGINESOffset: flatbuffers.Offset): void;
    static createEnginesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startEnginesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addWheels(builder: flatbuffers.Builder, WHEELSOffset: flatbuffers.Offset): void;
    static createWheelsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startWheelsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addParts(builder: flatbuffers.Builder, PARTSOffset: flatbuffers.Offset): void;
    static createPartsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startPartsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addWarnings(builder: flatbuffers.Builder, WARNINGSOffset: flatbuffers.Offset): void;
    static createWarningsVector(builder: flatbuffers.Builder, data: pvsWarning[]): flatbuffers.Offset;
    static startWarningsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addControls(builder: flatbuffers.Builder, CONTROLSOffset: flatbuffers.Offset): void;
    static addTransferPhase(builder: flatbuffers.Builder, TRANSFER_PHASE: pvsTransferPhase): void;
    static addAirBasis(builder: flatbuffers.Builder, AIR_BASIS: pvsAirBasis): void;
    static addGroundPatchId(builder: flatbuffers.Builder, GROUND_PATCH_ID: number): void;
    static addCheckpoint(builder: flatbuffers.Builder, CHECKPOINTOffset: flatbuffers.Offset): void;
    static createCheckpointVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startCheckpointVector(builder: flatbuffers.Builder, numElems: number): void;
    static addWeapons(builder: flatbuffers.Builder, WEAPONSOffset: flatbuffers.Offset): void;
    static createWeaponsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startWeaponsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addShots(builder: flatbuffers.Builder, SHOTSOffset: flatbuffers.Offset): void;
    static createShotsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startShotsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addStageSeparationEvents(builder: flatbuffers.Builder, STAGE_SEPARATION_EVENTSOffset: flatbuffers.Offset): void;
    static createStageSeparationEventsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startStageSeparationEventsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addBreakupEvents(builder: flatbuffers.Builder, BREAKUP_EVENTSOffset: flatbuffers.Offset): void;
    static createBreakupEventsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startBreakupEventsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addParachuteStates(builder: flatbuffers.Builder, PARACHUTE_STATESOffset: flatbuffers.Offset): void;
    static createParachuteStatesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startParachuteStatesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addBuoyancyState(builder: flatbuffers.Builder, BUOYANCY_STATEOffset: flatbuffers.Offset): void;
    static addCatchState(builder: flatbuffers.Builder, CATCH_STATEOffset: flatbuffers.Offset): void;
    static addClampsLocked(builder: flatbuffers.Builder, CLAMPS_LOCKED: boolean): void;
    static endPVSOutput(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): PVSOutputT;
    unpackTo(_o: PVSOutputT): void;
}
export declare class PVSOutputT implements flatbuffers.IGeneratedObject {
    SIM_TIME_S: number;
    EPOCH_TAI_S: number;
    CENTER_NAIF_ID: number;
    FIXED_FRAME: CelestialFrame;
    INERTIAL_FRAME: CelestialFrame;
    POSITION_FIXED_M: PVSVectorT | null;
    VELOCITY_FIXED_M_S: PVSVectorT | null;
    POSITION_INERTIAL_M: PVSVectorT | null;
    VELOCITY_INERTIAL_M_S: PVSVectorT | null;
    BODY_TO_FIXED: PVSQuaternionT | null;
    BODY_TO_INERTIAL: PVSQuaternionT | null;
    BODY_RATES_RAD_S: PVSVectorT | null;
    ACCELERATION_INERTIAL_M_S2: PVSVectorT | null;
    SPECIFIC_FORCE_BODY_M_S2: PVSVectorT | null;
    PHASE: pvsPhase;
    INSTRUMENTS: PVSInstrumentsT | null;
    ENGINES: (PVSEngineT)[];
    WHEELS: (PVSWheelT)[];
    PARTS: (PVSPartT)[];
    WARNINGS: (pvsWarning)[];
    CONTROLS: PVSControlsT | null;
    TRANSFER_PHASE: pvsTransferPhase;
    AIR_BASIS: pvsAirBasis;
    GROUND_PATCH_ID: number;
    CHECKPOINT: (number)[];
    WEAPONS: (PVSWeaponStateT)[];
    SHOTS: (PVSShotT)[];
    STAGE_SEPARATION_EVENTS: (PVSStageSeparationEventT)[];
    BREAKUP_EVENTS: (PVSBreakupEventT)[];
    PARACHUTE_STATES: (PVSParachuteStateT)[];
    BUOYANCY_STATE: PVSBuoyancyStateT | null;
    CATCH_STATE: PVSCatchStateT | null;
    CLAMPS_LOCKED: boolean;
    constructor(SIM_TIME_S?: number, EPOCH_TAI_S?: number, CENTER_NAIF_ID?: number, FIXED_FRAME?: CelestialFrame, INERTIAL_FRAME?: CelestialFrame, POSITION_FIXED_M?: PVSVectorT | null, VELOCITY_FIXED_M_S?: PVSVectorT | null, POSITION_INERTIAL_M?: PVSVectorT | null, VELOCITY_INERTIAL_M_S?: PVSVectorT | null, BODY_TO_FIXED?: PVSQuaternionT | null, BODY_TO_INERTIAL?: PVSQuaternionT | null, BODY_RATES_RAD_S?: PVSVectorT | null, ACCELERATION_INERTIAL_M_S2?: PVSVectorT | null, SPECIFIC_FORCE_BODY_M_S2?: PVSVectorT | null, PHASE?: pvsPhase, INSTRUMENTS?: PVSInstrumentsT | null, ENGINES?: (PVSEngineT)[], WHEELS?: (PVSWheelT)[], PARTS?: (PVSPartT)[], WARNINGS?: (pvsWarning)[], CONTROLS?: PVSControlsT | null, TRANSFER_PHASE?: pvsTransferPhase, AIR_BASIS?: pvsAirBasis, GROUND_PATCH_ID?: number, CHECKPOINT?: (number)[], WEAPONS?: (PVSWeaponStateT)[], SHOTS?: (PVSShotT)[], STAGE_SEPARATION_EVENTS?: (PVSStageSeparationEventT)[], BREAKUP_EVENTS?: (PVSBreakupEventT)[], PARACHUTE_STATES?: (PVSParachuteStateT)[], BUOYANCY_STATE?: PVSBuoyancyStateT | null, CATCH_STATE?: PVSCatchStateT | null, CLAMPS_LOCKED?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVSOutput.d.ts.map