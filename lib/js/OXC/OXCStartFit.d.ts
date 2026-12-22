import * as flatbuffers from 'flatbuffers';
/**
 * How well the orbit record fits the states it was made from, by the
 * statistics it carries (OCMFitStatistics of $OCM), against the errors stated
 * for this comparison: the observations' covariances, the two model sigmas and
 * the error model's rest covariance.
 */
export declare class OXCStartFit implements flatbuffers.IUnpackableObject<OXCStartFitT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OXCStartFit;
    static getRootAsOXCStartFit(bb: flatbuffers.ByteBuffer, obj?: OXCStartFit): OXCStartFit;
    static getSizePrefixedRootAsOXCStartFit(bb: flatbuffers.ByteBuffer, obj?: OXCStartFit): OXCStartFit;
    /**
     * States fitted, and parameters solved for.
     */
    STATE_COUNT(): number;
    PARAMETER_COUNT(): number;
    /**
     * The record says its fit converged.
     */
    CONVERGED(): boolean;
    /**
     * RMS of the fit's radial, in-track and cross-track position residuals, km.
     */
    RMS_RADIAL_KM(): number;
    RMS_IN_TRACK_KM(): number;
    RMS_CROSS_TRACK_KM(): number;
    /**
     * The stated 1-sigma errors along the same axes, km.
     */
    STATED_RADIAL_KM(): number;
    STATED_IN_TRACK_KM(): number;
    STATED_CROSS_TRACK_KM(): number;
    /**
     * STATE_COUNT times the sum of (RMS / stated error) squared.
     */
    CHI2(): number;
    /**
     * Probability of a chi-square at least this large when the stated errors are
     * right, with 3 STATE_COUNT less PARAMETER_COUNT degrees of freedom. Under
     * MINIMUM_FIT_TAIL the outcome is POOR_START_SET.
     */
    UPPER_TAIL(): number;
    static startOXCStartFit(builder: flatbuffers.Builder): void;
    static addStateCount(builder: flatbuffers.Builder, STATE_COUNT: number): void;
    static addParameterCount(builder: flatbuffers.Builder, PARAMETER_COUNT: number): void;
    static addConverged(builder: flatbuffers.Builder, CONVERGED: boolean): void;
    static addRmsRadialKm(builder: flatbuffers.Builder, RMS_RADIAL_KM: number): void;
    static addRmsInTrackKm(builder: flatbuffers.Builder, RMS_IN_TRACK_KM: number): void;
    static addRmsCrossTrackKm(builder: flatbuffers.Builder, RMS_CROSS_TRACK_KM: number): void;
    static addStatedRadialKm(builder: flatbuffers.Builder, STATED_RADIAL_KM: number): void;
    static addStatedInTrackKm(builder: flatbuffers.Builder, STATED_IN_TRACK_KM: number): void;
    static addStatedCrossTrackKm(builder: flatbuffers.Builder, STATED_CROSS_TRACK_KM: number): void;
    static addChi2(builder: flatbuffers.Builder, CHI2: number): void;
    static addUpperTail(builder: flatbuffers.Builder, UPPER_TAIL: number): void;
    static endOXCStartFit(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createOXCStartFit(builder: flatbuffers.Builder, STATE_COUNT: number, PARAMETER_COUNT: number, CONVERGED: boolean, RMS_RADIAL_KM: number, RMS_IN_TRACK_KM: number, RMS_CROSS_TRACK_KM: number, STATED_RADIAL_KM: number, STATED_IN_TRACK_KM: number, STATED_CROSS_TRACK_KM: number, CHI2: number, UPPER_TAIL: number): flatbuffers.Offset;
    unpack(): OXCStartFitT;
    unpackTo(_o: OXCStartFitT): void;
}
export declare class OXCStartFitT implements flatbuffers.IGeneratedObject {
    STATE_COUNT: number;
    PARAMETER_COUNT: number;
    CONVERGED: boolean;
    RMS_RADIAL_KM: number;
    RMS_IN_TRACK_KM: number;
    RMS_CROSS_TRACK_KM: number;
    STATED_RADIAL_KM: number;
    STATED_IN_TRACK_KM: number;
    STATED_CROSS_TRACK_KM: number;
    CHI2: number;
    UPPER_TAIL: number;
    constructor(STATE_COUNT?: number, PARAMETER_COUNT?: number, CONVERGED?: boolean, RMS_RADIAL_KM?: number, RMS_IN_TRACK_KM?: number, RMS_CROSS_TRACK_KM?: number, STATED_RADIAL_KM?: number, STATED_IN_TRACK_KM?: number, STATED_CROSS_TRACK_KM?: number, CHI2?: number, UPPER_TAIL?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OXCStartFit.d.ts.map