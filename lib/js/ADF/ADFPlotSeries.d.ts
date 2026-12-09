import * as flatbuffers from 'flatbuffers';
/**
 * One plotted series of real measured or fitted points for a data-plot finding viewer.
 */
export declare class ADFPlotSeries implements flatbuffers.IUnpackableObject<ADFPlotSeriesT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ADFPlotSeries;
    static getRootAsADFPlotSeries(bb: flatbuffers.ByteBuffer, obj?: ADFPlotSeries): ADFPlotSeries;
    static getSizePrefixedRootAsADFPlotSeries(bb: flatbuffers.ByteBuffer, obj?: ADFPlotSeries): ADFPlotSeries;
    /**
     * Legend label for this series.
     */
    LABEL(): string | null;
    LABEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Display color hint (e.g., "#1d4ed8").
     */
    COLOR(): string | null;
    COLOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Rendering style hint (e.g., "points", "line", "errorbars", "bars").
     */
    STYLE(): string | null;
    STYLE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Parallel horizontal coordinates (same length as Y_VALUES).
     */
    X_VALUES(index: number): number | null;
    xValuesLength(): number;
    xValuesArray(): Float64Array | null;
    /**
     * Parallel vertical coordinates (same length as X_VALUES).
     */
    Y_VALUES(index: number): number | null;
    yValuesLength(): number;
    yValuesArray(): Float64Array | null;
    /**
     * Optional vertical 1-sigma uncertainties (empty or same length as Y_VALUES).
     */
    Y_ERRORS(index: number): number | null;
    yErrorsLength(): number;
    yErrorsArray(): Float64Array | null;
    static startADFPlotSeries(builder: flatbuffers.Builder): void;
    static addLabel(builder: flatbuffers.Builder, LABELOffset: flatbuffers.Offset): void;
    static addColor(builder: flatbuffers.Builder, COLOROffset: flatbuffers.Offset): void;
    static addStyle(builder: flatbuffers.Builder, STYLEOffset: flatbuffers.Offset): void;
    static addXValues(builder: flatbuffers.Builder, X_VALUESOffset: flatbuffers.Offset): void;
    static createXValuesVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createXValuesVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startXValuesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addYValues(builder: flatbuffers.Builder, Y_VALUESOffset: flatbuffers.Offset): void;
    static createYValuesVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createYValuesVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startYValuesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addYErrors(builder: flatbuffers.Builder, Y_ERRORSOffset: flatbuffers.Offset): void;
    static createYErrorsVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createYErrorsVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startYErrorsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endADFPlotSeries(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createADFPlotSeries(builder: flatbuffers.Builder, LABELOffset: flatbuffers.Offset, COLOROffset: flatbuffers.Offset, STYLEOffset: flatbuffers.Offset, X_VALUESOffset: flatbuffers.Offset, Y_VALUESOffset: flatbuffers.Offset, Y_ERRORSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ADFPlotSeriesT;
    unpackTo(_o: ADFPlotSeriesT): void;
}
export declare class ADFPlotSeriesT implements flatbuffers.IGeneratedObject {
    LABEL: string | Uint8Array | null;
    COLOR: string | Uint8Array | null;
    STYLE: string | Uint8Array | null;
    X_VALUES: (number)[];
    Y_VALUES: (number)[];
    Y_ERRORS: (number)[];
    constructor(LABEL?: string | Uint8Array | null, COLOR?: string | Uint8Array | null, STYLE?: string | Uint8Array | null, X_VALUES?: (number)[], Y_VALUES?: (number)[], Y_ERRORS?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ADFPlotSeries.d.ts.map