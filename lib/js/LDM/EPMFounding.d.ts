import * as flatbuffers from 'flatbuffers';
/**
 * Sourced founding year of an organization. Absent on EPM when unknown;
 * never guessed.
 */
export declare class EPMFounding implements flatbuffers.IUnpackableObject<EPMFoundingT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): EPMFounding;
    static getRootAsEPMFounding(bb: flatbuffers.ByteBuffer, obj?: EPMFounding): EPMFounding;
    static getSizePrefixedRootAsEPMFounding(bb: flatbuffers.ByteBuffer, obj?: EPMFounding): EPMFounding;
    /**
     * Four-digit Gregorian calendar year in which the organization was
     * founded (e.g., 1958, 2002). 0 means not stated.
     */
    YEAR(): number;
    /**
     * The founding date or year verbatim as the source states it (e.g.,
     * "1958-07-29", "2002").
     */
    STATED_VALUE(): string | null;
    STATED_VALUE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Exact URL of the corporate registry record, official filing, or
     * organization page from which the founding year was read.
     */
    SOURCE_URL(): string | null;
    SOURCE_URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * RFC 3339 UTC timestamp when the founding year was retrieved from
     * SOURCE_URL.
     */
    RETRIEVED_AT(): string | null;
    RETRIEVED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startEPMFounding(builder: flatbuffers.Builder): void;
    static addYear(builder: flatbuffers.Builder, YEAR: number): void;
    static addStatedValue(builder: flatbuffers.Builder, STATED_VALUEOffset: flatbuffers.Offset): void;
    static addSourceUrl(builder: flatbuffers.Builder, SOURCE_URLOffset: flatbuffers.Offset): void;
    static addRetrievedAt(builder: flatbuffers.Builder, RETRIEVED_ATOffset: flatbuffers.Offset): void;
    static endEPMFounding(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createEPMFounding(builder: flatbuffers.Builder, YEAR: number, STATED_VALUEOffset: flatbuffers.Offset, SOURCE_URLOffset: flatbuffers.Offset, RETRIEVED_ATOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): EPMFoundingT;
    unpackTo(_o: EPMFoundingT): void;
}
export declare class EPMFoundingT implements flatbuffers.IGeneratedObject {
    YEAR: number;
    STATED_VALUE: string | Uint8Array | null;
    SOURCE_URL: string | Uint8Array | null;
    RETRIEVED_AT: string | Uint8Array | null;
    constructor(YEAR?: number, STATED_VALUE?: string | Uint8Array | null, SOURCE_URL?: string | Uint8Array | null, RETRIEVED_AT?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=EPMFounding.d.ts.map