import * as flatbuffers from 'flatbuffers';
/**
 * A source of one or more facts in the record, with its own link and access date.
 */
export declare class SPCSource implements flatbuffers.IUnpackableObject<SPCSourceT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SPCSource;
    static getRootAsSPCSource(bb: flatbuffers.ByteBuffer, obj?: SPCSource): SPCSource;
    static getSizePrefixedRootAsSPCSource(bb: flatbuffers.ByteBuffer, obj?: SPCSource): SPCSource;
    /**
     * The page or document, as the supplier or publisher serves it (https).
     */
    URL(): string;
    URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * When the page was read, ISO 8601 UTC.
     */
    RETRIEVED_AT(): string;
    RETRIEVED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * The publisher where it is not the product's maker (an agency, a survey, a retailer).
     */
    PUBLISHER(): string | null;
    PUBLISHER(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * SHA-256 of the retrieved document in lowercase hex, when recorded.
     */
    SHA256(): string | null;
    SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Page, section or table inside the document.
     */
    LOCATOR(): string | null;
    LOCATOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * How this source's value was converted, when it was (for example grams divided by 1000).
     */
    NOTES(): string | null;
    NOTES(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * IDL names of the fields this source supports (MANUFACTURER, X_MM, GENERATION_W ...).
     * Empty: the record as a whole.
     */
    FIELDS(index: number): string;
    FIELDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    fieldsLength(): number;
    static startSPCSource(builder: flatbuffers.Builder): void;
    static addUrl(builder: flatbuffers.Builder, URLOffset: flatbuffers.Offset): void;
    static addRetrievedAt(builder: flatbuffers.Builder, RETRIEVED_ATOffset: flatbuffers.Offset): void;
    static addPublisher(builder: flatbuffers.Builder, PUBLISHEROffset: flatbuffers.Offset): void;
    static addSha256(builder: flatbuffers.Builder, SHA256Offset: flatbuffers.Offset): void;
    static addLocator(builder: flatbuffers.Builder, LOCATOROffset: flatbuffers.Offset): void;
    static addNotes(builder: flatbuffers.Builder, NOTESOffset: flatbuffers.Offset): void;
    static addFields(builder: flatbuffers.Builder, FIELDSOffset: flatbuffers.Offset): void;
    static createFieldsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startFieldsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endSPCSource(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSPCSource(builder: flatbuffers.Builder, URLOffset: flatbuffers.Offset, RETRIEVED_ATOffset: flatbuffers.Offset, PUBLISHEROffset: flatbuffers.Offset, SHA256Offset: flatbuffers.Offset, LOCATOROffset: flatbuffers.Offset, NOTESOffset: flatbuffers.Offset, FIELDSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): SPCSourceT;
    unpackTo(_o: SPCSourceT): void;
}
export declare class SPCSourceT implements flatbuffers.IGeneratedObject {
    URL: string | Uint8Array | null;
    RETRIEVED_AT: string | Uint8Array | null;
    PUBLISHER: string | Uint8Array | null;
    SHA256: string | Uint8Array | null;
    LOCATOR: string | Uint8Array | null;
    NOTES: string | Uint8Array | null;
    FIELDS: (string)[];
    constructor(URL?: string | Uint8Array | null, RETRIEVED_AT?: string | Uint8Array | null, PUBLISHER?: string | Uint8Array | null, SHA256?: string | Uint8Array | null, LOCATOR?: string | Uint8Array | null, NOTES?: string | Uint8Array | null, FIELDS?: (string)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SPCSource.d.ts.map