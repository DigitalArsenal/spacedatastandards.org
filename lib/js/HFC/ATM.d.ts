import * as flatbuffers from 'flatbuffers';
import { AtmosphericModelFamily } from './AtmosphericModelFamily.js';
/**
 * Atmospheric Model Message
 */
export declare class ATM implements flatbuffers.IUnpackableObject<ATMT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ATM;
    static getRootAsATM(bb: flatbuffers.ByteBuffer, obj?: ATM): ATM;
    static getSizePrefixedRootAsATM(bb: flatbuffers.ByteBuffer, obj?: ATM): ATM;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Canonical model family
     */
    MODEL(): AtmosphericModelFamily;
    /**
     * Four-digit year identifying the model version (e.g., 1970, 2008, 2020)
     */
    YEAR(): number;
    /**
     * Trace gases the model gives profiles of, spelled as the members of $ENV
     * TraceGasSpecies ("NO2"). Empty: none, or not stated. The measured columns are $ENV.
     */
    TRACE_GASES(index: number): string;
    TRACE_GASES(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    traceGasesLength(): number;
    /**
     * Trace-gas product whose retrieval took its prior profiles from this model, e.g.
     * "TEMPO_NO2_L2_V03". Empty: none, or not stated.
     */
    RETRIEVAL_PRODUCT_ID(): string | null;
    RETRIEVAL_PRODUCT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startATM(builder: flatbuffers.Builder): void;
    static addModel(builder: flatbuffers.Builder, MODEL: AtmosphericModelFamily): void;
    static addYear(builder: flatbuffers.Builder, YEAR: number): void;
    static addTraceGases(builder: flatbuffers.Builder, TRACE_GASESOffset: flatbuffers.Offset): void;
    static createTraceGasesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startTraceGasesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRetrievalProductId(builder: flatbuffers.Builder, RETRIEVAL_PRODUCT_IDOffset: flatbuffers.Offset): void;
    static endATM(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishATMBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedATMBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createATM(builder: flatbuffers.Builder, MODEL: AtmosphericModelFamily, YEAR: number, TRACE_GASESOffset: flatbuffers.Offset, RETRIEVAL_PRODUCT_IDOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ATMT;
    unpackTo(_o: ATMT): void;
}
export declare class ATMT implements flatbuffers.IGeneratedObject {
    MODEL: AtmosphericModelFamily;
    YEAR: number;
    TRACE_GASES: (string)[];
    RETRIEVAL_PRODUCT_ID: string | Uint8Array | null;
    constructor(MODEL?: AtmosphericModelFamily, YEAR?: number, TRACE_GASES?: (string)[], RETRIEVAL_PRODUCT_ID?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ATM.d.ts.map