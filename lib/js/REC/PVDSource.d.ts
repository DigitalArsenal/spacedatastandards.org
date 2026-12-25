import * as flatbuffers from 'flatbuffers';
/**
 * Where the vehicle's figures come from.
 */
export declare class PVDSource implements flatbuffers.IUnpackableObject<PVDSourceT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVDSource;
    static getRootAsPVDSource(bb: flatbuffers.ByteBuffer, obj?: PVDSource): PVDSource;
    static getSizePrefixedRootAsPVDSource(bb: flatbuffers.ByteBuffer, obj?: PVDSource): PVDSource;
    /**
     * The model, report or library, e.g. "JSBSim c172p".
     */
    TITLE(): string;
    TITLE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    AUTHORS(index: number): string;
    AUTHORS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    authorsLength(): number;
    /**
     * Release, revision or date.
     */
    VERSION(): string | null;
    VERSION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    URL(): string | null;
    URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * SPDX identifier, or the terms as written. Empty is terms not known, never
     * the public domain.
     */
    LICENSE(): string | null;
    LICENSE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startPVDSource(builder: flatbuffers.Builder): void;
    static addTitle(builder: flatbuffers.Builder, TITLEOffset: flatbuffers.Offset): void;
    static addAuthors(builder: flatbuffers.Builder, AUTHORSOffset: flatbuffers.Offset): void;
    static createAuthorsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startAuthorsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addVersion(builder: flatbuffers.Builder, VERSIONOffset: flatbuffers.Offset): void;
    static addUrl(builder: flatbuffers.Builder, URLOffset: flatbuffers.Offset): void;
    static addLicense(builder: flatbuffers.Builder, LICENSEOffset: flatbuffers.Offset): void;
    static endPVDSource(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPVDSource(builder: flatbuffers.Builder, TITLEOffset: flatbuffers.Offset, AUTHORSOffset: flatbuffers.Offset, VERSIONOffset: flatbuffers.Offset, URLOffset: flatbuffers.Offset, LICENSEOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): PVDSourceT;
    unpackTo(_o: PVDSourceT): void;
}
export declare class PVDSourceT implements flatbuffers.IGeneratedObject {
    TITLE: string | Uint8Array | null;
    AUTHORS: (string)[];
    VERSION: string | Uint8Array | null;
    URL: string | Uint8Array | null;
    LICENSE: string | Uint8Array | null;
    constructor(TITLE?: string | Uint8Array | null, AUTHORS?: (string)[], VERSION?: string | Uint8Array | null, URL?: string | Uint8Array | null, LICENSE?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVDSource.d.ts.map