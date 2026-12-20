import * as flatbuffers from 'flatbuffers';
import { spcModelFormat } from './spcModelFormat.js';
import { spcModelMethod } from './spcModelMethod.js';
/**
 * Our own 3D model of the product (never vendor CAD), by content address.
 */
export declare class SPCModel3D implements flatbuffers.IUnpackableObject<SPCModel3DT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SPCModel3D;
    static getRootAsSPCModel3D(bb: flatbuffers.ByteBuffer, obj?: SPCModel3D): SPCModel3D;
    static getSizePrefixedRootAsSPCModel3D(bb: flatbuffers.ByteBuffer, obj?: SPCModel3D): SPCModel3D;
    /**
     * Content address of the model bytes on SDN.
     */
    CID(): string;
    CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    FORMAT(): spcModelFormat;
    METHOD(): spcModelMethod;
    /**
     * Tool and settings, free text (for example the software and its version).
     */
    METHOD_NOTES(): string | null;
    METHOD_NOTES(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * CID of each SPCPhoto the model was made from. Each is a PHOTOS[].CID of the same record.
     */
    PHOTO_CIDS(index: number): string;
    PHOTO_CIDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    photoCidsLength(): number;
    /**
     * Revision of this model of this product, from 1; -1: not stated. A new revision is a new CID.
     */
    VERSION(): number;
    /**
     * When the model was made, ISO 8601 UTC.
     */
    CREATED_AT(): string | null;
    CREATED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startSPCModel3D(builder: flatbuffers.Builder): void;
    static addCid(builder: flatbuffers.Builder, CIDOffset: flatbuffers.Offset): void;
    static addFormat(builder: flatbuffers.Builder, FORMAT: spcModelFormat): void;
    static addMethod(builder: flatbuffers.Builder, METHOD: spcModelMethod): void;
    static addMethodNotes(builder: flatbuffers.Builder, METHOD_NOTESOffset: flatbuffers.Offset): void;
    static addPhotoCids(builder: flatbuffers.Builder, PHOTO_CIDSOffset: flatbuffers.Offset): void;
    static createPhotoCidsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startPhotoCidsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addVersion(builder: flatbuffers.Builder, VERSION: number): void;
    static addCreatedAt(builder: flatbuffers.Builder, CREATED_ATOffset: flatbuffers.Offset): void;
    static endSPCModel3D(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSPCModel3D(builder: flatbuffers.Builder, CIDOffset: flatbuffers.Offset, FORMAT: spcModelFormat, METHOD: spcModelMethod, METHOD_NOTESOffset: flatbuffers.Offset, PHOTO_CIDSOffset: flatbuffers.Offset, VERSION: number, CREATED_ATOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): SPCModel3DT;
    unpackTo(_o: SPCModel3DT): void;
}
export declare class SPCModel3DT implements flatbuffers.IGeneratedObject {
    CID: string | Uint8Array | null;
    FORMAT: spcModelFormat;
    METHOD: spcModelMethod;
    METHOD_NOTES: string | Uint8Array | null;
    PHOTO_CIDS: (string)[];
    VERSION: number;
    CREATED_AT: string | Uint8Array | null;
    constructor(CID?: string | Uint8Array | null, FORMAT?: spcModelFormat, METHOD?: spcModelMethod, METHOD_NOTES?: string | Uint8Array | null, PHOTO_CIDS?: (string)[], VERSION?: number, CREATED_AT?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SPCModel3D.d.ts.map