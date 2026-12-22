import * as flatbuffers from 'flatbuffers';
import { OXCDraw, OXCDrawT } from './OXCDraw.js';
/**
 * A weighted set of draws to score against one observed vector.
 */
export declare class OXCDrawRequest implements flatbuffers.IUnpackableObject<OXCDrawRequestT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OXCDrawRequest;
    static getRootAsOXCDrawRequest(bb: flatbuffers.ByteBuffer, obj?: OXCDrawRequest): OXCDrawRequest;
    static getSizePrefixedRootAsOXCDrawRequest(bb: flatbuffers.ByteBuffer, obj?: OXCDrawRequest): OXCDrawRequest;
    ARC_ID(): string | null;
    ARC_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Unique name of each observed value.
     */
    SAMPLE_IDS(index: number): string;
    SAMPLE_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    sampleIdsLength(): number;
    OBSERVED(index: number): number | null;
    observedLength(): number;
    observedArray(): Float64Array | null;
    /**
     * Period of each value that wraps, such as 360 for degrees; 0 for a value
     * that does not. Empty when none does.
     */
    PERIODS(index: number): number | null;
    periodsLength(): number;
    periodsArray(): Float64Array | null;
    DRAWS(index: number, obj?: OXCDraw): OXCDraw | null;
    drawsLength(): number;
    static startOXCDrawRequest(builder: flatbuffers.Builder): void;
    static addArcId(builder: flatbuffers.Builder, ARC_IDOffset: flatbuffers.Offset): void;
    static addSampleIds(builder: flatbuffers.Builder, SAMPLE_IDSOffset: flatbuffers.Offset): void;
    static createSampleIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSampleIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addObserved(builder: flatbuffers.Builder, OBSERVEDOffset: flatbuffers.Offset): void;
    static createObservedVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createObservedVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startObservedVector(builder: flatbuffers.Builder, numElems: number): void;
    static addPeriods(builder: flatbuffers.Builder, PERIODSOffset: flatbuffers.Offset): void;
    static createPeriodsVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createPeriodsVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startPeriodsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addDraws(builder: flatbuffers.Builder, DRAWSOffset: flatbuffers.Offset): void;
    static createDrawsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startDrawsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endOXCDrawRequest(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createOXCDrawRequest(builder: flatbuffers.Builder, ARC_IDOffset: flatbuffers.Offset, SAMPLE_IDSOffset: flatbuffers.Offset, OBSERVEDOffset: flatbuffers.Offset, PERIODSOffset: flatbuffers.Offset, DRAWSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): OXCDrawRequestT;
    unpackTo(_o: OXCDrawRequestT): void;
}
export declare class OXCDrawRequestT implements flatbuffers.IGeneratedObject {
    ARC_ID: string | Uint8Array | null;
    SAMPLE_IDS: (string)[];
    OBSERVED: (number)[];
    PERIODS: (number)[];
    DRAWS: (OXCDrawT)[];
    constructor(ARC_ID?: string | Uint8Array | null, SAMPLE_IDS?: (string)[], OBSERVED?: (number)[], PERIODS?: (number)[], DRAWS?: (OXCDrawT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OXCDrawRequest.d.ts.map