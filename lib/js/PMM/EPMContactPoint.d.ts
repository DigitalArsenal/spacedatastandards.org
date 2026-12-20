import * as flatbuffers from 'flatbuffers';
import { Address, AddressT } from './Address.js';
import { epmContactKind } from './epmContactKind.js';
/**
 * One way to reach an entity: a desk, department or regional office.
 */
export declare class EPMContactPoint implements flatbuffers.IUnpackableObject<EPMContactPointT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): EPMContactPoint;
    static getRootAsEPMContactPoint(bb: flatbuffers.ByteBuffer, obj?: EPMContactPoint): EPMContactPoint;
    static getSizePrefixedRootAsEPMContactPoint(bb: flatbuffers.ByteBuffer, obj?: EPMContactPoint): EPMContactPoint;
    /**
     * What the contact point is for
     */
    KIND(): epmContactKind;
    /**
     * The source's own wording for the contact point ("Media relations")
     */
    LABEL(): string | null;
    LABEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Email address
     */
    EMAIL(): string | null;
    EMAIL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Telephone number, as the source gives it
     */
    TELEPHONE(): string | null;
    TELEPHONE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Contact page or form
     */
    URL(): string | null;
    URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Language the contact point answers in, BCP 47
     */
    LANGUAGE(): string | null;
    LANGUAGE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Postal address of the contact point
     */
    ADDRESS(obj?: Address): Address | null;
    /**
     * Where the contact point was read
     */
    SOURCE_URL(): string | null;
    SOURCE_URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startEPMContactPoint(builder: flatbuffers.Builder): void;
    static addKind(builder: flatbuffers.Builder, KIND: epmContactKind): void;
    static addLabel(builder: flatbuffers.Builder, LABELOffset: flatbuffers.Offset): void;
    static addEmail(builder: flatbuffers.Builder, EMAILOffset: flatbuffers.Offset): void;
    static addTelephone(builder: flatbuffers.Builder, TELEPHONEOffset: flatbuffers.Offset): void;
    static addUrl(builder: flatbuffers.Builder, URLOffset: flatbuffers.Offset): void;
    static addLanguage(builder: flatbuffers.Builder, LANGUAGEOffset: flatbuffers.Offset): void;
    static addAddress(builder: flatbuffers.Builder, ADDRESSOffset: flatbuffers.Offset): void;
    static addSourceUrl(builder: flatbuffers.Builder, SOURCE_URLOffset: flatbuffers.Offset): void;
    static endEPMContactPoint(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): EPMContactPointT;
    unpackTo(_o: EPMContactPointT): void;
}
export declare class EPMContactPointT implements flatbuffers.IGeneratedObject {
    KIND: epmContactKind;
    LABEL: string | Uint8Array | null;
    EMAIL: string | Uint8Array | null;
    TELEPHONE: string | Uint8Array | null;
    URL: string | Uint8Array | null;
    LANGUAGE: string | Uint8Array | null;
    ADDRESS: AddressT | null;
    SOURCE_URL: string | Uint8Array | null;
    constructor(KIND?: epmContactKind, LABEL?: string | Uint8Array | null, EMAIL?: string | Uint8Array | null, TELEPHONE?: string | Uint8Array | null, URL?: string | Uint8Array | null, LANGUAGE?: string | Uint8Array | null, ADDRESS?: AddressT | null, SOURCE_URL?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=EPMContactPoint.d.ts.map