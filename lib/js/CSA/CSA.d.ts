import * as flatbuffers from 'flatbuffers';
import { CSAAffected, CSAAffectedT } from './CSAAffected.js';
import { CSAGroup, CSAGroupT } from './CSAGroup.js';
import { XRCArtifact, XRCArtifactT } from './XRCArtifact.js';
import { cqrProbabilityAlgorithm } from './cqrProbabilityAlgorithm.js';
import { csaEventKind } from './csaEventKind.js';
import { msrBasis } from './msrBasis.js';
import { tmxPropagatorKind } from './tmxPropagatorKind.js';
/**
 * Consequence Assessment
 */
export declare class CSA implements flatbuffers.IUnpackableObject<CSAT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CSA;
    static getRootAsCSA(bb: flatbuffers.ByteBuffer, obj?: CSA): CSA;
    static getSizePrefixedRootAsCSA(bb: flatbuffers.ByteBuffer, obj?: CSA): CSA;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    ID(): string;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * A notional assessment is an exercise unless the writer states otherwise.
     */
    NOTIONAL(): boolean;
    EVENT_KIND(): csaEventKind;
    /**
     * The $SBM or $CVP assessed, by CID.
     */
    EVENT(obj?: XRCArtifact): XRCArtifact | null;
    /**
     * The period screened. For an area, the $CVP's interval.
     */
    START_TIME(): string | null;
    START_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    STOP_TIME(): string | null;
    STOP_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * What computed the figures: the method, and the module (reverse-DNS ID) and version.
     */
    METHOD_ID(): string | null;
    METHOD_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    IMPLEMENTATION_ID(): string | null;
    IMPLEMENTATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    IMPLEMENTATION_VERSION(): string | null;
    IMPLEMENTATION_VERSION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Propagator family the run used for the fragments.
     */
    PROPAGATOR(): tmxPropagatorKind;
    /**
     * Time step, in seconds. NaN: the method locates the times exactly instead of sampling.
     */
    STEP_S(): number;
    /**
     * Screening distance, in meters. NaN: not a distance screen (an area).
     */
    THRESHOLD_M(): number;
    PROBABILITY_ALGORITHM(): cqrProbabilityAlgorithm;
    BASIS(): msrBasis;
    /**
     * Every record the figures were computed from, each with the time it became available to the run.
     */
    INPUTS(index: number, obj?: XRCArtifact): XRCArtifact | null;
    inputsLength(): number;
    COMPUTED_AT(): string | null;
    COMPUTED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Fragments screened (the $SBM's own count). -1: not stated.
     */
    FRAGMENT_COUNT(): number;
    /**
     * Catalog objects or sites screened. -1: not stated.
     */
    SCREENED_COUNT(): number;
    AFFECTED(index: number, obj?: CSAAffected): CSAAffected | null;
    affectedLength(): number;
    GROUPS(index: number, obj?: CSAGroup): CSAGroup | null;
    groupsLength(): number;
    static startCSA(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addNotional(builder: flatbuffers.Builder, NOTIONAL: boolean): void;
    static addEventKind(builder: flatbuffers.Builder, EVENT_KIND: csaEventKind): void;
    static addEvent(builder: flatbuffers.Builder, EVENTOffset: flatbuffers.Offset): void;
    static addStartTime(builder: flatbuffers.Builder, START_TIMEOffset: flatbuffers.Offset): void;
    static addStopTime(builder: flatbuffers.Builder, STOP_TIMEOffset: flatbuffers.Offset): void;
    static addMethodId(builder: flatbuffers.Builder, METHOD_IDOffset: flatbuffers.Offset): void;
    static addImplementationId(builder: flatbuffers.Builder, IMPLEMENTATION_IDOffset: flatbuffers.Offset): void;
    static addImplementationVersion(builder: flatbuffers.Builder, IMPLEMENTATION_VERSIONOffset: flatbuffers.Offset): void;
    static addPropagator(builder: flatbuffers.Builder, PROPAGATOR: tmxPropagatorKind): void;
    static addStepS(builder: flatbuffers.Builder, STEP_S: number): void;
    static addThresholdM(builder: flatbuffers.Builder, THRESHOLD_M: number): void;
    static addProbabilityAlgorithm(builder: flatbuffers.Builder, PROBABILITY_ALGORITHM: cqrProbabilityAlgorithm): void;
    static addBasis(builder: flatbuffers.Builder, BASIS: msrBasis): void;
    static addInputs(builder: flatbuffers.Builder, INPUTSOffset: flatbuffers.Offset): void;
    static createInputsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startInputsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addComputedAt(builder: flatbuffers.Builder, COMPUTED_ATOffset: flatbuffers.Offset): void;
    static addFragmentCount(builder: flatbuffers.Builder, FRAGMENT_COUNT: number): void;
    static addScreenedCount(builder: flatbuffers.Builder, SCREENED_COUNT: number): void;
    static addAffected(builder: flatbuffers.Builder, AFFECTEDOffset: flatbuffers.Offset): void;
    static createAffectedVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startAffectedVector(builder: flatbuffers.Builder, numElems: number): void;
    static addGroups(builder: flatbuffers.Builder, GROUPSOffset: flatbuffers.Offset): void;
    static createGroupsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startGroupsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endCSA(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishCSABuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedCSABuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): CSAT;
    unpackTo(_o: CSAT): void;
}
export declare class CSAT implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    NOTIONAL: boolean;
    EVENT_KIND: csaEventKind;
    EVENT: XRCArtifactT | null;
    START_TIME: string | Uint8Array | null;
    STOP_TIME: string | Uint8Array | null;
    METHOD_ID: string | Uint8Array | null;
    IMPLEMENTATION_ID: string | Uint8Array | null;
    IMPLEMENTATION_VERSION: string | Uint8Array | null;
    PROPAGATOR: tmxPropagatorKind;
    STEP_S: number;
    THRESHOLD_M: number;
    PROBABILITY_ALGORITHM: cqrProbabilityAlgorithm;
    BASIS: msrBasis;
    INPUTS: (XRCArtifactT)[];
    COMPUTED_AT: string | Uint8Array | null;
    FRAGMENT_COUNT: number;
    SCREENED_COUNT: number;
    AFFECTED: (CSAAffectedT)[];
    GROUPS: (CSAGroupT)[];
    constructor(ID?: string | Uint8Array | null, NOTIONAL?: boolean, EVENT_KIND?: csaEventKind, EVENT?: XRCArtifactT | null, START_TIME?: string | Uint8Array | null, STOP_TIME?: string | Uint8Array | null, METHOD_ID?: string | Uint8Array | null, IMPLEMENTATION_ID?: string | Uint8Array | null, IMPLEMENTATION_VERSION?: string | Uint8Array | null, PROPAGATOR?: tmxPropagatorKind, STEP_S?: number, THRESHOLD_M?: number, PROBABILITY_ALGORITHM?: cqrProbabilityAlgorithm, BASIS?: msrBasis, INPUTS?: (XRCArtifactT)[], COMPUTED_AT?: string | Uint8Array | null, FRAGMENT_COUNT?: number, SCREENED_COUNT?: number, AFFECTED?: (CSAAffectedT)[], GROUPS?: (CSAGroupT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CSA.d.ts.map