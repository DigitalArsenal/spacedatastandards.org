import * as flatbuffers from 'flatbuffers';
import { SSF, SSFT } from './SSF.js';
export declare class SSFCOLLECTION implements flatbuffers.IUnpackableObject<SSFCOLLECTIONT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SSFCOLLECTION;
    static getRootAsSSFCOLLECTION(bb: flatbuffers.ByteBuffer, obj?: SSFCOLLECTION): SSFCOLLECTION;
    static getSizePrefixedRootAsSSFCOLLECTION(bb: flatbuffers.ByteBuffer, obj?: SSFCOLLECTION): SSFCOLLECTION;
    RECORDS(index: number, obj?: SSF): SSF | null;
    recordsLength(): number;
    static startSSFCOLLECTION(builder: flatbuffers.Builder): void;
    static addRecords(builder: flatbuffers.Builder, RECORDSOffset: flatbuffers.Offset): void;
    static createRecordsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startRecordsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endSSFCOLLECTION(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSSFCOLLECTION(builder: flatbuffers.Builder, RECORDSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): SSFCOLLECTIONT;
    unpackTo(_o: SSFCOLLECTIONT): void;
}
export declare class SSFCOLLECTIONT implements flatbuffers.IGeneratedObject {
    RECORDS: (SSFT)[];
    constructor(RECORDS?: (SSFT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SSFCOLLECTION.d.ts.map