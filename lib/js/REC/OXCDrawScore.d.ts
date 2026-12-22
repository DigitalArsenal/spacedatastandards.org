import * as flatbuffers from 'flatbuffers';
import { OXCDrawTerm, OXCDrawTermT } from './OXCDrawTerm.js';
/**
 * A scored set of draws.
 */
export declare class OXCDrawScore implements flatbuffers.IUnpackableObject<OXCDrawScoreT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OXCDrawScore;
    static getRootAsOXCDrawScore(bb: flatbuffers.ByteBuffer, obj?: OXCDrawScore): OXCDrawScore;
    static getSizePrefixedRootAsOXCDrawScore(bb: flatbuffers.ByteBuffer, obj?: OXCDrawScore): OXCDrawScore;
    ARC_ID(): string | null;
    ARC_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Natural log of the normalized weighted Gaussian mixture density.
     */
    LOG_SCORE(): number;
    /**
     * Effective number of draws, before and after the observation.
     */
    PRIOR_EFFECTIVE_SAMPLE_SIZE(): number;
    POSTERIOR_EFFECTIVE_SAMPLE_SIZE(): number;
    SAMPLE_IDS(index: number): string;
    SAMPLE_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    sampleIdsLength(): number;
    PERIODS(index: number): number | null;
    periodsLength(): number;
    periodsArray(): Float64Array | null;
    TERMS(index: number, obj?: OXCDrawTerm): OXCDrawTerm | null;
    termsLength(): number;
    static startOXCDrawScore(builder: flatbuffers.Builder): void;
    static addArcId(builder: flatbuffers.Builder, ARC_IDOffset: flatbuffers.Offset): void;
    static addLogScore(builder: flatbuffers.Builder, LOG_SCORE: number): void;
    static addPriorEffectiveSampleSize(builder: flatbuffers.Builder, PRIOR_EFFECTIVE_SAMPLE_SIZE: number): void;
    static addPosteriorEffectiveSampleSize(builder: flatbuffers.Builder, POSTERIOR_EFFECTIVE_SAMPLE_SIZE: number): void;
    static addSampleIds(builder: flatbuffers.Builder, SAMPLE_IDSOffset: flatbuffers.Offset): void;
    static createSampleIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSampleIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addPeriods(builder: flatbuffers.Builder, PERIODSOffset: flatbuffers.Offset): void;
    static createPeriodsVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createPeriodsVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startPeriodsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addTerms(builder: flatbuffers.Builder, TERMSOffset: flatbuffers.Offset): void;
    static createTermsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startTermsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endOXCDrawScore(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createOXCDrawScore(builder: flatbuffers.Builder, ARC_IDOffset: flatbuffers.Offset, LOG_SCORE: number, PRIOR_EFFECTIVE_SAMPLE_SIZE: number, POSTERIOR_EFFECTIVE_SAMPLE_SIZE: number, SAMPLE_IDSOffset: flatbuffers.Offset, PERIODSOffset: flatbuffers.Offset, TERMSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): OXCDrawScoreT;
    unpackTo(_o: OXCDrawScoreT): void;
}
export declare class OXCDrawScoreT implements flatbuffers.IGeneratedObject {
    ARC_ID: string | Uint8Array | null;
    LOG_SCORE: number;
    PRIOR_EFFECTIVE_SAMPLE_SIZE: number;
    POSTERIOR_EFFECTIVE_SAMPLE_SIZE: number;
    SAMPLE_IDS: (string)[];
    PERIODS: (number)[];
    TERMS: (OXCDrawTermT)[];
    constructor(ARC_ID?: string | Uint8Array | null, LOG_SCORE?: number, PRIOR_EFFECTIVE_SAMPLE_SIZE?: number, POSTERIOR_EFFECTIVE_SAMPLE_SIZE?: number, SAMPLE_IDS?: (string)[], PERIODS?: (number)[], TERMS?: (OXCDrawTermT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OXCDrawScore.d.ts.map