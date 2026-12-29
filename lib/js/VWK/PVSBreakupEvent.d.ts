import * as flatbuffers from 'flatbuffers';
import { PVSVector, PVSVectorT } from './PVSVector.js';
import { pvsBreakupCause } from './pvsBreakupCause.js';
/**
 * Lightweight breakup trigger emitted on 120 Hz $PVS; downstream blast/damage modules emit full $BLT/$DMG.
 */
export declare class PVSBreakupEvent implements flatbuffers.IUnpackableObject<PVSBreakupEventT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVSBreakupEvent;
    static getRootAsPVSBreakupEvent(bb: flatbuffers.ByteBuffer, obj?: PVSBreakupEvent): PVSBreakupEvent;
    static getSizePrefixedRootAsPVSBreakupEvent(bb: flatbuffers.ByteBuffer, obj?: PVSBreakupEvent): PVSBreakupEvent;
    EVENT_ID(): string;
    EVENT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    CAUSE(): pvsBreakupCause;
    /**
     * Part instance ID where structural or thermal failure initiated.
     */
    FAILED_PART_ID(): string | null;
    FAILED_PART_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Location and velocity of breakup in center fixed axes, m and m/s.
     */
    POSITION_FIXED_M(obj?: PVSVector): PVSVector | null;
    VELOCITY_FIXED_M_S(obj?: PVSVector): PVSVector | null;
    /**
     * Remaining liquid/solid propellant mass available for deflagration ($BLT), kg.
     */
    PROPELLANT_MASS_KG(): number;
    /**
     * Propellant chemistry label (e.g. "LOX/RP-1", "LOX/CH4", "LOX/LH2", "APCP").
     */
    PROPELLANT_TYPE(): string | null;
    PROPELLANT_TYPE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Peak impact or overload energy, J.
     */
    FAILURE_ENERGY_J(): number;
    EVENT_SIM_TIME_S(): number;
    static startPVSBreakupEvent(builder: flatbuffers.Builder): void;
    static addEventId(builder: flatbuffers.Builder, EVENT_IDOffset: flatbuffers.Offset): void;
    static addCause(builder: flatbuffers.Builder, CAUSE: pvsBreakupCause): void;
    static addFailedPartId(builder: flatbuffers.Builder, FAILED_PART_IDOffset: flatbuffers.Offset): void;
    static addPositionFixedM(builder: flatbuffers.Builder, POSITION_FIXED_MOffset: flatbuffers.Offset): void;
    static addVelocityFixedMS(builder: flatbuffers.Builder, VELOCITY_FIXED_M_SOffset: flatbuffers.Offset): void;
    static addPropellantMassKg(builder: flatbuffers.Builder, PROPELLANT_MASS_KG: number): void;
    static addPropellantType(builder: flatbuffers.Builder, PROPELLANT_TYPEOffset: flatbuffers.Offset): void;
    static addFailureEnergyJ(builder: flatbuffers.Builder, FAILURE_ENERGY_J: number): void;
    static addEventSimTimeS(builder: flatbuffers.Builder, EVENT_SIM_TIME_S: number): void;
    static endPVSBreakupEvent(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): PVSBreakupEventT;
    unpackTo(_o: PVSBreakupEventT): void;
}
export declare class PVSBreakupEventT implements flatbuffers.IGeneratedObject {
    EVENT_ID: string | Uint8Array | null;
    CAUSE: pvsBreakupCause;
    FAILED_PART_ID: string | Uint8Array | null;
    POSITION_FIXED_M: PVSVectorT | null;
    VELOCITY_FIXED_M_S: PVSVectorT | null;
    PROPELLANT_MASS_KG: number;
    PROPELLANT_TYPE: string | Uint8Array | null;
    FAILURE_ENERGY_J: number;
    EVENT_SIM_TIME_S: number;
    constructor(EVENT_ID?: string | Uint8Array | null, CAUSE?: pvsBreakupCause, FAILED_PART_ID?: string | Uint8Array | null, POSITION_FIXED_M?: PVSVectorT | null, VELOCITY_FIXED_M_S?: PVSVectorT | null, PROPELLANT_MASS_KG?: number, PROPELLANT_TYPE?: string | Uint8Array | null, FAILURE_ENERGY_J?: number, EVENT_SIM_TIME_S?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVSBreakupEvent.d.ts.map