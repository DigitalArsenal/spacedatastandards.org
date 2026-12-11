import * as flatbuffers from 'flatbuffers';
import { XMTAvailableContent, XMTAvailableContentT } from './XMTAvailableContent.js';
import { XMTCausalTuningCandidate, XMTCausalTuningCandidateT } from './XMTCausalTuningCandidate.js';
/**
 * Typed output of the registered tuning procedure, supplied as a separate
 * $XMT CAUSAL_FREEZE record. The consumer admits its producer and verifies
 * exact bound rule/selector/inputs and the frozen output before enabling
 * object scoring; caller-provided pass flags alone are not qualification.
 * The selected minimum is the largest passing predeclared candidate.
 * This freeze is not a held-out validation verdict and cannot enable
 * CATRecommendation.MEASURED.
 */
export declare class XMTCausalFreeze implements flatbuffers.IUnpackableObject<XMTCausalFreezeT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): XMTCausalFreeze;
    static getRootAsXMTCausalFreeze(bb: flatbuffers.ByteBuffer, obj?: XMTCausalFreeze): XMTCausalFreeze;
    static getSizePrefixedRootAsXMTCausalFreeze(bb: flatbuffers.ByteBuffer, obj?: XMTCausalFreeze): XMTCausalFreeze;
    PROTOCOL(): string | null;
    PROTOCOL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    FROZEN_AT_MS(): bigint;
    RULE(obj?: XMTAvailableContent): XMTAvailableContent | null;
    SELECTOR(obj?: XMTAvailableContent): XMTAvailableContent | null;
    PRODUCER(obj?: XMTAvailableContent): XMTAvailableContent | null;
    INPUTS(index: number, obj?: XMTAvailableContent): XMTAvailableContent | null;
    inputsLength(): number;
    MIN_SAMPLES(): number;
    CANDIDATES(index: number, obj?: XMTCausalTuningCandidate): XMTCausalTuningCandidate | null;
    candidatesLength(): number;
    /**
     * SHA-256 of each bound object key encoded with the protocol's canonical
     * JSON string encoding (ASCII escapes, no whitespace). The check phase
     * must use disjoint objects; unknown/absent split evidence is ineligible.
     */
    TUNING_OBJECT_SHA256(index: number): string;
    TUNING_OBJECT_SHA256(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    tuningObjectSha256Length(): number;
    static startXMTCausalFreeze(builder: flatbuffers.Builder): void;
    static addProtocol(builder: flatbuffers.Builder, PROTOCOLOffset: flatbuffers.Offset): void;
    static addFrozenAtMs(builder: flatbuffers.Builder, FROZEN_AT_MS: bigint): void;
    static addRule(builder: flatbuffers.Builder, RULEOffset: flatbuffers.Offset): void;
    static addSelector(builder: flatbuffers.Builder, SELECTOROffset: flatbuffers.Offset): void;
    static addProducer(builder: flatbuffers.Builder, PRODUCEROffset: flatbuffers.Offset): void;
    static addInputs(builder: flatbuffers.Builder, INPUTSOffset: flatbuffers.Offset): void;
    static createInputsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startInputsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMinSamples(builder: flatbuffers.Builder, MIN_SAMPLES: number): void;
    static addCandidates(builder: flatbuffers.Builder, CANDIDATESOffset: flatbuffers.Offset): void;
    static createCandidatesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startCandidatesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addTuningObjectSha256(builder: flatbuffers.Builder, TUNING_OBJECT_SHA256Offset: flatbuffers.Offset): void;
    static createTuningObjectSha256Vector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startTuningObjectSha256Vector(builder: flatbuffers.Builder, numElems: number): void;
    static endXMTCausalFreeze(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): XMTCausalFreezeT;
    unpackTo(_o: XMTCausalFreezeT): void;
}
export declare class XMTCausalFreezeT implements flatbuffers.IGeneratedObject {
    PROTOCOL: string | Uint8Array | null;
    FROZEN_AT_MS: bigint;
    RULE: XMTAvailableContentT | null;
    SELECTOR: XMTAvailableContentT | null;
    PRODUCER: XMTAvailableContentT | null;
    INPUTS: (XMTAvailableContentT)[];
    MIN_SAMPLES: number;
    CANDIDATES: (XMTCausalTuningCandidateT)[];
    TUNING_OBJECT_SHA256: (string)[];
    constructor(PROTOCOL?: string | Uint8Array | null, FROZEN_AT_MS?: bigint, RULE?: XMTAvailableContentT | null, SELECTOR?: XMTAvailableContentT | null, PRODUCER?: XMTAvailableContentT | null, INPUTS?: (XMTAvailableContentT)[], MIN_SAMPLES?: number, CANDIDATES?: (XMTCausalTuningCandidateT)[], TUNING_OBJECT_SHA256?: (string)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=XMTCausalFreeze.d.ts.map