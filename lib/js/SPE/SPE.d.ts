import * as flatbuffers from 'flatbuffers';
import { SPESection, SPESectionT } from './SPESection.js';
/**
 * Space Estimate
 */
export declare class SPE implements flatbuffers.IUnpackableObject<SPET> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SPE;
    static getRootAsSPE(bb: flatbuffers.ByteBuffer, obj?: SPE): SPE;
    static getSizePrefixedRootAsSPE(bb: flatbuffers.ByteBuffer, obj?: SPE): SPE;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Stable across revisions.
     */
    ID(): string;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    TITLE(): string | null;
    TITLE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * $PLN.ID the estimate is for, and the CID of the plan revision it was written against.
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
     * When the estimate was prepared.
     */
    PREPARED_AT(): string | null;
    PREPARED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SECTIONS(index: number, obj?: SPESection): SPESection | null;
    sectionsLength(): number;
    static startSPE(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addTitle(builder: flatbuffers.Builder, TITLEOffset: flatbuffers.Offset): void;
    static addPlanId(builder: flatbuffers.Builder, PLAN_IDOffset: flatbuffers.Offset): void;
    static addPlanCid(builder: flatbuffers.Builder, PLAN_CIDOffset: flatbuffers.Offset): void;
    static addNotional(builder: flatbuffers.Builder, NOTIONAL: boolean): void;
    static addPreparedAt(builder: flatbuffers.Builder, PREPARED_ATOffset: flatbuffers.Offset): void;
    static addSections(builder: flatbuffers.Builder, SECTIONSOffset: flatbuffers.Offset): void;
    static createSectionsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSectionsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endSPE(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishSPEBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedSPEBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createSPE(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset, TITLEOffset: flatbuffers.Offset, PLAN_IDOffset: flatbuffers.Offset, PLAN_CIDOffset: flatbuffers.Offset, NOTIONAL: boolean, PREPARED_ATOffset: flatbuffers.Offset, SECTIONSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): SPET;
    unpackTo(_o: SPET): void;
}
export declare class SPET implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    TITLE: string | Uint8Array | null;
    PLAN_ID: string | Uint8Array | null;
    PLAN_CID: string | Uint8Array | null;
    NOTIONAL: boolean;
    PREPARED_AT: string | Uint8Array | null;
    SECTIONS: (SPESectionT)[];
    constructor(ID?: string | Uint8Array | null, TITLE?: string | Uint8Array | null, PLAN_ID?: string | Uint8Array | null, PLAN_CID?: string | Uint8Array | null, NOTIONAL?: boolean, PREPARED_AT?: string | Uint8Array | null, SECTIONS?: (SPESectionT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SPE.d.ts.map