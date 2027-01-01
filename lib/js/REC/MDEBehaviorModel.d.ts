import * as flatbuffers from 'flatbuffers';
import { CVR, CVRT } from './CVR.js';
import { maneuverCharacterization } from './maneuverCharacterization.js';
import { mdeManeuverRegime } from './mdeManeuverRegime.js';
/**
 * The compressed maneuver and station-keeping model of one object. A field
 * that does not apply to REGIME is left at its default (NaN or 0).
 */
export declare class MDEBehaviorModel implements flatbuffers.IUnpackableObject<MDEBehaviorModelT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): MDEBehaviorModel;
    static getRootAsMDEBehaviorModel(bb: flatbuffers.ByteBuffer, obj?: MDEBehaviorModel): MDEBehaviorModel;
    static getSizePrefixedRootAsMDEBehaviorModel(bb: flatbuffers.ByteBuffer, obj?: MDEBehaviorModel): MDEBehaviorModel;
    NORAD_CAT_ID(): number;
    /**
     * International designator, when NORAD_CAT_ID does not identify the object.
     */
    OBJECT_ID(): string | null;
    OBJECT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Causal cutoff of the fit, Unix ms.
     */
    FIT_EPOCH_MS(): bigint;
    /**
     * History the fit used, Unix ms; HISTORY_STOP_MS <= FIT_EPOCH_MS.
     */
    HISTORY_START_MS(): bigint;
    HISTORY_STOP_MS(): bigint;
    /**
     * Distinct element sets in the history.
     */
    HISTORY_SETS(): number;
    /**
     * Burns detected in the history.
     */
    DETECTED_BURNS(): number;
    REGIME(): mdeManeuverRegime;
    /**
     * Confidence of REGIME, 0 to 1; NaN = not stated.
     */
    CONFIDENCE(): number;
    /**
     * Semi-major axis control box, km.
     */
    SMA_LOW_KM(): number;
    SMA_HIGH_KM(): number;
    /**
     * Nominal semi-major axis decay rate between burns, km/day, negative for decay.
     */
    SMA_RATE_KM_PER_DAY(): number;
    /**
     * Longitude box, degrees east in [-180, 180). LON_MIN_DEG above LON_MAX_DEG
     * is a box across the antimeridian.
     */
    LON_MIN_DEG(): number;
    LON_MAX_DEG(): number;
    /**
     * Nominal longitude drift rate inside a GEO box, deg/day (east positive). NaN when not stated.
     */
    LON_RATE_DEG_PER_DAY(): number;
    /**
     * Upper limit of inclination, degrees.
     */
    INCLINATION_MAX_DEG(): number;
    /**
     * Upper limit of eccentricity.
     */
    ECCENTRICITY_MAX(): number;
    /**
     * Period between burns and its 1-sigma, days.
     */
    PERIOD_DAYS(): number;
    PERIOD_SIGMA_DAYS(): number;
    /**
     * Epoch the period is counted from, Unix ms; 0 = not stated.
     */
    PHASE_EPOCH_MS(): bigint;
    /**
     * Latest detected burn, Unix ms; 0 = none.
     */
    LAST_BURN_EPOCH_MS(): bigint;
    /**
     * Weibull renewal law of the time t in days since the last burn:
     * P(no burn by t) = exp(-(HAZARD_RATE_PER_DAY * t) ^ HAZARD_SHAPE).
     * HAZARD_RATE_PER_DAY is the inverse of the Weibull scale; with
     * HAZARD_SHAPE 1 it is the constant hazard.
     */
    HAZARD_SHAPE(): number;
    HAZARD_RATE_PER_DAY(): number;
    /**
     * Mean and 1-sigma of burn delta-v, m/s, along the $MNV U, V and W axes.
     */
    MEAN_DV_U_M_S(): number;
    MEAN_DV_V_M_S(): number;
    MEAN_DV_W_M_S(): number;
    SIGMA_DV_U_M_S(): number;
    SIGMA_DV_V_M_S(): number;
    SIGMA_DV_W_M_S(): number;
    /**
     * Mean burn duration, s.
     */
    MEAN_DURATION_S(): number;
    TYPICAL_CHARACTERIZATION(): maneuverCharacterization;
    /**
     * Continuous low thrust: mean and 1-sigma in-track acceleration, m/s**2.
     */
    MEAN_IN_TRACK_ACCEL_M_S2(): number;
    SIGMA_IN_TRACK_ACCEL_M_S2(): number;
    /**
     * White in-track acceleration process noise spectral density, m**2/s**3.
     */
    IN_TRACK_SPECTRAL_DENSITY_M2_S3(): number;
    /**
     * Per-satellite empirical error-size scale factors along R, I, C (dimensionless; 1.0 = nominal). NaN when not stated.
     */
    OWN_ERROR_SCALE_R(): number;
    OWN_ERROR_SCALE_I(): number;
    OWN_ERROR_SCALE_C(): number;
    /**
     * Maneuver tail of the object's covariance: MIXTURE_COMPONENTS and its
     * calibration evidence. Absent: none stated.
     */
    TAIL_REALISM(obj?: CVR): CVR | null;
    static startMDEBehaviorModel(builder: flatbuffers.Builder): void;
    static addNoradCatId(builder: flatbuffers.Builder, NORAD_CAT_ID: number): void;
    static addObjectId(builder: flatbuffers.Builder, OBJECT_IDOffset: flatbuffers.Offset): void;
    static addFitEpochMs(builder: flatbuffers.Builder, FIT_EPOCH_MS: bigint): void;
    static addHistoryStartMs(builder: flatbuffers.Builder, HISTORY_START_MS: bigint): void;
    static addHistoryStopMs(builder: flatbuffers.Builder, HISTORY_STOP_MS: bigint): void;
    static addHistorySets(builder: flatbuffers.Builder, HISTORY_SETS: number): void;
    static addDetectedBurns(builder: flatbuffers.Builder, DETECTED_BURNS: number): void;
    static addRegime(builder: flatbuffers.Builder, REGIME: mdeManeuverRegime): void;
    static addConfidence(builder: flatbuffers.Builder, CONFIDENCE: number): void;
    static addSmaLowKm(builder: flatbuffers.Builder, SMA_LOW_KM: number): void;
    static addSmaHighKm(builder: flatbuffers.Builder, SMA_HIGH_KM: number): void;
    static addSmaRateKmPerDay(builder: flatbuffers.Builder, SMA_RATE_KM_PER_DAY: number): void;
    static addLonMinDeg(builder: flatbuffers.Builder, LON_MIN_DEG: number): void;
    static addLonMaxDeg(builder: flatbuffers.Builder, LON_MAX_DEG: number): void;
    static addLonRateDegPerDay(builder: flatbuffers.Builder, LON_RATE_DEG_PER_DAY: number): void;
    static addInclinationMaxDeg(builder: flatbuffers.Builder, INCLINATION_MAX_DEG: number): void;
    static addEccentricityMax(builder: flatbuffers.Builder, ECCENTRICITY_MAX: number): void;
    static addPeriodDays(builder: flatbuffers.Builder, PERIOD_DAYS: number): void;
    static addPeriodSigmaDays(builder: flatbuffers.Builder, PERIOD_SIGMA_DAYS: number): void;
    static addPhaseEpochMs(builder: flatbuffers.Builder, PHASE_EPOCH_MS: bigint): void;
    static addLastBurnEpochMs(builder: flatbuffers.Builder, LAST_BURN_EPOCH_MS: bigint): void;
    static addHazardShape(builder: flatbuffers.Builder, HAZARD_SHAPE: number): void;
    static addHazardRatePerDay(builder: flatbuffers.Builder, HAZARD_RATE_PER_DAY: number): void;
    static addMeanDvUMS(builder: flatbuffers.Builder, MEAN_DV_U_M_S: number): void;
    static addMeanDvVMS(builder: flatbuffers.Builder, MEAN_DV_V_M_S: number): void;
    static addMeanDvWMS(builder: flatbuffers.Builder, MEAN_DV_W_M_S: number): void;
    static addSigmaDvUMS(builder: flatbuffers.Builder, SIGMA_DV_U_M_S: number): void;
    static addSigmaDvVMS(builder: flatbuffers.Builder, SIGMA_DV_V_M_S: number): void;
    static addSigmaDvWMS(builder: flatbuffers.Builder, SIGMA_DV_W_M_S: number): void;
    static addMeanDurationS(builder: flatbuffers.Builder, MEAN_DURATION_S: number): void;
    static addTypicalCharacterization(builder: flatbuffers.Builder, TYPICAL_CHARACTERIZATION: maneuverCharacterization): void;
    static addMeanInTrackAccelMS2(builder: flatbuffers.Builder, MEAN_IN_TRACK_ACCEL_M_S2: number): void;
    static addSigmaInTrackAccelMS2(builder: flatbuffers.Builder, SIGMA_IN_TRACK_ACCEL_M_S2: number): void;
    static addInTrackSpectralDensityM2S3(builder: flatbuffers.Builder, IN_TRACK_SPECTRAL_DENSITY_M2_S3: number): void;
    static addOwnErrorScaleR(builder: flatbuffers.Builder, OWN_ERROR_SCALE_R: number): void;
    static addOwnErrorScaleI(builder: flatbuffers.Builder, OWN_ERROR_SCALE_I: number): void;
    static addOwnErrorScaleC(builder: flatbuffers.Builder, OWN_ERROR_SCALE_C: number): void;
    static addTailRealism(builder: flatbuffers.Builder, TAIL_REALISMOffset: flatbuffers.Offset): void;
    static endMDEBehaviorModel(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): MDEBehaviorModelT;
    unpackTo(_o: MDEBehaviorModelT): void;
}
export declare class MDEBehaviorModelT implements flatbuffers.IGeneratedObject {
    NORAD_CAT_ID: number;
    OBJECT_ID: string | Uint8Array | null;
    FIT_EPOCH_MS: bigint;
    HISTORY_START_MS: bigint;
    HISTORY_STOP_MS: bigint;
    HISTORY_SETS: number;
    DETECTED_BURNS: number;
    REGIME: mdeManeuverRegime;
    CONFIDENCE: number;
    SMA_LOW_KM: number;
    SMA_HIGH_KM: number;
    SMA_RATE_KM_PER_DAY: number;
    LON_MIN_DEG: number;
    LON_MAX_DEG: number;
    LON_RATE_DEG_PER_DAY: number;
    INCLINATION_MAX_DEG: number;
    ECCENTRICITY_MAX: number;
    PERIOD_DAYS: number;
    PERIOD_SIGMA_DAYS: number;
    PHASE_EPOCH_MS: bigint;
    LAST_BURN_EPOCH_MS: bigint;
    HAZARD_SHAPE: number;
    HAZARD_RATE_PER_DAY: number;
    MEAN_DV_U_M_S: number;
    MEAN_DV_V_M_S: number;
    MEAN_DV_W_M_S: number;
    SIGMA_DV_U_M_S: number;
    SIGMA_DV_V_M_S: number;
    SIGMA_DV_W_M_S: number;
    MEAN_DURATION_S: number;
    TYPICAL_CHARACTERIZATION: maneuverCharacterization;
    MEAN_IN_TRACK_ACCEL_M_S2: number;
    SIGMA_IN_TRACK_ACCEL_M_S2: number;
    IN_TRACK_SPECTRAL_DENSITY_M2_S3: number;
    OWN_ERROR_SCALE_R: number;
    OWN_ERROR_SCALE_I: number;
    OWN_ERROR_SCALE_C: number;
    TAIL_REALISM: CVRT | null;
    constructor(NORAD_CAT_ID?: number, OBJECT_ID?: string | Uint8Array | null, FIT_EPOCH_MS?: bigint, HISTORY_START_MS?: bigint, HISTORY_STOP_MS?: bigint, HISTORY_SETS?: number, DETECTED_BURNS?: number, REGIME?: mdeManeuverRegime, CONFIDENCE?: number, SMA_LOW_KM?: number, SMA_HIGH_KM?: number, SMA_RATE_KM_PER_DAY?: number, LON_MIN_DEG?: number, LON_MAX_DEG?: number, LON_RATE_DEG_PER_DAY?: number, INCLINATION_MAX_DEG?: number, ECCENTRICITY_MAX?: number, PERIOD_DAYS?: number, PERIOD_SIGMA_DAYS?: number, PHASE_EPOCH_MS?: bigint, LAST_BURN_EPOCH_MS?: bigint, HAZARD_SHAPE?: number, HAZARD_RATE_PER_DAY?: number, MEAN_DV_U_M_S?: number, MEAN_DV_V_M_S?: number, MEAN_DV_W_M_S?: number, SIGMA_DV_U_M_S?: number, SIGMA_DV_V_M_S?: number, SIGMA_DV_W_M_S?: number, MEAN_DURATION_S?: number, TYPICAL_CHARACTERIZATION?: maneuverCharacterization, MEAN_IN_TRACK_ACCEL_M_S2?: number, SIGMA_IN_TRACK_ACCEL_M_S2?: number, IN_TRACK_SPECTRAL_DENSITY_M2_S3?: number, OWN_ERROR_SCALE_R?: number, OWN_ERROR_SCALE_I?: number, OWN_ERROR_SCALE_C?: number, TAIL_REALISM?: CVRT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=MDEBehaviorModel.d.ts.map