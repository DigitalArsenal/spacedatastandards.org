import * as flatbuffers from 'flatbuffers';
import { WXFGrid, WXFGridT } from './WXFGrid.js';
import { WXFRampStop, WXFRampStopT } from './WXFRampStop.js';
import { wxfLevelKind } from './wxfLevelKind.js';
import { wxfLicenseClass } from './wxfLicenseClass.js';
import { wxfMemberKind } from './wxfMemberKind.js';
import { wxfModelClass } from './wxfModelClass.js';
import { wxfTemporalKind } from './wxfTemporalKind.js';
import { wxfTimeBasis } from './wxfTimeBasis.js';
import { wxfValuesEncoding } from './wxfValuesEncoding.js';
import { wxfVariable } from './wxfVariable.js';
/**
 * Weather Forecast Field - One variable, level, member and valid time on a
 * regular grid.
 */
export declare class WXF implements flatbuffers.IUnpackableObject<WXFT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): WXF;
    static getRootAsWXF(bb: flatbuffers.ByteBuffer, obj?: WXF): WXF;
    static getSizePrefixedRootAsWXF(bb: flatbuffers.ByteBuffer, obj?: WXF): WXF;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Stable identifier of the whole field this record belongs to; equal
     * across all tiles of one (producer, init, member, variable, level, lead).
     */
    FIELD_ID(): string;
    FIELD_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Class of the producing model.
     */
    MODEL_CLASS(): wxfModelClass;
    /**
     * Producer-defined model identifier.
     */
    MODEL_ID(): string | null;
    MODEL_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Producer-defined model version.
     */
    MODEL_VERSION(): string | null;
    MODEL_VERSION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Initialisation (analysis) time of the run, Unix milliseconds UTC.
     * Present only for TIME_BASIS Initialization.
     */
    INIT_TIME_MS(): bigint;
    /**
     * Forecast lead from INIT_TIME_MS, hours. Present only for TIME_BASIS
     * Initialization.
     */
    LEAD_HOURS(): number;
    /**
     * Time the field is valid at, Unix milliseconds UTC
     * (INIT_TIME_MS + LEAD_HOURS * 3.6e6 when TIME_BASIS is Initialization).
     */
    VALID_TIME_MS(): bigint;
    /**
     * Maximum lead the run was integrated to, hours (e.g. 360 for a synoptic
     * cycle, 48 for an interim cycle). Omitted for ValidTimeOnly.
     */
    HORIZON_HOURS(): number;
    /**
     * Ensemble realisation or statistic the field represents.
     */
    MEMBER_KIND(): wxfMemberKind;
    /**
     * Zero-based member index when MEMBER_KIND is Member.
     */
    MEMBER_INDEX(): number;
    /**
     * Number of members in the ensemble the run produced.
     */
    ENSEMBLE_SIZE(): number;
    /**
     * Percentile rank in [0, 100] when MEMBER_KIND is Percentile.
     */
    PERCENTILE(): number;
    /**
     * Threshold in UNITS when MEMBER_KIND is a probability kind.
     */
    THRESHOLD_VALUE(): number;
    /**
     * Variable carried by the field.
     */
    VARIABLE(): wxfVariable;
    /**
     * Producer's native variable name (always set; authoritative when
     * VARIABLE is Unspecified).
     */
    VARIABLE_NAME(): string | null;
    VARIABLE_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Units of every cell value, UCUM or CF style (e.g. "K", "m s-1", "Pa",
     * "1").
     */
    UNITS(): string | null;
    UNITS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Vertical coordinate kind.
     */
    LEVEL_KIND(): wxfLevelKind;
    /**
     * Vertical coordinate value in the unit fixed by LEVEL_KIND.
     */
    LEVEL_VALUE(): number;
    /**
     * Temporal character of each cell value.
     */
    TEMPORAL_KIND(): wxfTemporalKind;
    /**
     * Accumulation or averaging window ending at VALID_TIME_MS, hours; 0 for
     * Instantaneous.
     */
    ACCUMULATION_HOURS(): number;
    /**
     * Grid geometry of this record's samples (of this tile when tiled).
     */
    GRID(obj?: WXFGrid): WXFGrid | null;
    /**
     * Zero-based tile index within FIELD_ID; 0 for an untiled field.
     */
    TILE_INDEX(): number;
    /**
     * Number of tiles FIELD_ID was split into; 1 for an untiled field.
     */
    TILE_COUNT(): number;
    /**
     * Where the samples live.
     */
    VALUES_ENCODING(): wxfValuesEncoding;
    /**
     * Inline samples, GRID.NLAT * GRID.NLON float32 cells in row-major order;
     * NaN marks a missing cell. Present only when VALUES_ENCODING is
     * InlineFloat32 and the cell count is at most 1,048,576.
     */
    VALUES(index: number): number | null;
    valuesLength(): number;
    valuesArray(): Float32Array | null;
    /**
     * Content identifier of the sample chunk when VALUES_ENCODING is
     * ContentAddressedChunk.
     */
    CHUNK_CID(): string | null;
    CHUNK_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Element type of the chunk (e.g. "float32", "float16"; "uint16" or "uint8"
     * for InlineEncodedChunk).
     */
    CHUNK_DTYPE(): string | null;
    CHUNK_DTYPE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Codec chain applied to the chunk, outermost last (e.g. "bytes",
     * "zstd"). For InlineEncodedChunk, applied in order to the codes in the
     * order of VALUES (little-endian elements):
     *   "delta"   each element less the one before it, the first kept,
     *             wrapping in the element type;
     *   "zigzag"  each element read as signed in its type and mapped to
     *             unsigned, n >= 0 to 2n and n < 0 to -2n - 1;
     *   "shuffle" the elements' bytes grouped by significance, every
     *             element's least significant byte first.
     * Decoding applies the inverses from the last back.
     */
    CHUNK_CODECS(index: number): string;
    CHUNK_CODECS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    chunkCodecsLength(): number;
    /**
     * Encoded chunk length in bytes.
     */
    CHUNK_BYTE_LENGTH(): bigint;
    /**
     * Minimum sample over the field (after decoding); statistics for display
     * scaling without touching the chunk.
     */
    VALUE_MIN(): number;
    /**
     * Maximum sample over the field (after decoding).
     */
    VALUE_MAX(): number;
    /**
     * Number of cells with a missing value.
     */
    MISSING_COUNT(): number;
    /**
     * Upstream publisher the field was retrieved from, as a host name or
     * stable identifier.
     */
    ORIGIN_ID(): string | null;
    ORIGIN_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Stable dataset identifier within the origin (e.g. a bucket, collection
     * or table name).
     */
    DATASET_ID(): string | null;
    DATASET_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Upstream URL or object path the field was retrieved from.
     */
    SOURCE_URL(): string | null;
    SOURCE_URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Unix milliseconds UTC when the field was retrieved from the origin.
     */
    RETRIEVED_AT(): bigint;
    /**
     * Licence class applicable at RETRIEVED_AT.
     */
    LICENSE_CLASS(): wxfLicenseClass;
    /**
     * URL of the licence or terms the field is offered under.
     */
    LICENSE_URL(): string | null;
    LICENSE_URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Citation the upstream publisher asks for.
     */
    CITATION(): string | null;
    CITATION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Peer identifier of the node that ingested and published this record.
     */
    PRODUCER_PEER_ID(): string | null;
    PRODUCER_PEER_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Times published by the source; governs whether initialization, lead
     * and horizon are meaningful. The default preserves existing records.
     */
    TIME_BASIS(): wxfTimeBasis;
    /**
     * Inline 16-bit codes when VALUES_ENCODING is InlineQuantizedUint16,
     * GRID.NLAT * GRID.NLON in the order of VALUES.
     */
    QUANTIZED_U16(index: number): number | null;
    quantizedU16Length(): number;
    quantizedU16Array(): Uint16Array | null;
    /**
     * Inline 8-bit codes when VALUES_ENCODING is InlineQuantizedUint8; the
     * encoded chunk when it is InlineEncodedChunk.
     */
    QUANTIZED_U8(index: number): number | null;
    quantizedU8Length(): number;
    quantizedU8Array(): Uint8Array | null;
    /**
     * Scale applied to a quantized code, in UNITS per code step.
     */
    SCALE_FACTOR(): number;
    /**
     * Offset added after scaling a quantized code, in UNITS.
     */
    ADD_OFFSET(): number;
    /**
     * Instrument that observed the field: the platform and instrument
     * designation its operator publishes. Absent for model output.
     */
    SENSOR_ID(): string | null;
    SENSOR_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Central wavelength of the channel the field was measured or retrieved
     * at, micrometres; 0 when not a single channel.
     */
    CHANNEL_WAVELENGTH_UM(): number;
    /**
     * Geodetic longitude of the observing platform, degrees east (the
     * sub-satellite point of a geostationary imager), for viewing-geometry
     * and parallax corrections. NaN when unstated.
     */
    PLATFORM_LONGITUDE_DEG(): number;
    /**
     * Geodetic latitude of the observing platform, degrees north. NaN when
     * unstated.
     */
    PLATFORM_LATITUDE_DEG(): number;
    /**
     * Height of the observing platform above the WGS84 ellipsoid, metres.
     * NaN when unstated.
     */
    PLATFORM_HEIGHT_M(): number;
    /**
     * End of the observation's scan, Unix milliseconds UTC, when the samples
     * were taken over an interval; VALID_TIME_MS is then the scan start.
     * 0 when unstated.
     */
    SCAN_END_TIME_MS(): bigint;
    /**
     * Human-readable layer name shown in menus and legends (e.g.
     * "Temperature", "Air pressure", "Humidity", "Wind speed") on a
     * values-less descriptor record, one per lane or layer (#3221).
     */
    DISPLAY_NAME(): string | null;
    DISPLAY_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Display units shown beside the legend and readout (e.g. "°C", "hPa",
     * "%", "m/s") (#3221).
     */
    DISPLAY_UNITS(): string | null;
    DISPLAY_UNITS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Linear scale converting a cell value in UNITS into DISPLAY_UNITS:
     * display_value = DISPLAY_OFFSET + DISPLAY_SCALE * record_value
     * (e.g. 1 for K to °C, 0.01 for Pa to hPa, 100 for fraction to %).
     */
    DISPLAY_SCALE(): number;
    /**
     * Linear offset added after DISPLAY_SCALE to convert a cell value in UNITS
     * into DISPLAY_UNITS (e.g. -273.15 for K to °C).
     */
    DISPLAY_OFFSET(): number;
    /**
     * Fixed lower bound of the color-mapped display range, in DISPLAY_UNITS.
     * NaN when unstated.
     */
    DISPLAY_MIN(): number;
    /**
     * Fixed upper bound of the color-mapped display range, in DISPLAY_UNITS.
     * NaN when unstated.
     */
    DISPLAY_MAX(): number;
    /**
     * Named color ramp identifier for this layer (e.g. "temperature", "wind",
     * "pressure", "humidity") (#3221).
     */
    COLOR_RAMP_NAME(): string | null;
    COLOR_RAMP_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Ordered color ramp stops mapping normalized position in [0, 1] across
     * [DISPLAY_MIN, DISPLAY_MAX] to packed 0xRRGGBBAA colors, so clients hold
     * no hardcoded ramps (#3221).
     */
    COLOR_RAMP_STOPS(index: number, obj?: WXFRampStop): WXFRampStop | null;
    colorRampStopsLength(): number;
    /**
     * Component variables combined for a multi-component layer drawn as a
     * magnitude or derived vector field (e.g. [WindU10m, WindV10m] for wind
     * speed) (#3221).
     */
    COMPONENT_VARIABLES(index: number): wxfVariable | null;
    componentVariablesLength(): number;
    componentVariablesArray(): Int8Array | null;
    static startWXF(builder: flatbuffers.Builder): void;
    static addFieldId(builder: flatbuffers.Builder, FIELD_IDOffset: flatbuffers.Offset): void;
    static addModelClass(builder: flatbuffers.Builder, MODEL_CLASS: wxfModelClass): void;
    static addModelId(builder: flatbuffers.Builder, MODEL_IDOffset: flatbuffers.Offset): void;
    static addModelVersion(builder: flatbuffers.Builder, MODEL_VERSIONOffset: flatbuffers.Offset): void;
    static addInitTimeMs(builder: flatbuffers.Builder, INIT_TIME_MS: bigint): void;
    static addLeadHours(builder: flatbuffers.Builder, LEAD_HOURS: number): void;
    static addValidTimeMs(builder: flatbuffers.Builder, VALID_TIME_MS: bigint): void;
    static addHorizonHours(builder: flatbuffers.Builder, HORIZON_HOURS: number): void;
    static addMemberKind(builder: flatbuffers.Builder, MEMBER_KIND: wxfMemberKind): void;
    static addMemberIndex(builder: flatbuffers.Builder, MEMBER_INDEX: number): void;
    static addEnsembleSize(builder: flatbuffers.Builder, ENSEMBLE_SIZE: number): void;
    static addPercentile(builder: flatbuffers.Builder, PERCENTILE: number): void;
    static addThresholdValue(builder: flatbuffers.Builder, THRESHOLD_VALUE: number): void;
    static addVariable(builder: flatbuffers.Builder, VARIABLE: wxfVariable): void;
    static addVariableName(builder: flatbuffers.Builder, VARIABLE_NAMEOffset: flatbuffers.Offset): void;
    static addUnits(builder: flatbuffers.Builder, UNITSOffset: flatbuffers.Offset): void;
    static addLevelKind(builder: flatbuffers.Builder, LEVEL_KIND: wxfLevelKind): void;
    static addLevelValue(builder: flatbuffers.Builder, LEVEL_VALUE: number): void;
    static addTemporalKind(builder: flatbuffers.Builder, TEMPORAL_KIND: wxfTemporalKind): void;
    static addAccumulationHours(builder: flatbuffers.Builder, ACCUMULATION_HOURS: number): void;
    static addGrid(builder: flatbuffers.Builder, GRIDOffset: flatbuffers.Offset): void;
    static addTileIndex(builder: flatbuffers.Builder, TILE_INDEX: number): void;
    static addTileCount(builder: flatbuffers.Builder, TILE_COUNT: number): void;
    static addValuesEncoding(builder: flatbuffers.Builder, VALUES_ENCODING: wxfValuesEncoding): void;
    static addValues(builder: flatbuffers.Builder, VALUESOffset: flatbuffers.Offset): void;
    static createValuesVector(builder: flatbuffers.Builder, data: number[] | Float32Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createValuesVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startValuesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addChunkCid(builder: flatbuffers.Builder, CHUNK_CIDOffset: flatbuffers.Offset): void;
    static addChunkDtype(builder: flatbuffers.Builder, CHUNK_DTYPEOffset: flatbuffers.Offset): void;
    static addChunkCodecs(builder: flatbuffers.Builder, CHUNK_CODECSOffset: flatbuffers.Offset): void;
    static createChunkCodecsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startChunkCodecsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addChunkByteLength(builder: flatbuffers.Builder, CHUNK_BYTE_LENGTH: bigint): void;
    static addValueMin(builder: flatbuffers.Builder, VALUE_MIN: number): void;
    static addValueMax(builder: flatbuffers.Builder, VALUE_MAX: number): void;
    static addMissingCount(builder: flatbuffers.Builder, MISSING_COUNT: number): void;
    static addOriginId(builder: flatbuffers.Builder, ORIGIN_IDOffset: flatbuffers.Offset): void;
    static addDatasetId(builder: flatbuffers.Builder, DATASET_IDOffset: flatbuffers.Offset): void;
    static addSourceUrl(builder: flatbuffers.Builder, SOURCE_URLOffset: flatbuffers.Offset): void;
    static addRetrievedAt(builder: flatbuffers.Builder, RETRIEVED_AT: bigint): void;
    static addLicenseClass(builder: flatbuffers.Builder, LICENSE_CLASS: wxfLicenseClass): void;
    static addLicenseUrl(builder: flatbuffers.Builder, LICENSE_URLOffset: flatbuffers.Offset): void;
    static addCitation(builder: flatbuffers.Builder, CITATIONOffset: flatbuffers.Offset): void;
    static addProducerPeerId(builder: flatbuffers.Builder, PRODUCER_PEER_IDOffset: flatbuffers.Offset): void;
    static addTimeBasis(builder: flatbuffers.Builder, TIME_BASIS: wxfTimeBasis): void;
    static addQuantizedU16(builder: flatbuffers.Builder, QUANTIZED_U16Offset: flatbuffers.Offset): void;
    static createQuantizedU16Vector(builder: flatbuffers.Builder, data: number[] | Uint16Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createQuantizedU16Vector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startQuantizedU16Vector(builder: flatbuffers.Builder, numElems: number): void;
    static addQuantizedU8(builder: flatbuffers.Builder, QUANTIZED_U8Offset: flatbuffers.Offset): void;
    static createQuantizedU8Vector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startQuantizedU8Vector(builder: flatbuffers.Builder, numElems: number): void;
    static addScaleFactor(builder: flatbuffers.Builder, SCALE_FACTOR: number): void;
    static addAddOffset(builder: flatbuffers.Builder, ADD_OFFSET: number): void;
    static addSensorId(builder: flatbuffers.Builder, SENSOR_IDOffset: flatbuffers.Offset): void;
    static addChannelWavelengthUm(builder: flatbuffers.Builder, CHANNEL_WAVELENGTH_UM: number): void;
    static addPlatformLongitudeDeg(builder: flatbuffers.Builder, PLATFORM_LONGITUDE_DEG: number): void;
    static addPlatformLatitudeDeg(builder: flatbuffers.Builder, PLATFORM_LATITUDE_DEG: number): void;
    static addPlatformHeightM(builder: flatbuffers.Builder, PLATFORM_HEIGHT_M: number): void;
    static addScanEndTimeMs(builder: flatbuffers.Builder, SCAN_END_TIME_MS: bigint): void;
    static addDisplayName(builder: flatbuffers.Builder, DISPLAY_NAMEOffset: flatbuffers.Offset): void;
    static addDisplayUnits(builder: flatbuffers.Builder, DISPLAY_UNITSOffset: flatbuffers.Offset): void;
    static addDisplayScale(builder: flatbuffers.Builder, DISPLAY_SCALE: number): void;
    static addDisplayOffset(builder: flatbuffers.Builder, DISPLAY_OFFSET: number): void;
    static addDisplayMin(builder: flatbuffers.Builder, DISPLAY_MIN: number): void;
    static addDisplayMax(builder: flatbuffers.Builder, DISPLAY_MAX: number): void;
    static addColorRampName(builder: flatbuffers.Builder, COLOR_RAMP_NAMEOffset: flatbuffers.Offset): void;
    static addColorRampStops(builder: flatbuffers.Builder, COLOR_RAMP_STOPSOffset: flatbuffers.Offset): void;
    static createColorRampStopsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startColorRampStopsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addComponentVariables(builder: flatbuffers.Builder, COMPONENT_VARIABLESOffset: flatbuffers.Offset): void;
    static createComponentVariablesVector(builder: flatbuffers.Builder, data: wxfVariable[]): flatbuffers.Offset;
    static startComponentVariablesVector(builder: flatbuffers.Builder, numElems: number): void;
    static endWXF(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishWXFBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedWXFBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): WXFT;
    unpackTo(_o: WXFT): void;
}
export declare class WXFT implements flatbuffers.IGeneratedObject {
    FIELD_ID: string | Uint8Array | null;
    MODEL_CLASS: wxfModelClass;
    MODEL_ID: string | Uint8Array | null;
    MODEL_VERSION: string | Uint8Array | null;
    INIT_TIME_MS: bigint;
    LEAD_HOURS: number;
    VALID_TIME_MS: bigint;
    HORIZON_HOURS: number;
    MEMBER_KIND: wxfMemberKind;
    MEMBER_INDEX: number;
    ENSEMBLE_SIZE: number;
    PERCENTILE: number;
    THRESHOLD_VALUE: number;
    VARIABLE: wxfVariable;
    VARIABLE_NAME: string | Uint8Array | null;
    UNITS: string | Uint8Array | null;
    LEVEL_KIND: wxfLevelKind;
    LEVEL_VALUE: number;
    TEMPORAL_KIND: wxfTemporalKind;
    ACCUMULATION_HOURS: number;
    GRID: WXFGridT | null;
    TILE_INDEX: number;
    TILE_COUNT: number;
    VALUES_ENCODING: wxfValuesEncoding;
    VALUES: (number)[];
    CHUNK_CID: string | Uint8Array | null;
    CHUNK_DTYPE: string | Uint8Array | null;
    CHUNK_CODECS: (string)[];
    CHUNK_BYTE_LENGTH: bigint;
    VALUE_MIN: number;
    VALUE_MAX: number;
    MISSING_COUNT: number;
    ORIGIN_ID: string | Uint8Array | null;
    DATASET_ID: string | Uint8Array | null;
    SOURCE_URL: string | Uint8Array | null;
    RETRIEVED_AT: bigint;
    LICENSE_CLASS: wxfLicenseClass;
    LICENSE_URL: string | Uint8Array | null;
    CITATION: string | Uint8Array | null;
    PRODUCER_PEER_ID: string | Uint8Array | null;
    TIME_BASIS: wxfTimeBasis;
    QUANTIZED_U16: (number)[];
    QUANTIZED_U8: (number)[];
    SCALE_FACTOR: number;
    ADD_OFFSET: number;
    SENSOR_ID: string | Uint8Array | null;
    CHANNEL_WAVELENGTH_UM: number;
    PLATFORM_LONGITUDE_DEG: number;
    PLATFORM_LATITUDE_DEG: number;
    PLATFORM_HEIGHT_M: number;
    SCAN_END_TIME_MS: bigint;
    DISPLAY_NAME: string | Uint8Array | null;
    DISPLAY_UNITS: string | Uint8Array | null;
    DISPLAY_SCALE: number;
    DISPLAY_OFFSET: number;
    DISPLAY_MIN: number;
    DISPLAY_MAX: number;
    COLOR_RAMP_NAME: string | Uint8Array | null;
    COLOR_RAMP_STOPS: (WXFRampStopT)[];
    COMPONENT_VARIABLES: (wxfVariable)[];
    constructor(FIELD_ID?: string | Uint8Array | null, MODEL_CLASS?: wxfModelClass, MODEL_ID?: string | Uint8Array | null, MODEL_VERSION?: string | Uint8Array | null, INIT_TIME_MS?: bigint, LEAD_HOURS?: number, VALID_TIME_MS?: bigint, HORIZON_HOURS?: number, MEMBER_KIND?: wxfMemberKind, MEMBER_INDEX?: number, ENSEMBLE_SIZE?: number, PERCENTILE?: number, THRESHOLD_VALUE?: number, VARIABLE?: wxfVariable, VARIABLE_NAME?: string | Uint8Array | null, UNITS?: string | Uint8Array | null, LEVEL_KIND?: wxfLevelKind, LEVEL_VALUE?: number, TEMPORAL_KIND?: wxfTemporalKind, ACCUMULATION_HOURS?: number, GRID?: WXFGridT | null, TILE_INDEX?: number, TILE_COUNT?: number, VALUES_ENCODING?: wxfValuesEncoding, VALUES?: (number)[], CHUNK_CID?: string | Uint8Array | null, CHUNK_DTYPE?: string | Uint8Array | null, CHUNK_CODECS?: (string)[], CHUNK_BYTE_LENGTH?: bigint, VALUE_MIN?: number, VALUE_MAX?: number, MISSING_COUNT?: number, ORIGIN_ID?: string | Uint8Array | null, DATASET_ID?: string | Uint8Array | null, SOURCE_URL?: string | Uint8Array | null, RETRIEVED_AT?: bigint, LICENSE_CLASS?: wxfLicenseClass, LICENSE_URL?: string | Uint8Array | null, CITATION?: string | Uint8Array | null, PRODUCER_PEER_ID?: string | Uint8Array | null, TIME_BASIS?: wxfTimeBasis, QUANTIZED_U16?: (number)[], QUANTIZED_U8?: (number)[], SCALE_FACTOR?: number, ADD_OFFSET?: number, SENSOR_ID?: string | Uint8Array | null, CHANNEL_WAVELENGTH_UM?: number, PLATFORM_LONGITUDE_DEG?: number, PLATFORM_LATITUDE_DEG?: number, PLATFORM_HEIGHT_M?: number, SCAN_END_TIME_MS?: bigint, DISPLAY_NAME?: string | Uint8Array | null, DISPLAY_UNITS?: string | Uint8Array | null, DISPLAY_SCALE?: number, DISPLAY_OFFSET?: number, DISPLAY_MIN?: number, DISPLAY_MAX?: number, COLOR_RAMP_NAME?: string | Uint8Array | null, COLOR_RAMP_STOPS?: (WXFRampStopT)[], COMPONENT_VARIABLES?: (wxfVariable)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=WXF.d.ts.map