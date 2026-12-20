import * as flatbuffers from 'flatbuffers';
import { spcPhotoView } from './spcPhotoView.js';
/**
 * One product photo, by content address. The bytes are never in the record.
 */
export declare class SPCPhoto implements flatbuffers.IUnpackableObject<SPCPhotoT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SPCPhoto;
    static getRootAsSPCPhoto(bb: flatbuffers.ByteBuffer, obj?: SPCPhoto): SPCPhoto;
    static getSizePrefixedRootAsSPCPhoto(bb: flatbuffers.ByteBuffer, obj?: SPCPhoto): SPCPhoto;
    /**
     * Content address of the image bytes on SDN.
     */
    CID(): string;
    CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * IANA media type of the bytes at CID (image/jpeg, image/png, image/webp).
     */
    MEDIA_TYPE(): string | null;
    MEDIA_TYPE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * -1: not stated.
     */
    WIDTH_PX(): number;
    HEIGHT_PX(): number;
    VIEW(): spcPhotoView;
    /**
     * The exact URL the bytes were retrieved from (the maker's page or press kit, https).
     */
    SOURCE_URL(): string | null;
    SOURCE_URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * When the bytes were retrieved, ISO 8601 UTC.
     */
    RETRIEVED_AT(): string | null;
    RETRIEVED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * SHA-256 of the exact bytes retrieved from SOURCE_URL, 64 lowercase hex, before any conversion or resize.
     */
    SOURCE_SHA256(): string | null;
    SOURCE_SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Terms the source states for redistribution, verbatim. Empty means unknown terms, never public domain.
     */
    LICENSE(): string | null;
    LICENSE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Credit the source asks to be shown with the photo.
     */
    ATTRIBUTION(): string | null;
    ATTRIBUTION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startSPCPhoto(builder: flatbuffers.Builder): void;
    static addCid(builder: flatbuffers.Builder, CIDOffset: flatbuffers.Offset): void;
    static addMediaType(builder: flatbuffers.Builder, MEDIA_TYPEOffset: flatbuffers.Offset): void;
    static addWidthPx(builder: flatbuffers.Builder, WIDTH_PX: number): void;
    static addHeightPx(builder: flatbuffers.Builder, HEIGHT_PX: number): void;
    static addView(builder: flatbuffers.Builder, VIEW: spcPhotoView): void;
    static addSourceUrl(builder: flatbuffers.Builder, SOURCE_URLOffset: flatbuffers.Offset): void;
    static addRetrievedAt(builder: flatbuffers.Builder, RETRIEVED_ATOffset: flatbuffers.Offset): void;
    static addSourceSha256(builder: flatbuffers.Builder, SOURCE_SHA256Offset: flatbuffers.Offset): void;
    static addLicense(builder: flatbuffers.Builder, LICENSEOffset: flatbuffers.Offset): void;
    static addAttribution(builder: flatbuffers.Builder, ATTRIBUTIONOffset: flatbuffers.Offset): void;
    static endSPCPhoto(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSPCPhoto(builder: flatbuffers.Builder, CIDOffset: flatbuffers.Offset, MEDIA_TYPEOffset: flatbuffers.Offset, WIDTH_PX: number, HEIGHT_PX: number, VIEW: spcPhotoView, SOURCE_URLOffset: flatbuffers.Offset, RETRIEVED_ATOffset: flatbuffers.Offset, SOURCE_SHA256Offset: flatbuffers.Offset, LICENSEOffset: flatbuffers.Offset, ATTRIBUTIONOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): SPCPhotoT;
    unpackTo(_o: SPCPhotoT): void;
}
export declare class SPCPhotoT implements flatbuffers.IGeneratedObject {
    CID: string | Uint8Array | null;
    MEDIA_TYPE: string | Uint8Array | null;
    WIDTH_PX: number;
    HEIGHT_PX: number;
    VIEW: spcPhotoView;
    SOURCE_URL: string | Uint8Array | null;
    RETRIEVED_AT: string | Uint8Array | null;
    SOURCE_SHA256: string | Uint8Array | null;
    LICENSE: string | Uint8Array | null;
    ATTRIBUTION: string | Uint8Array | null;
    constructor(CID?: string | Uint8Array | null, MEDIA_TYPE?: string | Uint8Array | null, WIDTH_PX?: number, HEIGHT_PX?: number, VIEW?: spcPhotoView, SOURCE_URL?: string | Uint8Array | null, RETRIEVED_AT?: string | Uint8Array | null, SOURCE_SHA256?: string | Uint8Array | null, LICENSE?: string | Uint8Array | null, ATTRIBUTION?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SPCPhoto.d.ts.map