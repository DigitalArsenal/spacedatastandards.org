import * as flatbuffers from 'flatbuffers';
import { OXCCandidate, OXCCandidateT } from './OXCCandidate.js';
import { OXCEarlierArc, OXCEarlierArcT } from './OXCEarlierArc.js';
import { OXCErrorModel, OXCErrorModelT } from './OXCErrorModel.js';
import { OXCExplanationScore, OXCExplanationScoreT } from './OXCExplanationScore.js';
import { OXCSearch, OXCSearchT } from './OXCSearch.js';
import { OXCSpaceWeather, OXCSpaceWeatherT } from './OXCSpaceWeather.js';
import { OXCStartFit, OXCStartFitT } from './OXCStartFit.js';
import { RFM, RFMT } from './RFM.js';
import { XRCArtifact, XRCArtifactT } from './XRCArtifact.js';
import { oxcOutcome } from './oxcOutcome.js';
import { oxcRunStatus } from './oxcRunStatus.js';
/**
 * The comparison of a set of explanations.
 */
export declare class OXCComparison implements flatbuffers.IUnpackableObject<OXCComparisonT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OXCComparison;
    static getRootAsOXCComparison(bb: flatbuffers.ByteBuffer, obj?: OXCComparison): OXCComparison;
    static getSizePrefixedRootAsOXCComparison(bb: flatbuffers.ByteBuffer, obj?: OXCComparison): OXCComparison;
    RUN_STATUS(): oxcRunStatus;
    OUTCOME(): oxcOutcome;
    /**
     * EXPLANATION_ID of the resolved explanation; empty for any other outcome.
     */
    SELECTED_ID(): string | null;
    SELECTED_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * BIC of the second best explanation less that of the best.
     */
    FIT_MARGIN_BIC(): number;
    /**
     * Smallest margin that resolves an explanation.
     */
    MIN_BIC_MARGIN(): number;
    /**
     * Smallest upper tail of the fit arc that counts as a fit.
     */
    MINIMUM_FIT_TAIL(): number;
    /**
     * 1-sigma error of the predictions themselves, added in quadrature to
     * every observation's covariance: each position axis (km) and each
     * velocity axis (km/s).
     */
    MODEL_SIGMA_POSITION_KM(): number;
    MODEL_SIGMA_VELOCITY_KM_S(): number;
    NORAD_CAT_ID(): number;
    OBJECT_ID(): string | null;
    OBJECT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    OBJECT_NAME(): string | null;
    OBJECT_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The cutoff: observations up to it are fitted, later ones are held out.
     */
    DECISION_TIME(): string | null;
    DECISION_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    FIT_START(): string | null;
    FIT_START(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    FIT_STOP(): string | null;
    FIT_STOP(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    HOLDOUT_START(): string | null;
    HOLDOUT_START(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    HOLDOUT_STOP(): string | null;
    HOLDOUT_STOP(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Frame of the states scored.
     */
    REFERENCE_FRAME(obj?: RFM): RFM | null;
    /**
     * Epoch of the orbit record every candidate starts from; empty when the
     * predictions were supplied.
     */
    BASE_EPOCH(): string | null;
    BASE_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * EXPLANATION_IDs, best first, by BIC on the fit arc.
     */
    FIT_RANKING(index: number): string;
    FIT_RANKING(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    fitRankingLength(): number;
    /**
     * EXPLANATION_IDs, best first, by chi-square on the holdout.
     */
    HOLDOUT_RANKING(index: number): string;
    HOLDOUT_RANKING(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    holdoutRankingLength(): number;
    /**
     * In the order the explanations were given.
     */
    SCORES(index: number, obj?: OXCExplanationScore): OXCExplanationScore | null;
    scoresLength(): number;
    CANDIDATES(index: number, obj?: OXCCandidate): OXCCandidate | null;
    candidatesLength(): number;
    /**
     * The records read, each by the SHA-256 and CID of its bytes.
     */
    INPUTS(index: number, obj?: XRCArtifact): XRCArtifact | null;
    inputsLength(): number;
    /**
     * What the comparison as a whole does not show, in plain words.
     */
    NON_CLAIMS(index: number): string;
    NON_CLAIMS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    nonClaimsLength(): number;
    /**
     * The error model whose sigmas per axis are the two above.
     */
    ERROR_MODEL(obj?: OXCErrorModel): OXCErrorModel | null;
    SEARCH(obj?: OXCSearch): OXCSearch | null;
    /**
     * CANDIDATE_IDs to fly next, in order. Empty unless RUN_STATUS is
     * NEEDS_PROPAGATION. Their trajectories are returned after all earlier
     * ones, in the order of CANDIDATES.
     */
    FLY_NEXT(index: number): string;
    FLY_NEXT(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    flyNextLength(): number;
    /**
     * EXPLANATION_IDs the producer can compare and did not. OUTCOME says
     * nothing about them. Empty when all were compared, and when the predictions
     * were supplied.
     */
    NOT_COMPARED(index: number): string;
    NOT_COMPARED(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    notComparedLength(): number;
    /**
     * Absent when the orbit record carries no fit statistics: its quality is
     * then unknown.
     */
    START_FIT(obj?: OXCStartFit): OXCStartFit | null;
    /**
     * Absent when the predictions were supplied.
     */
    SPACE_WEATHER(obj?: OXCSpaceWeather): OXCSpaceWeather | null;
    /**
     * Absent when no earlier arc was given: the stated errors are then untested
     * on this object.
     */
    EARLIER_ARC(obj?: OXCEarlierArc): OXCEarlierArc | null;
    static startOXCComparison(builder: flatbuffers.Builder): void;
    static addRunStatus(builder: flatbuffers.Builder, RUN_STATUS: oxcRunStatus): void;
    static addOutcome(builder: flatbuffers.Builder, OUTCOME: oxcOutcome): void;
    static addSelectedId(builder: flatbuffers.Builder, SELECTED_IDOffset: flatbuffers.Offset): void;
    static addFitMarginBic(builder: flatbuffers.Builder, FIT_MARGIN_BIC: number): void;
    static addMinBicMargin(builder: flatbuffers.Builder, MIN_BIC_MARGIN: number): void;
    static addMinimumFitTail(builder: flatbuffers.Builder, MINIMUM_FIT_TAIL: number): void;
    static addModelSigmaPositionKm(builder: flatbuffers.Builder, MODEL_SIGMA_POSITION_KM: number): void;
    static addModelSigmaVelocityKmS(builder: flatbuffers.Builder, MODEL_SIGMA_VELOCITY_KM_S: number): void;
    static addNoradCatId(builder: flatbuffers.Builder, NORAD_CAT_ID: number): void;
    static addObjectId(builder: flatbuffers.Builder, OBJECT_IDOffset: flatbuffers.Offset): void;
    static addObjectName(builder: flatbuffers.Builder, OBJECT_NAMEOffset: flatbuffers.Offset): void;
    static addDecisionTime(builder: flatbuffers.Builder, DECISION_TIMEOffset: flatbuffers.Offset): void;
    static addFitStart(builder: flatbuffers.Builder, FIT_STARTOffset: flatbuffers.Offset): void;
    static addFitStop(builder: flatbuffers.Builder, FIT_STOPOffset: flatbuffers.Offset): void;
    static addHoldoutStart(builder: flatbuffers.Builder, HOLDOUT_STARTOffset: flatbuffers.Offset): void;
    static addHoldoutStop(builder: flatbuffers.Builder, HOLDOUT_STOPOffset: flatbuffers.Offset): void;
    static addReferenceFrame(builder: flatbuffers.Builder, REFERENCE_FRAMEOffset: flatbuffers.Offset): void;
    static addBaseEpoch(builder: flatbuffers.Builder, BASE_EPOCHOffset: flatbuffers.Offset): void;
    static addFitRanking(builder: flatbuffers.Builder, FIT_RANKINGOffset: flatbuffers.Offset): void;
    static createFitRankingVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startFitRankingVector(builder: flatbuffers.Builder, numElems: number): void;
    static addHoldoutRanking(builder: flatbuffers.Builder, HOLDOUT_RANKINGOffset: flatbuffers.Offset): void;
    static createHoldoutRankingVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startHoldoutRankingVector(builder: flatbuffers.Builder, numElems: number): void;
    static addScores(builder: flatbuffers.Builder, SCORESOffset: flatbuffers.Offset): void;
    static createScoresVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startScoresVector(builder: flatbuffers.Builder, numElems: number): void;
    static addCandidates(builder: flatbuffers.Builder, CANDIDATESOffset: flatbuffers.Offset): void;
    static createCandidatesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startCandidatesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addInputs(builder: flatbuffers.Builder, INPUTSOffset: flatbuffers.Offset): void;
    static createInputsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startInputsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addNonClaims(builder: flatbuffers.Builder, NON_CLAIMSOffset: flatbuffers.Offset): void;
    static createNonClaimsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startNonClaimsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addErrorModel(builder: flatbuffers.Builder, ERROR_MODELOffset: flatbuffers.Offset): void;
    static addSearch(builder: flatbuffers.Builder, SEARCHOffset: flatbuffers.Offset): void;
    static addFlyNext(builder: flatbuffers.Builder, FLY_NEXTOffset: flatbuffers.Offset): void;
    static createFlyNextVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startFlyNextVector(builder: flatbuffers.Builder, numElems: number): void;
    static addNotCompared(builder: flatbuffers.Builder, NOT_COMPAREDOffset: flatbuffers.Offset): void;
    static createNotComparedVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startNotComparedVector(builder: flatbuffers.Builder, numElems: number): void;
    static addStartFit(builder: flatbuffers.Builder, START_FITOffset: flatbuffers.Offset): void;
    static addSpaceWeather(builder: flatbuffers.Builder, SPACE_WEATHEROffset: flatbuffers.Offset): void;
    static addEarlierArc(builder: flatbuffers.Builder, EARLIER_ARCOffset: flatbuffers.Offset): void;
    static endOXCComparison(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): OXCComparisonT;
    unpackTo(_o: OXCComparisonT): void;
}
export declare class OXCComparisonT implements flatbuffers.IGeneratedObject {
    RUN_STATUS: oxcRunStatus;
    OUTCOME: oxcOutcome;
    SELECTED_ID: string | Uint8Array | null;
    FIT_MARGIN_BIC: number;
    MIN_BIC_MARGIN: number;
    MINIMUM_FIT_TAIL: number;
    MODEL_SIGMA_POSITION_KM: number;
    MODEL_SIGMA_VELOCITY_KM_S: number;
    NORAD_CAT_ID: number;
    OBJECT_ID: string | Uint8Array | null;
    OBJECT_NAME: string | Uint8Array | null;
    DECISION_TIME: string | Uint8Array | null;
    FIT_START: string | Uint8Array | null;
    FIT_STOP: string | Uint8Array | null;
    HOLDOUT_START: string | Uint8Array | null;
    HOLDOUT_STOP: string | Uint8Array | null;
    REFERENCE_FRAME: RFMT | null;
    BASE_EPOCH: string | Uint8Array | null;
    FIT_RANKING: (string)[];
    HOLDOUT_RANKING: (string)[];
    SCORES: (OXCExplanationScoreT)[];
    CANDIDATES: (OXCCandidateT)[];
    INPUTS: (XRCArtifactT)[];
    NON_CLAIMS: (string)[];
    ERROR_MODEL: OXCErrorModelT | null;
    SEARCH: OXCSearchT | null;
    FLY_NEXT: (string)[];
    NOT_COMPARED: (string)[];
    START_FIT: OXCStartFitT | null;
    SPACE_WEATHER: OXCSpaceWeatherT | null;
    EARLIER_ARC: OXCEarlierArcT | null;
    constructor(RUN_STATUS?: oxcRunStatus, OUTCOME?: oxcOutcome, SELECTED_ID?: string | Uint8Array | null, FIT_MARGIN_BIC?: number, MIN_BIC_MARGIN?: number, MINIMUM_FIT_TAIL?: number, MODEL_SIGMA_POSITION_KM?: number, MODEL_SIGMA_VELOCITY_KM_S?: number, NORAD_CAT_ID?: number, OBJECT_ID?: string | Uint8Array | null, OBJECT_NAME?: string | Uint8Array | null, DECISION_TIME?: string | Uint8Array | null, FIT_START?: string | Uint8Array | null, FIT_STOP?: string | Uint8Array | null, HOLDOUT_START?: string | Uint8Array | null, HOLDOUT_STOP?: string | Uint8Array | null, REFERENCE_FRAME?: RFMT | null, BASE_EPOCH?: string | Uint8Array | null, FIT_RANKING?: (string)[], HOLDOUT_RANKING?: (string)[], SCORES?: (OXCExplanationScoreT)[], CANDIDATES?: (OXCCandidateT)[], INPUTS?: (XRCArtifactT)[], NON_CLAIMS?: (string)[], ERROR_MODEL?: OXCErrorModelT | null, SEARCH?: OXCSearchT | null, FLY_NEXT?: (string)[], NOT_COMPARED?: (string)[], START_FIT?: OXCStartFitT | null, SPACE_WEATHER?: OXCSpaceWeatherT | null, EARLIER_ARC?: OXCEarlierArcT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OXCComparison.d.ts.map