import * as flatbuffers from 'flatbuffers';
/**
 * Text callout annotation anchored on a 2D finding data plot.
 */
export declare class ADFPlotAnnotation implements flatbuffers.IUnpackableObject<ADFPlotAnnotationT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ADFPlotAnnotation;
    static getRootAsADFPlotAnnotation(bb: flatbuffers.ByteBuffer, obj?: ADFPlotAnnotation): ADFPlotAnnotation;
    static getSizePrefixedRootAsADFPlotAnnotation(bb: flatbuffers.ByteBuffer, obj?: ADFPlotAnnotation): ADFPlotAnnotation;
    /**
     * Horizontal data coordinate of the annotation anchor.
     */
    X(): number;
    /**
     * Vertical data coordinate of the annotation anchor.
     */
    Y(): number;
    /**
     * Annotation caption text.
     */
    TEXT(): string | null;
    TEXT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Horizontal text alignment hint (e.g., "left", "center", "right").
     */
    ALIGN(): string | null;
    ALIGN(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Display color hint (e.g., "#1d4ed8").
     */
    COLOR(): string | null;
    COLOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startADFPlotAnnotation(builder: flatbuffers.Builder): void;
    static addX(builder: flatbuffers.Builder, X: number): void;
    static addY(builder: flatbuffers.Builder, Y: number): void;
    static addText(builder: flatbuffers.Builder, TEXTOffset: flatbuffers.Offset): void;
    static addAlign(builder: flatbuffers.Builder, ALIGNOffset: flatbuffers.Offset): void;
    static addColor(builder: flatbuffers.Builder, COLOROffset: flatbuffers.Offset): void;
    static endADFPlotAnnotation(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createADFPlotAnnotation(builder: flatbuffers.Builder, X: number, Y: number, TEXTOffset: flatbuffers.Offset, ALIGNOffset: flatbuffers.Offset, COLOROffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ADFPlotAnnotationT;
    unpackTo(_o: ADFPlotAnnotationT): void;
}
export declare class ADFPlotAnnotationT implements flatbuffers.IGeneratedObject {
    X: number;
    Y: number;
    TEXT: string | Uint8Array | null;
    ALIGN: string | Uint8Array | null;
    COLOR: string | Uint8Array | null;
    constructor(X?: number, Y?: number, TEXT?: string | Uint8Array | null, ALIGN?: string | Uint8Array | null, COLOR?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ADFPlotAnnotation.d.ts.map