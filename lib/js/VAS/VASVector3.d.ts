import * as flatbuffers from 'flatbuffers';
/**
 * Three-component double vector in SI meters (or kg*m^2 for principal inertia).
 */
export declare class VASVector3 implements flatbuffers.IUnpackableObject<VASVector3T> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): VASVector3;
    X(): number;
    Y(): number;
    Z(): number;
    static sizeOf(): number;
    static createVASVector3(builder: flatbuffers.Builder, X: number, Y: number, Z: number): flatbuffers.Offset;
    unpack(): VASVector3T;
    unpackTo(_o: VASVector3T): void;
}
export declare class VASVector3T implements flatbuffers.IGeneratedObject {
    X: number;
    Y: number;
    Z: number;
    constructor(X?: number, Y?: number, Z?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=VASVector3.d.ts.map