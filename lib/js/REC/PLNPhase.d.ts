import * as flatbuffers from 'flatbuffers';
import { PLNCapabilityLevel, PLNCapabilityLevelT } from './PLNCapabilityLevel.js';
/**
 * One phase of the plan.
 */
export declare class PLNPhase implements flatbuffers.IUnpackableObject<PLNPhaseT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PLNPhase;
    static getRootAsPLNPhase(bb: flatbuffers.ByteBuffer, obj?: PLNPhase): PLNPhase;
    static getSizePrefixedRootAsPLNPhase(bb: flatbuffers.ByteBuffer, obj?: PLNPhase): PLNPhase;
    /**
     * Name as the plan gives it, such as "Phase 1".
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    START_TIME(): string | null;
    START_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    STOP_TIME(): string | null;
    STOP_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    LEVELS(index: number, obj?: PLNCapabilityLevel): PLNCapabilityLevel | null;
    levelsLength(): number;
    static startPLNPhase(builder: flatbuffers.Builder): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addStartTime(builder: flatbuffers.Builder, START_TIMEOffset: flatbuffers.Offset): void;
    static addStopTime(builder: flatbuffers.Builder, STOP_TIMEOffset: flatbuffers.Offset): void;
    static addLevels(builder: flatbuffers.Builder, LEVELSOffset: flatbuffers.Offset): void;
    static createLevelsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startLevelsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endPLNPhase(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPLNPhase(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset, START_TIMEOffset: flatbuffers.Offset, STOP_TIMEOffset: flatbuffers.Offset, LEVELSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): PLNPhaseT;
    unpackTo(_o: PLNPhaseT): void;
}
export declare class PLNPhaseT implements flatbuffers.IGeneratedObject {
    NAME: string | Uint8Array | null;
    START_TIME: string | Uint8Array | null;
    STOP_TIME: string | Uint8Array | null;
    LEVELS: (PLNCapabilityLevelT)[];
    constructor(NAME?: string | Uint8Array | null, START_TIME?: string | Uint8Array | null, STOP_TIME?: string | Uint8Array | null, LEVELS?: (PLNCapabilityLevelT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PLNPhase.d.ts.map