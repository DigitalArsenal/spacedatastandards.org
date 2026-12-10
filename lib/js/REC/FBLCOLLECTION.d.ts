import * as flatbuffers from 'flatbuffers';
import { FBL, FBLT } from './FBL.js';
export declare class FBLCOLLECTION implements flatbuffers.IUnpackableObject<FBLCOLLECTIONT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): FBLCOLLECTION;
    static getRootAsFBLCOLLECTION(bb: flatbuffers.ByteBuffer, obj?: FBLCOLLECTION): FBLCOLLECTION;
    static getSizePrefixedRootAsFBLCOLLECTION(bb: flatbuffers.ByteBuffer, obj?: FBLCOLLECTION): FBLCOLLECTION;
    RECORDS(index: number, obj?: FBL): FBL | null;
    recordsLength(): number;
    static startFBLCOLLECTION(builder: flatbuffers.Builder): void;
    static addRecords(builder: flatbuffers.Builder, RECORDSOffset: flatbuffers.Offset): void;
    static createRecordsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startRecordsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endFBLCOLLECTION(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createFBLCOLLECTION(builder: flatbuffers.Builder, RECORDSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): FBLCOLLECTIONT;
    unpackTo(_o: FBLCOLLECTIONT): void;
}
export declare class FBLCOLLECTIONT implements flatbuffers.IGeneratedObject {
    RECORDS: (FBLT)[];
    constructor(RECORDS?: (FBLT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=FBLCOLLECTION.d.ts.map