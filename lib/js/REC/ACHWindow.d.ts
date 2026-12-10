import * as flatbuffers from 'flatbuffers';
/**
 * One half-open access interval [START_S, END_S) in elapsed simulation seconds.
 */
export declare class ACHWindow implements flatbuffers.IUnpackableObject<ACHWindowT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ACHWindow;
    static getRootAsACHWindow(bb: flatbuffers.ByteBuffer, obj?: ACHWindow): ACHWindow;
    static getSizePrefixedRootAsACHWindow(bb: flatbuffers.ByteBuffer, obj?: ACHWindow): ACHWindow;
    START_S(): number;
    END_S(): number;
    DURATION_S(): number;
    MIN_MARGIN_DB(): number;
    CONTROLLING_LINK_ID(): string | null;
    CONTROLLING_LINK_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    START_CENSORED(): boolean;
    END_CENSORED(): boolean;
    static startACHWindow(builder: flatbuffers.Builder): void;
    static addStartS(builder: flatbuffers.Builder, START_S: number): void;
    static addEndS(builder: flatbuffers.Builder, END_S: number): void;
    static addDurationS(builder: flatbuffers.Builder, DURATION_S: number): void;
    static addMinMarginDb(builder: flatbuffers.Builder, MIN_MARGIN_DB: number): void;
    static addControllingLinkId(builder: flatbuffers.Builder, CONTROLLING_LINK_IDOffset: flatbuffers.Offset): void;
    static addStartCensored(builder: flatbuffers.Builder, START_CENSORED: boolean): void;
    static addEndCensored(builder: flatbuffers.Builder, END_CENSORED: boolean): void;
    static endACHWindow(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createACHWindow(builder: flatbuffers.Builder, START_S: number, END_S: number, DURATION_S: number, MIN_MARGIN_DB: number, CONTROLLING_LINK_IDOffset: flatbuffers.Offset, START_CENSORED: boolean, END_CENSORED: boolean): flatbuffers.Offset;
    unpack(): ACHWindowT;
    unpackTo(_o: ACHWindowT): void;
}
export declare class ACHWindowT implements flatbuffers.IGeneratedObject {
    START_S: number;
    END_S: number;
    DURATION_S: number;
    MIN_MARGIN_DB: number;
    CONTROLLING_LINK_ID: string | Uint8Array | null;
    START_CENSORED: boolean;
    END_CENSORED: boolean;
    constructor(START_S?: number, END_S?: number, DURATION_S?: number, MIN_MARGIN_DB?: number, CONTROLLING_LINK_ID?: string | Uint8Array | null, START_CENSORED?: boolean, END_CENSORED?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ACHWindow.d.ts.map