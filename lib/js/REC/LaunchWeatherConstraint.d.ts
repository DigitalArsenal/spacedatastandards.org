import * as flatbuffers from 'flatbuffers';
import { LaunchWeatherCriterionType } from './LaunchWeatherCriterionType.js';
import { LaunchWeatherResult } from './LaunchWeatherResult.js';
/**
 * One weather criterion of the launch and one evaluation of it. NaN means not
 * stated.
 */
export declare class LaunchWeatherConstraint implements flatbuffers.IUnpackableObject<LaunchWeatherConstraintT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): LaunchWeatherConstraint;
    static getRootAsLaunchWeatherConstraint(bb: flatbuffers.ByteBuffer, obj?: LaunchWeatherConstraint): LaunchWeatherConstraint;
    static getSizePrefixedRootAsLaunchWeatherConstraint(bb: flatbuffers.ByteBuffer, obj?: LaunchWeatherConstraint): LaunchWeatherConstraint;
    /**
     * Identifier, unique in the record.
     */
    CONSTRAINT_ID(): string | null;
    CONSTRAINT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * What it is about.
     */
    CRITERION_TYPE(): LaunchWeatherCriterionType;
    /**
     * Heights it covers, meters above mean sea level.
     */
    ALT_MIN_M(): number;
    ALT_MAX_M(): number;
    /**
     * The limit, in THRESHOLD_UNITS.
     */
    THRESHOLD_VALUE(): number;
    /**
     * Unit of THRESHOLD_VALUE and EVALUATED_VALUE, such as "m/s".
     */
    THRESHOLD_UNITS(): string | null;
    THRESHOLD_UNITS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The measured or forecast value, in THRESHOLD_UNITS.
     */
    EVALUATED_VALUE(): number;
    /**
     * When it was evaluated, RFC 3339 UTC.
     */
    EVALUATION_EPOCH(): string | null;
    EVALUATION_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The outcome. A launch operator can state it without its limit.
     */
    RESULT(): LaunchWeatherResult;
    /**
     * True when the operator or the range published the limit. False: the limit
     * is assumed, or not stated.
     */
    THRESHOLD_PUBLISHED(): boolean;
    /**
     * $WTH.ID of the sounding or profile behind EVALUATED_VALUE.
     */
    SOURCE_SOUNDING_ID(): string | null;
    SOURCE_SOUNDING_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Who states the outcome, and where.
     */
    PROVENANCE(): string | null;
    PROVENANCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startLaunchWeatherConstraint(builder: flatbuffers.Builder): void;
    static addConstraintId(builder: flatbuffers.Builder, CONSTRAINT_IDOffset: flatbuffers.Offset): void;
    static addCriterionType(builder: flatbuffers.Builder, CRITERION_TYPE: LaunchWeatherCriterionType): void;
    static addAltMinM(builder: flatbuffers.Builder, ALT_MIN_M: number): void;
    static addAltMaxM(builder: flatbuffers.Builder, ALT_MAX_M: number): void;
    static addThresholdValue(builder: flatbuffers.Builder, THRESHOLD_VALUE: number): void;
    static addThresholdUnits(builder: flatbuffers.Builder, THRESHOLD_UNITSOffset: flatbuffers.Offset): void;
    static addEvaluatedValue(builder: flatbuffers.Builder, EVALUATED_VALUE: number): void;
    static addEvaluationEpoch(builder: flatbuffers.Builder, EVALUATION_EPOCHOffset: flatbuffers.Offset): void;
    static addResult(builder: flatbuffers.Builder, RESULT: LaunchWeatherResult): void;
    static addThresholdPublished(builder: flatbuffers.Builder, THRESHOLD_PUBLISHED: boolean): void;
    static addSourceSoundingId(builder: flatbuffers.Builder, SOURCE_SOUNDING_IDOffset: flatbuffers.Offset): void;
    static addProvenance(builder: flatbuffers.Builder, PROVENANCEOffset: flatbuffers.Offset): void;
    static endLaunchWeatherConstraint(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createLaunchWeatherConstraint(builder: flatbuffers.Builder, CONSTRAINT_IDOffset: flatbuffers.Offset, CRITERION_TYPE: LaunchWeatherCriterionType, ALT_MIN_M: number, ALT_MAX_M: number, THRESHOLD_VALUE: number, THRESHOLD_UNITSOffset: flatbuffers.Offset, EVALUATED_VALUE: number, EVALUATION_EPOCHOffset: flatbuffers.Offset, RESULT: LaunchWeatherResult, THRESHOLD_PUBLISHED: boolean, SOURCE_SOUNDING_IDOffset: flatbuffers.Offset, PROVENANCEOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): LaunchWeatherConstraintT;
    unpackTo(_o: LaunchWeatherConstraintT): void;
}
export declare class LaunchWeatherConstraintT implements flatbuffers.IGeneratedObject {
    CONSTRAINT_ID: string | Uint8Array | null;
    CRITERION_TYPE: LaunchWeatherCriterionType;
    ALT_MIN_M: number;
    ALT_MAX_M: number;
    THRESHOLD_VALUE: number;
    THRESHOLD_UNITS: string | Uint8Array | null;
    EVALUATED_VALUE: number;
    EVALUATION_EPOCH: string | Uint8Array | null;
    RESULT: LaunchWeatherResult;
    THRESHOLD_PUBLISHED: boolean;
    SOURCE_SOUNDING_ID: string | Uint8Array | null;
    PROVENANCE: string | Uint8Array | null;
    constructor(CONSTRAINT_ID?: string | Uint8Array | null, CRITERION_TYPE?: LaunchWeatherCriterionType, ALT_MIN_M?: number, ALT_MAX_M?: number, THRESHOLD_VALUE?: number, THRESHOLD_UNITS?: string | Uint8Array | null, EVALUATED_VALUE?: number, EVALUATION_EPOCH?: string | Uint8Array | null, RESULT?: LaunchWeatherResult, THRESHOLD_PUBLISHED?: boolean, SOURCE_SOUNDING_ID?: string | Uint8Array | null, PROVENANCE?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=LaunchWeatherConstraint.d.ts.map