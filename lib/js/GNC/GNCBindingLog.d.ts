import * as flatbuffers from 'flatbuffers';
/**
 * One emitted message. Attribution is retained even when hidden on display.
 */
export declare class GNCBindingLog implements flatbuffers.IUnpackableObject<GNCBindingLogT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): GNCBindingLog;
    static getRootAsGNCBindingLog(bb: flatbuffers.ByteBuffer, obj?: GNCBindingLog): GNCBindingLog;
    static getSizePrefixedRootAsGNCBindingLog(bb: flatbuffers.ByteBuffer, obj?: GNCBindingLog): GNCBindingLog;
    BINDING_ID(): string | null;
    BINDING_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    ELAPSED_S(): number;
    MESSAGE(): string | null;
    MESSAGE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SHOW_BINDING(): boolean;
    SHOW_TIME(): boolean;
    static startGNCBindingLog(builder: flatbuffers.Builder): void;
    static addBindingId(builder: flatbuffers.Builder, BINDING_IDOffset: flatbuffers.Offset): void;
    static addElapsedS(builder: flatbuffers.Builder, ELAPSED_S: number): void;
    static addMessage(builder: flatbuffers.Builder, MESSAGEOffset: flatbuffers.Offset): void;
    static addShowBinding(builder: flatbuffers.Builder, SHOW_BINDING: boolean): void;
    static addShowTime(builder: flatbuffers.Builder, SHOW_TIME: boolean): void;
    static endGNCBindingLog(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createGNCBindingLog(builder: flatbuffers.Builder, BINDING_IDOffset: flatbuffers.Offset, ELAPSED_S: number, MESSAGEOffset: flatbuffers.Offset, SHOW_BINDING: boolean, SHOW_TIME: boolean): flatbuffers.Offset;
    unpack(): GNCBindingLogT;
    unpackTo(_o: GNCBindingLogT): void;
}
export declare class GNCBindingLogT implements flatbuffers.IGeneratedObject {
    BINDING_ID: string | Uint8Array | null;
    ELAPSED_S: number;
    MESSAGE: string | Uint8Array | null;
    SHOW_BINDING: boolean;
    SHOW_TIME: boolean;
    constructor(BINDING_ID?: string | Uint8Array | null, ELAPSED_S?: number, MESSAGE?: string | Uint8Array | null, SHOW_BINDING?: boolean, SHOW_TIME?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=GNCBindingLog.d.ts.map