import * as flatbuffers from 'flatbuffers';
import { ADF, ADFT } from './ADF.js';
export declare class ADFCOLLECTION implements flatbuffers.IUnpackableObject<ADFCOLLECTIONT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ADFCOLLECTION;
    static getRootAsADFCOLLECTION(bb: flatbuffers.ByteBuffer, obj?: ADFCOLLECTION): ADFCOLLECTION;
    static getSizePrefixedRootAsADFCOLLECTION(bb: flatbuffers.ByteBuffer, obj?: ADFCOLLECTION): ADFCOLLECTION;
    RECORDS(index: number, obj?: ADF): ADF | null;
    recordsLength(): number;
    static startADFCOLLECTION(builder: flatbuffers.Builder): void;
    static addRecords(builder: flatbuffers.Builder, RECORDSOffset: flatbuffers.Offset): void;
    static createRecordsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startRecordsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endADFCOLLECTION(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createADFCOLLECTION(builder: flatbuffers.Builder, RECORDSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ADFCOLLECTIONT;
    unpackTo(_o: ADFCOLLECTIONT): void;
}
export declare class ADFCOLLECTIONT implements flatbuffers.IGeneratedObject {
    RECORDS: (ADFT)[];
    constructor(RECORDS?: (ADFT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ADFCOLLECTION.d.ts.map