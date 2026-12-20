import * as flatbuffers from 'flatbuffers';
/**
 * An organization's record in an external register.
 */
export declare class EPMExternalIdentifier implements flatbuffers.IUnpackableObject<EPMExternalIdentifierT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): EPMExternalIdentifier;
    static getRootAsEPMExternalIdentifier(bb: flatbuffers.ByteBuffer, obj?: EPMExternalIdentifier): EPMExternalIdentifier;
    static getSizePrefixedRootAsEPMExternalIdentifier(bb: flatbuffers.ByteBuffer, obj?: EPMExternalIdentifier): EPMExternalIdentifier;
    /**
     * Publisher-stable, lowercase identifier of the register (wikidata,
     * gleif-lei, sec-cik, sam-uei, satcat-owner, ror)
     */
    REGISTRY(): string | null;
    REGISTRY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The register's identifier of the organization, verbatim
     */
    RECORD_ID(): string | null;
    RECORD_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Where the register's record can be read
     */
    URL(): string | null;
    URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startEPMExternalIdentifier(builder: flatbuffers.Builder): void;
    static addRegistry(builder: flatbuffers.Builder, REGISTRYOffset: flatbuffers.Offset): void;
    static addRecordId(builder: flatbuffers.Builder, RECORD_IDOffset: flatbuffers.Offset): void;
    static addUrl(builder: flatbuffers.Builder, URLOffset: flatbuffers.Offset): void;
    static endEPMExternalIdentifier(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createEPMExternalIdentifier(builder: flatbuffers.Builder, REGISTRYOffset: flatbuffers.Offset, RECORD_IDOffset: flatbuffers.Offset, URLOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): EPMExternalIdentifierT;
    unpackTo(_o: EPMExternalIdentifierT): void;
}
export declare class EPMExternalIdentifierT implements flatbuffers.IGeneratedObject {
    REGISTRY: string | Uint8Array | null;
    RECORD_ID: string | Uint8Array | null;
    URL: string | Uint8Array | null;
    constructor(REGISTRY?: string | Uint8Array | null, RECORD_ID?: string | Uint8Array | null, URL?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=EPMExternalIdentifier.d.ts.map