import * as flatbuffers from 'flatbuffers';
import { CDSDesign, CDSDesignT } from './CDSDesign.js';
import { CDSSatelliteCount, CDSSatelliteCountT } from './CDSSatelliteCount.js';
import { cdsResultState } from './cdsResultState.js';
export declare class CDSResult implements flatbuffers.IUnpackableObject<CDSResultT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CDSResult;
    static getRootAsCDSResult(bb: flatbuffers.ByteBuffer, obj?: CDSResult): CDSResult;
    static getSizePrefixedRootAsCDSResult(bb: flatbuffers.ByteBuffer, obj?: CDSResult): CDSResult;
    STATUS(): cdsResultState;
    MESSAGE(): string | null;
    MESSAGE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * EVALUATE: the pattern's geometry.
     */
    EVALUATED(obj?: CDSDesign): CDSDesign | null;
    /**
     * DESIGN: one entry per satellite count, in increasing order.
     */
    COUNTS(index: number, obj?: CDSSatelliteCount): CDSSatelliteCount | null;
    countsLength(): number;
    static startCDSResult(builder: flatbuffers.Builder): void;
    static addStatus(builder: flatbuffers.Builder, STATUS: cdsResultState): void;
    static addMessage(builder: flatbuffers.Builder, MESSAGEOffset: flatbuffers.Offset): void;
    static addEvaluated(builder: flatbuffers.Builder, EVALUATEDOffset: flatbuffers.Offset): void;
    static addCounts(builder: flatbuffers.Builder, COUNTSOffset: flatbuffers.Offset): void;
    static createCountsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startCountsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endCDSResult(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): CDSResultT;
    unpackTo(_o: CDSResultT): void;
}
export declare class CDSResultT implements flatbuffers.IGeneratedObject {
    STATUS: cdsResultState;
    MESSAGE: string | Uint8Array | null;
    EVALUATED: CDSDesignT | null;
    COUNTS: (CDSSatelliteCountT)[];
    constructor(STATUS?: cdsResultState, MESSAGE?: string | Uint8Array | null, EVALUATED?: CDSDesignT | null, COUNTS?: (CDSSatelliteCountT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CDSResult.d.ts.map