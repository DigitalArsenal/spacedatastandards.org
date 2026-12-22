import * as flatbuffers from 'flatbuffers';
/**
 * Typed geometric inter-satellite separation verification evidence for a
 * multi-body relay design (e.g., rejecting coincident or colliding relays).
 */
export declare class ACHSeparationEvidence implements flatbuffers.IUnpackableObject<ACHSeparationEvidenceT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ACHSeparationEvidence;
    static getRootAsACHSeparationEvidence(bb: flatbuffers.ByteBuffer, obj?: ACHSeparationEvidence): ACHSeparationEvidence;
    static getSizePrefixedRootAsACHSeparationEvidence(bb: flatbuffers.ByteBuffer, obj?: ACHSeparationEvidence): ACHSeparationEvidence;
    /**
     * True when pairwise inter-satellite separation was evaluated.
     */
    CHECKED(): boolean;
    /**
     * True when the evaluated design satisfied both separation thresholds.
     */
    ACCEPTED(): boolean;
    /**
     * True when any satellite pair violated the minimum separation or coincided.
     */
    COLLIDING(): boolean;
    /**
     * Minimum 3D Euclidean pairwise separation attained over the study window, km.
     */
    MIN_SEPARATION_KM(): number;
    /**
     * Minimum central-body angular pairwise separation attained over the study window, degrees.
     */
    MIN_SEPARATION_DEG(): number;
    /**
     * Elapsed study time in seconds at which the minimum separation occurred.
     */
    WORST_TIME_S(): number;
    /**
     * ISO-8601 UTC epoch at which the minimum separation occurred.
     */
    WORST_EPOCH_UTC(): string | null;
    WORST_EPOCH_UTC(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Identifier of the first satellite in the worst-separation pair.
     */
    WORST_PAIR_A_ID(): string | null;
    WORST_PAIR_A_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Identifier of the second satellite in the worst-separation pair.
     */
    WORST_PAIR_B_ID(): string | null;
    WORST_PAIR_B_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Applied 3D separation threshold in km.
     */
    THRESHOLD_KM(): number;
    /**
     * Applied angular separation threshold in degrees.
     */
    THRESHOLD_DEG(): number;
    /**
     * Human-readable refusal reason when ACCEPTED is false; empty when accepted.
     */
    REJECTION_REASON(): string | null;
    REJECTION_REASON(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startACHSeparationEvidence(builder: flatbuffers.Builder): void;
    static addChecked(builder: flatbuffers.Builder, CHECKED: boolean): void;
    static addAccepted(builder: flatbuffers.Builder, ACCEPTED: boolean): void;
    static addColliding(builder: flatbuffers.Builder, COLLIDING: boolean): void;
    static addMinSeparationKm(builder: flatbuffers.Builder, MIN_SEPARATION_KM: number): void;
    static addMinSeparationDeg(builder: flatbuffers.Builder, MIN_SEPARATION_DEG: number): void;
    static addWorstTimeS(builder: flatbuffers.Builder, WORST_TIME_S: number): void;
    static addWorstEpochUtc(builder: flatbuffers.Builder, WORST_EPOCH_UTCOffset: flatbuffers.Offset): void;
    static addWorstPairAId(builder: flatbuffers.Builder, WORST_PAIR_A_IDOffset: flatbuffers.Offset): void;
    static addWorstPairBId(builder: flatbuffers.Builder, WORST_PAIR_B_IDOffset: flatbuffers.Offset): void;
    static addThresholdKm(builder: flatbuffers.Builder, THRESHOLD_KM: number): void;
    static addThresholdDeg(builder: flatbuffers.Builder, THRESHOLD_DEG: number): void;
    static addRejectionReason(builder: flatbuffers.Builder, REJECTION_REASONOffset: flatbuffers.Offset): void;
    static endACHSeparationEvidence(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createACHSeparationEvidence(builder: flatbuffers.Builder, CHECKED: boolean, ACCEPTED: boolean, COLLIDING: boolean, MIN_SEPARATION_KM: number, MIN_SEPARATION_DEG: number, WORST_TIME_S: number, WORST_EPOCH_UTCOffset: flatbuffers.Offset, WORST_PAIR_A_IDOffset: flatbuffers.Offset, WORST_PAIR_B_IDOffset: flatbuffers.Offset, THRESHOLD_KM: number, THRESHOLD_DEG: number, REJECTION_REASONOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ACHSeparationEvidenceT;
    unpackTo(_o: ACHSeparationEvidenceT): void;
}
export declare class ACHSeparationEvidenceT implements flatbuffers.IGeneratedObject {
    CHECKED: boolean;
    ACCEPTED: boolean;
    COLLIDING: boolean;
    MIN_SEPARATION_KM: number;
    MIN_SEPARATION_DEG: number;
    WORST_TIME_S: number;
    WORST_EPOCH_UTC: string | Uint8Array | null;
    WORST_PAIR_A_ID: string | Uint8Array | null;
    WORST_PAIR_B_ID: string | Uint8Array | null;
    THRESHOLD_KM: number;
    THRESHOLD_DEG: number;
    REJECTION_REASON: string | Uint8Array | null;
    constructor(CHECKED?: boolean, ACCEPTED?: boolean, COLLIDING?: boolean, MIN_SEPARATION_KM?: number, MIN_SEPARATION_DEG?: number, WORST_TIME_S?: number, WORST_EPOCH_UTC?: string | Uint8Array | null, WORST_PAIR_A_ID?: string | Uint8Array | null, WORST_PAIR_B_ID?: string | Uint8Array | null, THRESHOLD_KM?: number, THRESHOLD_DEG?: number, REJECTION_REASON?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ACHSeparationEvidence.d.ts.map