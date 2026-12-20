import * as flatbuffers from 'flatbuffers';
import { MSRGap, MSRGapT } from './MSRGap.js';
import { MSROutageCause, MSROutageCauseT } from './MSROutageCause.js';
import { MSRProvider, MSRProviderT } from './MSRProvider.js';
import { XRCArtifact, XRCArtifactT } from './XRCArtifact.js';
import { msrAreaPart } from './msrAreaPart.js';
import { msrBasis } from './msrBasis.js';
import { msrSpaceWeatherSource } from './msrSpaceWeatherSource.js';
import { msrWeatherSource } from './msrWeatherSource.js';
import { tmxPropagatorKind } from './tmxPropagatorKind.js';
/**
 * Measure Result
 */
export declare class MSR implements flatbuffers.IUnpackableObject<MSRT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): MSR;
    static getRootAsMSR(bb: flatbuffers.ByteBuffer, obj?: MSR): MSR;
    static getSizePrefixedRootAsMSR(bb: flatbuffers.ByteBuffer, obj?: MSR): MSR;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * $PLN.ID of the plan.
     */
    PLAN_ID(): string;
    PLAN_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * PLNTask.ID of the task whose measure this is.
     */
    TASK_ID(): string;
    TASK_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * PLNVariant.ID. Empty: the plan itself.
     */
    VARIANT_ID(): string | null;
    VARIANT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * PLNDegradation.ID of each degradation applied together. Empty: undegraded.
     */
    DEGRADATION_IDS(index: number): string;
    DEGRADATION_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    degradationIdsLength(): number;
    /**
     * The block of time the value covers.
     */
    START_TIME(): string | null;
    START_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    STOP_TIME(): string | null;
    STOP_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The value of the measure in the block.
     */
    VALUE(): number;
    /**
     * Longest interval in the block when the measure's condition did not hold, in seconds, cut at
     * the block's edges.
     */
    LONGEST_GAP_S(): number;
    BASIS(): msrBasis;
    /**
     * What computed the value: the method, and the module (reverse-DNS ID) and version that
     * implement it.
     */
    METHOD_ID(): string | null;
    METHOD_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    IMPLEMENTATION_ID(): string | null;
    IMPLEMENTATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    IMPLEMENTATION_VERSION(): string | null;
    IMPLEMENTATION_VERSION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Propagator family the run used for the set.
     */
    PROPAGATOR(): tmxPropagatorKind;
    /**
     * Time step, in seconds. NaN: the method locates the times exactly instead of sampling.
     */
    STEP_S(): number;
    /**
     * Spacing of the points at which a Polygon or MultiPolygon AREA was sampled, in kilometers.
     * NaN for a Point.
     */
    GRID_SPACING_KM(): number;
    /**
     * Every record the value was computed from, the $PLN revision among them, each with the time it
     * first became available to the run. The epoch the data models belongs to the referenced
     * record.
     */
    INPUTS(index: number, obj?: XRCArtifact): XRCArtifact | null;
    inputsLength(): number;
    /**
     * When the value was computed.
     */
    COMPUTED_AT(): string | null;
    COMPUTED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Members of the task's set that counted toward the condition at some time in the block, listed by
     * SHARE, highest first (a tie by ID). A task whose condition needs several members at once gives
     * each its share of the met time.
     */
    PROVIDERS(index: number, obj?: MSRProvider): MSRProvider | null;
    providersLength(): number;
    /**
     * Which weather the value used. Forecast or nowcast stays derived from INPUTS.
     */
    WEATHER_SOURCE(): msrWeatherSource;
    /**
     * Comparison of course of action (variants), set only on a comparison row: the VARIANT_ID this row
     * is compared against ("" is the plan itself; absent: not a comparison row).
     */
    BASELINE_VARIANT_ID(): string | null;
    BASELINE_VARIANT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * This row's VALUE minus the baseline's VALUE for the same task and block. NaN: not a comparison.
     */
    VALUE_DELTA(): number;
    /**
     * The same for LONGEST_GAP_S, in seconds. NaN: not a comparison.
     */
    LONGEST_GAP_DELTA_S(): number;
    /**
     * 1 is best among the variants compared for this task and block: higher VALUE, then shorter
     * LONGEST_GAP_S, then VARIANT_ID. 0: not ranked.
     */
    RANK(): number;
    /**
     * Dilution of precision of a PERCENT_TIME_DOP_UNDER_LIMIT row (ratios, no unit; NaN: not a DOP
     * row, never zero). MIN_IN_VIEW is the fewest members above the mask at any sampled point of the
     * part the row covers at any time in the block (-1: not stated). Each MAX is the largest value at
     * any sampled point and time in the block when at least four members were in view; each MEAN is the
     * time-weighted mean of the worst sampled point's value over the times in the block when every
     * sampled point had at least four.
     */
    MIN_IN_VIEW(): number;
    GDOP_MAX(): number;
    PDOP_MAX(): number;
    HDOP_MAX(): number;
    VDOP_MAX(): number;
    GDOP_MEAN(): number;
    PDOP_MEAN(): number;
    HDOP_MEAN(): number;
    VDOP_MEAN(): number;
    /**
     * Seconds of the block when some sampled point had fewer than four members in view. NaN: not stated.
     */
    NO_FIX_S(): number;
    /**
     * Which part of the task's AREA the row covers. A comparison row compares rows of the same task,
     * block and part, and a part row against the baseline's unpartitioned row when the baseline adds
     * no jammer.
     */
    AREA_PART(): msrAreaPart;
    /**
     * Sampled points in the part the row covers. -1: not stated.
     */
    POINT_COUNT(): number;
    /**
     * Which space weather the value used, each source once, in value order; [NONE] when no
     * space-weather term applied. Absent or empty: not stated. A reader refuses to present the figure
     * of a PERCENT_PATH_AVAILABILITY row, or of a task with MOP_MIN_LINK_MARGIN_DB, with this not
     * stated or holding UNSPECIFIED. WEATHER_SOURCE keeps the tropospheric weather.
     */
    SPACE_WEATHER_SOURCES(index: number): msrSpaceWeatherSource | null;
    spaceWeatherSourcesLength(): number;
    spaceWeatherSourcesArray(): Int8Array | null;
    /**
     * For a link or path measure, what cost the block its time: one entry per condition that bound a
     * step in which the measure's condition did not hold, listed by OUTAGE_S, highest first (a tie by
     * LIMITING_CONSTRAINT's value). Their OUTAGE_S add up to the block's time in which the condition
     * did not hold. Absent or empty: not stated, or no such time in the block.
     */
    OUTAGE_CAUSES(index: number, obj?: MSROutageCause): MSROutageCause | null;
    outageCausesLength(): number;
    /**
     * Every interval of the block when the measure's condition did not hold, from the sweep that
     * gives LONGEST_GAP_S, listed by DURATION_S, longest first (a tie by START_TIME): the first one's
     * DURATION_S is LONGEST_GAP_S. Absent or empty: no gap when LONGEST_GAP_S is 0, else not stated.
     */
    GAPS(index: number, obj?: MSRGap): MSRGap | null;
    gapsLength(): number;
    /**
     * How many of GAPS are at least the task's MOP_GAP_THRESHOLD_S long. -1: not stated, or the task
     * states no threshold.
     */
    GAP_COUNT_OVER_THRESHOLD(): number;
    static startMSR(builder: flatbuffers.Builder): void;
    static addPlanId(builder: flatbuffers.Builder, PLAN_IDOffset: flatbuffers.Offset): void;
    static addTaskId(builder: flatbuffers.Builder, TASK_IDOffset: flatbuffers.Offset): void;
    static addVariantId(builder: flatbuffers.Builder, VARIANT_IDOffset: flatbuffers.Offset): void;
    static addDegradationIds(builder: flatbuffers.Builder, DEGRADATION_IDSOffset: flatbuffers.Offset): void;
    static createDegradationIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startDegradationIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addStartTime(builder: flatbuffers.Builder, START_TIMEOffset: flatbuffers.Offset): void;
    static addStopTime(builder: flatbuffers.Builder, STOP_TIMEOffset: flatbuffers.Offset): void;
    static addValue(builder: flatbuffers.Builder, VALUE: number): void;
    static addLongestGapS(builder: flatbuffers.Builder, LONGEST_GAP_S: number): void;
    static addBasis(builder: flatbuffers.Builder, BASIS: msrBasis): void;
    static addMethodId(builder: flatbuffers.Builder, METHOD_IDOffset: flatbuffers.Offset): void;
    static addImplementationId(builder: flatbuffers.Builder, IMPLEMENTATION_IDOffset: flatbuffers.Offset): void;
    static addImplementationVersion(builder: flatbuffers.Builder, IMPLEMENTATION_VERSIONOffset: flatbuffers.Offset): void;
    static addPropagator(builder: flatbuffers.Builder, PROPAGATOR: tmxPropagatorKind): void;
    static addStepS(builder: flatbuffers.Builder, STEP_S: number): void;
    static addGridSpacingKm(builder: flatbuffers.Builder, GRID_SPACING_KM: number): void;
    static addInputs(builder: flatbuffers.Builder, INPUTSOffset: flatbuffers.Offset): void;
    static createInputsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startInputsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addComputedAt(builder: flatbuffers.Builder, COMPUTED_ATOffset: flatbuffers.Offset): void;
    static addProviders(builder: flatbuffers.Builder, PROVIDERSOffset: flatbuffers.Offset): void;
    static createProvidersVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startProvidersVector(builder: flatbuffers.Builder, numElems: number): void;
    static addWeatherSource(builder: flatbuffers.Builder, WEATHER_SOURCE: msrWeatherSource): void;
    static addBaselineVariantId(builder: flatbuffers.Builder, BASELINE_VARIANT_IDOffset: flatbuffers.Offset): void;
    static addValueDelta(builder: flatbuffers.Builder, VALUE_DELTA: number): void;
    static addLongestGapDeltaS(builder: flatbuffers.Builder, LONGEST_GAP_DELTA_S: number): void;
    static addRank(builder: flatbuffers.Builder, RANK: number): void;
    static addMinInView(builder: flatbuffers.Builder, MIN_IN_VIEW: number): void;
    static addGdopMax(builder: flatbuffers.Builder, GDOP_MAX: number): void;
    static addPdopMax(builder: flatbuffers.Builder, PDOP_MAX: number): void;
    static addHdopMax(builder: flatbuffers.Builder, HDOP_MAX: number): void;
    static addVdopMax(builder: flatbuffers.Builder, VDOP_MAX: number): void;
    static addGdopMean(builder: flatbuffers.Builder, GDOP_MEAN: number): void;
    static addPdopMean(builder: flatbuffers.Builder, PDOP_MEAN: number): void;
    static addHdopMean(builder: flatbuffers.Builder, HDOP_MEAN: number): void;
    static addVdopMean(builder: flatbuffers.Builder, VDOP_MEAN: number): void;
    static addNoFixS(builder: flatbuffers.Builder, NO_FIX_S: number): void;
    static addAreaPart(builder: flatbuffers.Builder, AREA_PART: msrAreaPart): void;
    static addPointCount(builder: flatbuffers.Builder, POINT_COUNT: number): void;
    static addSpaceWeatherSources(builder: flatbuffers.Builder, SPACE_WEATHER_SOURCESOffset: flatbuffers.Offset): void;
    static createSpaceWeatherSourcesVector(builder: flatbuffers.Builder, data: msrSpaceWeatherSource[]): flatbuffers.Offset;
    static startSpaceWeatherSourcesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addOutageCauses(builder: flatbuffers.Builder, OUTAGE_CAUSESOffset: flatbuffers.Offset): void;
    static createOutageCausesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startOutageCausesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addGaps(builder: flatbuffers.Builder, GAPSOffset: flatbuffers.Offset): void;
    static createGapsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startGapsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addGapCountOverThreshold(builder: flatbuffers.Builder, GAP_COUNT_OVER_THRESHOLD: number): void;
    static endMSR(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishMSRBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedMSRBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createMSR(builder: flatbuffers.Builder, PLAN_IDOffset: flatbuffers.Offset, TASK_IDOffset: flatbuffers.Offset, VARIANT_IDOffset: flatbuffers.Offset, DEGRADATION_IDSOffset: flatbuffers.Offset, START_TIMEOffset: flatbuffers.Offset, STOP_TIMEOffset: flatbuffers.Offset, VALUE: number, LONGEST_GAP_S: number, BASIS: msrBasis, METHOD_IDOffset: flatbuffers.Offset, IMPLEMENTATION_IDOffset: flatbuffers.Offset, IMPLEMENTATION_VERSIONOffset: flatbuffers.Offset, PROPAGATOR: tmxPropagatorKind, STEP_S: number, GRID_SPACING_KM: number, INPUTSOffset: flatbuffers.Offset, COMPUTED_ATOffset: flatbuffers.Offset, PROVIDERSOffset: flatbuffers.Offset, WEATHER_SOURCE: msrWeatherSource, BASELINE_VARIANT_IDOffset: flatbuffers.Offset, VALUE_DELTA: number, LONGEST_GAP_DELTA_S: number, RANK: number, MIN_IN_VIEW: number, GDOP_MAX: number, PDOP_MAX: number, HDOP_MAX: number, VDOP_MAX: number, GDOP_MEAN: number, PDOP_MEAN: number, HDOP_MEAN: number, VDOP_MEAN: number, NO_FIX_S: number, AREA_PART: msrAreaPart, POINT_COUNT: number, SPACE_WEATHER_SOURCESOffset: flatbuffers.Offset, OUTAGE_CAUSESOffset: flatbuffers.Offset, GAPSOffset: flatbuffers.Offset, GAP_COUNT_OVER_THRESHOLD: number): flatbuffers.Offset;
    unpack(): MSRT;
    unpackTo(_o: MSRT): void;
}
export declare class MSRT implements flatbuffers.IGeneratedObject {
    PLAN_ID: string | Uint8Array | null;
    TASK_ID: string | Uint8Array | null;
    VARIANT_ID: string | Uint8Array | null;
    DEGRADATION_IDS: (string)[];
    START_TIME: string | Uint8Array | null;
    STOP_TIME: string | Uint8Array | null;
    VALUE: number;
    LONGEST_GAP_S: number;
    BASIS: msrBasis;
    METHOD_ID: string | Uint8Array | null;
    IMPLEMENTATION_ID: string | Uint8Array | null;
    IMPLEMENTATION_VERSION: string | Uint8Array | null;
    PROPAGATOR: tmxPropagatorKind;
    STEP_S: number;
    GRID_SPACING_KM: number;
    INPUTS: (XRCArtifactT)[];
    COMPUTED_AT: string | Uint8Array | null;
    PROVIDERS: (MSRProviderT)[];
    WEATHER_SOURCE: msrWeatherSource;
    BASELINE_VARIANT_ID: string | Uint8Array | null;
    VALUE_DELTA: number;
    LONGEST_GAP_DELTA_S: number;
    RANK: number;
    MIN_IN_VIEW: number;
    GDOP_MAX: number;
    PDOP_MAX: number;
    HDOP_MAX: number;
    VDOP_MAX: number;
    GDOP_MEAN: number;
    PDOP_MEAN: number;
    HDOP_MEAN: number;
    VDOP_MEAN: number;
    NO_FIX_S: number;
    AREA_PART: msrAreaPart;
    POINT_COUNT: number;
    SPACE_WEATHER_SOURCES: (msrSpaceWeatherSource)[];
    OUTAGE_CAUSES: (MSROutageCauseT)[];
    GAPS: (MSRGapT)[];
    GAP_COUNT_OVER_THRESHOLD: number;
    constructor(PLAN_ID?: string | Uint8Array | null, TASK_ID?: string | Uint8Array | null, VARIANT_ID?: string | Uint8Array | null, DEGRADATION_IDS?: (string)[], START_TIME?: string | Uint8Array | null, STOP_TIME?: string | Uint8Array | null, VALUE?: number, LONGEST_GAP_S?: number, BASIS?: msrBasis, METHOD_ID?: string | Uint8Array | null, IMPLEMENTATION_ID?: string | Uint8Array | null, IMPLEMENTATION_VERSION?: string | Uint8Array | null, PROPAGATOR?: tmxPropagatorKind, STEP_S?: number, GRID_SPACING_KM?: number, INPUTS?: (XRCArtifactT)[], COMPUTED_AT?: string | Uint8Array | null, PROVIDERS?: (MSRProviderT)[], WEATHER_SOURCE?: msrWeatherSource, BASELINE_VARIANT_ID?: string | Uint8Array | null, VALUE_DELTA?: number, LONGEST_GAP_DELTA_S?: number, RANK?: number, MIN_IN_VIEW?: number, GDOP_MAX?: number, PDOP_MAX?: number, HDOP_MAX?: number, VDOP_MAX?: number, GDOP_MEAN?: number, PDOP_MEAN?: number, HDOP_MEAN?: number, VDOP_MEAN?: number, NO_FIX_S?: number, AREA_PART?: msrAreaPart, POINT_COUNT?: number, SPACE_WEATHER_SOURCES?: (msrSpaceWeatherSource)[], OUTAGE_CAUSES?: (MSROutageCauseT)[], GAPS?: (MSRGapT)[], GAP_COUNT_OVER_THRESHOLD?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=MSR.d.ts.map