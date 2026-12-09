import * as flatbuffers from 'flatbuffers';
import { BFT, BFTT } from './BFT.js';
export declare class BFTCOLLECTION implements flatbuffers.IUnpackableObject<BFTCOLLECTIONT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): BFTCOLLECTION;
    static getRootAsBFTCOLLECTION(bb: flatbuffers.ByteBuffer, obj?: BFTCOLLECTION): BFTCOLLECTION;
    static getSizePrefixedRootAsBFTCOLLECTION(bb: flatbuffers.ByteBuffer, obj?: BFTCOLLECTION): BFTCOLLECTION;
    RECORDS(index: number, obj?: BFT): BFT | null;
    recordsLength(): number;
    static startBFTCOLLECTION(builder: flatbuffers.Builder): void;
    static addRecords(builder: flatbuffers.Builder, RECORDSOffset: flatbuffers.Offset): void;
    static createRecordsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startRecordsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endBFTCOLLECTION(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createBFTCOLLECTION(builder: flatbuffers.Builder, RECORDSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): BFTCOLLECTIONT;
    unpackTo(_o: BFTCOLLECTIONT): void;
}
export declare class BFTCOLLECTIONT implements flatbuffers.IGeneratedObject {
    RECORDS: (BFTT)[];
    constructor(RECORDS?: (BFTT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=BFTCOLLECTION.d.ts.map