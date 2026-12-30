import * as flatbuffers from 'flatbuffers';
import { gvhControlMode } from './gvhControlMode.js';
import { gvhDevelopmentStatus } from './gvhDevelopmentStatus.js';
import { gvhNavSolutionSource } from './gvhNavSolutionSource.js';
import { gvhPowerSource } from './gvhPowerSource.js';
/**
 * Ground Vehicles
 */
export declare class GVH implements flatbuffers.IUnpackableObject<GVHT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): GVH;
    static getRootAsGVH(bb: flatbuffers.ByteBuffer, obj?: GVH): GVH;
    static getSizePrefixedRootAsGVH(bb: flatbuffers.ByteBuffer, obj?: GVH): GVH;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    POSITION_X(): number;
    POSITION_Y(): number;
    POSITION_Z(): number;
    VELOCITY_X(): number;
    VELOCITY_Y(): number;
    VELOCITY_Z(): number;
    ATTITUDE_X(): number;
    ATTITUDE_Y(): number;
    ATTITUDE_Z(): number;
    ATTITUDE_W(): number;
    OMEGA_X(): number;
    OMEGA_Y(): number;
    OMEGA_Z(): number;
    SPEED(): number;
    HEADING(): number;
    LATERAL_G(): number;
    LONGITUDINAL_G(): number;
    TURRET(): string | null;
    TURRET(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    DRIVETRAIN(): string | null;
    DRIVETRAIN(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SUSPENSION_LF(): string | null;
    SUSPENSION_LF(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SUSPENSION_RF(): string | null;
    SUSPENSION_RF(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SUSPENSION_LR(): string | null;
    SUSPENSION_LR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SUSPENSION_RR(): string | null;
    SUSPENSION_RR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    VEHICLE_TYPE(): number;
    DRIVE_TYPE(): number;
    ENGINE_RUNNING(): number;
    LIGHTS(): number;
    FUEL_LEVEL(): number;
    /**
     * Body whose surface the vehicle is on, e.g. "EARTH", "MOON", "MARS".
     * Empty = Earth.
     */
    CENTRAL_BODY(): string | null;
    CENTRAL_BODY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Body-fixed frame of the position, velocity and attitude, e.g. "ECEF",
     * "MOON_ME", "MOON_PA", "IAU_MARS". Empty = not stated.
     */
    REFERENCE_FRAME(): string | null;
    REFERENCE_FRAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Where the vehicle's power comes from.
     */
    POWER_SOURCE(): gvhPowerSource;
    /**
     * Battery state of charge, 0-1. NaN when not stated; 0 is an empty battery.
     */
    BATTERY_SOC(): number;
    /**
     * Who drives the vehicle.
     */
    CONTROL_MODE(): gvhControlMode;
    /**
     * Number of crew aboard.
     */
    CREW_ONBOARD(): number;
    /**
     * What the position and heading rest on. The fix itself, with its
     * accuracies, is a $PNT.
     */
    NAV_SOLUTION_SOURCE(): gvhNavSolutionSource;
    /**
     * How far the vehicle's development has come.
     */
    DEVELOPMENT_STATUS(): gvhDevelopmentStatus;
    static startGVH(builder: flatbuffers.Builder): void;
    static addPositionX(builder: flatbuffers.Builder, POSITION_X: number): void;
    static addPositionY(builder: flatbuffers.Builder, POSITION_Y: number): void;
    static addPositionZ(builder: flatbuffers.Builder, POSITION_Z: number): void;
    static addVelocityX(builder: flatbuffers.Builder, VELOCITY_X: number): void;
    static addVelocityY(builder: flatbuffers.Builder, VELOCITY_Y: number): void;
    static addVelocityZ(builder: flatbuffers.Builder, VELOCITY_Z: number): void;
    static addAttitudeX(builder: flatbuffers.Builder, ATTITUDE_X: number): void;
    static addAttitudeY(builder: flatbuffers.Builder, ATTITUDE_Y: number): void;
    static addAttitudeZ(builder: flatbuffers.Builder, ATTITUDE_Z: number): void;
    static addAttitudeW(builder: flatbuffers.Builder, ATTITUDE_W: number): void;
    static addOmegaX(builder: flatbuffers.Builder, OMEGA_X: number): void;
    static addOmegaY(builder: flatbuffers.Builder, OMEGA_Y: number): void;
    static addOmegaZ(builder: flatbuffers.Builder, OMEGA_Z: number): void;
    static addSpeed(builder: flatbuffers.Builder, SPEED: number): void;
    static addHeading(builder: flatbuffers.Builder, HEADING: number): void;
    static addLateralG(builder: flatbuffers.Builder, LATERAL_G: number): void;
    static addLongitudinalG(builder: flatbuffers.Builder, LONGITUDINAL_G: number): void;
    static addTurret(builder: flatbuffers.Builder, TURRETOffset: flatbuffers.Offset): void;
    static addDrivetrain(builder: flatbuffers.Builder, DRIVETRAINOffset: flatbuffers.Offset): void;
    static addSuspensionLf(builder: flatbuffers.Builder, SUSPENSION_LFOffset: flatbuffers.Offset): void;
    static addSuspensionRf(builder: flatbuffers.Builder, SUSPENSION_RFOffset: flatbuffers.Offset): void;
    static addSuspensionLr(builder: flatbuffers.Builder, SUSPENSION_LROffset: flatbuffers.Offset): void;
    static addSuspensionRr(builder: flatbuffers.Builder, SUSPENSION_RROffset: flatbuffers.Offset): void;
    static addVehicleType(builder: flatbuffers.Builder, VEHICLE_TYPE: number): void;
    static addDriveType(builder: flatbuffers.Builder, DRIVE_TYPE: number): void;
    static addEngineRunning(builder: flatbuffers.Builder, ENGINE_RUNNING: number): void;
    static addLights(builder: flatbuffers.Builder, LIGHTS: number): void;
    static addFuelLevel(builder: flatbuffers.Builder, FUEL_LEVEL: number): void;
    static addCentralBody(builder: flatbuffers.Builder, CENTRAL_BODYOffset: flatbuffers.Offset): void;
    static addReferenceFrame(builder: flatbuffers.Builder, REFERENCE_FRAMEOffset: flatbuffers.Offset): void;
    static addPowerSource(builder: flatbuffers.Builder, POWER_SOURCE: gvhPowerSource): void;
    static addBatterySoc(builder: flatbuffers.Builder, BATTERY_SOC: number): void;
    static addControlMode(builder: flatbuffers.Builder, CONTROL_MODE: gvhControlMode): void;
    static addCrewOnboard(builder: flatbuffers.Builder, CREW_ONBOARD: number): void;
    static addNavSolutionSource(builder: flatbuffers.Builder, NAV_SOLUTION_SOURCE: gvhNavSolutionSource): void;
    static addDevelopmentStatus(builder: flatbuffers.Builder, DEVELOPMENT_STATUS: gvhDevelopmentStatus): void;
    static endGVH(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishGVHBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedGVHBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createGVH(builder: flatbuffers.Builder, POSITION_X: number, POSITION_Y: number, POSITION_Z: number, VELOCITY_X: number, VELOCITY_Y: number, VELOCITY_Z: number, ATTITUDE_X: number, ATTITUDE_Y: number, ATTITUDE_Z: number, ATTITUDE_W: number, OMEGA_X: number, OMEGA_Y: number, OMEGA_Z: number, SPEED: number, HEADING: number, LATERAL_G: number, LONGITUDINAL_G: number, TURRETOffset: flatbuffers.Offset, DRIVETRAINOffset: flatbuffers.Offset, SUSPENSION_LFOffset: flatbuffers.Offset, SUSPENSION_RFOffset: flatbuffers.Offset, SUSPENSION_LROffset: flatbuffers.Offset, SUSPENSION_RROffset: flatbuffers.Offset, VEHICLE_TYPE: number, DRIVE_TYPE: number, ENGINE_RUNNING: number, LIGHTS: number, FUEL_LEVEL: number, CENTRAL_BODYOffset: flatbuffers.Offset, REFERENCE_FRAMEOffset: flatbuffers.Offset, POWER_SOURCE: gvhPowerSource, BATTERY_SOC: number, CONTROL_MODE: gvhControlMode, CREW_ONBOARD: number, NAV_SOLUTION_SOURCE: gvhNavSolutionSource, DEVELOPMENT_STATUS: gvhDevelopmentStatus): flatbuffers.Offset;
    unpack(): GVHT;
    unpackTo(_o: GVHT): void;
}
export declare class GVHT implements flatbuffers.IGeneratedObject {
    POSITION_X: number;
    POSITION_Y: number;
    POSITION_Z: number;
    VELOCITY_X: number;
    VELOCITY_Y: number;
    VELOCITY_Z: number;
    ATTITUDE_X: number;
    ATTITUDE_Y: number;
    ATTITUDE_Z: number;
    ATTITUDE_W: number;
    OMEGA_X: number;
    OMEGA_Y: number;
    OMEGA_Z: number;
    SPEED: number;
    HEADING: number;
    LATERAL_G: number;
    LONGITUDINAL_G: number;
    TURRET: string | Uint8Array | null;
    DRIVETRAIN: string | Uint8Array | null;
    SUSPENSION_LF: string | Uint8Array | null;
    SUSPENSION_RF: string | Uint8Array | null;
    SUSPENSION_LR: string | Uint8Array | null;
    SUSPENSION_RR: string | Uint8Array | null;
    VEHICLE_TYPE: number;
    DRIVE_TYPE: number;
    ENGINE_RUNNING: number;
    LIGHTS: number;
    FUEL_LEVEL: number;
    CENTRAL_BODY: string | Uint8Array | null;
    REFERENCE_FRAME: string | Uint8Array | null;
    POWER_SOURCE: gvhPowerSource;
    BATTERY_SOC: number;
    CONTROL_MODE: gvhControlMode;
    CREW_ONBOARD: number;
    NAV_SOLUTION_SOURCE: gvhNavSolutionSource;
    DEVELOPMENT_STATUS: gvhDevelopmentStatus;
    constructor(POSITION_X?: number, POSITION_Y?: number, POSITION_Z?: number, VELOCITY_X?: number, VELOCITY_Y?: number, VELOCITY_Z?: number, ATTITUDE_X?: number, ATTITUDE_Y?: number, ATTITUDE_Z?: number, ATTITUDE_W?: number, OMEGA_X?: number, OMEGA_Y?: number, OMEGA_Z?: number, SPEED?: number, HEADING?: number, LATERAL_G?: number, LONGITUDINAL_G?: number, TURRET?: string | Uint8Array | null, DRIVETRAIN?: string | Uint8Array | null, SUSPENSION_LF?: string | Uint8Array | null, SUSPENSION_RF?: string | Uint8Array | null, SUSPENSION_LR?: string | Uint8Array | null, SUSPENSION_RR?: string | Uint8Array | null, VEHICLE_TYPE?: number, DRIVE_TYPE?: number, ENGINE_RUNNING?: number, LIGHTS?: number, FUEL_LEVEL?: number, CENTRAL_BODY?: string | Uint8Array | null, REFERENCE_FRAME?: string | Uint8Array | null, POWER_SOURCE?: gvhPowerSource, BATTERY_SOC?: number, CONTROL_MODE?: gvhControlMode, CREW_ONBOARD?: number, NAV_SOLUTION_SOURCE?: gvhNavSolutionSource, DEVELOPMENT_STATUS?: gvhDevelopmentStatus);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=GVH.d.ts.map