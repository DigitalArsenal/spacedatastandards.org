import * as flatbuffers from 'flatbuffers';
import { TLNLine, TLNLineT } from './TLNLine.js';
/**
 * Tasking List
 */
export declare class TLN implements flatbuffers.IUnpackableObject<TLNT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): TLN;
    static getRootAsTLN(bb: flatbuffers.ByteBuffer, obj?: TLN): TLN;
    static getSizePrefixedRootAsTLN(bb: flatbuffers.ByteBuffer, obj?: TLN): TLN;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Stable across revisions.
     */
    ID(): string;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    TITLE(): string | null;
    TITLE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * $PLN.ID the list is for, and the CID of the plan revision it was written against.
     */
    PLAN_ID(): string;
    PLAN_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    PLAN_CID(): string | null;
    PLAN_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * An exercise or planning case unless stated false.
     */
    NOTIONAL(): boolean;
    /**
     * When the list was prepared.
     */
    PREPARED_AT(): string | null;
    PREPARED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    LINES(index: number, obj?: TLNLine): TLNLine | null;
    linesLength(): number;
    static startTLN(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addTitle(builder: flatbuffers.Builder, TITLEOffset: flatbuffers.Offset): void;
    static addPlanId(builder: flatbuffers.Builder, PLAN_IDOffset: flatbuffers.Offset): void;
    static addPlanCid(builder: flatbuffers.Builder, PLAN_CIDOffset: flatbuffers.Offset): void;
    static addNotional(builder: flatbuffers.Builder, NOTIONAL: boolean): void;
    static addPreparedAt(builder: flatbuffers.Builder, PREPARED_ATOffset: flatbuffers.Offset): void;
    static addLines(builder: flatbuffers.Builder, LINESOffset: flatbuffers.Offset): void;
    static createLinesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startLinesVector(builder: flatbuffers.Builder, numElems: number): void;
    static endTLN(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishTLNBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedTLNBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createTLN(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset, TITLEOffset: flatbuffers.Offset, PLAN_IDOffset: flatbuffers.Offset, PLAN_CIDOffset: flatbuffers.Offset, NOTIONAL: boolean, PREPARED_ATOffset: flatbuffers.Offset, LINESOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): TLNT;
    unpackTo(_o: TLNT): void;
}
export declare class TLNT implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    TITLE: string | Uint8Array | null;
    PLAN_ID: string | Uint8Array | null;
    PLAN_CID: string | Uint8Array | null;
    NOTIONAL: boolean;
    PREPARED_AT: string | Uint8Array | null;
    LINES: (TLNLineT)[];
    constructor(ID?: string | Uint8Array | null, TITLE?: string | Uint8Array | null, PLAN_ID?: string | Uint8Array | null, PLAN_CID?: string | Uint8Array | null, NOTIONAL?: boolean, PREPARED_AT?: string | Uint8Array | null, LINES?: (TLNLineT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=TLN.d.ts.map