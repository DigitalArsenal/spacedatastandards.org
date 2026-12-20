import * as flatbuffers from 'flatbuffers';
import { sbmFragmentOrigin } from './sbmFragmentOrigin.js';
/**
 * One debris fragment produced by a breakup event.
 *
 * Vector components are expressed in the parent SBM.REF_FRAME axes.
 * Position and velocity are the fragment's state at SBM.EPOCH, i.e. the
 * parent state plus the ejection delta-V, before any propagation.
 */
export declare class sbmFragment implements flatbuffers.IUnpackableObject<sbmFragmentT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): sbmFragment;
    static getRootAssbmFragment(bb: flatbuffers.ByteBuffer, obj?: sbmFragment): sbmFragment;
    static getSizePrefixedRootAssbmFragment(bb: flatbuffers.ByteBuffer, obj?: sbmFragment): sbmFragment;
    /**
     * Which parent body this fragment came from.
     */
    ORIGIN(): sbmFragmentOrigin;
    /**
     * Characteristic length L_c in meters.
     */
    L_C_M(): number;
    /**
     * Area-to-mass ratio in square meters per kilogram.
     */
    AM_RATIO_M2_PER_KG(): number;
    /**
     * Average cross-sectional area in square meters.
     */
    AREA_M2(): number;
    /**
     * Fragment mass in kilograms.
     */
    MASS_KG(): number;
    /**
     * Magnitude of the ejection delta-V in meters per second.
     */
    DELTA_V_MAG_M_PER_S(): number;
    /**
     * Ejection delta-V X component in meters per second.
     */
    DELTA_V_X_M_PER_S(): number;
    /**
     * Ejection delta-V Y component in meters per second.
     */
    DELTA_V_Y_M_PER_S(): number;
    /**
     * Ejection delta-V Z component in meters per second.
     */
    DELTA_V_Z_M_PER_S(): number;
    /**
     * Fragment position X component in kilometers.
     */
    POSITION_X_KM(): number;
    /**
     * Fragment position Y component in kilometers.
     */
    POSITION_Y_KM(): number;
    /**
     * Fragment position Z component in kilometers.
     */
    POSITION_Z_KM(): number;
    /**
     * Fragment velocity X component in kilometers per second.
     */
    VELOCITY_X_KM_PER_S(): number;
    /**
     * Fragment velocity Y component in kilometers per second.
     */
    VELOCITY_Y_KM_PER_S(): number;
    /**
     * Fragment velocity Z component in kilometers per second.
     */
    VELOCITY_Z_KM_PER_S(): number;
    /**
     * Solar radiation pressure coefficient Cr of the fragment, dimensionless (1 absorbing, 2 specular).
     * NaN: not stated, never zero. Cr x AM_RATIO_M2_PER_KG is the SRP term of the fragment.
     */
    SOLAR_RAD_COEFF(): number;
    /**
     * One-sigma uncertainty of SOLAR_RAD_COEFF, dimensionless. NaN: not stated.
     */
    SOLAR_RAD_COEFF_UNC(): number;
    /**
     * Covariance of the fragment state at SBM.EPOCH: the 21 lower-triangular elements of the 6x6 matrix in row order,
     * in REF_FRAME axes, position in kilometers and velocity in kilometers per second. Empty: not stated.
     */
    STATE_COVARIANCE(index: number): number | null;
    stateCovarianceLength(): number;
    stateCovarianceArray(): Float64Array | null;
    /**
     * How the fragment's delta-V, AM_RATIO_M2_PER_KG and SOLAR_RAD_COEFF were obtained when they were fitted to
     * observations, e.g. "batch least squares". Empty: not fitted, or not stated.
     */
    FIT_METHOD(): string | null;
    FIT_METHOD(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * RMS of the fit residuals in the units of the observations fitted, e.g. arcseconds. NaN: not stated.
     */
    FIT_RMS(): number;
    /**
     * Number of observations in the fit. 0: not stated.
     */
    FIT_OBS_COUNT(): number;
    static startsbmFragment(builder: flatbuffers.Builder): void;
    static addOrigin(builder: flatbuffers.Builder, ORIGIN: sbmFragmentOrigin): void;
    static addLCM(builder: flatbuffers.Builder, L_C_M: number): void;
    static addAmRatioM2PerKg(builder: flatbuffers.Builder, AM_RATIO_M2_PER_KG: number): void;
    static addAreaM2(builder: flatbuffers.Builder, AREA_M2: number): void;
    static addMassKg(builder: flatbuffers.Builder, MASS_KG: number): void;
    static addDeltaVMagMPerS(builder: flatbuffers.Builder, DELTA_V_MAG_M_PER_S: number): void;
    static addDeltaVXMPerS(builder: flatbuffers.Builder, DELTA_V_X_M_PER_S: number): void;
    static addDeltaVYMPerS(builder: flatbuffers.Builder, DELTA_V_Y_M_PER_S: number): void;
    static addDeltaVZMPerS(builder: flatbuffers.Builder, DELTA_V_Z_M_PER_S: number): void;
    static addPositionXKm(builder: flatbuffers.Builder, POSITION_X_KM: number): void;
    static addPositionYKm(builder: flatbuffers.Builder, POSITION_Y_KM: number): void;
    static addPositionZKm(builder: flatbuffers.Builder, POSITION_Z_KM: number): void;
    static addVelocityXKmPerS(builder: flatbuffers.Builder, VELOCITY_X_KM_PER_S: number): void;
    static addVelocityYKmPerS(builder: flatbuffers.Builder, VELOCITY_Y_KM_PER_S: number): void;
    static addVelocityZKmPerS(builder: flatbuffers.Builder, VELOCITY_Z_KM_PER_S: number): void;
    static addSolarRadCoeff(builder: flatbuffers.Builder, SOLAR_RAD_COEFF: number): void;
    static addSolarRadCoeffUnc(builder: flatbuffers.Builder, SOLAR_RAD_COEFF_UNC: number): void;
    static addStateCovariance(builder: flatbuffers.Builder, STATE_COVARIANCEOffset: flatbuffers.Offset): void;
    static createStateCovarianceVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createStateCovarianceVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startStateCovarianceVector(builder: flatbuffers.Builder, numElems: number): void;
    static addFitMethod(builder: flatbuffers.Builder, FIT_METHODOffset: flatbuffers.Offset): void;
    static addFitRms(builder: flatbuffers.Builder, FIT_RMS: number): void;
    static addFitObsCount(builder: flatbuffers.Builder, FIT_OBS_COUNT: number): void;
    static endsbmFragment(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createsbmFragment(builder: flatbuffers.Builder, ORIGIN: sbmFragmentOrigin, L_C_M: number, AM_RATIO_M2_PER_KG: number, AREA_M2: number, MASS_KG: number, DELTA_V_MAG_M_PER_S: number, DELTA_V_X_M_PER_S: number, DELTA_V_Y_M_PER_S: number, DELTA_V_Z_M_PER_S: number, POSITION_X_KM: number, POSITION_Y_KM: number, POSITION_Z_KM: number, VELOCITY_X_KM_PER_S: number, VELOCITY_Y_KM_PER_S: number, VELOCITY_Z_KM_PER_S: number, SOLAR_RAD_COEFF: number, SOLAR_RAD_COEFF_UNC: number, STATE_COVARIANCEOffset: flatbuffers.Offset, FIT_METHODOffset: flatbuffers.Offset, FIT_RMS: number, FIT_OBS_COUNT: number): flatbuffers.Offset;
    unpack(): sbmFragmentT;
    unpackTo(_o: sbmFragmentT): void;
}
export declare class sbmFragmentT implements flatbuffers.IGeneratedObject {
    ORIGIN: sbmFragmentOrigin;
    L_C_M: number;
    AM_RATIO_M2_PER_KG: number;
    AREA_M2: number;
    MASS_KG: number;
    DELTA_V_MAG_M_PER_S: number;
    DELTA_V_X_M_PER_S: number;
    DELTA_V_Y_M_PER_S: number;
    DELTA_V_Z_M_PER_S: number;
    POSITION_X_KM: number;
    POSITION_Y_KM: number;
    POSITION_Z_KM: number;
    VELOCITY_X_KM_PER_S: number;
    VELOCITY_Y_KM_PER_S: number;
    VELOCITY_Z_KM_PER_S: number;
    SOLAR_RAD_COEFF: number;
    SOLAR_RAD_COEFF_UNC: number;
    STATE_COVARIANCE: (number)[];
    FIT_METHOD: string | Uint8Array | null;
    FIT_RMS: number;
    FIT_OBS_COUNT: number;
    constructor(ORIGIN?: sbmFragmentOrigin, L_C_M?: number, AM_RATIO_M2_PER_KG?: number, AREA_M2?: number, MASS_KG?: number, DELTA_V_MAG_M_PER_S?: number, DELTA_V_X_M_PER_S?: number, DELTA_V_Y_M_PER_S?: number, DELTA_V_Z_M_PER_S?: number, POSITION_X_KM?: number, POSITION_Y_KM?: number, POSITION_Z_KM?: number, VELOCITY_X_KM_PER_S?: number, VELOCITY_Y_KM_PER_S?: number, VELOCITY_Z_KM_PER_S?: number, SOLAR_RAD_COEFF?: number, SOLAR_RAD_COEFF_UNC?: number, STATE_COVARIANCE?: (number)[], FIT_METHOD?: string | Uint8Array | null, FIT_RMS?: number, FIT_OBS_COUNT?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=sbmFragment.d.ts.map