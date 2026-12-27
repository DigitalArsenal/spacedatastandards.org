import * as flatbuffers from 'flatbuffers';
import { DCKInterfaceSpec, DCKInterfaceSpecT } from './DCKInterfaceSpec.js';
import { DCKLandingLeg, DCKLandingLegT } from './DCKLandingLeg.js';
import { DCKPortSpec, DCKPortSpecT } from './DCKPortSpec.js';
import { DCKSample, DCKSampleT } from './DCKSample.js';
import { SurfaceMatingInterface, SurfaceMatingInterfaceT } from './SurfaceMatingInterface.js';
import { dckDockingPhase } from './dckDockingPhase.js';
import { dckMode } from './dckMode.js';
import { dckTouchdownClass } from './dckTouchdownClass.js';
/**
 * Contact Mechanics record.
 */
export declare class DCK implements flatbuffers.IUnpackableObject<DCKT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): DCK;
    static getRootAsDCK(bb: flatbuffers.ByteBuffer, obj?: DCK): DCK;
    static getSizePrefixedRootAsDCK(bb: flatbuffers.ByteBuffer, obj?: DCK): DCK;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    CASE_ID(): string | null;
    CASE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    CONTACT_MODE(): dckMode;
    FINAL_DOCKING_PHASE(): dckDockingPhase;
    TOUCHDOWN_CLASS(): dckTouchdownClass;
    MAX_STEP_S(): number;
    DURATION_S(): number;
    FIRST_CONTACT_TIME_S(): number;
    HAS_FIRST_CONTACT(): boolean;
    SOFT_CAPTURE_TIME_S(): number;
    HARD_MATE_TIME_S(): number;
    PEAK_INTERFACE_FORCE_N(): number;
    PEAK_BODY_TORQUE_NM(): number;
    JOINED_MASS_KG(): number;
    LINEAR_MOMENTUM_DRIFT_NS(): number;
    ANGULAR_MOMENTUM_DRIFT_NMS(): number;
    ERROR_CODE(): string | null;
    ERROR_CODE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    ERROR_MESSAGE(): string | null;
    ERROR_MESSAGE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    PROBE_PORT(obj?: DCKPortSpec): DCKPortSpec | null;
    RECEIVER_PORT(obj?: DCKPortSpec): DCKPortSpec | null;
    INTERFACE_SPEC(obj?: DCKInterfaceSpec): DCKInterfaceSpec | null;
    JOINED_INERTIA_KG_M2(index: number): number | null;
    joinedInertiaKgM2Length(): number;
    joinedInertiaKgM2Array(): Float64Array | null;
    LANDING_LEGS(index: number, obj?: DCKLandingLeg): DCKLandingLeg | null;
    landingLegsLength(): number;
    SAMPLES(index: number, obj?: DCKSample): DCKSample | null;
    samplesLength(): number;
    /**
     * Interface between two elements on the surface of a body. A record that only
     * describes such an interface sets CONTACT_MODE to UNSPECIFIED, because the
     * default is COOPERATIVE_DOCKING. Absent when not stated.
     */
    SURFACE_MATING(obj?: SurfaceMatingInterface): SurfaceMatingInterface | null;
    static startDCK(builder: flatbuffers.Builder): void;
    static addCaseId(builder: flatbuffers.Builder, CASE_IDOffset: flatbuffers.Offset): void;
    static addContactMode(builder: flatbuffers.Builder, CONTACT_MODE: dckMode): void;
    static addFinalDockingPhase(builder: flatbuffers.Builder, FINAL_DOCKING_PHASE: dckDockingPhase): void;
    static addTouchdownClass(builder: flatbuffers.Builder, TOUCHDOWN_CLASS: dckTouchdownClass): void;
    static addMaxStepS(builder: flatbuffers.Builder, MAX_STEP_S: number): void;
    static addDurationS(builder: flatbuffers.Builder, DURATION_S: number): void;
    static addFirstContactTimeS(builder: flatbuffers.Builder, FIRST_CONTACT_TIME_S: number): void;
    static addHasFirstContact(builder: flatbuffers.Builder, HAS_FIRST_CONTACT: boolean): void;
    static addSoftCaptureTimeS(builder: flatbuffers.Builder, SOFT_CAPTURE_TIME_S: number): void;
    static addHardMateTimeS(builder: flatbuffers.Builder, HARD_MATE_TIME_S: number): void;
    static addPeakInterfaceForceN(builder: flatbuffers.Builder, PEAK_INTERFACE_FORCE_N: number): void;
    static addPeakBodyTorqueNm(builder: flatbuffers.Builder, PEAK_BODY_TORQUE_NM: number): void;
    static addJoinedMassKg(builder: flatbuffers.Builder, JOINED_MASS_KG: number): void;
    static addLinearMomentumDriftNs(builder: flatbuffers.Builder, LINEAR_MOMENTUM_DRIFT_NS: number): void;
    static addAngularMomentumDriftNms(builder: flatbuffers.Builder, ANGULAR_MOMENTUM_DRIFT_NMS: number): void;
    static addErrorCode(builder: flatbuffers.Builder, ERROR_CODEOffset: flatbuffers.Offset): void;
    static addErrorMessage(builder: flatbuffers.Builder, ERROR_MESSAGEOffset: flatbuffers.Offset): void;
    static addProbePort(builder: flatbuffers.Builder, PROBE_PORTOffset: flatbuffers.Offset): void;
    static addReceiverPort(builder: flatbuffers.Builder, RECEIVER_PORTOffset: flatbuffers.Offset): void;
    static addInterfaceSpec(builder: flatbuffers.Builder, INTERFACE_SPECOffset: flatbuffers.Offset): void;
    static addJoinedInertiaKgM2(builder: flatbuffers.Builder, JOINED_INERTIA_KG_M2Offset: flatbuffers.Offset): void;
    static createJoinedInertiaKgM2Vector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createJoinedInertiaKgM2Vector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startJoinedInertiaKgM2Vector(builder: flatbuffers.Builder, numElems: number): void;
    static addLandingLegs(builder: flatbuffers.Builder, LANDING_LEGSOffset: flatbuffers.Offset): void;
    static createLandingLegsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startLandingLegsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSamples(builder: flatbuffers.Builder, SAMPLESOffset: flatbuffers.Offset): void;
    static createSamplesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSamplesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSurfaceMating(builder: flatbuffers.Builder, SURFACE_MATINGOffset: flatbuffers.Offset): void;
    static endDCK(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishDCKBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedDCKBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): DCKT;
    unpackTo(_o: DCKT): void;
}
export declare class DCKT implements flatbuffers.IGeneratedObject {
    CASE_ID: string | Uint8Array | null;
    CONTACT_MODE: dckMode;
    FINAL_DOCKING_PHASE: dckDockingPhase;
    TOUCHDOWN_CLASS: dckTouchdownClass;
    MAX_STEP_S: number;
    DURATION_S: number;
    FIRST_CONTACT_TIME_S: number;
    HAS_FIRST_CONTACT: boolean;
    SOFT_CAPTURE_TIME_S: number;
    HARD_MATE_TIME_S: number;
    PEAK_INTERFACE_FORCE_N: number;
    PEAK_BODY_TORQUE_NM: number;
    JOINED_MASS_KG: number;
    LINEAR_MOMENTUM_DRIFT_NS: number;
    ANGULAR_MOMENTUM_DRIFT_NMS: number;
    ERROR_CODE: string | Uint8Array | null;
    ERROR_MESSAGE: string | Uint8Array | null;
    PROBE_PORT: DCKPortSpecT | null;
    RECEIVER_PORT: DCKPortSpecT | null;
    INTERFACE_SPEC: DCKInterfaceSpecT | null;
    JOINED_INERTIA_KG_M2: (number)[];
    LANDING_LEGS: (DCKLandingLegT)[];
    SAMPLES: (DCKSampleT)[];
    SURFACE_MATING: SurfaceMatingInterfaceT | null;
    constructor(CASE_ID?: string | Uint8Array | null, CONTACT_MODE?: dckMode, FINAL_DOCKING_PHASE?: dckDockingPhase, TOUCHDOWN_CLASS?: dckTouchdownClass, MAX_STEP_S?: number, DURATION_S?: number, FIRST_CONTACT_TIME_S?: number, HAS_FIRST_CONTACT?: boolean, SOFT_CAPTURE_TIME_S?: number, HARD_MATE_TIME_S?: number, PEAK_INTERFACE_FORCE_N?: number, PEAK_BODY_TORQUE_NM?: number, JOINED_MASS_KG?: number, LINEAR_MOMENTUM_DRIFT_NS?: number, ANGULAR_MOMENTUM_DRIFT_NMS?: number, ERROR_CODE?: string | Uint8Array | null, ERROR_MESSAGE?: string | Uint8Array | null, PROBE_PORT?: DCKPortSpecT | null, RECEIVER_PORT?: DCKPortSpecT | null, INTERFACE_SPEC?: DCKInterfaceSpecT | null, JOINED_INERTIA_KG_M2?: (number)[], LANDING_LEGS?: (DCKLandingLegT)[], SAMPLES?: (DCKSampleT)[], SURFACE_MATING?: SurfaceMatingInterfaceT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=DCK.d.ts.map