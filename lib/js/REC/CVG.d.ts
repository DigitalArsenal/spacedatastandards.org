import * as flatbuffers from 'flatbuffers';
import { CVPEmitterRef, CVPEmitterRefT } from './CVPEmitterRef.js';
import { CVPProvenance, CVPProvenanceT } from './CVPProvenance.js';
import { CVPReceiverRef, CVPReceiverRefT } from './CVPReceiverRef.js';
import { cvpAltitudeReference } from './cvpAltitudeReference.js';
import { rflBudgetTerm } from './rflBudgetTerm.js';
/**
 * Coverage Grid Figure-of-Merit
 */
export declare class CVG implements flatbuffers.IUnpackableObject<CVGT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CVG;
    static getRootAsCVG(bb: flatbuffers.ByteBuffer, obj?: CVG): CVG;
    static getSizePrefixedRootAsCVG(bb: flatbuffers.ByteBuffer, obj?: CVG): CVG;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Stable identifier of this coverage computation
     */
    COVERAGE_ID(): string;
    COVERAGE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Display name
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Grid scheme identifier; "H3" for the H3 hexagonal hierarchical grid,
     * "ENU_RASTER" for a GRID_WIDTH x GRID_HEIGHT raster of cells evenly
     * spaced on a local east-north plane, each cell's centre stated in
     * CELL_LONGITUDE_DEG / CELL_LATITUDE_DEG
     */
    GRID_SCHEME(): string | null;
    GRID_SCHEME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Grid resolution (H3 resolution 0-15)
     */
    GRID_RESOLUTION(): number;
    /**
     * Grid cell indexes (H3 cell ids); all metric arrays align to this order.
     * Absent for ENU_RASTER, whose arrays are in row-major order (GRID_WIDTH)
     */
    CELL_INDEXES(index: number): bigint | null;
    cellIndexesLength(): number;
    /**
     * Epoch window start (UNIX timestamp) [numeric seconds since
     * 1970-01-01T00:00:00 UTC]
     */
    WINDOW_START(): number;
    /**
     * Epoch window stop (UNIX timestamp) [numeric seconds since
     * 1970-01-01T00:00:00 UTC]
     */
    WINDOW_STOP(): number;
    /**
     * Sampling step in seconds used to compute access intervals
     */
    STEP_SIZE(): number;
    /**
     * Sensor identifiers contributing to the coverage set
     */
    SENSOR_IDS(index: number): string;
    SENSOR_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    sensorIdsLength(): number;
    /**
     * Asset (satellite) identifiers contributing to the coverage set
     */
    ASSET_IDS(index: number): string;
    ASSET_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    assetIdsLength(): number;
    /**
     * Per-cell number of access intervals in the window
     */
    ACCESS_COUNTS(index: number): number | null;
    accessCountsLength(): number;
    accessCountsArray(): Uint32Array | null;
    /**
     * Per-cell total access duration in seconds
     */
    ACCESS_TOTAL_S(index: number): number | null;
    accessTotalSLength(): number;
    accessTotalSArray(): Float64Array | null;
    /**
     * Per-cell mean revisit interval in seconds
     */
    REVISIT_MEAN_S(index: number): number | null;
    revisitMeanSLength(): number;
    revisitMeanSArray(): Float64Array | null;
    /**
     * Per-cell maximum revisit interval in seconds
     */
    REVISIT_MAX_S(index: number): number | null;
    revisitMaxSLength(): number;
    revisitMaxSArray(): Float64Array | null;
    /**
     * Per-cell mean response time in seconds
     */
    RESPONSE_MEAN_S(index: number): number | null;
    responseMeanSLength(): number;
    responseMeanSArray(): Float64Array | null;
    /**
     * Per-cell maximum response time in seconds
     */
    RESPONSE_MAX_S(index: number): number | null;
    responseMaxSLength(): number;
    responseMaxSArray(): Float64Array | null;
    /**
     * Per-cell maximum coverage gap in seconds
     */
    GAP_MAX_S(index: number): number | null;
    gapMaxSLength(): number;
    gapMaxSArray(): Float64Array | null;
    /**
     * Per-cell fraction of the window with at least one access [0-1]
     */
    COVERAGE_FRACTION(index: number): number | null;
    coverageFractionLength(): number;
    coverageFractionArray(): Float64Array | null;
    /**
     * Unix ms this coverage set was computed
     */
    COMPUTED_AT(): bigint;
    /**
     * Ed25519 signature by the producing `$EPM`
     */
    SIGNATURE(index: number): number | null;
    signatureLength(): number;
    signatureArray(): Uint8Array | null;
    /**
     * The budget term every METRIC_VALUES entry is, in `$CVP.METRIC`'s
     * vocabulary: JAMMER_TO_SIGNAL for a jammer's J/S at each cell.
     * UNSPECIFIED: the record carries no metric field.
     */
    METRIC(): rflBudgetTerm;
    /**
     * Unit of METRIC_VALUES as the producer states it ("dB" for J/S).
     * A metric field without a unit MUST be refused.
     */
    METRIC_UNITS(): string | null;
    METRIC_UNITS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The metric at each cell, in the grid's cell order. NaN: not evaluated
     * at that cell, never zero; 0 dB is a real value.
     */
    METRIC_VALUES(index: number): number | null;
    metricValuesLength(): number;
    metricValuesArray(): Float64Array | null;
    /**
     * Columns of an ENU_RASTER: column x runs east from the west edge.
     * 0 for an indexed scheme.
     */
    GRID_WIDTH(): number;
    /**
     * Rows of an ENU_RASTER: row y runs north from the south edge; the cell
     * at column x, row y is entry y * GRID_WIDTH + x of every per-cell array.
     */
    GRID_HEIGHT(): number;
    /**
     * Geodetic longitude of each cell's centre, degrees in [-180, 180], in
     * the grid's cell order.
     */
    CELL_LONGITUDE_DEG(index: number): number | null;
    cellLongitudeDegLength(): number;
    cellLongitudeDegArray(): Float64Array | null;
    /**
     * Geodetic latitude of each cell's centre, degrees in [-90, 90]. Same
     * length as CELL_LONGITUDE_DEG.
     */
    CELL_LATITUDE_DEG(index: number): number | null;
    cellLatitudeDegLength(): number;
    cellLatitudeDegArray(): Float64Array | null;
    /**
     * Altitude of each cell's sample point, metres above ALTITUDE_REFERENCE
     * (with TERRAIN, a receiving antenna's height above the ground). Absent
     * when the samples lie on the reference surface.
     */
    CELL_ALTITUDE_M(index: number): number | null;
    cellAltitudeMLength(): number;
    cellAltitudeMArray(): Float64Array | null;
    /**
     * The surface the cell altitudes are referenced to, as `$CVP` states it.
     */
    ALTITUDE_REFERENCE(): cvpAltitudeReference;
    /**
     * The constant altitude, metres, when ALTITUDE_REFERENCE is
     * FIXED_ALTITUDE. NaN: not stated.
     */
    FIXED_ALTITUDE_M(): number;
    /**
     * Emitters behind the field, each with its role (for J/S: the jammer
     * INTERFERER, the wanted signal WANTED).
     */
    CONTRIBUTING_EMITTERS(index: number, obj?: CVPEmitterRef): CVPEmitterRef | null;
    contributingEmittersLength(): number;
    /**
     * Receivers the field is evaluated for (for J/S: the victim receiver).
     */
    RECEIVERS(index: number, obj?: CVPReceiverRef): CVPReceiverRef | null;
    receiversLength(): number;
    /**
     * How the field was computed: method, module, terrain dataset, and each
     * model with its parameters and units (for J/S, the wanted signal's
     * received power in dBW is a RECEIVED_POWER model binding naming its
     * source). A metric field without PROVENANCE MUST be refused.
     */
    PROVENANCE(obj?: CVPProvenance): CVPProvenance | null;
    /**
     * $LAM.MESSAGE_ID of the launch whose PLUME_VISIBILITY_GRID this grid
     * shows. Empty for any other coverage.
     */
    PLUME_VISIBILITY_REF_ID(): string | null;
    PLUME_VISIBILITY_REF_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * True when the terrain was taken into account as a horizon. False: the
     * ground was taken as smooth, or not stated.
     */
    TERRAIN_OCCLUDED(): boolean;
    /**
     * NAIF ID of the central body this coverage grid lies on (399 Earth, 301 Moon, 499 Mars).
     */
    CENTER_NAIF_ID(): number;
    static startCVG(builder: flatbuffers.Builder): void;
    static addCoverageId(builder: flatbuffers.Builder, COVERAGE_IDOffset: flatbuffers.Offset): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addGridScheme(builder: flatbuffers.Builder, GRID_SCHEMEOffset: flatbuffers.Offset): void;
    static addGridResolution(builder: flatbuffers.Builder, GRID_RESOLUTION: number): void;
    static addCellIndexes(builder: flatbuffers.Builder, CELL_INDEXESOffset: flatbuffers.Offset): void;
    static createCellIndexesVector(builder: flatbuffers.Builder, data: bigint[]): flatbuffers.Offset;
    static startCellIndexesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addWindowStart(builder: flatbuffers.Builder, WINDOW_START: number): void;
    static addWindowStop(builder: flatbuffers.Builder, WINDOW_STOP: number): void;
    static addStepSize(builder: flatbuffers.Builder, STEP_SIZE: number): void;
    static addSensorIds(builder: flatbuffers.Builder, SENSOR_IDSOffset: flatbuffers.Offset): void;
    static createSensorIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSensorIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAssetIds(builder: flatbuffers.Builder, ASSET_IDSOffset: flatbuffers.Offset): void;
    static createAssetIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startAssetIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAccessCounts(builder: flatbuffers.Builder, ACCESS_COUNTSOffset: flatbuffers.Offset): void;
    static createAccessCountsVector(builder: flatbuffers.Builder, data: number[] | Uint32Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createAccessCountsVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startAccessCountsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAccessTotalS(builder: flatbuffers.Builder, ACCESS_TOTAL_SOffset: flatbuffers.Offset): void;
    static createAccessTotalSVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createAccessTotalSVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startAccessTotalSVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRevisitMeanS(builder: flatbuffers.Builder, REVISIT_MEAN_SOffset: flatbuffers.Offset): void;
    static createRevisitMeanSVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createRevisitMeanSVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startRevisitMeanSVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRevisitMaxS(builder: flatbuffers.Builder, REVISIT_MAX_SOffset: flatbuffers.Offset): void;
    static createRevisitMaxSVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createRevisitMaxSVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startRevisitMaxSVector(builder: flatbuffers.Builder, numElems: number): void;
    static addResponseMeanS(builder: flatbuffers.Builder, RESPONSE_MEAN_SOffset: flatbuffers.Offset): void;
    static createResponseMeanSVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createResponseMeanSVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startResponseMeanSVector(builder: flatbuffers.Builder, numElems: number): void;
    static addResponseMaxS(builder: flatbuffers.Builder, RESPONSE_MAX_SOffset: flatbuffers.Offset): void;
    static createResponseMaxSVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createResponseMaxSVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startResponseMaxSVector(builder: flatbuffers.Builder, numElems: number): void;
    static addGapMaxS(builder: flatbuffers.Builder, GAP_MAX_SOffset: flatbuffers.Offset): void;
    static createGapMaxSVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createGapMaxSVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startGapMaxSVector(builder: flatbuffers.Builder, numElems: number): void;
    static addCoverageFraction(builder: flatbuffers.Builder, COVERAGE_FRACTIONOffset: flatbuffers.Offset): void;
    static createCoverageFractionVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createCoverageFractionVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startCoverageFractionVector(builder: flatbuffers.Builder, numElems: number): void;
    static addComputedAt(builder: flatbuffers.Builder, COMPUTED_AT: bigint): void;
    static addSignature(builder: flatbuffers.Builder, SIGNATUREOffset: flatbuffers.Offset): void;
    static createSignatureVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startSignatureVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMetric(builder: flatbuffers.Builder, METRIC: rflBudgetTerm): void;
    static addMetricUnits(builder: flatbuffers.Builder, METRIC_UNITSOffset: flatbuffers.Offset): void;
    static addMetricValues(builder: flatbuffers.Builder, METRIC_VALUESOffset: flatbuffers.Offset): void;
    static createMetricValuesVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createMetricValuesVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startMetricValuesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addGridWidth(builder: flatbuffers.Builder, GRID_WIDTH: number): void;
    static addGridHeight(builder: flatbuffers.Builder, GRID_HEIGHT: number): void;
    static addCellLongitudeDeg(builder: flatbuffers.Builder, CELL_LONGITUDE_DEGOffset: flatbuffers.Offset): void;
    static createCellLongitudeDegVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createCellLongitudeDegVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startCellLongitudeDegVector(builder: flatbuffers.Builder, numElems: number): void;
    static addCellLatitudeDeg(builder: flatbuffers.Builder, CELL_LATITUDE_DEGOffset: flatbuffers.Offset): void;
    static createCellLatitudeDegVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createCellLatitudeDegVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startCellLatitudeDegVector(builder: flatbuffers.Builder, numElems: number): void;
    static addCellAltitudeM(builder: flatbuffers.Builder, CELL_ALTITUDE_MOffset: flatbuffers.Offset): void;
    static createCellAltitudeMVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createCellAltitudeMVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startCellAltitudeMVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAltitudeReference(builder: flatbuffers.Builder, ALTITUDE_REFERENCE: cvpAltitudeReference): void;
    static addFixedAltitudeM(builder: flatbuffers.Builder, FIXED_ALTITUDE_M: number): void;
    static addContributingEmitters(builder: flatbuffers.Builder, CONTRIBUTING_EMITTERSOffset: flatbuffers.Offset): void;
    static createContributingEmittersVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startContributingEmittersVector(builder: flatbuffers.Builder, numElems: number): void;
    static addReceivers(builder: flatbuffers.Builder, RECEIVERSOffset: flatbuffers.Offset): void;
    static createReceiversVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startReceiversVector(builder: flatbuffers.Builder, numElems: number): void;
    static addProvenance(builder: flatbuffers.Builder, PROVENANCEOffset: flatbuffers.Offset): void;
    static addPlumeVisibilityRefId(builder: flatbuffers.Builder, PLUME_VISIBILITY_REF_IDOffset: flatbuffers.Offset): void;
    static addTerrainOccluded(builder: flatbuffers.Builder, TERRAIN_OCCLUDED: boolean): void;
    static addCenterNaifId(builder: flatbuffers.Builder, CENTER_NAIF_ID: number): void;
    static endCVG(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishCVGBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedCVGBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): CVGT;
    unpackTo(_o: CVGT): void;
}
export declare class CVGT implements flatbuffers.IGeneratedObject {
    COVERAGE_ID: string | Uint8Array | null;
    NAME: string | Uint8Array | null;
    GRID_SCHEME: string | Uint8Array | null;
    GRID_RESOLUTION: number;
    CELL_INDEXES: (bigint)[];
    WINDOW_START: number;
    WINDOW_STOP: number;
    STEP_SIZE: number;
    SENSOR_IDS: (string)[];
    ASSET_IDS: (string)[];
    ACCESS_COUNTS: (number)[];
    ACCESS_TOTAL_S: (number)[];
    REVISIT_MEAN_S: (number)[];
    REVISIT_MAX_S: (number)[];
    RESPONSE_MEAN_S: (number)[];
    RESPONSE_MAX_S: (number)[];
    GAP_MAX_S: (number)[];
    COVERAGE_FRACTION: (number)[];
    COMPUTED_AT: bigint;
    SIGNATURE: (number)[];
    METRIC: rflBudgetTerm;
    METRIC_UNITS: string | Uint8Array | null;
    METRIC_VALUES: (number)[];
    GRID_WIDTH: number;
    GRID_HEIGHT: number;
    CELL_LONGITUDE_DEG: (number)[];
    CELL_LATITUDE_DEG: (number)[];
    CELL_ALTITUDE_M: (number)[];
    ALTITUDE_REFERENCE: cvpAltitudeReference;
    FIXED_ALTITUDE_M: number;
    CONTRIBUTING_EMITTERS: (CVPEmitterRefT)[];
    RECEIVERS: (CVPReceiverRefT)[];
    PROVENANCE: CVPProvenanceT | null;
    PLUME_VISIBILITY_REF_ID: string | Uint8Array | null;
    TERRAIN_OCCLUDED: boolean;
    CENTER_NAIF_ID: number;
    constructor(COVERAGE_ID?: string | Uint8Array | null, NAME?: string | Uint8Array | null, GRID_SCHEME?: string | Uint8Array | null, GRID_RESOLUTION?: number, CELL_INDEXES?: (bigint)[], WINDOW_START?: number, WINDOW_STOP?: number, STEP_SIZE?: number, SENSOR_IDS?: (string)[], ASSET_IDS?: (string)[], ACCESS_COUNTS?: (number)[], ACCESS_TOTAL_S?: (number)[], REVISIT_MEAN_S?: (number)[], REVISIT_MAX_S?: (number)[], RESPONSE_MEAN_S?: (number)[], RESPONSE_MAX_S?: (number)[], GAP_MAX_S?: (number)[], COVERAGE_FRACTION?: (number)[], COMPUTED_AT?: bigint, SIGNATURE?: (number)[], METRIC?: rflBudgetTerm, METRIC_UNITS?: string | Uint8Array | null, METRIC_VALUES?: (number)[], GRID_WIDTH?: number, GRID_HEIGHT?: number, CELL_LONGITUDE_DEG?: (number)[], CELL_LATITUDE_DEG?: (number)[], CELL_ALTITUDE_M?: (number)[], ALTITUDE_REFERENCE?: cvpAltitudeReference, FIXED_ALTITUDE_M?: number, CONTRIBUTING_EMITTERS?: (CVPEmitterRefT)[], RECEIVERS?: (CVPReceiverRefT)[], PROVENANCE?: CVPProvenanceT | null, PLUME_VISIBILITY_REF_ID?: string | Uint8Array | null, TERRAIN_OCCLUDED?: boolean, CENTER_NAIF_ID?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CVG.d.ts.map