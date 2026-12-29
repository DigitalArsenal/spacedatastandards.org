import * as flatbuffers from 'flatbuffers';
/**
 * Unit quaternion (W scalar part).
 */
export declare class WLDQuaternion implements flatbuffers.IUnpackableObject<WLDQuaternionT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): WLDQuaternion;
    X(): number;
    Y(): number;
    Z(): number;
    W(): number;
    static sizeOf(): number;
    static createWLDQuaternion(builder: flatbuffers.Builder, X: number, Y: number, Z: number, W: number): flatbuffers.Offset;
    unpack(): WLDQuaternionT;
    unpackTo(_o: WLDQuaternionT): void;
}
export declare class WLDQuaternionT implements flatbuffers.IGeneratedObject {
    X: number;
    Y: number;
    Z: number;
    W: number;
    constructor(X?: number, Y?: number, Z?: number, W?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=WLDQuaternion.d.ts.map