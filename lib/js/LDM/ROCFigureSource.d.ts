import * as flatbuffers from 'flatbuffers';
import { rocFigureBasis } from './rocFigureBasis.js';
/**
 * The source of one or more figures of the table that carries this entry.
 * A figure without an entry has no source, and a reader that needs a
 * sourced figure refuses it.
 */
export declare class ROCFigureSource implements flatbuffers.IUnpackableObject<ROCFigureSourceT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ROCFigureSource;
    static getRootAsROCFigureSource(bb: flatbuffers.ByteBuffer, obj?: ROCFigureSource): ROCFigureSource;
    static getSizePrefixedRootAsROCFigureSource(bb: flatbuffers.ByteBuffer, obj?: ROCFigureSource): ROCFigureSource;
    /**
     * IDL names of the fields this source supports, such as
     * SPECIFIC_IMPULSE_VACUUM_S.
     */
    FIELDS(index: number): string;
    FIELDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    fieldsLength(): number;
    /**
     * How the figures were obtained.
     */
    BASIS(): rocFigureBasis;
    /**
     * Title, publisher and date of the document, with its page or table.
     */
    CITATION(): string;
    CITATION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Where the document is served.
     */
    URL(): string | null;
    URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Conversion, derivation or caveat.
     */
    NOTES(): string | null;
    NOTES(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startROCFigureSource(builder: flatbuffers.Builder): void;
    static addFields(builder: flatbuffers.Builder, FIELDSOffset: flatbuffers.Offset): void;
    static createFieldsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startFieldsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addBasis(builder: flatbuffers.Builder, BASIS: rocFigureBasis): void;
    static addCitation(builder: flatbuffers.Builder, CITATIONOffset: flatbuffers.Offset): void;
    static addUrl(builder: flatbuffers.Builder, URLOffset: flatbuffers.Offset): void;
    static addNotes(builder: flatbuffers.Builder, NOTESOffset: flatbuffers.Offset): void;
    static endROCFigureSource(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createROCFigureSource(builder: flatbuffers.Builder, FIELDSOffset: flatbuffers.Offset, BASIS: rocFigureBasis, CITATIONOffset: flatbuffers.Offset, URLOffset: flatbuffers.Offset, NOTESOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ROCFigureSourceT;
    unpackTo(_o: ROCFigureSourceT): void;
}
export declare class ROCFigureSourceT implements flatbuffers.IGeneratedObject {
    FIELDS: (string)[];
    BASIS: rocFigureBasis;
    CITATION: string | Uint8Array | null;
    URL: string | Uint8Array | null;
    NOTES: string | Uint8Array | null;
    constructor(FIELDS?: (string)[], BASIS?: rocFigureBasis, CITATION?: string | Uint8Array | null, URL?: string | Uint8Array | null, NOTES?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ROCFigureSource.d.ts.map