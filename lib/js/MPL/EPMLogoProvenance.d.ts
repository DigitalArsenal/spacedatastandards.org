import * as flatbuffers from 'flatbuffers';
/**
 * Where a logo was obtained and on what terms.
 */
export declare class EPMLogoProvenance implements flatbuffers.IUnpackableObject<EPMLogoProvenanceT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): EPMLogoProvenance;
    static getRootAsEPMLogoProvenance(bb: flatbuffers.ByteBuffer, obj?: EPMLogoProvenance): EPMLogoProvenance;
    static getSizePrefixedRootAsEPMLogoProvenance(bb: flatbuffers.ByteBuffer, obj?: EPMLogoProvenance): EPMLogoProvenance;
    /**
     * The exact URL the logo bytes were retrieved from
     */
    SOURCE_URL(): string | null;
    SOURCE_URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * RFC 3339 UTC timestamp when the bytes were retrieved
     */
    RETRIEVED_AT(): string | null;
    RETRIEVED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * 64 lowercase hexadecimal characters: SHA-256 of the exact bytes
     * retrieved from SOURCE_URL, before any conversion or resize into PHOTO
     */
    SOURCE_SHA256(): string | null;
    SOURCE_SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Terms under which the source permits redistribution of the logo,
     * verbatim. Empty means unknown terms, never public domain
     */
    LICENSE(): string | null;
    LICENSE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Trademark status or notice the source states for the logo, verbatim
     */
    TRADEMARK_NOTE(): string | null;
    TRADEMARK_NOTE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Attribution the source requires be displayed with the logo
     */
    ATTRIBUTION(): string | null;
    ATTRIBUTION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startEPMLogoProvenance(builder: flatbuffers.Builder): void;
    static addSourceUrl(builder: flatbuffers.Builder, SOURCE_URLOffset: flatbuffers.Offset): void;
    static addRetrievedAt(builder: flatbuffers.Builder, RETRIEVED_ATOffset: flatbuffers.Offset): void;
    static addSourceSha256(builder: flatbuffers.Builder, SOURCE_SHA256Offset: flatbuffers.Offset): void;
    static addLicense(builder: flatbuffers.Builder, LICENSEOffset: flatbuffers.Offset): void;
    static addTrademarkNote(builder: flatbuffers.Builder, TRADEMARK_NOTEOffset: flatbuffers.Offset): void;
    static addAttribution(builder: flatbuffers.Builder, ATTRIBUTIONOffset: flatbuffers.Offset): void;
    static endEPMLogoProvenance(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createEPMLogoProvenance(builder: flatbuffers.Builder, SOURCE_URLOffset: flatbuffers.Offset, RETRIEVED_ATOffset: flatbuffers.Offset, SOURCE_SHA256Offset: flatbuffers.Offset, LICENSEOffset: flatbuffers.Offset, TRADEMARK_NOTEOffset: flatbuffers.Offset, ATTRIBUTIONOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): EPMLogoProvenanceT;
    unpackTo(_o: EPMLogoProvenanceT): void;
}
export declare class EPMLogoProvenanceT implements flatbuffers.IGeneratedObject {
    SOURCE_URL: string | Uint8Array | null;
    RETRIEVED_AT: string | Uint8Array | null;
    SOURCE_SHA256: string | Uint8Array | null;
    LICENSE: string | Uint8Array | null;
    TRADEMARK_NOTE: string | Uint8Array | null;
    ATTRIBUTION: string | Uint8Array | null;
    constructor(SOURCE_URL?: string | Uint8Array | null, RETRIEVED_AT?: string | Uint8Array | null, SOURCE_SHA256?: string | Uint8Array | null, LICENSE?: string | Uint8Array | null, TRADEMARK_NOTE?: string | Uint8Array | null, ATTRIBUTION?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=EPMLogoProvenance.d.ts.map