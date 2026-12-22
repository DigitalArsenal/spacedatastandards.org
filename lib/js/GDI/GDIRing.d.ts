import * as flatbuffers from 'flatbuffers';
/**
 * One closed outline of the imaged area. The record does not mark holes.
 */
export declare class GDIRing implements flatbuffers.IUnpackableObject<GDIRingT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): GDIRing;
    static getRootAsGDIRing(bb: flatbuffers.ByteBuffer, obj?: GDIRing): GDIRing;
    static getSizePrefixedRootAsGDIRing(bb: flatbuffers.ByteBuffer, obj?: GDIRing): GDIRing;
    /**
     * Vertices as consecutive longitude, latitude pairs, WGS-84 degrees east
     * and north. The length is even. The last vertex joins the first.
     */
    LON_LAT_DEG(index: number): number | null;
    lonLatDegLength(): number;
    lonLatDegArray(): Float64Array | null;
    static startGDIRing(builder: flatbuffers.Builder): void;
    static addLonLatDeg(builder: flatbuffers.Builder, LON_LAT_DEGOffset: flatbuffers.Offset): void;
    static createLonLatDegVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createLonLatDegVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startLonLatDegVector(builder: flatbuffers.Builder, numElems: number): void;
    static endGDIRing(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createGDIRing(builder: flatbuffers.Builder, LON_LAT_DEGOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): GDIRingT;
    unpackTo(_o: GDIRingT): void;
}
export declare class GDIRingT implements flatbuffers.IGeneratedObject {
    LON_LAT_DEG: (number)[];
    constructor(LON_LAT_DEG?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=GDIRing.d.ts.map