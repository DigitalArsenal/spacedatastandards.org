import * as flatbuffers from 'flatbuffers';
/**
 * One of the predeclared 5/10/20 minimum-count tuning candidates.
 * PASSED includes every registered cohort/day gate and requires a
 * nonzero OBJECT_DECISIONS count; group defaults alone do not exercise it.
 */
export declare class XMTCausalTuningCandidate implements flatbuffers.IUnpackableObject<XMTCausalTuningCandidateT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): XMTCausalTuningCandidate;
    static getRootAsXMTCausalTuningCandidate(bb: flatbuffers.ByteBuffer, obj?: XMTCausalTuningCandidate): XMTCausalTuningCandidate;
    static getSizePrefixedRootAsXMTCausalTuningCandidate(bb: flatbuffers.ByteBuffer, obj?: XMTCausalTuningCandidate): XMTCausalTuningCandidate;
    MIN_SAMPLES(): number;
    PASSED(): boolean;
    OBJECT_DECISIONS(): number;
    static startXMTCausalTuningCandidate(builder: flatbuffers.Builder): void;
    static addMinSamples(builder: flatbuffers.Builder, MIN_SAMPLES: number): void;
    static addPassed(builder: flatbuffers.Builder, PASSED: boolean): void;
    static addObjectDecisions(builder: flatbuffers.Builder, OBJECT_DECISIONS: number): void;
    static endXMTCausalTuningCandidate(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createXMTCausalTuningCandidate(builder: flatbuffers.Builder, MIN_SAMPLES: number, PASSED: boolean, OBJECT_DECISIONS: number): flatbuffers.Offset;
    unpack(): XMTCausalTuningCandidateT;
    unpackTo(_o: XMTCausalTuningCandidateT): void;
}
export declare class XMTCausalTuningCandidateT implements flatbuffers.IGeneratedObject {
    MIN_SAMPLES: number;
    PASSED: boolean;
    OBJECT_DECISIONS: number;
    constructor(MIN_SAMPLES?: number, PASSED?: boolean, OBJECT_DECISIONS?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=XMTCausalTuningCandidate.d.ts.map