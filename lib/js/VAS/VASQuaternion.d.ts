import * as flatbuffers from 'flatbuffers';
/**
 * Unit quaternion (W scalar part).
 */
export declare class VASQuaternion implements flatbuffers.IUnpackableObject<VASQuaternionT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): VASQuaternion;
    X(): number;
    Y(): number;
    Z(): number;
    W(): number;
    static sizeOf(): number;
    static createVASQuaternion(builder: flatbuffers.Builder, X: number, Y: number, Z: number, W: number): flatbuffers.Offset;
    unpack(): VASQuaternionT;
    unpackTo(_o: VASQuaternionT): void;
}
export declare class VASQuaternionT implements flatbuffers.IGeneratedObject {
    X: number;
    Y: number;
    Z: number;
    W: number;
    constructor(X?: number, Y?: number, Z?: number, W?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=VASQuaternion.d.ts.map