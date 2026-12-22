import * as flatbuffers from 'flatbuffers';
import { gdiStreamProtocol } from './gdiStreamProtocol.js';
/**
 * One address that serves the imagery, and how to request it.
 */
export declare class GDIStream implements flatbuffers.IUnpackableObject<GDIStreamT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): GDIStream;
    static getRootAsGDIStream(bb: flatbuffers.ByteBuffer, obj?: GDIStream): GDIStream;
    static getSizePrefixedRootAsGDIStream(bb: flatbuffers.ByteBuffer, obj?: GDIStream): GDIStream;
    /**
     * Service endpoint, tile URL template or file URL, as the protocol requires.
     */
    URL(): string;
    URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Protocol spoken at URL.
     */
    PROTOCOL(): gdiStreamProtocol;
    /**
     * Tile matrix set identifier, verbatim from the service, e.g.
     * GoogleMapsCompatible. Absent means not stated.
     */
    TILE_MATRIX_SET(): string | null;
    TILE_MATRIX_SET(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Layer identifier, verbatim from the service. Absent means not stated.
     */
    LAYER(): string | null;
    LAYER(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Media type of the served images, e.g. image/png. Absent means not stated.
     */
    MEDIA_TYPE(): string | null;
    MEDIA_TYPE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Lowest zoom level served. 0 is a real level; 255 means not stated.
     */
    MIN_ZOOM(): number;
    /**
     * Highest zoom level served. 0 is a real level; 255 means not stated.
     */
    MAX_ZOOM(): number;
    static startGDIStream(builder: flatbuffers.Builder): void;
    static addUrl(builder: flatbuffers.Builder, URLOffset: flatbuffers.Offset): void;
    static addProtocol(builder: flatbuffers.Builder, PROTOCOL: gdiStreamProtocol): void;
    static addTileMatrixSet(builder: flatbuffers.Builder, TILE_MATRIX_SETOffset: flatbuffers.Offset): void;
    static addLayer(builder: flatbuffers.Builder, LAYEROffset: flatbuffers.Offset): void;
    static addMediaType(builder: flatbuffers.Builder, MEDIA_TYPEOffset: flatbuffers.Offset): void;
    static addMinZoom(builder: flatbuffers.Builder, MIN_ZOOM: number): void;
    static addMaxZoom(builder: flatbuffers.Builder, MAX_ZOOM: number): void;
    static endGDIStream(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createGDIStream(builder: flatbuffers.Builder, URLOffset: flatbuffers.Offset, PROTOCOL: gdiStreamProtocol, TILE_MATRIX_SETOffset: flatbuffers.Offset, LAYEROffset: flatbuffers.Offset, MEDIA_TYPEOffset: flatbuffers.Offset, MIN_ZOOM: number, MAX_ZOOM: number): flatbuffers.Offset;
    unpack(): GDIStreamT;
    unpackTo(_o: GDIStreamT): void;
}
export declare class GDIStreamT implements flatbuffers.IGeneratedObject {
    URL: string | Uint8Array | null;
    PROTOCOL: gdiStreamProtocol;
    TILE_MATRIX_SET: string | Uint8Array | null;
    LAYER: string | Uint8Array | null;
    MEDIA_TYPE: string | Uint8Array | null;
    MIN_ZOOM: number;
    MAX_ZOOM: number;
    constructor(URL?: string | Uint8Array | null, PROTOCOL?: gdiStreamProtocol, TILE_MATRIX_SET?: string | Uint8Array | null, LAYER?: string | Uint8Array | null, MEDIA_TYPE?: string | Uint8Array | null, MIN_ZOOM?: number, MAX_ZOOM?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=GDIStream.d.ts.map