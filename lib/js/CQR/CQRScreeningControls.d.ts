import * as flatbuffers from 'flatbuffers';
import { CQRVerifiedCovarianceProducer, CQRVerifiedCovarianceProducerT } from './CQRVerifiedCovarianceProducer.js';
import { TIMInstant, TIMInstantT } from './TIMInstant.js';
import { cqrProbabilityAlgorithm } from './cqrProbabilityAlgorithm.js';
import { cqrVolumeAnchor } from './cqrVolumeAnchor.js';
import { cqrVolumeGeometry } from './cqrVolumeGeometry.js';
/**
 * Explicit UTC search window and positive resolution, SI seconds/metres.
 */
export declare class CQRScreeningControls implements flatbuffers.IUnpackableObject<CQRScreeningControlsT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CQRScreeningControls;
    static getRootAsCQRScreeningControls(bb: flatbuffers.ByteBuffer, obj?: CQRScreeningControls): CQRScreeningControls;
    static getSizePrefixedRootAsCQRScreeningControls(bb: flatbuffers.ByteBuffer, obj?: CQRScreeningControls): CQRScreeningControls;
    START_EPOCH(obj?: TIMInstant): TIMInstant | null;
    DURATION_SECONDS(): number;
    THRESHOLD_M(): number;
    REQUESTED_WORKERS(): number;
    COARSE_STEP_SECONDS(): number;
    REFINEMENT_TOLERANCE_SECONDS(): number;
    COMBINED_RADIUS_M(): number;
    USE_KD_TREE(): boolean;
    USE_DYNAMIC_WINDOW(): boolean;
    USE_PERIGEE_FILTER(): boolean;
    /**
     * Optional progress cadence; PIV carries backpressure, not scientific data.
     */
    PROGRESS_INTERVAL_SECONDS(): number;
    /**
     * True when PROGRESS_INTERVAL_SECONDS carries a value; false means absent.
     */
    HAS_PROGRESS_INTERVAL_SECONDS(): boolean;
    ALGORITHM(): cqrProbabilityAlgorithm;
    /**
     * SPHERICAL uses THRESHOLD_M; other geometries use positive finite axes below.
     * Admit local minima of relative distance inside or on the selected volume.
     */
    SCREENING(): cqrVolumeGeometry;
    /**
     * RTN ellipsoid semi-axes or box half-widths, metres; ignored for SPHERICAL.
     */
    RADIAL_M(): number;
    IN_TRACK_M(): number;
    CROSS_TRACK_M(): number;
    /**
     * PRIMARY or SECONDARY selects that object's centre and RTN at each epoch:
     * R = unit(r), N = unit(r cross v), T = N cross R in EVALUATION_FRAME.
     * BOTH tests each object's volume independently and admits their union.
     * UNSPECIFIED is invalid; degenerate RTN axes are an error for non-spheres.
     */
    VOLUME_CENTER(): cqrVolumeAnchor;
    /**
     * Builds whose AP covariance a collision probability may use. An empty or
     * absent list means no collision probability from AP covariance.
     */
    VERIFIED_COVARIANCE_PRODUCERS(index: number, obj?: CQRVerifiedCovarianceProducer): CQRVerifiedCovarianceProducer | null;
    verifiedCovarianceProducersLength(): number;
    /**
     * When true and DENSITY_LOG_SIGMA > 0 with both objects supplying
     * DENSITY_SENSITIVITY_KM, apply common-mode density cross-covariance.
     */
    APPLY_DENSITY_CROSS_CORRELATION(): boolean;
    /**
     * Dimensionless 1-sigma common-mode log-density uncertainty (sigma_s); 0 disables.
     */
    DENSITY_LOG_SIGMA(): number;
    /**
     * When true, screening events omit per-event CONJUNCTION_MESSAGE,
     * PRIMARY_STATE, SECONDARY_STATE, PRIMARY_SIGMA_RTN_M, and
     * SECONDARY_SIGMA_RTN_M payloads while preserving object IDs, names,
     * NORAD catalog numbers, TCA, miss distance, relative speed, probability
     * value and kind, dilution threshold, covariance basis, and RTN relative
     * position and velocity. Default false preserves full per-event details.
     */
    OMIT_EVENT_DETAILS(): boolean;
    static startCQRScreeningControls(builder: flatbuffers.Builder): void;
    static addStartEpoch(builder: flatbuffers.Builder, START_EPOCHOffset: flatbuffers.Offset): void;
    static addDurationSeconds(builder: flatbuffers.Builder, DURATION_SECONDS: number): void;
    static addThresholdM(builder: flatbuffers.Builder, THRESHOLD_M: number): void;
    static addRequestedWorkers(builder: flatbuffers.Builder, REQUESTED_WORKERS: number): void;
    static addCoarseStepSeconds(builder: flatbuffers.Builder, COARSE_STEP_SECONDS: number): void;
    static addRefinementToleranceSeconds(builder: flatbuffers.Builder, REFINEMENT_TOLERANCE_SECONDS: number): void;
    static addCombinedRadiusM(builder: flatbuffers.Builder, COMBINED_RADIUS_M: number): void;
    static addUseKdTree(builder: flatbuffers.Builder, USE_KD_TREE: boolean): void;
    static addUseDynamicWindow(builder: flatbuffers.Builder, USE_DYNAMIC_WINDOW: boolean): void;
    static addUsePerigeeFilter(builder: flatbuffers.Builder, USE_PERIGEE_FILTER: boolean): void;
    static addProgressIntervalSeconds(builder: flatbuffers.Builder, PROGRESS_INTERVAL_SECONDS: number): void;
    static addHasProgressIntervalSeconds(builder: flatbuffers.Builder, HAS_PROGRESS_INTERVAL_SECONDS: boolean): void;
    static addAlgorithm(builder: flatbuffers.Builder, ALGORITHM: cqrProbabilityAlgorithm): void;
    static addScreening(builder: flatbuffers.Builder, SCREENING: cqrVolumeGeometry): void;
    static addRadialM(builder: flatbuffers.Builder, RADIAL_M: number): void;
    static addInTrackM(builder: flatbuffers.Builder, IN_TRACK_M: number): void;
    static addCrossTrackM(builder: flatbuffers.Builder, CROSS_TRACK_M: number): void;
    static addVolumeCenter(builder: flatbuffers.Builder, VOLUME_CENTER: cqrVolumeAnchor): void;
    static addVerifiedCovarianceProducers(builder: flatbuffers.Builder, VERIFIED_COVARIANCE_PRODUCERSOffset: flatbuffers.Offset): void;
    static createVerifiedCovarianceProducersVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startVerifiedCovarianceProducersVector(builder: flatbuffers.Builder, numElems: number): void;
    static addApplyDensityCrossCorrelation(builder: flatbuffers.Builder, APPLY_DENSITY_CROSS_CORRELATION: boolean): void;
    static addDensityLogSigma(builder: flatbuffers.Builder, DENSITY_LOG_SIGMA: number): void;
    static addOmitEventDetails(builder: flatbuffers.Builder, OMIT_EVENT_DETAILS: boolean): void;
    static endCQRScreeningControls(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createCQRScreeningControls(builder: flatbuffers.Builder, START_EPOCHOffset: flatbuffers.Offset, DURATION_SECONDS: number, THRESHOLD_M: number, REQUESTED_WORKERS: number, COARSE_STEP_SECONDS: number, REFINEMENT_TOLERANCE_SECONDS: number, COMBINED_RADIUS_M: number, USE_KD_TREE: boolean, USE_DYNAMIC_WINDOW: boolean, USE_PERIGEE_FILTER: boolean, PROGRESS_INTERVAL_SECONDS: number, HAS_PROGRESS_INTERVAL_SECONDS: boolean, ALGORITHM: cqrProbabilityAlgorithm, SCREENING: cqrVolumeGeometry, RADIAL_M: number, IN_TRACK_M: number, CROSS_TRACK_M: number, VOLUME_CENTER: cqrVolumeAnchor, VERIFIED_COVARIANCE_PRODUCERSOffset: flatbuffers.Offset, APPLY_DENSITY_CROSS_CORRELATION: boolean, DENSITY_LOG_SIGMA: number, OMIT_EVENT_DETAILS: boolean): flatbuffers.Offset;
    unpack(): CQRScreeningControlsT;
    unpackTo(_o: CQRScreeningControlsT): void;
}
export declare class CQRScreeningControlsT implements flatbuffers.IGeneratedObject {
    START_EPOCH: TIMInstantT | null;
    DURATION_SECONDS: number;
    THRESHOLD_M: number;
    REQUESTED_WORKERS: number;
    COARSE_STEP_SECONDS: number;
    REFINEMENT_TOLERANCE_SECONDS: number;
    COMBINED_RADIUS_M: number;
    USE_KD_TREE: boolean;
    USE_DYNAMIC_WINDOW: boolean;
    USE_PERIGEE_FILTER: boolean;
    PROGRESS_INTERVAL_SECONDS: number;
    HAS_PROGRESS_INTERVAL_SECONDS: boolean;
    ALGORITHM: cqrProbabilityAlgorithm;
    SCREENING: cqrVolumeGeometry;
    RADIAL_M: number;
    IN_TRACK_M: number;
    CROSS_TRACK_M: number;
    VOLUME_CENTER: cqrVolumeAnchor;
    VERIFIED_COVARIANCE_PRODUCERS: (CQRVerifiedCovarianceProducerT)[];
    APPLY_DENSITY_CROSS_CORRELATION: boolean;
    DENSITY_LOG_SIGMA: number;
    OMIT_EVENT_DETAILS: boolean;
    constructor(START_EPOCH?: TIMInstantT | null, DURATION_SECONDS?: number, THRESHOLD_M?: number, REQUESTED_WORKERS?: number, COARSE_STEP_SECONDS?: number, REFINEMENT_TOLERANCE_SECONDS?: number, COMBINED_RADIUS_M?: number, USE_KD_TREE?: boolean, USE_DYNAMIC_WINDOW?: boolean, USE_PERIGEE_FILTER?: boolean, PROGRESS_INTERVAL_SECONDS?: number, HAS_PROGRESS_INTERVAL_SECONDS?: boolean, ALGORITHM?: cqrProbabilityAlgorithm, SCREENING?: cqrVolumeGeometry, RADIAL_M?: number, IN_TRACK_M?: number, CROSS_TRACK_M?: number, VOLUME_CENTER?: cqrVolumeAnchor, VERIFIED_COVARIANCE_PRODUCERS?: (CQRVerifiedCovarianceProducerT)[], APPLY_DENSITY_CROSS_CORRELATION?: boolean, DENSITY_LOG_SIGMA?: number, OMIT_EVENT_DETAILS?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CQRScreeningControls.d.ts.map