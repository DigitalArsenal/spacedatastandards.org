import * as flatbuffers from 'flatbuffers';
import { pftInput } from './pftInput.js';
/**
 * An input the producer did not have.
 */
export declare class PFTMissingInput implements flatbuffers.IUnpackableObject<PFTMissingInputT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PFTMissingInput;
    static getRootAsPFTMissingInput(bb: flatbuffers.ByteBuffer, obj?: PFTMissingInput): PFTMissingInput;
    static getSizePrefixedRootAsPFTMissingInput(bb: flatbuffers.ByteBuffer, obj?: PFTMissingInput): PFTMissingInput;
    /**
     * Which input.
     */
    INPUT(): pftInput;
    /**
     * Lowest height without it, m. NaN: not tied to a height.
     */
    FROM_ALTITUDE_M(): number;
    /**
     * Highest height without it, m. NaN: not tied to a height.
     */
    TO_ALTITUDE_M(): number;
    /**
     * What the trail lacks for it, as a sentence to show.
     */
    NOTE(): string;
    NOTE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    static startPFTMissingInput(builder: flatbuffers.Builder): void;
    static addInput(builder: flatbuffers.Builder, INPUT: pftInput): void;
    static addFromAltitudeM(builder: flatbuffers.Builder, FROM_ALTITUDE_M: number): void;
    static addToAltitudeM(builder: flatbuffers.Builder, TO_ALTITUDE_M: number): void;
    static addNote(builder: flatbuffers.Builder, NOTEOffset: flatbuffers.Offset): void;
    static endPFTMissingInput(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPFTMissingInput(builder: flatbuffers.Builder, INPUT: pftInput, FROM_ALTITUDE_M: number, TO_ALTITUDE_M: number, NOTEOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): PFTMissingInputT;
    unpackTo(_o: PFTMissingInputT): void;
}
export declare class PFTMissingInputT implements flatbuffers.IGeneratedObject {
    INPUT: pftInput;
    FROM_ALTITUDE_M: number;
    TO_ALTITUDE_M: number;
    NOTE: string | Uint8Array | null;
    constructor(INPUT?: pftInput, FROM_ALTITUDE_M?: number, TO_ALTITUDE_M?: number, NOTE?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PFTMissingInput.d.ts.map