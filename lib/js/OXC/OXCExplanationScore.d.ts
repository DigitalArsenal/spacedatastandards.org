import * as flatbuffers from 'flatbuffers';
import { OXCArcScore, OXCArcScoreT } from './OXCArcScore.js';
import { OXCParameters, OXCParametersT } from './OXCParameters.js';
import { oxcCauseClass } from './oxcCauseClass.js';
import { oxcMechanism } from './oxcMechanism.js';
import { oxcSearchStop } from './oxcSearchStop.js';
/**
 * One explanation, at its best candidate on the fit arc.
 */
export declare class OXCExplanationScore implements flatbuffers.IUnpackableObject<OXCExplanationScoreT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OXCExplanationScore;
    static getRootAsOXCExplanationScore(bb: flatbuffers.ByteBuffer, obj?: OXCExplanationScore): OXCExplanationScore;
    static getSizePrefixedRootAsOXCExplanationScore(bb: flatbuffers.ByteBuffer, obj?: OXCExplanationScore): OXCExplanationScore;
    /**
     * Name used in the rankings, unique in the record, e.g. "impulsive".
     */
    EXPLANATION_ID(): string | null;
    EXPLANATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    MECHANISM(): oxcMechanism;
    CAUSE_CLASS(): oxcCauseClass;
    /**
     * Quantities varied to fit it.
     */
    PARAMETER_COUNT(): number;
    /**
     * Chi-square of the fit arc plus PARAMETER_COUNT times ln(VALUE_COUNT).
     */
    BIC(): number;
    /**
     * Candidates tried, and those the propagator refused.
     */
    CANDIDATE_COUNT(): number;
    REFUSED_COUNT(): number;
    /**
     * The chosen candidate's place in the explanation's own list, from 0.
     */
    CANDIDATE_INDEX(): number;
    PARAMETERS(obj?: OXCParameters): OXCParameters | null;
    FIT(obj?: OXCArcScore): OXCArcScore | null;
    /**
     * Scored after the ranking was fixed; it never changes it.
     */
    HOLDOUT(obj?: OXCArcScore): OXCArcScore | null;
    /**
     * What this explanation does not show, in plain words.
     */
    NON_CLAIMS(index: number): string;
    NON_CLAIMS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    nonClaimsLength(): number;
    /**
     * Rounds flown for this explanation, and why no more were.
     */
    ROUND_COUNT(): number;
    SEARCH_STOP(): oxcSearchStop;
    static startOXCExplanationScore(builder: flatbuffers.Builder): void;
    static addExplanationId(builder: flatbuffers.Builder, EXPLANATION_IDOffset: flatbuffers.Offset): void;
    static addMechanism(builder: flatbuffers.Builder, MECHANISM: oxcMechanism): void;
    static addCauseClass(builder: flatbuffers.Builder, CAUSE_CLASS: oxcCauseClass): void;
    static addParameterCount(builder: flatbuffers.Builder, PARAMETER_COUNT: number): void;
    static addBic(builder: flatbuffers.Builder, BIC: number): void;
    static addCandidateCount(builder: flatbuffers.Builder, CANDIDATE_COUNT: number): void;
    static addRefusedCount(builder: flatbuffers.Builder, REFUSED_COUNT: number): void;
    static addCandidateIndex(builder: flatbuffers.Builder, CANDIDATE_INDEX: number): void;
    static addParameters(builder: flatbuffers.Builder, PARAMETERSOffset: flatbuffers.Offset): void;
    static addFit(builder: flatbuffers.Builder, FITOffset: flatbuffers.Offset): void;
    static addHoldout(builder: flatbuffers.Builder, HOLDOUTOffset: flatbuffers.Offset): void;
    static addNonClaims(builder: flatbuffers.Builder, NON_CLAIMSOffset: flatbuffers.Offset): void;
    static createNonClaimsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startNonClaimsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRoundCount(builder: flatbuffers.Builder, ROUND_COUNT: number): void;
    static addSearchStop(builder: flatbuffers.Builder, SEARCH_STOP: oxcSearchStop): void;
    static endOXCExplanationScore(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): OXCExplanationScoreT;
    unpackTo(_o: OXCExplanationScoreT): void;
}
export declare class OXCExplanationScoreT implements flatbuffers.IGeneratedObject {
    EXPLANATION_ID: string | Uint8Array | null;
    MECHANISM: oxcMechanism;
    CAUSE_CLASS: oxcCauseClass;
    PARAMETER_COUNT: number;
    BIC: number;
    CANDIDATE_COUNT: number;
    REFUSED_COUNT: number;
    CANDIDATE_INDEX: number;
    PARAMETERS: OXCParametersT | null;
    FIT: OXCArcScoreT | null;
    HOLDOUT: OXCArcScoreT | null;
    NON_CLAIMS: (string)[];
    ROUND_COUNT: number;
    SEARCH_STOP: oxcSearchStop;
    constructor(EXPLANATION_ID?: string | Uint8Array | null, MECHANISM?: oxcMechanism, CAUSE_CLASS?: oxcCauseClass, PARAMETER_COUNT?: number, BIC?: number, CANDIDATE_COUNT?: number, REFUSED_COUNT?: number, CANDIDATE_INDEX?: number, PARAMETERS?: OXCParametersT | null, FIT?: OXCArcScoreT | null, HOLDOUT?: OXCArcScoreT | null, NON_CLAIMS?: (string)[], ROUND_COUNT?: number, SEARCH_STOP?: oxcSearchStop);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OXCExplanationScore.d.ts.map