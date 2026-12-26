import * as flatbuffers from 'flatbuffers';
import { busRecoveryMode } from './busRecoveryMode.js';
/**
 * How a spacecraft that returns to Earth comes down and is recovered. -1 in a count means not stated.
 */
export declare class BUSRecoverySystem implements flatbuffers.IUnpackableObject<BUSRecoverySystemT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): BUSRecoverySystem;
    static getRootAsBUSRecoverySystem(bb: flatbuffers.ByteBuffer, obj?: BUSRecoverySystem): BUSRecoverySystem;
    static getSizePrefixedRootAsBUSRecoverySystem(bb: flatbuffers.ByteBuffer, obj?: BUSRecoverySystem): BUSRecoverySystem;
    /**
     * How it touches down
     */
    TOUCHDOWN_MODE(): busRecoveryMode;
    /**
     * Number of drogue parachutes
     */
    DROGUE_CHUTE_COUNT(): number;
    /**
     * Number of main parachutes
     */
    MAIN_CHUTE_COUNT(): number;
    /**
     * True when it carries a system that turns it upright in the water
     */
    HAS_UPRIGHTING_SYSTEM(): boolean;
    /**
     * Name of the uprighting system, such as CMUS
     */
    UPRIGHTING_SYSTEM_NAME(): string | null;
    UPRIGHTING_SYSTEM_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Highest sea state for recovery, WMO code 0 to 9. 0 is a calm sea; -1 means not stated
     */
    MAX_SEA_STATE(): number;
    /**
     * True when a source states that the system is qualified to return people
     */
    HUMAN_QUALIFIED(): boolean;
    static startBUSRecoverySystem(builder: flatbuffers.Builder): void;
    static addTouchdownMode(builder: flatbuffers.Builder, TOUCHDOWN_MODE: busRecoveryMode): void;
    static addDrogueChuteCount(builder: flatbuffers.Builder, DROGUE_CHUTE_COUNT: number): void;
    static addMainChuteCount(builder: flatbuffers.Builder, MAIN_CHUTE_COUNT: number): void;
    static addHasUprightingSystem(builder: flatbuffers.Builder, HAS_UPRIGHTING_SYSTEM: boolean): void;
    static addUprightingSystemName(builder: flatbuffers.Builder, UPRIGHTING_SYSTEM_NAMEOffset: flatbuffers.Offset): void;
    static addMaxSeaState(builder: flatbuffers.Builder, MAX_SEA_STATE: number): void;
    static addHumanQualified(builder: flatbuffers.Builder, HUMAN_QUALIFIED: boolean): void;
    static endBUSRecoverySystem(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createBUSRecoverySystem(builder: flatbuffers.Builder, TOUCHDOWN_MODE: busRecoveryMode, DROGUE_CHUTE_COUNT: number, MAIN_CHUTE_COUNT: number, HAS_UPRIGHTING_SYSTEM: boolean, UPRIGHTING_SYSTEM_NAMEOffset: flatbuffers.Offset, MAX_SEA_STATE: number, HUMAN_QUALIFIED: boolean): flatbuffers.Offset;
    unpack(): BUSRecoverySystemT;
    unpackTo(_o: BUSRecoverySystemT): void;
}
export declare class BUSRecoverySystemT implements flatbuffers.IGeneratedObject {
    TOUCHDOWN_MODE: busRecoveryMode;
    DROGUE_CHUTE_COUNT: number;
    MAIN_CHUTE_COUNT: number;
    HAS_UPRIGHTING_SYSTEM: boolean;
    UPRIGHTING_SYSTEM_NAME: string | Uint8Array | null;
    MAX_SEA_STATE: number;
    HUMAN_QUALIFIED: boolean;
    constructor(TOUCHDOWN_MODE?: busRecoveryMode, DROGUE_CHUTE_COUNT?: number, MAIN_CHUTE_COUNT?: number, HAS_UPRIGHTING_SYSTEM?: boolean, UPRIGHTING_SYSTEM_NAME?: string | Uint8Array | null, MAX_SEA_STATE?: number, HUMAN_QUALIFIED?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=BUSRecoverySystem.d.ts.map