import * as flatbuffers from 'flatbuffers';
import { PVSQuaternion, PVSQuaternionT } from './PVSQuaternion.js';
import { PVSVector, PVSVectorT } from './PVSVector.js';
/**
 * Event emitted when a stage, strap-on booster, or fairing half separates into a live child actor.
 */
export declare class PVSStageSeparationEvent implements flatbuffers.IUnpackableObject<PVSStageSeparationEventT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVSStageSeparationEvent;
    static getRootAsPVSStageSeparationEvent(bb: flatbuffers.ByteBuffer, obj?: PVSStageSeparationEvent): PVSStageSeparationEvent;
    static getSizePrefixedRootAsPVSStageSeparationEvent(bb: flatbuffers.ByteBuffer, obj?: PVSStageSeparationEvent): PVSStageSeparationEvent;
    /**
     * Unique identifier for the newly spawned child actor.
     */
    CHILD_ACTOR_ID(): string;
    CHILD_ACTOR_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Part or sub-assembly ID within the parent $VAS/$VAM.
     */
    SUBASSEMBLY_ID(): string | null;
    SUBASSEMBLY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Stage index that separated.
     */
    STAGE_INDEX(): number;
    /**
     * Initial state of the child actor in the center's fixed frame, m and m/s.
     */
    POSITION_FIXED_M(obj?: PVSVector): PVSVector | null;
    VELOCITY_FIXED_M_S(obj?: PVSVector): PVSVector | null;
    BODY_TO_FIXED(obj?: PVSQuaternion): PVSQuaternion | null;
    BODY_RATES_FIXED_RAD_S(obj?: PVSVector): PVSVector | null;
    /**
     * Remaining dry and propellant mass of the separated sub-stack, kg.
     */
    DRY_MASS_KG(): number;
    PROPELLANT_MASS_KG(): number;
    /**
     * Separation epoch in simulation seconds.
     */
    EVENT_SIM_TIME_S(): number;
    static startPVSStageSeparationEvent(builder: flatbuffers.Builder): void;
    static addChildActorId(builder: flatbuffers.Builder, CHILD_ACTOR_IDOffset: flatbuffers.Offset): void;
    static addSubassemblyId(builder: flatbuffers.Builder, SUBASSEMBLY_IDOffset: flatbuffers.Offset): void;
    static addStageIndex(builder: flatbuffers.Builder, STAGE_INDEX: number): void;
    static addPositionFixedM(builder: flatbuffers.Builder, POSITION_FIXED_MOffset: flatbuffers.Offset): void;
    static addVelocityFixedMS(builder: flatbuffers.Builder, VELOCITY_FIXED_M_SOffset: flatbuffers.Offset): void;
    static addBodyToFixed(builder: flatbuffers.Builder, BODY_TO_FIXEDOffset: flatbuffers.Offset): void;
    static addBodyRatesFixedRadS(builder: flatbuffers.Builder, BODY_RATES_FIXED_RAD_SOffset: flatbuffers.Offset): void;
    static addDryMassKg(builder: flatbuffers.Builder, DRY_MASS_KG: number): void;
    static addPropellantMassKg(builder: flatbuffers.Builder, PROPELLANT_MASS_KG: number): void;
    static addEventSimTimeS(builder: flatbuffers.Builder, EVENT_SIM_TIME_S: number): void;
    static endPVSStageSeparationEvent(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): PVSStageSeparationEventT;
    unpackTo(_o: PVSStageSeparationEventT): void;
}
export declare class PVSStageSeparationEventT implements flatbuffers.IGeneratedObject {
    CHILD_ACTOR_ID: string | Uint8Array | null;
    SUBASSEMBLY_ID: string | Uint8Array | null;
    STAGE_INDEX: number;
    POSITION_FIXED_M: PVSVectorT | null;
    VELOCITY_FIXED_M_S: PVSVectorT | null;
    BODY_TO_FIXED: PVSQuaternionT | null;
    BODY_RATES_FIXED_RAD_S: PVSVectorT | null;
    DRY_MASS_KG: number;
    PROPELLANT_MASS_KG: number;
    EVENT_SIM_TIME_S: number;
    constructor(CHILD_ACTOR_ID?: string | Uint8Array | null, SUBASSEMBLY_ID?: string | Uint8Array | null, STAGE_INDEX?: number, POSITION_FIXED_M?: PVSVectorT | null, VELOCITY_FIXED_M_S?: PVSVectorT | null, BODY_TO_FIXED?: PVSQuaternionT | null, BODY_RATES_FIXED_RAD_S?: PVSVectorT | null, DRY_MASS_KG?: number, PROPELLANT_MASS_KG?: number, EVENT_SIM_TIME_S?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVSStageSeparationEvent.d.ts.map