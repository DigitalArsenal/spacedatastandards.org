import * as flatbuffers from 'flatbuffers';
/**
 * Named scalar quantity for orbital calculator or controller diagnostics.
 */
export declare class MVWMetric implements flatbuffers.IUnpackableObject<MVWMetricT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): MVWMetric;
    static getRootAsMVWMetric(bb: flatbuffers.ByteBuffer, obj?: MVWMetric): MVWMetric;
    static getSizePrefixedRootAsMVWMetric(bb: flatbuffers.ByteBuffer, obj?: MVWMetric): MVWMetric;
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    VALUE(): number;
    UNITS(): string | null;
    UNITS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startMVWMetric(builder: flatbuffers.Builder): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addValue(builder: flatbuffers.Builder, VALUE: number): void;
    static addUnits(builder: flatbuffers.Builder, UNITSOffset: flatbuffers.Offset): void;
    static endMVWMetric(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createMVWMetric(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset, VALUE: number, UNITSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): MVWMetricT;
    unpackTo(_o: MVWMetricT): void;
}
export declare class MVWMetricT implements flatbuffers.IGeneratedObject {
    NAME: string | Uint8Array | null;
    VALUE: number;
    UNITS: string | Uint8Array | null;
    constructor(NAME?: string | Uint8Array | null, VALUE?: number, UNITS?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=MVWMetric.d.ts.map