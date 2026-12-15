import * as flatbuffers from 'flatbuffers';
import { WSHHit, WSHHitT } from './WSHHit.js';
/**
 * Web Search Hits: the answer to one web search.
 */
export declare class WSH implements flatbuffers.IUnpackableObject<WSHT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): WSH;
    static getRootAsWSH(bb: flatbuffers.ByteBuffer, obj?: WSH): WSH;
    static getSizePrefixedRootAsWSH(bb: flatbuffers.ByteBuffer, obj?: WSH): WSH;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * The search text as the client sent it.
     */
    QUERY(): string;
    QUERY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * RFC 3339 UTC time, with three fractional digits, at which the node
     * retrieved the answer from the providers. An answer served from the
     * node's cache keeps this time.
     */
    RETRIEVED_AT(): string | null;
    RETRIEVED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * $DSR.SOURCE_ID of each provider that answered, in the order the node
     * consulted them. A provider that failed or returned unreadable data is
     * not listed.
     */
    SOURCE_IDS(index: number): string;
    SOURCE_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    sourceIdsLength(): number;
    /**
     * The hits in rank order: the first is the best match. Empty when no
     * provider returned a hit.
     */
    HITS(index: number, obj?: WSHHit): WSHHit | null;
    hitsLength(): number;
    static startWSH(builder: flatbuffers.Builder): void;
    static addQuery(builder: flatbuffers.Builder, QUERYOffset: flatbuffers.Offset): void;
    static addRetrievedAt(builder: flatbuffers.Builder, RETRIEVED_ATOffset: flatbuffers.Offset): void;
    static addSourceIds(builder: flatbuffers.Builder, SOURCE_IDSOffset: flatbuffers.Offset): void;
    static createSourceIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSourceIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addHits(builder: flatbuffers.Builder, HITSOffset: flatbuffers.Offset): void;
    static createHitsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startHitsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endWSH(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishWSHBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedWSHBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createWSH(builder: flatbuffers.Builder, QUERYOffset: flatbuffers.Offset, RETRIEVED_ATOffset: flatbuffers.Offset, SOURCE_IDSOffset: flatbuffers.Offset, HITSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): WSHT;
    unpackTo(_o: WSHT): void;
}
export declare class WSHT implements flatbuffers.IGeneratedObject {
    QUERY: string | Uint8Array | null;
    RETRIEVED_AT: string | Uint8Array | null;
    SOURCE_IDS: (string)[];
    HITS: (WSHHitT)[];
    constructor(QUERY?: string | Uint8Array | null, RETRIEVED_AT?: string | Uint8Array | null, SOURCE_IDS?: (string)[], HITS?: (WSHHitT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=WSH.d.ts.map