import * as flatbuffers from 'flatbuffers';
/**
 * One prediction scored against one arc.
 */
export declare class OXCArcScore implements flatbuffers.IUnpackableObject<OXCArcScoreT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OXCArcScore;
    static getRootAsOXCArcScore(bb: flatbuffers.ByteBuffer, obj?: OXCArcScore): OXCArcScore;
    static getSizePrefixedRootAsOXCArcScore(bb: flatbuffers.ByteBuffer, obj?: OXCArcScore): OXCArcScore;
    EPOCH_COUNT(): number;
    /**
     * Scalar values scored, six per epoch.
     */
    VALUE_COUNT(): number;
    /**
     * Chi-square of the residuals under the arc's covariance.
     */
    CHI2(): number;
    /**
     * Probability of a chi-square at least this large when the prediction is
     * right, with VALUE_COUNT degrees of freedom.
     */
    UPPER_TAIL(): number;
    /**
     * Root mean square over the arc's x, y, z residuals, km.
     */
    RMS_POSITION_KM(): number;
    /**
     * Root mean square over the arc's x, y, z rate residuals, km/s.
     */
    RMS_VELOCITY_KM_S(): number;
    /**
     * Lowercase hex SHA-256 of the predicted states as little-endian doubles,
     * six per epoch in time order.
     */
    PREDICTION_SHA256(): string | null;
    PREDICTION_SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startOXCArcScore(builder: flatbuffers.Builder): void;
    static addEpochCount(builder: flatbuffers.Builder, EPOCH_COUNT: number): void;
    static addValueCount(builder: flatbuffers.Builder, VALUE_COUNT: number): void;
    static addChi2(builder: flatbuffers.Builder, CHI2: number): void;
    static addUpperTail(builder: flatbuffers.Builder, UPPER_TAIL: number): void;
    static addRmsPositionKm(builder: flatbuffers.Builder, RMS_POSITION_KM: number): void;
    static addRmsVelocityKmS(builder: flatbuffers.Builder, RMS_VELOCITY_KM_S: number): void;
    static addPredictionSha256(builder: flatbuffers.Builder, PREDICTION_SHA256Offset: flatbuffers.Offset): void;
    static endOXCArcScore(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createOXCArcScore(builder: flatbuffers.Builder, EPOCH_COUNT: number, VALUE_COUNT: number, CHI2: number, UPPER_TAIL: number, RMS_POSITION_KM: number, RMS_VELOCITY_KM_S: number, PREDICTION_SHA256Offset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): OXCArcScoreT;
    unpackTo(_o: OXCArcScoreT): void;
}
export declare class OXCArcScoreT implements flatbuffers.IGeneratedObject {
    EPOCH_COUNT: number;
    VALUE_COUNT: number;
    CHI2: number;
    UPPER_TAIL: number;
    RMS_POSITION_KM: number;
    RMS_VELOCITY_KM_S: number;
    PREDICTION_SHA256: string | Uint8Array | null;
    constructor(EPOCH_COUNT?: number, VALUE_COUNT?: number, CHI2?: number, UPPER_TAIL?: number, RMS_POSITION_KM?: number, RMS_VELOCITY_KM_S?: number, PREDICTION_SHA256?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OXCArcScore.d.ts.map