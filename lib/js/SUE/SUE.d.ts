import * as flatbuffers from 'flatbuffers';
export declare class SUE implements flatbuffers.IUnpackableObject<SUET> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SUE;
    static getRootAsSUE(bb: flatbuffers.ByteBuffer, obj?: SUE): SUE;
    static getSizePrefixedRootAsSUE(bb: flatbuffers.ByteBuffer, obj?: SUE): SUE;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Organization name as the source gives it.
     */
    SUPPLIER(): string;
    SUPPLIER(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    COUNTRY(): string | null;
    COUNTRY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Capability group: Spacecraft, Payloads, Communications, Power, Thermal, Deployment, Avionics ...
     */
    CATEGORY(): string | null;
    CATEGORY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The fact: what the organization offers.
     */
    OFFERING(): string;
    OFFERING(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    STATUS(): string | null;
    STATUS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The page or document the fact comes from.
     */
    URL(): string;
    URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * When it was read, ISO 8601 UTC.
     */
    RETRIEVED_UTC(): string;
    RETRIEVED_UTC(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * $SPC.ID of each product this row evidences.
     */
    PRODUCT_IDS(index: number): string;
    PRODUCT_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    productIdsLength(): number;
    /**
     * Page or section inside the document.
     */
    LOCATOR(): string | null;
    LOCATOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * $EPM.ORGANIZATION_ID of SUPPLIER's organization record. SUPPLIER stays the display name. Absent
     * means unresolved (show SUPPLIER), never filled by a guess.
     */
    SUPPLIER_ORGANIZATION_ID(): string | null;
    SUPPLIER_ORGANIZATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startSUE(builder: flatbuffers.Builder): void;
    static addSupplier(builder: flatbuffers.Builder, SUPPLIEROffset: flatbuffers.Offset): void;
    static addCountry(builder: flatbuffers.Builder, COUNTRYOffset: flatbuffers.Offset): void;
    static addCategory(builder: flatbuffers.Builder, CATEGORYOffset: flatbuffers.Offset): void;
    static addOffering(builder: flatbuffers.Builder, OFFERINGOffset: flatbuffers.Offset): void;
    static addStatus(builder: flatbuffers.Builder, STATUSOffset: flatbuffers.Offset): void;
    static addUrl(builder: flatbuffers.Builder, URLOffset: flatbuffers.Offset): void;
    static addRetrievedUtc(builder: flatbuffers.Builder, RETRIEVED_UTCOffset: flatbuffers.Offset): void;
    static addProductIds(builder: flatbuffers.Builder, PRODUCT_IDSOffset: flatbuffers.Offset): void;
    static createProductIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startProductIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addLocator(builder: flatbuffers.Builder, LOCATOROffset: flatbuffers.Offset): void;
    static addSupplierOrganizationId(builder: flatbuffers.Builder, SUPPLIER_ORGANIZATION_IDOffset: flatbuffers.Offset): void;
    static endSUE(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishSUEBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedSUEBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createSUE(builder: flatbuffers.Builder, SUPPLIEROffset: flatbuffers.Offset, COUNTRYOffset: flatbuffers.Offset, CATEGORYOffset: flatbuffers.Offset, OFFERINGOffset: flatbuffers.Offset, STATUSOffset: flatbuffers.Offset, URLOffset: flatbuffers.Offset, RETRIEVED_UTCOffset: flatbuffers.Offset, PRODUCT_IDSOffset: flatbuffers.Offset, LOCATOROffset: flatbuffers.Offset, SUPPLIER_ORGANIZATION_IDOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): SUET;
    unpackTo(_o: SUET): void;
}
export declare class SUET implements flatbuffers.IGeneratedObject {
    SUPPLIER: string | Uint8Array | null;
    COUNTRY: string | Uint8Array | null;
    CATEGORY: string | Uint8Array | null;
    OFFERING: string | Uint8Array | null;
    STATUS: string | Uint8Array | null;
    URL: string | Uint8Array | null;
    RETRIEVED_UTC: string | Uint8Array | null;
    PRODUCT_IDS: (string)[];
    LOCATOR: string | Uint8Array | null;
    SUPPLIER_ORGANIZATION_ID: string | Uint8Array | null;
    constructor(SUPPLIER?: string | Uint8Array | null, COUNTRY?: string | Uint8Array | null, CATEGORY?: string | Uint8Array | null, OFFERING?: string | Uint8Array | null, STATUS?: string | Uint8Array | null, URL?: string | Uint8Array | null, RETRIEVED_UTC?: string | Uint8Array | null, PRODUCT_IDS?: (string)[], LOCATOR?: string | Uint8Array | null, SUPPLIER_ORGANIZATION_ID?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SUE.d.ts.map