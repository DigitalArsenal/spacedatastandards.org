import * as flatbuffers from 'flatbuffers';
/**
 * A unit quaternion; W is the scalar part.
 */
export declare class PVSQuaternion implements flatbuffers.IUnpackableObject<PVSQuaternionT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVSQuaternion;
    X(): number;
    Y(): number;
    Z(): number;
    W(): number;
    static sizeOf(): number;
    static createPVSQuaternion(builder: flatbuffers.Builder, X: number, Y: number, Z: number, W: number): flatbuffers.Offset;
    unpack(): PVSQuaternionT;
    unpackTo(_o: PVSQuaternionT): void;
}
export declare class PVSQuaternionT implements flatbuffers.IGeneratedObject {
    X: number;
    Y: number;
    Z: number;
    W: number;
    constructor(X?: number, Y?: number, Z?: number, W?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVSQuaternion.d.ts.map