import * as flatbuffers from 'flatbuffers';
import { PVSVector, PVSVectorT } from './PVSVector.js';
import { pvsAssist } from './pvsAssist.js';
/**
 * The pilot's controls, held over the whole call. The table is sent as a whole:
 * a control left out is at its default. A vehicle ignores what it does not have.
 */
export declare class PVSControls implements flatbuffers.IUnpackableObject<PVSControlsT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVSControls;
    static getRootAsPVSControls(bb: flatbuffers.ByteBuffer, obj?: PVSControls): PVSControls;
    static getSizePrefixedRootAsPVSControls(bb: flatbuffers.ByteBuffer, obj?: PVSControls): PVSControls;
    /**
     * -1 to 1; positive raises the nose.
     */
    PITCH(): number;
    /**
     * -1 to 1; positive lowers the right side.
     */
    ROLL(): number;
    /**
     * -1 to 1; positive turns the nose right.
     */
    YAW(): number;
    /**
     * -1 to 1; a steady offset added to PITCH.
     */
    PITCH_TRIM(): number;
    /**
     * 0 idle to 1 full, all engines.
     */
    THROTTLE(): number;
    /**
     * 0 to 1 for each engine, in the order of PVSOutput.ENGINES. Empty: every
     * engine follows THROTTLE. Otherwise one value for every engine, and
     * THROTTLE is not read.
     */
    ENGINE_THROTTLES(index: number): number | null;
    engineThrottlesLength(): number;
    engineThrottlesArray(): Float32Array | null;
    /**
     * More than full dry thrust: afterburner, or a spacecraft's boost.
     */
    BOOST(): boolean;
    /**
     * -1 to 1, steered wheels; positive turns right. An aircraft's nose wheel
     * follows YAW as well.
     */
    STEERING(): number;
    /**
     * -1 to 1, driven wheels; positive drives forward, negative backward.
     */
    DRIVE(): number;
    /**
     * 0 to 1, wheel brakes of the left and the right side.
     */
    BRAKE_LEFT(): number;
    BRAKE_RIGHT(): number;
    PARKING_BRAKE(): boolean;
    /**
     * 0 up to 1 fully down.
     */
    FLAPS(): number;
    /**
     * True puts the landing gear down, false brings it up.
     */
    GEAR_DOWN(): boolean;
    /**
     * 0 closed to 1 fully open.
     */
    SPEED_BRAKE(): number;
    /**
     * Translation thrusters, each axis -1 to 1 of full thrust along body axes:
     * +X pushes forward, +Y right, +Z down.
     */
    TRANSLATION(obj?: PVSVector): PVSVector | null;
    ASSIST(): pvsAssist;
    /**
     * NAIF ID of the body that POINT_TO_TARGET and TRANSFER_TO_TARGET go by, one
     * of BODIES; 0 is none.
     */
    TARGET_NAIF_ID(): number;
    /**
     * -1 to 1 of the fastest the turret turns; positive turns it right.
     */
    TURRET_YAW_RATE(): number;
    /**
     * -1 to 1 of the fastest the barrel moves; positive raises it.
     */
    TURRET_PITCH_RATE(): number;
    /**
     * Where to aim, in body axes, rad: the turret from the nose, positive to the
     * right, and the barrel from level with the vehicle, positive up.
     */
    TURRET_YAW_RAD(): number;
    TURRET_PITCH_RAD(): number;
    /**
     * True fires the main weapon, or the secondary one, whenever it is ready.
     */
    FIRE_PRIMARY(): boolean;
    FIRE_SECONDARY(): boolean;
    /**
     * True triggers the next staging event in the compiled assembly.
     */
    STAGE_TRIGGER(): boolean;
    /**
     * True initiates launch escape / flight abort sequence.
     */
    ABORT_TRIGGER(): boolean;
    /**
     * True commands release of pad hold-down clamps once thrust permits.
     */
    RELEASE_CLAMPS(): boolean;
    /**
     * True commands next parachute stage deployment.
     */
    DEPLOY_CHUTES(): boolean;
    /**
     * True enables reaction control thrusters.
     */
    RCS_ENABLED(): boolean;
    /**
     * Bitmask of active $VAS flight action groups (bit i = group i).
     */
    ACTION_GROUP_MASK(): number;
    /**
     * Aerodynamic grid-fin / body-flap control authority gain [0, 1].
     */
    GRID_FIN_GAIN(): number;
    /**
     * When true (default), the primary weapon's recoil compensator fires counter-thrust with each shot.
     */
    RECOIL_COMPENSATOR_PRIMARY(): boolean;
    /**
     * When true (default), the secondary weapon's recoil compensator fires counter-thrust with each shot.
     */
    RECOIL_COMPENSATOR_SECONDARY(): boolean;
    /**
     * Active fire-control computer tier ($FCS FCSMode enum ordinal; 0 = OFF/manual).
     */
    FCS_MODE(): number;
    /**
     * True when 2-axis horizon gun stabilization is engaged.
     */
    STABILIZER_ENABLED(): boolean;
    /**
     * True when unselected secondary RWS/point-defense mount may autonomously engage threats.
     */
    RWS_POINT_DEFENSE(): boolean;
    /**
     * Canonical entity ID of the operator-designated fire-control target (empty if none).
     */
    DESIGNATED_TARGET_ID(): string | null;
    DESIGNATED_TARGET_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Zero-based index of the operator's currently selected weapon mount (-1 if none).
     */
    ACTIVE_WEAPON_INDEX(): number;
    static startPVSControls(builder: flatbuffers.Builder): void;
    static addPitch(builder: flatbuffers.Builder, PITCH: number): void;
    static addRoll(builder: flatbuffers.Builder, ROLL: number): void;
    static addYaw(builder: flatbuffers.Builder, YAW: number): void;
    static addPitchTrim(builder: flatbuffers.Builder, PITCH_TRIM: number): void;
    static addThrottle(builder: flatbuffers.Builder, THROTTLE: number): void;
    static addEngineThrottles(builder: flatbuffers.Builder, ENGINE_THROTTLESOffset: flatbuffers.Offset): void;
    static createEngineThrottlesVector(builder: flatbuffers.Builder, data: number[] | Float32Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createEngineThrottlesVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startEngineThrottlesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addBoost(builder: flatbuffers.Builder, BOOST: boolean): void;
    static addSteering(builder: flatbuffers.Builder, STEERING: number): void;
    static addDrive(builder: flatbuffers.Builder, DRIVE: number): void;
    static addBrakeLeft(builder: flatbuffers.Builder, BRAKE_LEFT: number): void;
    static addBrakeRight(builder: flatbuffers.Builder, BRAKE_RIGHT: number): void;
    static addParkingBrake(builder: flatbuffers.Builder, PARKING_BRAKE: boolean): void;
    static addFlaps(builder: flatbuffers.Builder, FLAPS: number): void;
    static addGearDown(builder: flatbuffers.Builder, GEAR_DOWN: boolean): void;
    static addSpeedBrake(builder: flatbuffers.Builder, SPEED_BRAKE: number): void;
    static addTranslation(builder: flatbuffers.Builder, TRANSLATIONOffset: flatbuffers.Offset): void;
    static addAssist(builder: flatbuffers.Builder, ASSIST: pvsAssist): void;
    static addTargetNaifId(builder: flatbuffers.Builder, TARGET_NAIF_ID: number): void;
    static addTurretYawRate(builder: flatbuffers.Builder, TURRET_YAW_RATE: number): void;
    static addTurretPitchRate(builder: flatbuffers.Builder, TURRET_PITCH_RATE: number): void;
    static addTurretYawRad(builder: flatbuffers.Builder, TURRET_YAW_RAD: number): void;
    static addTurretPitchRad(builder: flatbuffers.Builder, TURRET_PITCH_RAD: number): void;
    static addFirePrimary(builder: flatbuffers.Builder, FIRE_PRIMARY: boolean): void;
    static addFireSecondary(builder: flatbuffers.Builder, FIRE_SECONDARY: boolean): void;
    static addStageTrigger(builder: flatbuffers.Builder, STAGE_TRIGGER: boolean): void;
    static addAbortTrigger(builder: flatbuffers.Builder, ABORT_TRIGGER: boolean): void;
    static addReleaseClamps(builder: flatbuffers.Builder, RELEASE_CLAMPS: boolean): void;
    static addDeployChutes(builder: flatbuffers.Builder, DEPLOY_CHUTES: boolean): void;
    static addRcsEnabled(builder: flatbuffers.Builder, RCS_ENABLED: boolean): void;
    static addActionGroupMask(builder: flatbuffers.Builder, ACTION_GROUP_MASK: number): void;
    static addGridFinGain(builder: flatbuffers.Builder, GRID_FIN_GAIN: number): void;
    static addRecoilCompensatorPrimary(builder: flatbuffers.Builder, RECOIL_COMPENSATOR_PRIMARY: boolean): void;
    static addRecoilCompensatorSecondary(builder: flatbuffers.Builder, RECOIL_COMPENSATOR_SECONDARY: boolean): void;
    static addFcsMode(builder: flatbuffers.Builder, FCS_MODE: number): void;
    static addStabilizerEnabled(builder: flatbuffers.Builder, STABILIZER_ENABLED: boolean): void;
    static addRwsPointDefense(builder: flatbuffers.Builder, RWS_POINT_DEFENSE: boolean): void;
    static addDesignatedTargetId(builder: flatbuffers.Builder, DESIGNATED_TARGET_IDOffset: flatbuffers.Offset): void;
    static addActiveWeaponIndex(builder: flatbuffers.Builder, ACTIVE_WEAPON_INDEX: number): void;
    static endPVSControls(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): PVSControlsT;
    unpackTo(_o: PVSControlsT): void;
}
export declare class PVSControlsT implements flatbuffers.IGeneratedObject {
    PITCH: number;
    ROLL: number;
    YAW: number;
    PITCH_TRIM: number;
    THROTTLE: number;
    ENGINE_THROTTLES: (number)[];
    BOOST: boolean;
    STEERING: number;
    DRIVE: number;
    BRAKE_LEFT: number;
    BRAKE_RIGHT: number;
    PARKING_BRAKE: boolean;
    FLAPS: number;
    GEAR_DOWN: boolean;
    SPEED_BRAKE: number;
    TRANSLATION: PVSVectorT | null;
    ASSIST: pvsAssist;
    TARGET_NAIF_ID: number;
    TURRET_YAW_RATE: number;
    TURRET_PITCH_RATE: number;
    TURRET_YAW_RAD: number;
    TURRET_PITCH_RAD: number;
    FIRE_PRIMARY: boolean;
    FIRE_SECONDARY: boolean;
    STAGE_TRIGGER: boolean;
    ABORT_TRIGGER: boolean;
    RELEASE_CLAMPS: boolean;
    DEPLOY_CHUTES: boolean;
    RCS_ENABLED: boolean;
    ACTION_GROUP_MASK: number;
    GRID_FIN_GAIN: number;
    RECOIL_COMPENSATOR_PRIMARY: boolean;
    RECOIL_COMPENSATOR_SECONDARY: boolean;
    FCS_MODE: number;
    STABILIZER_ENABLED: boolean;
    RWS_POINT_DEFENSE: boolean;
    DESIGNATED_TARGET_ID: string | Uint8Array | null;
    ACTIVE_WEAPON_INDEX: number;
    constructor(PITCH?: number, ROLL?: number, YAW?: number, PITCH_TRIM?: number, THROTTLE?: number, ENGINE_THROTTLES?: (number)[], BOOST?: boolean, STEERING?: number, DRIVE?: number, BRAKE_LEFT?: number, BRAKE_RIGHT?: number, PARKING_BRAKE?: boolean, FLAPS?: number, GEAR_DOWN?: boolean, SPEED_BRAKE?: number, TRANSLATION?: PVSVectorT | null, ASSIST?: pvsAssist, TARGET_NAIF_ID?: number, TURRET_YAW_RATE?: number, TURRET_PITCH_RATE?: number, TURRET_YAW_RAD?: number, TURRET_PITCH_RAD?: number, FIRE_PRIMARY?: boolean, FIRE_SECONDARY?: boolean, STAGE_TRIGGER?: boolean, ABORT_TRIGGER?: boolean, RELEASE_CLAMPS?: boolean, DEPLOY_CHUTES?: boolean, RCS_ENABLED?: boolean, ACTION_GROUP_MASK?: number, GRID_FIN_GAIN?: number, RECOIL_COMPENSATOR_PRIMARY?: boolean, RECOIL_COMPENSATOR_SECONDARY?: boolean, FCS_MODE?: number, STABILIZER_ENABLED?: boolean, RWS_POINT_DEFENSE?: boolean, DESIGNATED_TARGET_ID?: string | Uint8Array | null, ACTIVE_WEAPON_INDEX?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVSControls.d.ts.map