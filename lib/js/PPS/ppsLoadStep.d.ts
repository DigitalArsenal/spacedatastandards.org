import * as flatbuffers from 'flatbuffers';
/**
 * One scheduled electrical load change at elapsed time TIME_S.
 */
export declare class ppsLoadStep implements flatbuffers.IUnpackableObject<ppsLoadStepT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ppsLoadStep;
    static getRootAsppsLoadStep(bb: flatbuffers.ByteBuffer, obj?: ppsLoadStep): ppsLoadStep;
    static getSizePrefixedRootAsppsLoadStep(bb: flatbuffers.ByteBuffer, obj?: ppsLoadStep): ppsLoadStep;
    TIME_S(): number;
    LOAD_W(): number;
    static startppsLoadStep(builder: flatbuffers.Builder): void;
    static addTimeS(builder: flatbuffers.Builder, TIME_S: number): void;
    static addLoadW(builder: flatbuffers.Builder, LOAD_W: number): void;
    static endppsLoadStep(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createppsLoadStep(builder: flatbuffers.Builder, TIME_S: number, LOAD_W: number): flatbuffers.Offset;
    unpack(): ppsLoadStepT;
    unpackTo(_o: ppsLoadStepT): void;
}
export declare class ppsLoadStepT implements flatbuffers.IGeneratedObject {
    TIME_S: number;
    LOAD_W: number;
    constructor(TIME_S?: number, LOAD_W?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ppsLoadStep.d.ts.map