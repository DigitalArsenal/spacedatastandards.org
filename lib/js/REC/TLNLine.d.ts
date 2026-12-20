import * as flatbuffers from 'flatbuffers';
import { XRCArtifact, XRCArtifactT } from './XRCArtifact.js';
/**
 * One tasking line.
 */
export declare class TLNLine implements flatbuffers.IUnpackableObject<TLNLineT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): TLNLine;
    static getRootAsTLNLine(bb: flatbuffers.ByteBuffer, obj?: TLNLine): TLNLine;
    static getSizePrefixedRootAsTLNLine(bb: flatbuffers.ByteBuffer, obj?: TLNLine): TLNLine;
    /**
     * PLNTask.ID of the plan's task the line serves.
     */
    TASK_ID(): string;
    TASK_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * The unit or asset tasked, by the ID the plan or scenario uses, and its NORAD catalog number
     * (0: none).
     */
    UNIT_OR_ASSET_ID(): string | null;
    UNIT_OR_ASSET_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    NORAD_CAT_ID(): number;
    START_TIME(): string | null;
    START_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    STOP_TIME(): string | null;
    STOP_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The $MSR records that show the tasking meets the task (STANDARD "MSR", the CID of the
     * record). A reader refuses a reference whose STANDARD is not MSR.
     */
    RESULT_REFS(index: number, obj?: XRCArtifact): XRCArtifact | null;
    resultRefsLength(): number;
    NOTE(): string | null;
    NOTE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startTLNLine(builder: flatbuffers.Builder): void;
    static addTaskId(builder: flatbuffers.Builder, TASK_IDOffset: flatbuffers.Offset): void;
    static addUnitOrAssetId(builder: flatbuffers.Builder, UNIT_OR_ASSET_IDOffset: flatbuffers.Offset): void;
    static addNoradCatId(builder: flatbuffers.Builder, NORAD_CAT_ID: number): void;
    static addStartTime(builder: flatbuffers.Builder, START_TIMEOffset: flatbuffers.Offset): void;
    static addStopTime(builder: flatbuffers.Builder, STOP_TIMEOffset: flatbuffers.Offset): void;
    static addResultRefs(builder: flatbuffers.Builder, RESULT_REFSOffset: flatbuffers.Offset): void;
    static createResultRefsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startResultRefsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addNote(builder: flatbuffers.Builder, NOTEOffset: flatbuffers.Offset): void;
    static endTLNLine(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createTLNLine(builder: flatbuffers.Builder, TASK_IDOffset: flatbuffers.Offset, UNIT_OR_ASSET_IDOffset: flatbuffers.Offset, NORAD_CAT_ID: number, START_TIMEOffset: flatbuffers.Offset, STOP_TIMEOffset: flatbuffers.Offset, RESULT_REFSOffset: flatbuffers.Offset, NOTEOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): TLNLineT;
    unpackTo(_o: TLNLineT): void;
}
export declare class TLNLineT implements flatbuffers.IGeneratedObject {
    TASK_ID: string | Uint8Array | null;
    UNIT_OR_ASSET_ID: string | Uint8Array | null;
    NORAD_CAT_ID: number;
    START_TIME: string | Uint8Array | null;
    STOP_TIME: string | Uint8Array | null;
    RESULT_REFS: (XRCArtifactT)[];
    NOTE: string | Uint8Array | null;
    constructor(TASK_ID?: string | Uint8Array | null, UNIT_OR_ASSET_ID?: string | Uint8Array | null, NORAD_CAT_ID?: number, START_TIME?: string | Uint8Array | null, STOP_TIME?: string | Uint8Array | null, RESULT_REFS?: (XRCArtifactT)[], NOTE?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=TLNLine.d.ts.map