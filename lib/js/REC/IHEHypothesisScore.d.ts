import * as flatbuffers from 'flatbuffers';
import { iheHypothesisClass } from './iheHypothesisClass.js';
/**
 * One scored behavioral hypothesis.
 */
export declare class IHEHypothesisScore implements flatbuffers.IUnpackableObject<IHEHypothesisScoreT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): IHEHypothesisScore;
    static getRootAsIHEHypothesisScore(bb: flatbuffers.ByteBuffer, obj?: IHEHypothesisScore): IHEHypothesisScore;
    static getSizePrefixedRootAsIHEHypothesisScore(bb: flatbuffers.ByteBuffer, obj?: IHEHypothesisScore): IHEHypothesisScore;
    HYPOTHESIS_CLASS(): iheHypothesisClass;
    PRIOR_PROBABILITY(): number;
    POSTERIOR_PROBABILITY(): number;
    BAYES_FACTOR(): number;
    CONFIDENCE_LOWER_95(): number;
    CONFIDENCE_UPPER_95(): number;
    RATIONALE(): string | null;
    RATIONALE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    CITED_EVIDENCE_IDS(index: number): string;
    CITED_EVIDENCE_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    citedEvidenceIdsLength(): number;
    static startIHEHypothesisScore(builder: flatbuffers.Builder): void;
    static addHypothesisClass(builder: flatbuffers.Builder, HYPOTHESIS_CLASS: iheHypothesisClass): void;
    static addPriorProbability(builder: flatbuffers.Builder, PRIOR_PROBABILITY: number): void;
    static addPosteriorProbability(builder: flatbuffers.Builder, POSTERIOR_PROBABILITY: number): void;
    static addBayesFactor(builder: flatbuffers.Builder, BAYES_FACTOR: number): void;
    static addConfidenceLower95(builder: flatbuffers.Builder, CONFIDENCE_LOWER_95: number): void;
    static addConfidenceUpper95(builder: flatbuffers.Builder, CONFIDENCE_UPPER_95: number): void;
    static addRationale(builder: flatbuffers.Builder, RATIONALEOffset: flatbuffers.Offset): void;
    static addCitedEvidenceIds(builder: flatbuffers.Builder, CITED_EVIDENCE_IDSOffset: flatbuffers.Offset): void;
    static createCitedEvidenceIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startCitedEvidenceIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endIHEHypothesisScore(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createIHEHypothesisScore(builder: flatbuffers.Builder, HYPOTHESIS_CLASS: iheHypothesisClass, PRIOR_PROBABILITY: number, POSTERIOR_PROBABILITY: number, BAYES_FACTOR: number, CONFIDENCE_LOWER_95: number, CONFIDENCE_UPPER_95: number, RATIONALEOffset: flatbuffers.Offset, CITED_EVIDENCE_IDSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): IHEHypothesisScoreT;
    unpackTo(_o: IHEHypothesisScoreT): void;
}
export declare class IHEHypothesisScoreT implements flatbuffers.IGeneratedObject {
    HYPOTHESIS_CLASS: iheHypothesisClass;
    PRIOR_PROBABILITY: number;
    POSTERIOR_PROBABILITY: number;
    BAYES_FACTOR: number;
    CONFIDENCE_LOWER_95: number;
    CONFIDENCE_UPPER_95: number;
    RATIONALE: string | Uint8Array | null;
    CITED_EVIDENCE_IDS: (string)[];
    constructor(HYPOTHESIS_CLASS?: iheHypothesisClass, PRIOR_PROBABILITY?: number, POSTERIOR_PROBABILITY?: number, BAYES_FACTOR?: number, CONFIDENCE_LOWER_95?: number, CONFIDENCE_UPPER_95?: number, RATIONALE?: string | Uint8Array | null, CITED_EVIDENCE_IDS?: (string)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=IHEHypothesisScore.d.ts.map