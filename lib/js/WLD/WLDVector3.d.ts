import * as flatbuffers from 'flatbuffers';
/**
 * Three-component double vector in SI meters.
 */
export declare class WLDVector3 implements flatbuffers.IUnpackableObject<WLDVector3T> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): WLDVector3;
    X(): number;
    Y(): number;
    Z(): number;
    static sizeOf(): number;
    static createWLDVector3(builder: flatbuffers.Builder, X: number, Y: number, Z: number): flatbuffers.Offset;
    unpack(): WLDVector3T;
    unpackTo(_o: WLDVector3T): void;
}
export declare class WLDVector3T implements flatbuffers.IGeneratedObject {
    X: number;
    Y: number;
    Z: number;
    constructor(X?: number, Y?: number, Z?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=WLDVector3.d.ts.map