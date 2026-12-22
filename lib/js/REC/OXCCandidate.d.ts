import * as flatbuffers from 'flatbuffers';
import { OXCParameters, OXCParametersT } from './OXCParameters.js';
/**
 * One candidate of one explanation, in the order it was sent to be flown.
 */
export declare class OXCCandidate implements flatbuffers.IUnpackableObject<OXCCandidateT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OXCCandidate;
    static getRootAsOXCCandidate(bb: flatbuffers.ByteBuffer, obj?: OXCCandidate): OXCCandidate;
    static getSizePrefixedRootAsOXCCandidate(bb: flatbuffers.ByteBuffer, obj?: OXCCandidate): OXCCandidate;
    CANDIDATE_ID(): string | null;
    CANDIDATE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Empty for a flight of the error model, which explains nothing.
     */
    EXPLANATION_ID(): string | null;
    EXPLANATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    PARAMETERS(obj?: OXCParameters): OXCParameters | null;
    /**
     * Chi-square on the fit arc; NaN until flown.
     */
    FIT_CHI2(): number;
    /**
     * Why the propagator refused it; empty otherwise.
     */
    REFUSAL(): string | null;
    REFUSAL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The round it was tried in, from 1.
     */
    ROUND(): number;
    static startOXCCandidate(builder: flatbuffers.Builder): void;
    static addCandidateId(builder: flatbuffers.Builder, CANDIDATE_IDOffset: flatbuffers.Offset): void;
    static addExplanationId(builder: flatbuffers.Builder, EXPLANATION_IDOffset: flatbuffers.Offset): void;
    static addParameters(builder: flatbuffers.Builder, PARAMETERSOffset: flatbuffers.Offset): void;
    static addFitChi2(builder: flatbuffers.Builder, FIT_CHI2: number): void;
    static addRefusal(builder: flatbuffers.Builder, REFUSALOffset: flatbuffers.Offset): void;
    static addRound(builder: flatbuffers.Builder, ROUND: number): void;
    static endOXCCandidate(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): OXCCandidateT;
    unpackTo(_o: OXCCandidateT): void;
}
export declare class OXCCandidateT implements flatbuffers.IGeneratedObject {
    CANDIDATE_ID: string | Uint8Array | null;
    EXPLANATION_ID: string | Uint8Array | null;
    PARAMETERS: OXCParametersT | null;
    FIT_CHI2: number;
    REFUSAL: string | Uint8Array | null;
    ROUND: number;
    constructor(CANDIDATE_ID?: string | Uint8Array | null, EXPLANATION_ID?: string | Uint8Array | null, PARAMETERS?: OXCParametersT | null, FIT_CHI2?: number, REFUSAL?: string | Uint8Array | null, ROUND?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OXCCandidate.d.ts.map