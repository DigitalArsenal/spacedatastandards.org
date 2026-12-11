import * as flatbuffers from 'flatbuffers';
import { XMTAvailableContent, XMTAvailableContentT } from './XMTAvailableContent.js';
import { XMTCausalProduct, XMTCausalProductT } from './XMTCausalProduct.js';
import { XMTRecordRef, XMTRecordRefT } from './XMTRecordRef.js';
import { xmtAccuracyOutcome } from './xmtAccuracyOutcome.js';
import { xmtAssessmentCategory } from './xmtAssessmentCategory.js';
import { xmtReferenceCategory } from './xmtReferenceCategory.js';
/**
 * One product's raw point error against one reference at TARGET_MS, with
 * actual acquisition and score-completion chronology. Scored rows require
 * finite nonnegative ERROR_3D_KM; other outcomes keep NaN and retain their
 * object/product/origin/target key. A missing record may be absent.
 * A Forecast requires TARGET_MS after PREDICTION_ORIGIN_MS, its product and
 * every prediction input available by origin, and reference availability
 * after origin. Score availability is no earlier than the reference,
 * scorer and scoring inputs. Unknown availability is ineligible. Nowcast
 * and Hindcast classifications stay explicit and are never pooled into
 * forecast evidence. Receipt claims must be established by the producer;
 * the presence of a content hash alone does not establish chronology.
 */
export declare class XMTCausalScore implements flatbuffers.IUnpackableObject<XMTCausalScoreT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): XMTCausalScore;
    static getRootAsXMTCausalScore(bb: flatbuffers.ByteBuffer, obj?: XMTCausalScore): XMTCausalScore;
    static getSizePrefixedRootAsXMTCausalScore(bb: flatbuffers.ByteBuffer, obj?: XMTCausalScore): XMTCausalScore;
    PREDICTION(obj?: XMTCausalProduct): XMTCausalProduct | null;
    PREDICTION_ORIGIN_MS(): bigint;
    TARGET_MS(): bigint;
    REFERENCE(obj?: XMTRecordRef): XMTRecordRef | null;
    REFERENCE_AVAILABLE_AT_MS(): bigint;
    REFERENCE_CLASS(): xmtReferenceCategory;
    /**
     * Required true for NextPublicSet: the producer verified that this is
     * the next public set at its own epoch, not merely a later available set.
     */
    NEXT_PUBLIC_SET(): boolean;
    ASSESSMENT(): xmtAssessmentCategory;
    OUTCOME(): xmtAccuracyOutcome;
    /**
     * Unrounded 3-D position norm, km. This is a point error, not daily RMS
     * or an aggregate. The registered position-error-m metric converts km
     * to m once at the reporting boundary; its measure is unchanged.
     */
    ERROR_3D_KM(): number;
    SCORE_AVAILABLE_AT_MS(): bigint;
    /**
     * Exact scoring artifact and all additional scoring configuration,
     * frame/transform and EOP inputs, each with its actual availability.
     */
    SCORER(obj?: XMTAvailableContent): XMTAvailableContent | null;
    SCORE_INPUTS(index: number, obj?: XMTAvailableContent): XMTAvailableContent | null;
    scoreInputsLength(): number;
    static startXMTCausalScore(builder: flatbuffers.Builder): void;
    static addPrediction(builder: flatbuffers.Builder, PREDICTIONOffset: flatbuffers.Offset): void;
    static addPredictionOriginMs(builder: flatbuffers.Builder, PREDICTION_ORIGIN_MS: bigint): void;
    static addTargetMs(builder: flatbuffers.Builder, TARGET_MS: bigint): void;
    static addReference(builder: flatbuffers.Builder, REFERENCEOffset: flatbuffers.Offset): void;
    static addReferenceAvailableAtMs(builder: flatbuffers.Builder, REFERENCE_AVAILABLE_AT_MS: bigint): void;
    static addReferenceClass(builder: flatbuffers.Builder, REFERENCE_CLASS: xmtReferenceCategory): void;
    static addNextPublicSet(builder: flatbuffers.Builder, NEXT_PUBLIC_SET: boolean): void;
    static addAssessment(builder: flatbuffers.Builder, ASSESSMENT: xmtAssessmentCategory): void;
    static addOutcome(builder: flatbuffers.Builder, OUTCOME: xmtAccuracyOutcome): void;
    static addError3DKm(builder: flatbuffers.Builder, ERROR_3D_KM: number): void;
    static addScoreAvailableAtMs(builder: flatbuffers.Builder, SCORE_AVAILABLE_AT_MS: bigint): void;
    static addScorer(builder: flatbuffers.Builder, SCOREROffset: flatbuffers.Offset): void;
    static addScoreInputs(builder: flatbuffers.Builder, SCORE_INPUTSOffset: flatbuffers.Offset): void;
    static createScoreInputsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startScoreInputsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endXMTCausalScore(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): XMTCausalScoreT;
    unpackTo(_o: XMTCausalScoreT): void;
}
export declare class XMTCausalScoreT implements flatbuffers.IGeneratedObject {
    PREDICTION: XMTCausalProductT | null;
    PREDICTION_ORIGIN_MS: bigint;
    TARGET_MS: bigint;
    REFERENCE: XMTRecordRefT | null;
    REFERENCE_AVAILABLE_AT_MS: bigint;
    REFERENCE_CLASS: xmtReferenceCategory;
    NEXT_PUBLIC_SET: boolean;
    ASSESSMENT: xmtAssessmentCategory;
    OUTCOME: xmtAccuracyOutcome;
    ERROR_3D_KM: number;
    SCORE_AVAILABLE_AT_MS: bigint;
    SCORER: XMTAvailableContentT | null;
    SCORE_INPUTS: (XMTAvailableContentT)[];
    constructor(PREDICTION?: XMTCausalProductT | null, PREDICTION_ORIGIN_MS?: bigint, TARGET_MS?: bigint, REFERENCE?: XMTRecordRefT | null, REFERENCE_AVAILABLE_AT_MS?: bigint, REFERENCE_CLASS?: xmtReferenceCategory, NEXT_PUBLIC_SET?: boolean, ASSESSMENT?: xmtAssessmentCategory, OUTCOME?: xmtAccuracyOutcome, ERROR_3D_KM?: number, SCORE_AVAILABLE_AT_MS?: bigint, SCORER?: XMTAvailableContentT | null, SCORE_INPUTS?: (XMTAvailableContentT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=XMTCausalScore.d.ts.map