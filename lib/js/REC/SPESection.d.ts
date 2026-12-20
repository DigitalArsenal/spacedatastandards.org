import * as flatbuffers from 'flatbuffers';
import { XRCArtifact, XRCArtifactT } from './XRCArtifact.js';
/**
 * One section of an estimate.
 */
export declare class SPESection implements flatbuffers.IUnpackableObject<SPESectionT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SPESection;
    static getRootAsSPESection(bb: flatbuffers.ByteBuffer, obj?: SPESection): SPESection;
    static getSizePrefixedRootAsSPESection(bb: flatbuffers.ByteBuffer, obj?: SPESection): SPESection;
    HEADING(): string | null;
    HEADING(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The planner's words. It carries no computed figure.
     */
    TEXT(): string | null;
    TEXT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * PLNTask.ID of each task of the plan the section speaks to.
     */
    TASK_IDS(index: number): string;
    TASK_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    taskIdsLength(): number;
    /**
     * The $MSR records the section rests on (STANDARD "MSR", the CID of the record). A reader
     * refuses a reference whose STANDARD is not MSR.
     */
    RESULT_REFS(index: number, obj?: XRCArtifact): XRCArtifact | null;
    resultRefsLength(): number;
    static startSPESection(builder: flatbuffers.Builder): void;
    static addHeading(builder: flatbuffers.Builder, HEADINGOffset: flatbuffers.Offset): void;
    static addText(builder: flatbuffers.Builder, TEXTOffset: flatbuffers.Offset): void;
    static addTaskIds(builder: flatbuffers.Builder, TASK_IDSOffset: flatbuffers.Offset): void;
    static createTaskIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startTaskIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addResultRefs(builder: flatbuffers.Builder, RESULT_REFSOffset: flatbuffers.Offset): void;
    static createResultRefsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startResultRefsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endSPESection(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSPESection(builder: flatbuffers.Builder, HEADINGOffset: flatbuffers.Offset, TEXTOffset: flatbuffers.Offset, TASK_IDSOffset: flatbuffers.Offset, RESULT_REFSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): SPESectionT;
    unpackTo(_o: SPESectionT): void;
}
export declare class SPESectionT implements flatbuffers.IGeneratedObject {
    HEADING: string | Uint8Array | null;
    TEXT: string | Uint8Array | null;
    TASK_IDS: (string)[];
    RESULT_REFS: (XRCArtifactT)[];
    constructor(HEADING?: string | Uint8Array | null, TEXT?: string | Uint8Array | null, TASK_IDS?: (string)[], RESULT_REFS?: (XRCArtifactT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SPESection.d.ts.map