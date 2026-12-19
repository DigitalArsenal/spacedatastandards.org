import * as flatbuffers from 'flatbuffers';
/**
 * One source of the record, with its own link and access date.
 */
export declare class CAREvidence implements flatbuffers.IUnpackableObject<CAREvidenceT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CAREvidence;
    static getRootAsCAREvidence(bb: flatbuffers.ByteBuffer, obj?: CAREvidence): CAREvidence;
    static getSizePrefixedRootAsCAREvidence(bb: flatbuffers.ByteBuffer, obj?: CAREvidence): CAREvidence;
    URL(): string;
    URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * When the page was read, ISO 8601 UTC.
     */
    RETRIEVED_UTC(): string;
    RETRIEVED_UTC(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Page, section or table inside the document.
     */
    LOCATOR(): string | null;
    LOCATOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * How it was read (Direct HTTPS, Public embed, a public index of the manufacturer PDF ...).
     */
    ACCESS(): string | null;
    ACCESS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startCAREvidence(builder: flatbuffers.Builder): void;
    static addUrl(builder: flatbuffers.Builder, URLOffset: flatbuffers.Offset): void;
    static addRetrievedUtc(builder: flatbuffers.Builder, RETRIEVED_UTCOffset: flatbuffers.Offset): void;
    static addLocator(builder: flatbuffers.Builder, LOCATOROffset: flatbuffers.Offset): void;
    static addAccess(builder: flatbuffers.Builder, ACCESSOffset: flatbuffers.Offset): void;
    static endCAREvidence(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createCAREvidence(builder: flatbuffers.Builder, URLOffset: flatbuffers.Offset, RETRIEVED_UTCOffset: flatbuffers.Offset, LOCATOROffset: flatbuffers.Offset, ACCESSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): CAREvidenceT;
    unpackTo(_o: CAREvidenceT): void;
}
export declare class CAREvidenceT implements flatbuffers.IGeneratedObject {
    URL: string | Uint8Array | null;
    RETRIEVED_UTC: string | Uint8Array | null;
    LOCATOR: string | Uint8Array | null;
    ACCESS: string | Uint8Array | null;
    constructor(URL?: string | Uint8Array | null, RETRIEVED_UTC?: string | Uint8Array | null, LOCATOR?: string | Uint8Array | null, ACCESS?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CAREvidence.d.ts.map