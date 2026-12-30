import * as flatbuffers from 'flatbuffers';
import { GNCBindingContext, GNCBindingContextT } from './GNCBindingContext.js';
import { GNCModeRule, GNCModeRuleT } from './GNCModeRule.js';
import { GNCModeTransition, GNCModeTransitionT } from './GNCModeTransition.js';
import { GNCSafetyEvidence, GNCSafetyEvidenceT } from './GNCSafetyEvidence.js';
import { gncAttitudeLaw } from './gncAttitudeLaw.js';
import { gncAutonomyLevel } from './gncAutonomyLevel.js';
import { gncEnvelopeKind } from './gncEnvelopeKind.js';
import { gncGateStatus } from './gncGateStatus.js';
import { gncNavSensorType } from './gncNavSensorType.js';
import { gncPointingReference } from './gncPointingReference.js';
/**
 * Closed-Loop GNC Boundary record.
 */
export declare class GNC implements flatbuffers.IUnpackableObject<GNCT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): GNC;
    static getRootAsGNC(bb: flatbuffers.ByteBuffer, obj?: GNC): GNC;
    static getSizePrefixedRootAsGNC(bb: flatbuffers.ByteBuffer, obj?: GNC): GNC;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    INVOCATION_ID(): string | null;
    INVOCATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    OBJECT_ID(): string | null;
    OBJECT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    STACK_ID(): string | null;
    STACK_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    PROFILE_ID(): string | null;
    PROFILE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    ENVELOPE_KIND(): gncEnvelopeKind;
    ATTITUDE_LAW(): gncAttitudeLaw;
    POINTING_REF(): gncPointingReference;
    GATE_STATUS(): gncGateStatus;
    ACTIVE_MODE(): string | null;
    ACTIVE_MODE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    INVOCATION_TIME_NS(): bigint;
    DT_S(): number;
    THRUST_ALIGN_TOL_RAD(): number;
    POINTING_ERROR_RAD(): number;
    FUEL_RESERVE_MIN_KG(): number;
    KEEP_OUT_RADIUS_M(): number;
    BURN_REQUESTED(): boolean;
    BURN_APPLIED(): boolean;
    CMD_ACCEL_ECI_X_M_S2(): number;
    CMD_ACCEL_ECI_Y_M_S2(): number;
    CMD_ACCEL_ECI_Z_M_S2(): number;
    CMD_TORQUE_BODY_X_NM(): number;
    CMD_TORQUE_BODY_Y_NM(): number;
    CMD_TORQUE_BODY_Z_NM(): number;
    STATE_HASH_SHA256(): string | null;
    STATE_HASH_SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    ERROR_CODE(): string | null;
    ERROR_CODE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    ERROR_MESSAGE(): string | null;
    ERROR_MESSAGE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    MODE_RULES(index: number, obj?: GNCModeRule): GNCModeRule | null;
    modeRulesLength(): number;
    TRANSITIONS(index: number, obj?: GNCModeTransition): GNCModeTransition | null;
    transitionsLength(): number;
    SAFETY_EVIDENCE(index: number, obj?: GNCSafetyEvidence): GNCSafetyEvidence | null;
    safetyEvidenceLength(): number;
    CHECKPOINT_BYTES(index: number): number | null;
    checkpointBytesLength(): number;
    checkpointBytesArray(): Uint8Array | null;
    /**
     * Optional external simulation bindings. Absent when none are configured.
     */
    BINDING_CONTEXT(obj?: GNCBindingContext): GNCBindingContext | null;
    /**
     * Who decides what the spacecraft does next.
     */
    AUTONOMY_LEVEL(): gncAutonomyLevel;
    /**
     * Sensors the navigation solution of this invocation uses. Absent = not stated.
     */
    NAV_SENSOR_TYPES(index: number): gncNavSensorType | null;
    navSensorTypesLength(): number;
    navSensorTypesArray(): Int8Array | null;
    /**
     * Body the spacecraft operates at or navigates by, e.g. "65803 Didymos",
     * "Dimorphos". Empty = not stated.
     */
    TARGET_BODY_ID(): string | null;
    TARGET_BODY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startGNC(builder: flatbuffers.Builder): void;
    static addInvocationId(builder: flatbuffers.Builder, INVOCATION_IDOffset: flatbuffers.Offset): void;
    static addObjectId(builder: flatbuffers.Builder, OBJECT_IDOffset: flatbuffers.Offset): void;
    static addStackId(builder: flatbuffers.Builder, STACK_IDOffset: flatbuffers.Offset): void;
    static addProfileId(builder: flatbuffers.Builder, PROFILE_IDOffset: flatbuffers.Offset): void;
    static addEnvelopeKind(builder: flatbuffers.Builder, ENVELOPE_KIND: gncEnvelopeKind): void;
    static addAttitudeLaw(builder: flatbuffers.Builder, ATTITUDE_LAW: gncAttitudeLaw): void;
    static addPointingRef(builder: flatbuffers.Builder, POINTING_REF: gncPointingReference): void;
    static addGateStatus(builder: flatbuffers.Builder, GATE_STATUS: gncGateStatus): void;
    static addActiveMode(builder: flatbuffers.Builder, ACTIVE_MODEOffset: flatbuffers.Offset): void;
    static addInvocationTimeNs(builder: flatbuffers.Builder, INVOCATION_TIME_NS: bigint): void;
    static addDtS(builder: flatbuffers.Builder, DT_S: number): void;
    static addThrustAlignTolRad(builder: flatbuffers.Builder, THRUST_ALIGN_TOL_RAD: number): void;
    static addPointingErrorRad(builder: flatbuffers.Builder, POINTING_ERROR_RAD: number): void;
    static addFuelReserveMinKg(builder: flatbuffers.Builder, FUEL_RESERVE_MIN_KG: number): void;
    static addKeepOutRadiusM(builder: flatbuffers.Builder, KEEP_OUT_RADIUS_M: number): void;
    static addBurnRequested(builder: flatbuffers.Builder, BURN_REQUESTED: boolean): void;
    static addBurnApplied(builder: flatbuffers.Builder, BURN_APPLIED: boolean): void;
    static addCmdAccelEciXMS2(builder: flatbuffers.Builder, CMD_ACCEL_ECI_X_M_S2: number): void;
    static addCmdAccelEciYMS2(builder: flatbuffers.Builder, CMD_ACCEL_ECI_Y_M_S2: number): void;
    static addCmdAccelEciZMS2(builder: flatbuffers.Builder, CMD_ACCEL_ECI_Z_M_S2: number): void;
    static addCmdTorqueBodyXNm(builder: flatbuffers.Builder, CMD_TORQUE_BODY_X_NM: number): void;
    static addCmdTorqueBodyYNm(builder: flatbuffers.Builder, CMD_TORQUE_BODY_Y_NM: number): void;
    static addCmdTorqueBodyZNm(builder: flatbuffers.Builder, CMD_TORQUE_BODY_Z_NM: number): void;
    static addStateHashSha256(builder: flatbuffers.Builder, STATE_HASH_SHA256Offset: flatbuffers.Offset): void;
    static addErrorCode(builder: flatbuffers.Builder, ERROR_CODEOffset: flatbuffers.Offset): void;
    static addErrorMessage(builder: flatbuffers.Builder, ERROR_MESSAGEOffset: flatbuffers.Offset): void;
    static addModeRules(builder: flatbuffers.Builder, MODE_RULESOffset: flatbuffers.Offset): void;
    static createModeRulesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startModeRulesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addTransitions(builder: flatbuffers.Builder, TRANSITIONSOffset: flatbuffers.Offset): void;
    static createTransitionsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startTransitionsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSafetyEvidence(builder: flatbuffers.Builder, SAFETY_EVIDENCEOffset: flatbuffers.Offset): void;
    static createSafetyEvidenceVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSafetyEvidenceVector(builder: flatbuffers.Builder, numElems: number): void;
    static addCheckpointBytes(builder: flatbuffers.Builder, CHECKPOINT_BYTESOffset: flatbuffers.Offset): void;
    static createCheckpointBytesVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startCheckpointBytesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addBindingContext(builder: flatbuffers.Builder, BINDING_CONTEXTOffset: flatbuffers.Offset): void;
    static addAutonomyLevel(builder: flatbuffers.Builder, AUTONOMY_LEVEL: gncAutonomyLevel): void;
    static addNavSensorTypes(builder: flatbuffers.Builder, NAV_SENSOR_TYPESOffset: flatbuffers.Offset): void;
    static createNavSensorTypesVector(builder: flatbuffers.Builder, data: gncNavSensorType[]): flatbuffers.Offset;
    static startNavSensorTypesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addTargetBodyId(builder: flatbuffers.Builder, TARGET_BODY_IDOffset: flatbuffers.Offset): void;
    static endGNC(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishGNCBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedGNCBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): GNCT;
    unpackTo(_o: GNCT): void;
}
export declare class GNCT implements flatbuffers.IGeneratedObject {
    INVOCATION_ID: string | Uint8Array | null;
    OBJECT_ID: string | Uint8Array | null;
    STACK_ID: string | Uint8Array | null;
    PROFILE_ID: string | Uint8Array | null;
    ENVELOPE_KIND: gncEnvelopeKind;
    ATTITUDE_LAW: gncAttitudeLaw;
    POINTING_REF: gncPointingReference;
    GATE_STATUS: gncGateStatus;
    ACTIVE_MODE: string | Uint8Array | null;
    INVOCATION_TIME_NS: bigint;
    DT_S: number;
    THRUST_ALIGN_TOL_RAD: number;
    POINTING_ERROR_RAD: number;
    FUEL_RESERVE_MIN_KG: number;
    KEEP_OUT_RADIUS_M: number;
    BURN_REQUESTED: boolean;
    BURN_APPLIED: boolean;
    CMD_ACCEL_ECI_X_M_S2: number;
    CMD_ACCEL_ECI_Y_M_S2: number;
    CMD_ACCEL_ECI_Z_M_S2: number;
    CMD_TORQUE_BODY_X_NM: number;
    CMD_TORQUE_BODY_Y_NM: number;
    CMD_TORQUE_BODY_Z_NM: number;
    STATE_HASH_SHA256: string | Uint8Array | null;
    ERROR_CODE: string | Uint8Array | null;
    ERROR_MESSAGE: string | Uint8Array | null;
    MODE_RULES: (GNCModeRuleT)[];
    TRANSITIONS: (GNCModeTransitionT)[];
    SAFETY_EVIDENCE: (GNCSafetyEvidenceT)[];
    CHECKPOINT_BYTES: (number)[];
    BINDING_CONTEXT: GNCBindingContextT | null;
    AUTONOMY_LEVEL: gncAutonomyLevel;
    NAV_SENSOR_TYPES: (gncNavSensorType)[];
    TARGET_BODY_ID: string | Uint8Array | null;
    constructor(INVOCATION_ID?: string | Uint8Array | null, OBJECT_ID?: string | Uint8Array | null, STACK_ID?: string | Uint8Array | null, PROFILE_ID?: string | Uint8Array | null, ENVELOPE_KIND?: gncEnvelopeKind, ATTITUDE_LAW?: gncAttitudeLaw, POINTING_REF?: gncPointingReference, GATE_STATUS?: gncGateStatus, ACTIVE_MODE?: string | Uint8Array | null, INVOCATION_TIME_NS?: bigint, DT_S?: number, THRUST_ALIGN_TOL_RAD?: number, POINTING_ERROR_RAD?: number, FUEL_RESERVE_MIN_KG?: number, KEEP_OUT_RADIUS_M?: number, BURN_REQUESTED?: boolean, BURN_APPLIED?: boolean, CMD_ACCEL_ECI_X_M_S2?: number, CMD_ACCEL_ECI_Y_M_S2?: number, CMD_ACCEL_ECI_Z_M_S2?: number, CMD_TORQUE_BODY_X_NM?: number, CMD_TORQUE_BODY_Y_NM?: number, CMD_TORQUE_BODY_Z_NM?: number, STATE_HASH_SHA256?: string | Uint8Array | null, ERROR_CODE?: string | Uint8Array | null, ERROR_MESSAGE?: string | Uint8Array | null, MODE_RULES?: (GNCModeRuleT)[], TRANSITIONS?: (GNCModeTransitionT)[], SAFETY_EVIDENCE?: (GNCSafetyEvidenceT)[], CHECKPOINT_BYTES?: (number)[], BINDING_CONTEXT?: GNCBindingContextT | null, AUTONOMY_LEVEL?: gncAutonomyLevel, NAV_SENSOR_TYPES?: (gncNavSensorType)[], TARGET_BODY_ID?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=GNC.d.ts.map