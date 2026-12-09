import * as flatbuffers from 'flatbuffers';
import { ADFObsNight, ADFObsNightT } from './ADFObsNight.js';
import { ADFPlotAnnotation, ADFPlotAnnotationT } from './ADFPlotAnnotation.js';
import { ADFPlotSeries, ADFPlotSeriesT } from './ADFPlotSeries.js';
import { ADFSkyMarker, ADFSkyMarkerT } from './ADFSkyMarker.js';
/**
 * Typed interactive viewer specification for a finding card (orbit nights, 2D data plots, sky maps).
 */
export declare class ADFViewerData implements flatbuffers.IUnpackableObject<ADFViewerDataT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ADFViewerData;
    static getRootAsADFViewerData(bb: flatbuffers.ByteBuffer, obj?: ADFViewerData): ADFViewerData;
    static getSizePrefixedRootAsADFViewerData(bb: flatbuffers.ByteBuffer, obj?: ADFViewerData): ADFViewerData;
    /**
     * Compact banner pill summary shown on exported cards (e.g., "a = 55.26 AU · 78.6 AU now · ~600 km").
     */
    EXPORT_PILL(): string | null;
    EXPORT_PILL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Plot rendering mode (e.g., "scatter", "timeseries", "histogram").
     */
    PLOT_MODE(): string | null;
    PLOT_MODE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Plot title string.
     */
    TITLE(): string | null;
    TITLE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Horizontal axis label.
     */
    X_LABEL(): string | null;
    X_LABEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Vertical axis label.
     */
    Y_LABEL(): string | null;
    Y_LABEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional vertical tick/value suffix (e.g., "%").
     */
    Y_SUFFIX(): string | null;
    Y_SUFFIX(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Legend placement hint (e.g., "bottom-left", "top-right").
     */
    LEGEND_POS(): string | null;
    LEGEND_POS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * True when equal X/Y scale aspect ratio should be enforced.
     */
    EQUAL_ASPECT(): boolean;
    /**
     * True when horizontal axis increases right-to-left (astronomical sky-plane convention).
     */
    INVERT_X(): boolean;
    /**
     * True when vertical axis increases top-to-bottom (magnitude convention).
     */
    INVERT_Y(): boolean;
    /**
     * Optional minimum X axis bound; meaningful when HAS_X_MIN.
     */
    X_MIN(): number;
    /**
     * True when X_MIN is populated.
     */
    HAS_X_MIN(): boolean;
    /**
     * Optional maximum X axis bound; meaningful when HAS_X_MAX.
     */
    X_MAX(): number;
    /**
     * True when X_MAX is populated.
     */
    HAS_X_MAX(): boolean;
    /**
     * Optional minimum Y axis bound; meaningful when HAS_Y_MIN.
     */
    Y_MIN(): number;
    /**
     * True when Y_MIN is populated.
     */
    HAS_Y_MIN(): boolean;
    /**
     * Optional maximum Y axis bound; meaningful when HAS_Y_MAX.
     */
    Y_MAX(): number;
    /**
     * True when Y_MAX is populated.
     */
    HAS_Y_MAX(): boolean;
    /**
     * Optional vertical reference line coordinate; meaningful when HAS_X_REF.
     */
    X_REF(): number;
    /**
     * True when X_REF is populated.
     */
    HAS_X_REF(): boolean;
    /**
     * Optional horizontal reference line coordinate; meaningful when HAS_Y_REF.
     */
    Y_REF(): number;
    /**
     * True when Y_REF is populated.
     */
    HAS_Y_REF(): boolean;
    /**
     * Observing nights associated with a Solar System orbit viewer.
     */
    NIGHTS(index: number, obj?: ADFObsNight): ADFObsNight | null;
    nightsLength(): number;
    /**
     * Plotted real-data series for a data-plot viewer.
     */
    SERIES(index: number, obj?: ADFPlotSeries): ADFPlotSeries | null;
    seriesLength(): number;
    /**
     * Callout annotations anchored to data coordinates.
     */
    ANNOTATIONS(index: number, obj?: ADFPlotAnnotation): ADFPlotAnnotation | null;
    annotationsLength(): number;
    /**
     * Survey identifiers referenced by a sky-map or cutout viewer.
     */
    SURVEYS(index: number): string;
    SURVEYS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    surveysLength(): number;
    /**
     * Sky markers for sky-map or unlinked detection viewers.
     */
    MARKERS(index: number, obj?: ADFSkyMarker): ADFSkyMarker | null;
    markersLength(): number;
    static startADFViewerData(builder: flatbuffers.Builder): void;
    static addExportPill(builder: flatbuffers.Builder, EXPORT_PILLOffset: flatbuffers.Offset): void;
    static addPlotMode(builder: flatbuffers.Builder, PLOT_MODEOffset: flatbuffers.Offset): void;
    static addTitle(builder: flatbuffers.Builder, TITLEOffset: flatbuffers.Offset): void;
    static addXLabel(builder: flatbuffers.Builder, X_LABELOffset: flatbuffers.Offset): void;
    static addYLabel(builder: flatbuffers.Builder, Y_LABELOffset: flatbuffers.Offset): void;
    static addYSuffix(builder: flatbuffers.Builder, Y_SUFFIXOffset: flatbuffers.Offset): void;
    static addLegendPos(builder: flatbuffers.Builder, LEGEND_POSOffset: flatbuffers.Offset): void;
    static addEqualAspect(builder: flatbuffers.Builder, EQUAL_ASPECT: boolean): void;
    static addInvertX(builder: flatbuffers.Builder, INVERT_X: boolean): void;
    static addInvertY(builder: flatbuffers.Builder, INVERT_Y: boolean): void;
    static addXMin(builder: flatbuffers.Builder, X_MIN: number): void;
    static addHasXMin(builder: flatbuffers.Builder, HAS_X_MIN: boolean): void;
    static addXMax(builder: flatbuffers.Builder, X_MAX: number): void;
    static addHasXMax(builder: flatbuffers.Builder, HAS_X_MAX: boolean): void;
    static addYMin(builder: flatbuffers.Builder, Y_MIN: number): void;
    static addHasYMin(builder: flatbuffers.Builder, HAS_Y_MIN: boolean): void;
    static addYMax(builder: flatbuffers.Builder, Y_MAX: number): void;
    static addHasYMax(builder: flatbuffers.Builder, HAS_Y_MAX: boolean): void;
    static addXRef(builder: flatbuffers.Builder, X_REF: number): void;
    static addHasXRef(builder: flatbuffers.Builder, HAS_X_REF: boolean): void;
    static addYRef(builder: flatbuffers.Builder, Y_REF: number): void;
    static addHasYRef(builder: flatbuffers.Builder, HAS_Y_REF: boolean): void;
    static addNights(builder: flatbuffers.Builder, NIGHTSOffset: flatbuffers.Offset): void;
    static createNightsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startNightsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSeries(builder: flatbuffers.Builder, SERIESOffset: flatbuffers.Offset): void;
    static createSeriesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSeriesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAnnotations(builder: flatbuffers.Builder, ANNOTATIONSOffset: flatbuffers.Offset): void;
    static createAnnotationsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startAnnotationsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSurveys(builder: flatbuffers.Builder, SURVEYSOffset: flatbuffers.Offset): void;
    static createSurveysVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSurveysVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMarkers(builder: flatbuffers.Builder, MARKERSOffset: flatbuffers.Offset): void;
    static createMarkersVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startMarkersVector(builder: flatbuffers.Builder, numElems: number): void;
    static endADFViewerData(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createADFViewerData(builder: flatbuffers.Builder, EXPORT_PILLOffset: flatbuffers.Offset, PLOT_MODEOffset: flatbuffers.Offset, TITLEOffset: flatbuffers.Offset, X_LABELOffset: flatbuffers.Offset, Y_LABELOffset: flatbuffers.Offset, Y_SUFFIXOffset: flatbuffers.Offset, LEGEND_POSOffset: flatbuffers.Offset, EQUAL_ASPECT: boolean, INVERT_X: boolean, INVERT_Y: boolean, X_MIN: number, HAS_X_MIN: boolean, X_MAX: number, HAS_X_MAX: boolean, Y_MIN: number, HAS_Y_MIN: boolean, Y_MAX: number, HAS_Y_MAX: boolean, X_REF: number, HAS_X_REF: boolean, Y_REF: number, HAS_Y_REF: boolean, NIGHTSOffset: flatbuffers.Offset, SERIESOffset: flatbuffers.Offset, ANNOTATIONSOffset: flatbuffers.Offset, SURVEYSOffset: flatbuffers.Offset, MARKERSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ADFViewerDataT;
    unpackTo(_o: ADFViewerDataT): void;
}
export declare class ADFViewerDataT implements flatbuffers.IGeneratedObject {
    EXPORT_PILL: string | Uint8Array | null;
    PLOT_MODE: string | Uint8Array | null;
    TITLE: string | Uint8Array | null;
    X_LABEL: string | Uint8Array | null;
    Y_LABEL: string | Uint8Array | null;
    Y_SUFFIX: string | Uint8Array | null;
    LEGEND_POS: string | Uint8Array | null;
    EQUAL_ASPECT: boolean;
    INVERT_X: boolean;
    INVERT_Y: boolean;
    X_MIN: number;
    HAS_X_MIN: boolean;
    X_MAX: number;
    HAS_X_MAX: boolean;
    Y_MIN: number;
    HAS_Y_MIN: boolean;
    Y_MAX: number;
    HAS_Y_MAX: boolean;
    X_REF: number;
    HAS_X_REF: boolean;
    Y_REF: number;
    HAS_Y_REF: boolean;
    NIGHTS: (ADFObsNightT)[];
    SERIES: (ADFPlotSeriesT)[];
    ANNOTATIONS: (ADFPlotAnnotationT)[];
    SURVEYS: (string)[];
    MARKERS: (ADFSkyMarkerT)[];
    constructor(EXPORT_PILL?: string | Uint8Array | null, PLOT_MODE?: string | Uint8Array | null, TITLE?: string | Uint8Array | null, X_LABEL?: string | Uint8Array | null, Y_LABEL?: string | Uint8Array | null, Y_SUFFIX?: string | Uint8Array | null, LEGEND_POS?: string | Uint8Array | null, EQUAL_ASPECT?: boolean, INVERT_X?: boolean, INVERT_Y?: boolean, X_MIN?: number, HAS_X_MIN?: boolean, X_MAX?: number, HAS_X_MAX?: boolean, Y_MIN?: number, HAS_Y_MIN?: boolean, Y_MAX?: number, HAS_Y_MAX?: boolean, X_REF?: number, HAS_X_REF?: boolean, Y_REF?: number, HAS_Y_REF?: boolean, NIGHTS?: (ADFObsNightT)[], SERIES?: (ADFPlotSeriesT)[], ANNOTATIONS?: (ADFPlotAnnotationT)[], SURVEYS?: (string)[], MARKERS?: (ADFSkyMarkerT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ADFViewerData.d.ts.map