import * as flatbuffers from 'flatbuffers';
import { XRCArtifact, XRCArtifactT } from './XRCArtifact.js';
import { xrcBasis } from './xrcBasis.js';
import { xrcStatus } from './xrcStatus.js';
import { xrcStepKind } from './xrcStepKind.js';
/**
 * One action in a run. The recorder retains the actual method, invocation
 * and results separately from any plans. Parentage denotes a calling
 * relationship. Data dependencies are explicit on the artifact references.
 */
export declare class XRCStep implements flatbuffers.IUnpackableObject<XRCStepT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): XRCStep;
    static getRootAsXRCStep(bb: flatbuffers.ByteBuffer, obj?: XRCStep): XRCStep;
    static getSizePrefixedRootAsXRCStep(bb: flatbuffers.ByteBuffer, obj?: XRCStep): XRCStep;
    /**
     * Unique within the enclosing RUN_ID.
     */
    STEP_ID(): string;
    STEP_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Calling step in this run. Empty for a top-level action.
     */
    PARENT_STEP_ID(): string | null;
    PARENT_STEP_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Earlier step in this run which this attempt replaces.
     */
    SUPERSEDES_STEP_ID(): string | null;
    SUPERSEDES_STEP_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Public identifier of the actor making the call, when known.
     */
    ACTOR_ID(): string | null;
    ACTOR_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Which kind of operation was attempted.
     */
    KIND(): xrcStepKind;
    /**
     * Actual operation identifier, such as $PIVRequest.METHOD_ID.
     */
    METHOD_ID(): string | null;
    METHOD_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Module, model, solver or service identifier as resolved at execution.
     */
    IMPLEMENTATION_ID(): string | null;
    IMPLEMENTATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Version or revision of the implementation that handled the call.
     */
    IMPLEMENTATION_VERSION(): string | null;
    IMPLEMENTATION_VERSION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Published artifact CID using the publisher's codec, when available.
     */
    IMPLEMENTATION_CID(): string | null;
    IMPLEMENTATION_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Lowercase hexadecimal SHA-256 of the exact published artifact.
     */
    IMPLEMENTATION_SHA256(): string | null;
    IMPLEMENTATION_SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Lowercase hexadecimal SHA-256 of the executable bytes actually run.
     * They can differ from the artifact that carries a publication trailer.
     */
    CODE_SHA256(): string | null;
    CODE_SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Invocation correlation ID. Use decimal digits for $PIV.TRACE_ID.
     */
    TRACE_ID(): string | null;
    TRACE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Evidence for the occurrence of the step.
     */
    BASIS(): xrcBasis;
    /**
     * Reported disposition of this attempt.
     */
    STATUS(): xrcStatus;
    /**
     * True when an integer status code was reported, including zero.
     */
    HAS_STATUS_CODE(): boolean;
    /**
     * Method-specific code such as HTTP status or $PIVResponse.STATUS_CODE.
     */
    STATUS_CODE(): number;
    /**
     * Stable public failure or refusal code. Omit private diagnostics.
     */
    FAILURE_CODE(): string | null;
    FAILURE_CODE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Start of this attempt, RFC 3339 UTC.
     */
    STARTED_AT(): string | null;
    STARTED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * End of this attempt, RFC 3339 UTC.
     */
    ENDED_AT(): string | null;
    ENDED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Measured elapsed milliseconds. -1 means unavailable.
     */
    DURATION_MS(): number;
    /**
     * Inputs actually supplied, or intended inputs on a planned step.
     */
    INPUTS(index: number, obj?: XRCArtifact): XRCArtifact | null;
    inputsLength(): number;
    /**
     * Results of this attempt, including any partial outputs.
     */
    OUTPUTS(index: number, obj?: XRCArtifact): XRCArtifact | null;
    outputsLength(): number;
    /**
     * Configuration in effect for this step, such as a $PCF record.
     */
    CONFIGURATION(obj?: XRCArtifact): XRCArtifact | null;
    /**
     * Concise public selection criterion or stated reason for the decision.
     */
    SELECTION_BASIS(): string | null;
    SELECTION_BASIS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Evidence available when that selection was made.
     */
    EVIDENCE(index: number, obj?: XRCArtifact): XRCArtifact | null;
    evidenceLength(): number;
    static startXRCStep(builder: flatbuffers.Builder): void;
    static addStepId(builder: flatbuffers.Builder, STEP_IDOffset: flatbuffers.Offset): void;
    static addParentStepId(builder: flatbuffers.Builder, PARENT_STEP_IDOffset: flatbuffers.Offset): void;
    static addSupersedesStepId(builder: flatbuffers.Builder, SUPERSEDES_STEP_IDOffset: flatbuffers.Offset): void;
    static addActorId(builder: flatbuffers.Builder, ACTOR_IDOffset: flatbuffers.Offset): void;
    static addKind(builder: flatbuffers.Builder, KIND: xrcStepKind): void;
    static addMethodId(builder: flatbuffers.Builder, METHOD_IDOffset: flatbuffers.Offset): void;
    static addImplementationId(builder: flatbuffers.Builder, IMPLEMENTATION_IDOffset: flatbuffers.Offset): void;
    static addImplementationVersion(builder: flatbuffers.Builder, IMPLEMENTATION_VERSIONOffset: flatbuffers.Offset): void;
    static addImplementationCid(builder: flatbuffers.Builder, IMPLEMENTATION_CIDOffset: flatbuffers.Offset): void;
    static addImplementationSha256(builder: flatbuffers.Builder, IMPLEMENTATION_SHA256Offset: flatbuffers.Offset): void;
    static addCodeSha256(builder: flatbuffers.Builder, CODE_SHA256Offset: flatbuffers.Offset): void;
    static addTraceId(builder: flatbuffers.Builder, TRACE_IDOffset: flatbuffers.Offset): void;
    static addBasis(builder: flatbuffers.Builder, BASIS: xrcBasis): void;
    static addStatus(builder: flatbuffers.Builder, STATUS: xrcStatus): void;
    static addHasStatusCode(builder: flatbuffers.Builder, HAS_STATUS_CODE: boolean): void;
    static addStatusCode(builder: flatbuffers.Builder, STATUS_CODE: number): void;
    static addFailureCode(builder: flatbuffers.Builder, FAILURE_CODEOffset: flatbuffers.Offset): void;
    static addStartedAt(builder: flatbuffers.Builder, STARTED_ATOffset: flatbuffers.Offset): void;
    static addEndedAt(builder: flatbuffers.Builder, ENDED_ATOffset: flatbuffers.Offset): void;
    static addDurationMs(builder: flatbuffers.Builder, DURATION_MS: number): void;
    static addInputs(builder: flatbuffers.Builder, INPUTSOffset: flatbuffers.Offset): void;
    static createInputsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startInputsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addOutputs(builder: flatbuffers.Builder, OUTPUTSOffset: flatbuffers.Offset): void;
    static createOutputsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startOutputsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addConfiguration(builder: flatbuffers.Builder, CONFIGURATIONOffset: flatbuffers.Offset): void;
    static addSelectionBasis(builder: flatbuffers.Builder, SELECTION_BASISOffset: flatbuffers.Offset): void;
    static addEvidence(builder: flatbuffers.Builder, EVIDENCEOffset: flatbuffers.Offset): void;
    static createEvidenceVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startEvidenceVector(builder: flatbuffers.Builder, numElems: number): void;
    static endXRCStep(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): XRCStepT;
    unpackTo(_o: XRCStepT): void;
}
export declare class XRCStepT implements flatbuffers.IGeneratedObject {
    STEP_ID: string | Uint8Array | null;
    PARENT_STEP_ID: string | Uint8Array | null;
    SUPERSEDES_STEP_ID: string | Uint8Array | null;
    ACTOR_ID: string | Uint8Array | null;
    KIND: xrcStepKind;
    METHOD_ID: string | Uint8Array | null;
    IMPLEMENTATION_ID: string | Uint8Array | null;
    IMPLEMENTATION_VERSION: string | Uint8Array | null;
    IMPLEMENTATION_CID: string | Uint8Array | null;
    IMPLEMENTATION_SHA256: string | Uint8Array | null;
    CODE_SHA256: string | Uint8Array | null;
    TRACE_ID: string | Uint8Array | null;
    BASIS: xrcBasis;
    STATUS: xrcStatus;
    HAS_STATUS_CODE: boolean;
    STATUS_CODE: number;
    FAILURE_CODE: string | Uint8Array | null;
    STARTED_AT: string | Uint8Array | null;
    ENDED_AT: string | Uint8Array | null;
    DURATION_MS: number;
    INPUTS: (XRCArtifactT)[];
    OUTPUTS: (XRCArtifactT)[];
    CONFIGURATION: XRCArtifactT | null;
    SELECTION_BASIS: string | Uint8Array | null;
    EVIDENCE: (XRCArtifactT)[];
    constructor(STEP_ID?: string | Uint8Array | null, PARENT_STEP_ID?: string | Uint8Array | null, SUPERSEDES_STEP_ID?: string | Uint8Array | null, ACTOR_ID?: string | Uint8Array | null, KIND?: xrcStepKind, METHOD_ID?: string | Uint8Array | null, IMPLEMENTATION_ID?: string | Uint8Array | null, IMPLEMENTATION_VERSION?: string | Uint8Array | null, IMPLEMENTATION_CID?: string | Uint8Array | null, IMPLEMENTATION_SHA256?: string | Uint8Array | null, CODE_SHA256?: string | Uint8Array | null, TRACE_ID?: string | Uint8Array | null, BASIS?: xrcBasis, STATUS?: xrcStatus, HAS_STATUS_CODE?: boolean, STATUS_CODE?: number, FAILURE_CODE?: string | Uint8Array | null, STARTED_AT?: string | Uint8Array | null, ENDED_AT?: string | Uint8Array | null, DURATION_MS?: number, INPUTS?: (XRCArtifactT)[], OUTPUTS?: (XRCArtifactT)[], CONFIGURATION?: XRCArtifactT | null, SELECTION_BASIS?: string | Uint8Array | null, EVIDENCE?: (XRCArtifactT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=XRCStep.d.ts.map