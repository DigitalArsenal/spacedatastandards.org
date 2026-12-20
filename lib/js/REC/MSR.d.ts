import * as flatbuffers from 'flatbuffers';
import { XRCArtifact, XRCArtifactT } from './XRCArtifact.js';
import { msrBasis } from './msrBasis.js';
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
    /**
     * Members of the task's set that counted toward the condition at some time in the block.
     */
    PROVIDER_NORAD_CAT_IDS(index: number): number | null;
    providerNoradCatIdsLength(): number;
    providerNoradCatIdsArray(): Uint32Array | null;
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
    static addProviderNoradCatIds(builder: flatbuffers.Builder, PROVIDER_NORAD_CAT_IDSOffset: flatbuffers.Offset): void;
    static createProviderNoradCatIdsVector(builder: flatbuffers.Builder, data: number[] | Uint32Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createProviderNoradCatIdsVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startProviderNoradCatIdsVector(builder: flatbuffers.Builder, numElems: number): void;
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
    static endMSR(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishMSRBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedMSRBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createMSR(builder: flatbuffers.Builder, PLAN_IDOffset: flatbuffers.Offset, TASK_IDOffset: flatbuffers.Offset, VARIANT_IDOffset: flatbuffers.Offset, DEGRADATION_IDSOffset: flatbuffers.Offset, START_TIMEOffset: flatbuffers.Offset, STOP_TIMEOffset: flatbuffers.Offset, VALUE: number, LONGEST_GAP_S: number, PROVIDER_NORAD_CAT_IDSOffset: flatbuffers.Offset, BASIS: msrBasis, METHOD_IDOffset: flatbuffers.Offset, IMPLEMENTATION_IDOffset: flatbuffers.Offset, IMPLEMENTATION_VERSIONOffset: flatbuffers.Offset, PROPAGATOR: tmxPropagatorKind, STEP_S: number, GRID_SPACING_KM: number, INPUTSOffset: flatbuffers.Offset, COMPUTED_ATOffset: flatbuffers.Offset): flatbuffers.Offset;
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
    PROVIDER_NORAD_CAT_IDS: (number)[];
    BASIS: msrBasis;
    METHOD_ID: string | Uint8Array | null;
    IMPLEMENTATION_ID: string | Uint8Array | null;
    IMPLEMENTATION_VERSION: string | Uint8Array | null;
    PROPAGATOR: tmxPropagatorKind;
    STEP_S: number;
    GRID_SPACING_KM: number;
    INPUTS: (XRCArtifactT)[];
    COMPUTED_AT: string | Uint8Array | null;
    constructor(PLAN_ID?: string | Uint8Array | null, TASK_ID?: string | Uint8Array | null, VARIANT_ID?: string | Uint8Array | null, DEGRADATION_IDS?: (string)[], START_TIME?: string | Uint8Array | null, STOP_TIME?: string | Uint8Array | null, VALUE?: number, LONGEST_GAP_S?: number, PROVIDER_NORAD_CAT_IDS?: (number)[], BASIS?: msrBasis, METHOD_ID?: string | Uint8Array | null, IMPLEMENTATION_ID?: string | Uint8Array | null, IMPLEMENTATION_VERSION?: string | Uint8Array | null, PROPAGATOR?: tmxPropagatorKind, STEP_S?: number, GRID_SPACING_KM?: number, INPUTS?: (XRCArtifactT)[], COMPUTED_AT?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=MSR.d.ts.map