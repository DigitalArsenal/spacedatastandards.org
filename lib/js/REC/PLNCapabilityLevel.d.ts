import * as flatbuffers from 'flatbuffers';
import { plnCapability } from './plnCapability.js';
/**
 * The minimum essential level of one capability in one phase.
 */
export declare class PLNCapabilityLevel implements flatbuffers.IUnpackableObject<PLNCapabilityLevelT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PLNCapabilityLevel;
    static getRootAsPLNCapabilityLevel(bb: flatbuffers.ByteBuffer, obj?: PLNCapabilityLevel): PLNCapabilityLevel;
    static getSizePrefixedRootAsPLNCapabilityLevel(bb: flatbuffers.ByteBuffer, obj?: PLNCapabilityLevel): PLNCapabilityLevel;
    CAPABILITY(): plnCapability;
    /**
     * PLNTask.ID of the task whose measure gives this capability's computed level.
     */
    TASK_ID(): string | null;
    TASK_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Minimum essential value of that task's measure in this phase, in the units its MOP_KIND
     * states. NaN: the capability is essential and no threshold is stated.
     */
    MIN_ESSENTIAL_LEVEL(): number;
    static startPLNCapabilityLevel(builder: flatbuffers.Builder): void;
    static addCapability(builder: flatbuffers.Builder, CAPABILITY: plnCapability): void;
    static addTaskId(builder: flatbuffers.Builder, TASK_IDOffset: flatbuffers.Offset): void;
    static addMinEssentialLevel(builder: flatbuffers.Builder, MIN_ESSENTIAL_LEVEL: number): void;
    static endPLNCapabilityLevel(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPLNCapabilityLevel(builder: flatbuffers.Builder, CAPABILITY: plnCapability, TASK_IDOffset: flatbuffers.Offset, MIN_ESSENTIAL_LEVEL: number): flatbuffers.Offset;
    unpack(): PLNCapabilityLevelT;
    unpackTo(_o: PLNCapabilityLevelT): void;
}
export declare class PLNCapabilityLevelT implements flatbuffers.IGeneratedObject {
    CAPABILITY: plnCapability;
    TASK_ID: string | Uint8Array | null;
    MIN_ESSENTIAL_LEVEL: number;
    constructor(CAPABILITY?: plnCapability, TASK_ID?: string | Uint8Array | null, MIN_ESSENTIAL_LEVEL?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PLNCapabilityLevel.d.ts.map