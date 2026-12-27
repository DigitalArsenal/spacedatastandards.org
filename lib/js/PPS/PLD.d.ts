import * as flatbuffers from 'flatbuffers';
import { ComputePayload, ComputePayloadT } from './ComputePayload.js';
import { IDM, IDMT } from './IDM.js';
import { MissionRoleAssignment, MissionRoleAssignmentT } from './MissionRoleAssignment.js';
import { PldHostInterface, PldHostInterfaceT } from './PldHostInterface.js';
import { pldMissionRole } from './pldMissionRole.js';
import { pldThermalSurvivalArch } from './pldThermalSurvivalArch.js';
/**
 * Payload Information
 */
export declare class PLD implements flatbuffers.IUnpackableObject<PLDT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PLD;
    static getRootAsPLD(bb: flatbuffers.ByteBuffer, obj?: PLD): PLD;
    static getSizePrefixedRootAsPLD(bb: flatbuffers.ByteBuffer, obj?: PLD): PLD;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    PAYLOAD_DURATION(): string | null;
    PAYLOAD_DURATION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    MASS_AT_LAUNCH(): number;
    DIMENSIONS(): string | null;
    DIMENSIONS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SOLAR_ARRAY_AREA(): number;
    SOLAR_ARRAY_DIMENSIONS(): string | null;
    SOLAR_ARRAY_DIMENSIONS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    NOMINAL_OPERATIONAL_LIFETIME(): string | null;
    NOMINAL_OPERATIONAL_LIFETIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    INSTRUMENTS(index: number, obj?: IDM): IDM | null;
    instrumentsLength(): number;
    /**
     * The computer, for a payload that computes in orbit
     */
    COMPUTE_PAYLOAD(obj?: ComputePayload): ComputePayload | null;
    /**
     * What the payload is for
     */
    PAYLOAD_ROLE(): pldMissionRole;
    /**
     * Longest time without sunlight it is rated to live through on the Moon, hours. A lunar night away
     * from the poles is about 354 h. NaN means not stated
     */
    LUNAR_NIGHT_SURVIVAL_HR(): number;
    /**
     * Lowest temperature at which it still works, K. NaN means not stated
     */
    MIN_OPERATING_TEMP_K(): number;
    /**
     * Electrical power it needs to live through the night, W. 0 needs none; NaN means not stated
     */
    NIGHT_KEEP_ALIVE_POWER_W(): number;
    /**
     * How it lives through the night
     */
    THERMAL_SURVIVAL_ARCH(): pldThermalSurvivalArch;
    /**
     * Every role with what it rests on. PAYLOAD_ROLE stays the one main role
     */
    MISSION_ROLE_ASSIGNMENTS(index: number, obj?: MissionRoleAssignment): MissionRoleAssignment | null;
    missionRoleAssignmentsLength(): number;
    /**
     * What it needs of the lander that carries it. Absent when it is not mounted on one, or not stated
     */
    HOST_INTERFACE(obj?: PldHostInterface): PldHostInterface | null;
    static startPLD(builder: flatbuffers.Builder): void;
    static addPayloadDuration(builder: flatbuffers.Builder, PAYLOAD_DURATIONOffset: flatbuffers.Offset): void;
    static addMassAtLaunch(builder: flatbuffers.Builder, MASS_AT_LAUNCH: number): void;
    static addDimensions(builder: flatbuffers.Builder, DIMENSIONSOffset: flatbuffers.Offset): void;
    static addSolarArrayArea(builder: flatbuffers.Builder, SOLAR_ARRAY_AREA: number): void;
    static addSolarArrayDimensions(builder: flatbuffers.Builder, SOLAR_ARRAY_DIMENSIONSOffset: flatbuffers.Offset): void;
    static addNominalOperationalLifetime(builder: flatbuffers.Builder, NOMINAL_OPERATIONAL_LIFETIMEOffset: flatbuffers.Offset): void;
    static addInstruments(builder: flatbuffers.Builder, INSTRUMENTSOffset: flatbuffers.Offset): void;
    static createInstrumentsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startInstrumentsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addComputePayload(builder: flatbuffers.Builder, COMPUTE_PAYLOADOffset: flatbuffers.Offset): void;
    static addPayloadRole(builder: flatbuffers.Builder, PAYLOAD_ROLE: pldMissionRole): void;
    static addLunarNightSurvivalHr(builder: flatbuffers.Builder, LUNAR_NIGHT_SURVIVAL_HR: number): void;
    static addMinOperatingTempK(builder: flatbuffers.Builder, MIN_OPERATING_TEMP_K: number): void;
    static addNightKeepAlivePowerW(builder: flatbuffers.Builder, NIGHT_KEEP_ALIVE_POWER_W: number): void;
    static addThermalSurvivalArch(builder: flatbuffers.Builder, THERMAL_SURVIVAL_ARCH: pldThermalSurvivalArch): void;
    static addMissionRoleAssignments(builder: flatbuffers.Builder, MISSION_ROLE_ASSIGNMENTSOffset: flatbuffers.Offset): void;
    static createMissionRoleAssignmentsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startMissionRoleAssignmentsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addHostInterface(builder: flatbuffers.Builder, HOST_INTERFACEOffset: flatbuffers.Offset): void;
    static endPLD(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishPLDBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedPLDBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): PLDT;
    unpackTo(_o: PLDT): void;
}
export declare class PLDT implements flatbuffers.IGeneratedObject {
    PAYLOAD_DURATION: string | Uint8Array | null;
    MASS_AT_LAUNCH: number;
    DIMENSIONS: string | Uint8Array | null;
    SOLAR_ARRAY_AREA: number;
    SOLAR_ARRAY_DIMENSIONS: string | Uint8Array | null;
    NOMINAL_OPERATIONAL_LIFETIME: string | Uint8Array | null;
    INSTRUMENTS: (IDMT)[];
    COMPUTE_PAYLOAD: ComputePayloadT | null;
    PAYLOAD_ROLE: pldMissionRole;
    LUNAR_NIGHT_SURVIVAL_HR: number;
    MIN_OPERATING_TEMP_K: number;
    NIGHT_KEEP_ALIVE_POWER_W: number;
    THERMAL_SURVIVAL_ARCH: pldThermalSurvivalArch;
    MISSION_ROLE_ASSIGNMENTS: (MissionRoleAssignmentT)[];
    HOST_INTERFACE: PldHostInterfaceT | null;
    constructor(PAYLOAD_DURATION?: string | Uint8Array | null, MASS_AT_LAUNCH?: number, DIMENSIONS?: string | Uint8Array | null, SOLAR_ARRAY_AREA?: number, SOLAR_ARRAY_DIMENSIONS?: string | Uint8Array | null, NOMINAL_OPERATIONAL_LIFETIME?: string | Uint8Array | null, INSTRUMENTS?: (IDMT)[], COMPUTE_PAYLOAD?: ComputePayloadT | null, PAYLOAD_ROLE?: pldMissionRole, LUNAR_NIGHT_SURVIVAL_HR?: number, MIN_OPERATING_TEMP_K?: number, NIGHT_KEEP_ALIVE_POWER_W?: number, THERMAL_SURVIVAL_ARCH?: pldThermalSurvivalArch, MISSION_ROLE_ASSIGNMENTS?: (MissionRoleAssignmentT)[], HOST_INTERFACE?: PldHostInterfaceT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PLD.d.ts.map