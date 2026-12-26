import * as flatbuffers from 'flatbuffers';
import { PVSInput, PVSInputT } from './PVSInput.js';
import { PVSOutput, PVSOutputT } from './PVSOutput.js';
/**
 * Piloted Vehicle Step
 */
export declare class PVS implements flatbuffers.IUnpackableObject<PVST> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVS;
    static getRootAsPVS(bb: flatbuffers.ByteBuffer, obj?: PVS): PVS;
    static getSizePrefixedRootAsPVS(bb: flatbuffers.ByteBuffer, obj?: PVS): PVS;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * The caller's name for this vehicle in this run.
     */
    SESSION_ID(): string;
    SESSION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * The caller's number for the call; the OUTPUT repeats it.
     */
    SEQUENCE(): number;
    INPUT(obj?: PVSInput): PVSInput | null;
    OUTPUT(obj?: PVSOutput): PVSOutput | null;
    static startPVS(builder: flatbuffers.Builder): void;
    static addSessionId(builder: flatbuffers.Builder, SESSION_IDOffset: flatbuffers.Offset): void;
    static addSequence(builder: flatbuffers.Builder, SEQUENCE: number): void;
    static addInput(builder: flatbuffers.Builder, INPUTOffset: flatbuffers.Offset): void;
    static addOutput(builder: flatbuffers.Builder, OUTPUTOffset: flatbuffers.Offset): void;
    static endPVS(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishPVSBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedPVSBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): PVST;
    unpackTo(_o: PVST): void;
}
export declare class PVST implements flatbuffers.IGeneratedObject {
    SESSION_ID: string | Uint8Array | null;
    SEQUENCE: number;
    INPUT: PVSInputT | null;
    OUTPUT: PVSOutputT | null;
    constructor(SESSION_ID?: string | Uint8Array | null, SEQUENCE?: number, INPUT?: PVSInputT | null, OUTPUT?: PVSOutputT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVS.d.ts.map