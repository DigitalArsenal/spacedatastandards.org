import * as flatbuffers from 'flatbuffers';
/**
 * One search hit.
 */
export declare class WSHHit implements flatbuffers.IUnpackableObject<WSHHitT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): WSHHit;
    static getRootAsWSHHit(bb: flatbuffers.ByteBuffer, obj?: WSHHit): WSHHit;
    static getSizePrefixedRootAsWSHHit(bb: flatbuffers.ByteBuffer, obj?: WSHHit): WSHHit;
    /**
     * Title of the page or topic the hit names, as plain text.
     */
    TITLE(): string | null;
    TITLE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Address of that page. Empty when the provider gave none.
     */
    URL(): string | null;
    URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Excerpt or summary of the page as plain text, with markup removed. The
     * serving node may shorten it; a shortened excerpt ends with "...".
     */
    SNIPPET(): string | null;
    SNIPPET(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * $DSR.SOURCE_ID of the provider that returned the hit, e.g.
     * "duckduckgo", "wikipedia".
     */
    SOURCE_ID(): string | null;
    SOURCE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startWSHHit(builder: flatbuffers.Builder): void;
    static addTitle(builder: flatbuffers.Builder, TITLEOffset: flatbuffers.Offset): void;
    static addUrl(builder: flatbuffers.Builder, URLOffset: flatbuffers.Offset): void;
    static addSnippet(builder: flatbuffers.Builder, SNIPPETOffset: flatbuffers.Offset): void;
    static addSourceId(builder: flatbuffers.Builder, SOURCE_IDOffset: flatbuffers.Offset): void;
    static endWSHHit(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createWSHHit(builder: flatbuffers.Builder, TITLEOffset: flatbuffers.Offset, URLOffset: flatbuffers.Offset, SNIPPETOffset: flatbuffers.Offset, SOURCE_IDOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): WSHHitT;
    unpackTo(_o: WSHHitT): void;
}
export declare class WSHHitT implements flatbuffers.IGeneratedObject {
    TITLE: string | Uint8Array | null;
    URL: string | Uint8Array | null;
    SNIPPET: string | Uint8Array | null;
    SOURCE_ID: string | Uint8Array | null;
    constructor(TITLE?: string | Uint8Array | null, URL?: string | Uint8Array | null, SNIPPET?: string | Uint8Array | null, SOURCE_ID?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=WSHHit.d.ts.map