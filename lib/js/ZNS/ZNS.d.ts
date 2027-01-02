import * as flatbuffers from 'flatbuffers';
import { ZNSBin, ZNSBinT } from './ZNSBin.js';
import { ZNSPercentile, ZNSPercentileT } from './ZNSPercentile.js';
import { dttTilingScheme } from './dttTilingScheme.js';
/**
 * Zonal Statistics. The five areas AREA_VALUE_M2, AREA_CLASS_M2,
 * AREA_NO_DATA_M2, AREA_UNMATCHED_M2 and AREA_NOT_READ_M2 add up to
 * AREA_BOUNDARY_M2.
 */
export declare class ZNS implements flatbuffers.IUnpackableObject<ZNST> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ZNS;
    static getRootAsZNS(bb: flatbuffers.ByteBuffer, obj?: ZNS): ZNS;
    static getSizePrefixedRootAsZNS(bb: flatbuffers.ByteBuffer, obj?: ZNS): ZNS;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Stable identifier of this result: layer, data time (when stated), boundary and level.
     */
    ID(): string;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Stable identifier of the data provider.
     */
    PROVIDER_ID(): string | null;
    PROVIDER_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Source layer identifier, verbatim.
     */
    LAYER_ID(): string;
    LAYER_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Source layer title, verbatim.
     */
    LAYER_TITLE(): string | null;
    LAYER_TITLE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Date or time of the data, RFC 3339 UTC. Absent when the publisher gives the layer no date.
     */
    DATA_TIME(): string | null;
    DATA_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Units of the values, verbatim. Absent means none stated.
     */
    UNITS(): string | null;
    UNITS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * $GDI ID of the record whose COLOR_MAPS decoded the pixels. Absent for true numeric grids.
     */
    COLOR_TABLE_ID(): string | null;
    COLOR_TABLE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Identifier of the boundary ($GJN feature ID). A changed outline takes a new ID.
     */
    BOUNDARY_ID(): string;
    BOUNDARY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Boundary display name.
     */
    BOUNDARY_NAME(): string | null;
    BOUNDARY_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Tiling scheme of the tiles read.
     */
    TILING_SCHEME(): dttTilingScheme;
    /**
     * Tile pyramid level.
     */
    LEVEL(): number;
    /**
     * Square root of the mean whole-pixel ground area of the pixels lying at
     * least partly inside the boundary, meters.
     */
    PIXEL_SIZE_M(): number;
    /**
     * Tiles intersecting the boundary that were read.
     */
    TILES_READ(): number;
    /**
     * Tiles intersecting the boundary that were not supplied.
     */
    TILES_MISSING(): number;
    /**
     * Area of the whole boundary, square meters.
     */
    AREA_BOUNDARY_M2(): number;
    /**
     * Area holding a value (an interval or a number), square meters.
     */
    AREA_VALUE_M2(): number;
    /**
     * Area holding a class or flag with no numeric bounds, square meters.
     */
    AREA_CLASS_M2(): number;
    /**
     * Area marked no data or drawn transparent, square meters.
     */
    AREA_NO_DATA_M2(): number;
    /**
     * Area whose color is not in the color table, square meters.
     */
    AREA_UNMATCHED_M2(): number;
    /**
     * Area with no tile supplied, or outside the tiling scheme, square meters.
     */
    AREA_NOT_READ_M2(): number;
    /**
     * True when the color table draws some values transparent, as it does missing
     * data. AREA_NO_DATA_M2 may then hold such values, and the mean, percentiles,
     * extremes, bins and filter areas describe only the values drawn.
     */
    NO_DATA_MAY_HOLD_VALUES(): boolean;
    /**
     * Part of AREA_VALUE_M2 in intervals with no lower bound.
     */
    AREA_OPEN_BELOW_M2(): number;
    /**
     * Part of AREA_VALUE_M2 in intervals with no upper bound.
     */
    AREA_OPEN_ABOVE_M2(): number;
    /**
     * Lower bound of the area-weighted mean. NaN when any part of AREA_VALUE_M2
     * is in an open-ended interval, or AREA_VALUE_M2 is 0.
     */
    MEAN_LOWER(): number;
    /**
     * Upper bound of the area-weighted mean. NaN under the same conditions.
     */
    MEAN_UPPER(): number;
    /**
     * Lower bound of the median, by the rule of PERCENTILES. NaN when open or no value.
     */
    MEDIAN_LOWER(): number;
    /**
     * Upper bound of the median, by the rule of PERCENTILES. NaN when open or no value.
     */
    MEDIAN_UPPER(): number;
    /**
     * Lower bound of the lowest interval found. NaN when open or no value.
     */
    LOWEST_MIN_VALUE(): number;
    /**
     * Upper bound of the lowest interval found. NaN when no value.
     */
    LOWEST_MAX_VALUE(): number;
    /**
     * Lower bound of the highest interval found. NaN when no value.
     */
    HIGHEST_MIN_VALUE(): number;
    /**
     * Upper bound of the highest interval found. NaN when open or no value.
     */
    HIGHEST_MAX_VALUE(): number;
    /**
     * Ascending by PERCENT. A percentile is the smallest value present at or
     * below which at least PERCENT of AREA_VALUE_M2 lies. LOWER is taken over the
     * bins' lower bounds and UPPER over their upper bounds; NaN when that bound is open.
     */
    PERCENTILES(index: number, obj?: ZNSPercentile): ZNSPercentile | null;
    percentilesLength(): number;
    /**
     * Histogram in the publisher's order, or ascending for true numeric grids.
     */
    BINS(index: number, obj?: ZNSBin): ZNSBin | null;
    binsLength(): number;
    /**
     * Whether a filter was applied.
     */
    HAS_FILTER(): boolean;
    /**
     * Filter lower bound, in UNITS. NaN means unbounded below, except that with
     * both bounds NaN and FILTER_CLASSES not empty, no value matches, only classes.
     */
    FILTER_MIN_VALUE(): number;
    /**
     * Filter upper bound, in UNITS. NaN means unbounded above.
     */
    FILTER_MAX_VALUE(): number;
    /**
     * Whether FILTER_MIN_VALUE itself matches.
     */
    FILTER_MIN_INCLUSIVE(): boolean;
    /**
     * Whether FILTER_MAX_VALUE itself matches.
     */
    FILTER_MAX_INCLUSIVE(): boolean;
    /**
     * Publisher's class names that match the filter, verbatim, compared with
     * CLASS_NAME of the bins whose bounds are both NaN. Empty means no class matches.
     */
    FILTER_CLASSES(index: number): string;
    FILTER_CLASSES(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    filterClassesLength(): number;
    /**
     * Area whose whole interval lies inside the filter, or whose class is in
     * FILTER_CLASSES, square meters.
     */
    AREA_FILTER_MATCH_M2(): number;
    /**
     * Area whose interval lies only partly inside the filter, square meters.
     */
    AREA_FILTER_PARTIAL_M2(): number;
    /**
     * Identifier of the module that computed the result.
     */
    MODULE_ID(): string;
    MODULE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Version of that module.
     */
    MODULE_VERSION(): string;
    MODULE_VERSION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Time of computation, RFC 3339 UTC.
     */
    COMPUTED_AT(): string | null;
    COMPUTED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startZNS(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addProviderId(builder: flatbuffers.Builder, PROVIDER_IDOffset: flatbuffers.Offset): void;
    static addLayerId(builder: flatbuffers.Builder, LAYER_IDOffset: flatbuffers.Offset): void;
    static addLayerTitle(builder: flatbuffers.Builder, LAYER_TITLEOffset: flatbuffers.Offset): void;
    static addDataTime(builder: flatbuffers.Builder, DATA_TIMEOffset: flatbuffers.Offset): void;
    static addUnits(builder: flatbuffers.Builder, UNITSOffset: flatbuffers.Offset): void;
    static addColorTableId(builder: flatbuffers.Builder, COLOR_TABLE_IDOffset: flatbuffers.Offset): void;
    static addBoundaryId(builder: flatbuffers.Builder, BOUNDARY_IDOffset: flatbuffers.Offset): void;
    static addBoundaryName(builder: flatbuffers.Builder, BOUNDARY_NAMEOffset: flatbuffers.Offset): void;
    static addTilingScheme(builder: flatbuffers.Builder, TILING_SCHEME: dttTilingScheme): void;
    static addLevel(builder: flatbuffers.Builder, LEVEL: number): void;
    static addPixelSizeM(builder: flatbuffers.Builder, PIXEL_SIZE_M: number): void;
    static addTilesRead(builder: flatbuffers.Builder, TILES_READ: number): void;
    static addTilesMissing(builder: flatbuffers.Builder, TILES_MISSING: number): void;
    static addAreaBoundaryM2(builder: flatbuffers.Builder, AREA_BOUNDARY_M2: number): void;
    static addAreaValueM2(builder: flatbuffers.Builder, AREA_VALUE_M2: number): void;
    static addAreaClassM2(builder: flatbuffers.Builder, AREA_CLASS_M2: number): void;
    static addAreaNoDataM2(builder: flatbuffers.Builder, AREA_NO_DATA_M2: number): void;
    static addAreaUnmatchedM2(builder: flatbuffers.Builder, AREA_UNMATCHED_M2: number): void;
    static addAreaNotReadM2(builder: flatbuffers.Builder, AREA_NOT_READ_M2: number): void;
    static addNoDataMayHoldValues(builder: flatbuffers.Builder, NO_DATA_MAY_HOLD_VALUES: boolean): void;
    static addAreaOpenBelowM2(builder: flatbuffers.Builder, AREA_OPEN_BELOW_M2: number): void;
    static addAreaOpenAboveM2(builder: flatbuffers.Builder, AREA_OPEN_ABOVE_M2: number): void;
    static addMeanLower(builder: flatbuffers.Builder, MEAN_LOWER: number): void;
    static addMeanUpper(builder: flatbuffers.Builder, MEAN_UPPER: number): void;
    static addMedianLower(builder: flatbuffers.Builder, MEDIAN_LOWER: number): void;
    static addMedianUpper(builder: flatbuffers.Builder, MEDIAN_UPPER: number): void;
    static addLowestMinValue(builder: flatbuffers.Builder, LOWEST_MIN_VALUE: number): void;
    static addLowestMaxValue(builder: flatbuffers.Builder, LOWEST_MAX_VALUE: number): void;
    static addHighestMinValue(builder: flatbuffers.Builder, HIGHEST_MIN_VALUE: number): void;
    static addHighestMaxValue(builder: flatbuffers.Builder, HIGHEST_MAX_VALUE: number): void;
    static addPercentiles(builder: flatbuffers.Builder, PERCENTILESOffset: flatbuffers.Offset): void;
    static createPercentilesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startPercentilesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addBins(builder: flatbuffers.Builder, BINSOffset: flatbuffers.Offset): void;
    static createBinsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startBinsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addHasFilter(builder: flatbuffers.Builder, HAS_FILTER: boolean): void;
    static addFilterMinValue(builder: flatbuffers.Builder, FILTER_MIN_VALUE: number): void;
    static addFilterMaxValue(builder: flatbuffers.Builder, FILTER_MAX_VALUE: number): void;
    static addFilterMinInclusive(builder: flatbuffers.Builder, FILTER_MIN_INCLUSIVE: boolean): void;
    static addFilterMaxInclusive(builder: flatbuffers.Builder, FILTER_MAX_INCLUSIVE: boolean): void;
    static addFilterClasses(builder: flatbuffers.Builder, FILTER_CLASSESOffset: flatbuffers.Offset): void;
    static createFilterClassesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startFilterClassesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAreaFilterMatchM2(builder: flatbuffers.Builder, AREA_FILTER_MATCH_M2: number): void;
    static addAreaFilterPartialM2(builder: flatbuffers.Builder, AREA_FILTER_PARTIAL_M2: number): void;
    static addModuleId(builder: flatbuffers.Builder, MODULE_IDOffset: flatbuffers.Offset): void;
    static addModuleVersion(builder: flatbuffers.Builder, MODULE_VERSIONOffset: flatbuffers.Offset): void;
    static addComputedAt(builder: flatbuffers.Builder, COMPUTED_ATOffset: flatbuffers.Offset): void;
    static endZNS(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishZNSBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedZNSBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createZNS(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset, PROVIDER_IDOffset: flatbuffers.Offset, LAYER_IDOffset: flatbuffers.Offset, LAYER_TITLEOffset: flatbuffers.Offset, DATA_TIMEOffset: flatbuffers.Offset, UNITSOffset: flatbuffers.Offset, COLOR_TABLE_IDOffset: flatbuffers.Offset, BOUNDARY_IDOffset: flatbuffers.Offset, BOUNDARY_NAMEOffset: flatbuffers.Offset, TILING_SCHEME: dttTilingScheme, LEVEL: number, PIXEL_SIZE_M: number, TILES_READ: number, TILES_MISSING: number, AREA_BOUNDARY_M2: number, AREA_VALUE_M2: number, AREA_CLASS_M2: number, AREA_NO_DATA_M2: number, AREA_UNMATCHED_M2: number, AREA_NOT_READ_M2: number, NO_DATA_MAY_HOLD_VALUES: boolean, AREA_OPEN_BELOW_M2: number, AREA_OPEN_ABOVE_M2: number, MEAN_LOWER: number, MEAN_UPPER: number, MEDIAN_LOWER: number, MEDIAN_UPPER: number, LOWEST_MIN_VALUE: number, LOWEST_MAX_VALUE: number, HIGHEST_MIN_VALUE: number, HIGHEST_MAX_VALUE: number, PERCENTILESOffset: flatbuffers.Offset, BINSOffset: flatbuffers.Offset, HAS_FILTER: boolean, FILTER_MIN_VALUE: number, FILTER_MAX_VALUE: number, FILTER_MIN_INCLUSIVE: boolean, FILTER_MAX_INCLUSIVE: boolean, FILTER_CLASSESOffset: flatbuffers.Offset, AREA_FILTER_MATCH_M2: number, AREA_FILTER_PARTIAL_M2: number, MODULE_IDOffset: flatbuffers.Offset, MODULE_VERSIONOffset: flatbuffers.Offset, COMPUTED_ATOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ZNST;
    unpackTo(_o: ZNST): void;
}
export declare class ZNST implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    PROVIDER_ID: string | Uint8Array | null;
    LAYER_ID: string | Uint8Array | null;
    LAYER_TITLE: string | Uint8Array | null;
    DATA_TIME: string | Uint8Array | null;
    UNITS: string | Uint8Array | null;
    COLOR_TABLE_ID: string | Uint8Array | null;
    BOUNDARY_ID: string | Uint8Array | null;
    BOUNDARY_NAME: string | Uint8Array | null;
    TILING_SCHEME: dttTilingScheme;
    LEVEL: number;
    PIXEL_SIZE_M: number;
    TILES_READ: number;
    TILES_MISSING: number;
    AREA_BOUNDARY_M2: number;
    AREA_VALUE_M2: number;
    AREA_CLASS_M2: number;
    AREA_NO_DATA_M2: number;
    AREA_UNMATCHED_M2: number;
    AREA_NOT_READ_M2: number;
    NO_DATA_MAY_HOLD_VALUES: boolean;
    AREA_OPEN_BELOW_M2: number;
    AREA_OPEN_ABOVE_M2: number;
    MEAN_LOWER: number;
    MEAN_UPPER: number;
    MEDIAN_LOWER: number;
    MEDIAN_UPPER: number;
    LOWEST_MIN_VALUE: number;
    LOWEST_MAX_VALUE: number;
    HIGHEST_MIN_VALUE: number;
    HIGHEST_MAX_VALUE: number;
    PERCENTILES: (ZNSPercentileT)[];
    BINS: (ZNSBinT)[];
    HAS_FILTER: boolean;
    FILTER_MIN_VALUE: number;
    FILTER_MAX_VALUE: number;
    FILTER_MIN_INCLUSIVE: boolean;
    FILTER_MAX_INCLUSIVE: boolean;
    FILTER_CLASSES: (string)[];
    AREA_FILTER_MATCH_M2: number;
    AREA_FILTER_PARTIAL_M2: number;
    MODULE_ID: string | Uint8Array | null;
    MODULE_VERSION: string | Uint8Array | null;
    COMPUTED_AT: string | Uint8Array | null;
    constructor(ID?: string | Uint8Array | null, PROVIDER_ID?: string | Uint8Array | null, LAYER_ID?: string | Uint8Array | null, LAYER_TITLE?: string | Uint8Array | null, DATA_TIME?: string | Uint8Array | null, UNITS?: string | Uint8Array | null, COLOR_TABLE_ID?: string | Uint8Array | null, BOUNDARY_ID?: string | Uint8Array | null, BOUNDARY_NAME?: string | Uint8Array | null, TILING_SCHEME?: dttTilingScheme, LEVEL?: number, PIXEL_SIZE_M?: number, TILES_READ?: number, TILES_MISSING?: number, AREA_BOUNDARY_M2?: number, AREA_VALUE_M2?: number, AREA_CLASS_M2?: number, AREA_NO_DATA_M2?: number, AREA_UNMATCHED_M2?: number, AREA_NOT_READ_M2?: number, NO_DATA_MAY_HOLD_VALUES?: boolean, AREA_OPEN_BELOW_M2?: number, AREA_OPEN_ABOVE_M2?: number, MEAN_LOWER?: number, MEAN_UPPER?: number, MEDIAN_LOWER?: number, MEDIAN_UPPER?: number, LOWEST_MIN_VALUE?: number, LOWEST_MAX_VALUE?: number, HIGHEST_MIN_VALUE?: number, HIGHEST_MAX_VALUE?: number, PERCENTILES?: (ZNSPercentileT)[], BINS?: (ZNSBinT)[], HAS_FILTER?: boolean, FILTER_MIN_VALUE?: number, FILTER_MAX_VALUE?: number, FILTER_MIN_INCLUSIVE?: boolean, FILTER_MAX_INCLUSIVE?: boolean, FILTER_CLASSES?: (string)[], AREA_FILTER_MATCH_M2?: number, AREA_FILTER_PARTIAL_M2?: number, MODULE_ID?: string | Uint8Array | null, MODULE_VERSION?: string | Uint8Array | null, COMPUTED_AT?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ZNS.d.ts.map