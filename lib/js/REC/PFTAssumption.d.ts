import * as flatbuffers from 'flatbuffers';
/**
 * Something the producer took without data for this trail.
 */
export declare class PFTAssumption implements flatbuffers.IUnpackableObject<PFTAssumptionT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PFTAssumption;
    static getRootAsPFTAssumption(bb: flatbuffers.ByteBuffer, obj?: PFTAssumption): PFTAssumption;
    static getSizePrefixedRootAsPFTAssumption(bb: flatbuffers.ByteBuffer, obj?: PFTAssumption): PFTAssumption;
    /**
     * What it is about.
     */
    SUBJECT(): string;
    SUBJECT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * What was taken.
     */
    STATEMENT(): string;
    STATEMENT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Its value, where it is one number. NaN: it is not.
     */
    VALUE(): number;
    /**
     * Unit of VALUE.
     */
    UNITS(): string | null;
    UNITS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Publication it rests on. Absent: none.
     */
    SOURCE(): string | null;
    SOURCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startPFTAssumption(builder: flatbuffers.Builder): void;
    static addSubject(builder: flatbuffers.Builder, SUBJECTOffset: flatbuffers.Offset): void;
    static addStatement(builder: flatbuffers.Builder, STATEMENTOffset: flatbuffers.Offset): void;
    static addValue(builder: flatbuffers.Builder, VALUE: number): void;
    static addUnits(builder: flatbuffers.Builder, UNITSOffset: flatbuffers.Offset): void;
    static addSource(builder: flatbuffers.Builder, SOURCEOffset: flatbuffers.Offset): void;
    static endPFTAssumption(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPFTAssumption(builder: flatbuffers.Builder, SUBJECTOffset: flatbuffers.Offset, STATEMENTOffset: flatbuffers.Offset, VALUE: number, UNITSOffset: flatbuffers.Offset, SOURCEOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): PFTAssumptionT;
    unpackTo(_o: PFTAssumptionT): void;
}
export declare class PFTAssumptionT implements flatbuffers.IGeneratedObject {
    SUBJECT: string | Uint8Array | null;
    STATEMENT: string | Uint8Array | null;
    VALUE: number;
    UNITS: string | Uint8Array | null;
    SOURCE: string | Uint8Array | null;
    constructor(SUBJECT?: string | Uint8Array | null, STATEMENT?: string | Uint8Array | null, VALUE?: number, UNITS?: string | Uint8Array | null, SOURCE?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PFTAssumption.d.ts.map