import * as flatbuffers from 'flatbuffers';
import { XRCStep, XRCStepT } from './XRCStep.js';
/**
 * One run of one task. The scenario is identified by stable ID so the
 * enclosing $SCN can link to these bytes without a circular content hash.
 */
export declare class XRC implements flatbuffers.IUnpackableObject<XRCT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): XRC;
    static getRootAsXRC(bb: flatbuffers.ByteBuffer, obj?: XRC): XRC;
    static getSizePrefixedRootAsXRC(bb: flatbuffers.ByteBuffer, obj?: XRC): XRC;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * SCENARIO_ID of the referring $SCN, if there is one.
     */
    SCENARIO_ID(): string | null;
    SCENARIO_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Stable across separate attempts to perform the same task.
     */
    TASK_ID(): string;
    TASK_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Unique identifier for this run of TASK_ID.
     */
    RUN_ID(): string;
    RUN_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Steps in recording order. Concurrent calls may overlap.
     */
    STEPS(index: number, obj?: XRCStep): XRCStep | null;
    stepsLength(): number;
    static startXRC(builder: flatbuffers.Builder): void;
    static addScenarioId(builder: flatbuffers.Builder, SCENARIO_IDOffset: flatbuffers.Offset): void;
    static addTaskId(builder: flatbuffers.Builder, TASK_IDOffset: flatbuffers.Offset): void;
    static addRunId(builder: flatbuffers.Builder, RUN_IDOffset: flatbuffers.Offset): void;
    static addSteps(builder: flatbuffers.Builder, STEPSOffset: flatbuffers.Offset): void;
    static createStepsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startStepsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endXRC(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishXRCBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedXRCBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createXRC(builder: flatbuffers.Builder, SCENARIO_IDOffset: flatbuffers.Offset, TASK_IDOffset: flatbuffers.Offset, RUN_IDOffset: flatbuffers.Offset, STEPSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): XRCT;
    unpackTo(_o: XRCT): void;
}
export declare class XRCT implements flatbuffers.IGeneratedObject {
    SCENARIO_ID: string | Uint8Array | null;
    TASK_ID: string | Uint8Array | null;
    RUN_ID: string | Uint8Array | null;
    STEPS: (XRCStepT)[];
    constructor(SCENARIO_ID?: string | Uint8Array | null, TASK_ID?: string | Uint8Array | null, RUN_ID?: string | Uint8Array | null, STEPS?: (XRCStepT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=XRC.d.ts.map