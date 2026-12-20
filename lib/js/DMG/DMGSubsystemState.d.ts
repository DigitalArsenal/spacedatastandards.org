import * as flatbuffers from 'flatbuffers';
import { DestructionCause } from './DestructionCause.js';
import { ModuleState } from './ModuleState.js';
import { ModuleType } from './ModuleType.js';
/**
 * Per-subsystem health and degradation record (ground, air, naval, or spacecraft).
 */
export declare class DMGSubsystemState implements flatbuffers.IUnpackableObject<DMGSubsystemStateT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): DMGSubsystemState;
    static getRootAsDMGSubsystemState(bb: flatbuffers.ByteBuffer, obj?: DMGSubsystemState): DMGSubsystemState;
    static getSizePrefixedRootAsDMGSubsystemState(bb: flatbuffers.ByteBuffer, obj?: DMGSubsystemState): DMGSubsystemState;
    /**
     * Subsystem or component type.
     */
    SUBSYSTEM(): ModuleType;
    /**
     * Operational health state.
     */
    STATE(): ModuleState;
    /**
     * Remaining integrity in basis points [0..10000] (10000 = 100% nominal).
     */
    HEALTH_BPS(): number;
    /**
     * Primary cause of damage or degradation.
     */
    CAUSE(): DestructionCause;
    /**
     * Optional originating adjudication event CID ($ADJ).
     */
    EVENT_CID(): string | null;
    EVENT_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional human-readable subsystem label or instance index.
     */
    LABEL(): string | null;
    LABEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startDMGSubsystemState(builder: flatbuffers.Builder): void;
    static addSubsystem(builder: flatbuffers.Builder, SUBSYSTEM: ModuleType): void;
    static addState(builder: flatbuffers.Builder, STATE: ModuleState): void;
    static addHealthBps(builder: flatbuffers.Builder, HEALTH_BPS: number): void;
    static addCause(builder: flatbuffers.Builder, CAUSE: DestructionCause): void;
    static addEventCid(builder: flatbuffers.Builder, EVENT_CIDOffset: flatbuffers.Offset): void;
    static addLabel(builder: flatbuffers.Builder, LABELOffset: flatbuffers.Offset): void;
    static endDMGSubsystemState(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createDMGSubsystemState(builder: flatbuffers.Builder, SUBSYSTEM: ModuleType, STATE: ModuleState, HEALTH_BPS: number, CAUSE: DestructionCause, EVENT_CIDOffset: flatbuffers.Offset, LABELOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): DMGSubsystemStateT;
    unpackTo(_o: DMGSubsystemStateT): void;
}
export declare class DMGSubsystemStateT implements flatbuffers.IGeneratedObject {
    SUBSYSTEM: ModuleType;
    STATE: ModuleState;
    HEALTH_BPS: number;
    CAUSE: DestructionCause;
    EVENT_CID: string | Uint8Array | null;
    LABEL: string | Uint8Array | null;
    constructor(SUBSYSTEM?: ModuleType, STATE?: ModuleState, HEALTH_BPS?: number, CAUSE?: DestructionCause, EVENT_CID?: string | Uint8Array | null, LABEL?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=DMGSubsystemState.d.ts.map