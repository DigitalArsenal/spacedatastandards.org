import * as flatbuffers from 'flatbuffers';
import { GJNGeometry, GJNGeometryT } from './GJNGeometry.js';
import { XRCArtifact, XRCArtifactT } from './XRCArtifact.js';
import { plnCapability } from './plnCapability.js';
import { ssrPart } from './ssrPart.js';
/**
 * Space Support Request
 */
export declare class SSR implements flatbuffers.IUnpackableObject<SSRT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SSR;
    static getRootAsSSR(bb: flatbuffers.ByteBuffer, obj?: SSR): SSR;
    static getSizePrefixedRootAsSSR(bb: flatbuffers.ByteBuffer, obj?: SSR): SSR;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Stable across revisions.
     */
    ID(): string;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * $PLN.ID the request supports, and the CID of the plan revision it was written against.
     */
    PLAN_ID(): string | null;
    PLAN_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    PLAN_CID(): string | null;
    PLAN_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * An exercise or planning case, not a real request, unless stated false.
     */
    NOTIONAL(): boolean;
    /**
     * When the request was made.
     */
    SUBMITTED_AT(): string | null;
    SUBMITTED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Part 1, requester: who asks, such as a command or a unit, as the requester names itself.
     */
    REQUESTER(): string | null;
    REQUESTER(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Part 2, supported operation: the operation or plan the support is for.
     */
    SUPPORTED_OPERATION(): string | null;
    SUPPORTED_OPERATION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Part 3, capability requested: the area of space capability, and the request in the
     * requester's words.
     */
    CAPABILITY(): plnCapability;
    CAPABILITY_TEXT(): string | null;
    CAPABILITY_TEXT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Part 4, area the support is needed over.
     */
    AREA(obj?: GJNGeometry): GJNGeometry | null;
    /**
     * Part 5, period (UTC).
     */
    START_TIME(): string | null;
    START_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    STOP_TIME(): string | null;
    STOP_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Part 6, priority: 1 is highest; 0 is not stated. PRIORITY_TEXT is the requester's wording.
     */
    PRIORITY(): number;
    PRIORITY_TEXT(): string | null;
    PRIORITY_TEXT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Part 7, justification: the requester's words, and the measured figures it cites as $MSR
     * records (STANDARD "MSR", the CID of the record). The words carry no computed figure; a reader
     * takes the figure and its basis from the referenced record. A reader refuses a reference whose
     * STANDARD is not MSR.
     */
    JUSTIFICATION_TEXT(): string | null;
    JUSTIFICATION_TEXT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    MEASURE_REFS(index: number, obj?: XRCArtifact): XRCArtifact | null;
    measureRefsLength(): number;
    /**
     * The parts the requester did not give, which the planner filled by assumption.
     */
    ASSUMED(index: number): ssrPart | null;
    assumedLength(): number;
    assumedArray(): Int8Array | null;
    static startSSR(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addPlanId(builder: flatbuffers.Builder, PLAN_IDOffset: flatbuffers.Offset): void;
    static addPlanCid(builder: flatbuffers.Builder, PLAN_CIDOffset: flatbuffers.Offset): void;
    static addNotional(builder: flatbuffers.Builder, NOTIONAL: boolean): void;
    static addSubmittedAt(builder: flatbuffers.Builder, SUBMITTED_ATOffset: flatbuffers.Offset): void;
    static addRequester(builder: flatbuffers.Builder, REQUESTEROffset: flatbuffers.Offset): void;
    static addSupportedOperation(builder: flatbuffers.Builder, SUPPORTED_OPERATIONOffset: flatbuffers.Offset): void;
    static addCapability(builder: flatbuffers.Builder, CAPABILITY: plnCapability): void;
    static addCapabilityText(builder: flatbuffers.Builder, CAPABILITY_TEXTOffset: flatbuffers.Offset): void;
    static addArea(builder: flatbuffers.Builder, AREAOffset: flatbuffers.Offset): void;
    static addStartTime(builder: flatbuffers.Builder, START_TIMEOffset: flatbuffers.Offset): void;
    static addStopTime(builder: flatbuffers.Builder, STOP_TIMEOffset: flatbuffers.Offset): void;
    static addPriority(builder: flatbuffers.Builder, PRIORITY: number): void;
    static addPriorityText(builder: flatbuffers.Builder, PRIORITY_TEXTOffset: flatbuffers.Offset): void;
    static addJustificationText(builder: flatbuffers.Builder, JUSTIFICATION_TEXTOffset: flatbuffers.Offset): void;
    static addMeasureRefs(builder: flatbuffers.Builder, MEASURE_REFSOffset: flatbuffers.Offset): void;
    static createMeasureRefsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startMeasureRefsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAssumed(builder: flatbuffers.Builder, ASSUMEDOffset: flatbuffers.Offset): void;
    static createAssumedVector(builder: flatbuffers.Builder, data: ssrPart[]): flatbuffers.Offset;
    static startAssumedVector(builder: flatbuffers.Builder, numElems: number): void;
    static endSSR(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishSSRBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedSSRBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): SSRT;
    unpackTo(_o: SSRT): void;
}
export declare class SSRT implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    PLAN_ID: string | Uint8Array | null;
    PLAN_CID: string | Uint8Array | null;
    NOTIONAL: boolean;
    SUBMITTED_AT: string | Uint8Array | null;
    REQUESTER: string | Uint8Array | null;
    SUPPORTED_OPERATION: string | Uint8Array | null;
    CAPABILITY: plnCapability;
    CAPABILITY_TEXT: string | Uint8Array | null;
    AREA: GJNGeometryT | null;
    START_TIME: string | Uint8Array | null;
    STOP_TIME: string | Uint8Array | null;
    PRIORITY: number;
    PRIORITY_TEXT: string | Uint8Array | null;
    JUSTIFICATION_TEXT: string | Uint8Array | null;
    MEASURE_REFS: (XRCArtifactT)[];
    ASSUMED: (ssrPart)[];
    constructor(ID?: string | Uint8Array | null, PLAN_ID?: string | Uint8Array | null, PLAN_CID?: string | Uint8Array | null, NOTIONAL?: boolean, SUBMITTED_AT?: string | Uint8Array | null, REQUESTER?: string | Uint8Array | null, SUPPORTED_OPERATION?: string | Uint8Array | null, CAPABILITY?: plnCapability, CAPABILITY_TEXT?: string | Uint8Array | null, AREA?: GJNGeometryT | null, START_TIME?: string | Uint8Array | null, STOP_TIME?: string | Uint8Array | null, PRIORITY?: number, PRIORITY_TEXT?: string | Uint8Array | null, JUSTIFICATION_TEXT?: string | Uint8Array | null, MEASURE_REFS?: (XRCArtifactT)[], ASSUMED?: (ssrPart)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SSR.d.ts.map