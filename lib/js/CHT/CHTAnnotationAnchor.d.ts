import * as flatbuffers from 'flatbuffers';
import { GJNPosition, GJNPositionT } from './GJNPosition.js';
/**
 * Spatial and temporal anchor for an ANNOTATION_PIN message.
 */
export declare class CHTAnnotationAnchor implements flatbuffers.IUnpackableObject<CHTAnnotationAnchorT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CHTAnnotationAnchor;
    static getRootAsCHTAnnotationAnchor(bb: flatbuffers.ByteBuffer, obj?: CHTAnnotationAnchor): CHTAnnotationAnchor;
    static getSizePrefixedRootAsCHTAnnotationAnchor(bb: flatbuffers.ByteBuffer, obj?: CHTAnnotationAnchor): CHTAnnotationAnchor;
    /**
     * Optional NORAD catalog ID of the spacecraft this annotation attaches to.
     */
    NORAD_CAT_ID(): number;
    /**
     * Optional scenario reference identifier.
     */
    REFERENCE_ID(): string | null;
    REFERENCE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional fixed surface geodetic position (longitude, latitude, altitude).
     */
    POSITION(obj?: GJNPosition): GJNPosition | null;
    /**
     * Central body NAIF identifier (399 Earth, 301 Moon, 499 Mars).
     */
    CENTER_BODY_NAIF_ID(): number;
    /**
     * Relevant ISO-8601 UTC epoch for this annotation.
     */
    EPOCH_UTC(): string | null;
    EPOCH_UTC(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Visibility half-window in seconds around EPOCH_UTC (0 means always visible).
     */
    WINDOW_SECONDS(): number;
    /**
     * Display accent color token (e.g., "#38bdf8").
     */
    COLOR(): string | null;
    COLOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startCHTAnnotationAnchor(builder: flatbuffers.Builder): void;
    static addNoradCatId(builder: flatbuffers.Builder, NORAD_CAT_ID: number): void;
    static addReferenceId(builder: flatbuffers.Builder, REFERENCE_IDOffset: flatbuffers.Offset): void;
    static addPosition(builder: flatbuffers.Builder, POSITIONOffset: flatbuffers.Offset): void;
    static addCenterBodyNaifId(builder: flatbuffers.Builder, CENTER_BODY_NAIF_ID: number): void;
    static addEpochUtc(builder: flatbuffers.Builder, EPOCH_UTCOffset: flatbuffers.Offset): void;
    static addWindowSeconds(builder: flatbuffers.Builder, WINDOW_SECONDS: number): void;
    static addColor(builder: flatbuffers.Builder, COLOROffset: flatbuffers.Offset): void;
    static endCHTAnnotationAnchor(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): CHTAnnotationAnchorT;
    unpackTo(_o: CHTAnnotationAnchorT): void;
}
export declare class CHTAnnotationAnchorT implements flatbuffers.IGeneratedObject {
    NORAD_CAT_ID: number;
    REFERENCE_ID: string | Uint8Array | null;
    POSITION: GJNPositionT | null;
    CENTER_BODY_NAIF_ID: number;
    EPOCH_UTC: string | Uint8Array | null;
    WINDOW_SECONDS: number;
    COLOR: string | Uint8Array | null;
    constructor(NORAD_CAT_ID?: number, REFERENCE_ID?: string | Uint8Array | null, POSITION?: GJNPositionT | null, CENTER_BODY_NAIF_ID?: number, EPOCH_UTC?: string | Uint8Array | null, WINDOW_SECONDS?: number, COLOR?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CHTAnnotationAnchor.d.ts.map