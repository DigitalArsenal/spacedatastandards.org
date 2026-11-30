import * as flatbuffers from 'flatbuffers';
/**
 * A deorbit flight's dispersion: the errors a footprint draws for each of
 * its flights. The footprint flies the request's flight (COAST and the last
 * of BURNS, the burn flown) again SAMPLES times, each from the burn to the
 * ground with its own errors; the steering is told the stated vehicle,
 * atmosphere and WINDS, as in a single flight. Every sigma is a 1-sigma
 * stated with its source (a sigma above 0 needs it); 0 turns that error off.
 * A multiplicative error is log-normal with median 1: the natural log of
 * the flown-to-stated ratio is normal with the stated sigma (about a
 * fraction for small sigmas). Flight k draws from its own random streams,
 * one per error source, seeded from SEED and k: the first N flights of a
 * larger run are a run of N, and turning one source off leaves the other
 * sources' draws unchanged.
 */
export declare class mplDispersion implements flatbuffers.IUnpackableObject<mplDispersionT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): mplDispersion;
    static getRootAsmplDispersion(bb: flatbuffers.ByteBuffer, obj?: mplDispersion): mplDispersion;
    static getSizePrefixedRootAsmplDispersion(bb: flatbuffers.ByteBuffer, obj?: mplDispersion): mplDispersion;
    /**
     * Flights flown besides the nominal one (no errors). A 99.7 % ellipse
     * rests on the few flights outside it: about 3 of 1,000.
     */
    SAMPLES(): number;
    /**
     * The random streams' seed: the same request and seed fly the same
     * flights on every runtime.
     */
    SEED(): bigint;
    /**
     * The ellipses' confidence levels, percent (above 0, below 100); empty:
     * 50, 95 and 99.7.
     */
    CONFIDENCE_PERCENT(index: number): number | null;
    confidencePercentLength(): number;
    confidencePercentArray(): Float64Array | null;
    /**
     * The last burn's execution error, Gates' four-term model (C. R. Gates,
     * "A Simplified Model of Midcourse Maneuver Execution Errors", JPL
     * Technical Report 32-504, 1963): along the burn, a fixed part (m/s) and
     * a part proportional to its delta-v (a fraction); across it, on each of
     * two perpendicular axes, a fixed part (m/s) and a part proportional to
     * the delta-v (rad). Applied as an impulse at the burn's middle
     * (OFFSET_S + DURATION_S / 2).
     */
    BURN_MAGNITUDE_FIXED_SIGMA_M_S(): number;
    BURN_MAGNITUDE_PROPORTIONAL_SIGMA(): number;
    BURN_POINTING_FIXED_SIGMA_M_S(): number;
    BURN_POINTING_PROPORTIONAL_SIGMA_RAD(): number;
    BURN_ERROR_SOURCE(): string | null;
    BURN_ERROR_SOURCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The object's state uncertainty at the burn's middle: the 6x6
     * covariance in its RIC axes (radial, in-track, cross-track; inertial
     * velocity), the lower triangle by rows in a CDM's order (CR_R, CT_R,
     * CT_T, CN_R, CN_T, CN_N, CRDOT_R, ..., CNDOT_NDOT), 21 values, m^2,
     * m^2/s and m^2/s^2. Empty: no state error.
     */
    STATE_COVARIANCE_RIC(index: number): number | null;
    stateCovarianceRicLength(): number;
    stateCovarianceRicArray(): Float64Array | null;
    STATE_COVARIANCE_SOURCE(): string | null;
    STATE_COVARIANCE_SOURCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The density flown against the stated atmosphere, from the burn to the
     * ground: a scale for the whole flight, and an error that varies with
     * altitude (a first-order Gauss-Markov process in altitude with the
     * stated correlation length, km), the sigma of each one's log.
     */
    DENSITY_SCALE_SIGMA(): number;
    DENSITY_PROFILE_SIGMA(): number;
    DENSITY_PROFILE_CORRELATION_KM(): number;
    DENSITY_ERROR_SOURCE(): string | null;
    DENSITY_ERROR_SOURCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The space-weather forecast's error, one log-normal factor per flight
     * (the sigma of its log) on every day of SPACE_WEATHER: on the F10.7 flux
     * (F107_OBS) and on the daily Ap (AP_AVG), as NRLMSISE-00 reads them in
     * the coast and above 86 km.
     */
    F107_SIGMA(): number;
    AP_SIGMA(): number;
    SPACE_WEATHER_ERROR_SOURCE(): string | null;
    SPACE_WEATHER_ERROR_SOURCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The vehicle flown against the stated one, the sigma of each log: its
     * ballistic coefficient (drag coefficient times area over mass) in the
     * coast and the entry (the lift follows at the same L/D), and its L/D.
     */
    BALLISTIC_COEFFICIENT_SIGMA(): number;
    LIFT_TO_DRAG_SIGMA(): number;
    /**
     * The bank flown against the bank commanded: a bias of its magnitude for
     * the whole flight, deg (positive: steeper, less of the lift up).
     */
    BANK_SIGMA_DEG(): number;
    VEHICLE_ERROR_SOURCE(): string | null;
    VEHICLE_ERROR_SOURCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The winds flown against FLOWN_WINDS (WINDS when empty; still air when
     * both are): an eastward and a northward error added at every height from
     * the ground to the hand-over, each a first-order Gauss-Markov process in
     * altitude (m/s, correlation length km).
     */
    WIND_SIGMA_M_S(): number;
    WIND_CORRELATION_KM(): number;
    WIND_ERROR_SOURCE(): string | null;
    WIND_ERROR_SOURCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startmplDispersion(builder: flatbuffers.Builder): void;
    static addSamples(builder: flatbuffers.Builder, SAMPLES: number): void;
    static addSeed(builder: flatbuffers.Builder, SEED: bigint): void;
    static addConfidencePercent(builder: flatbuffers.Builder, CONFIDENCE_PERCENTOffset: flatbuffers.Offset): void;
    static createConfidencePercentVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createConfidencePercentVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startConfidencePercentVector(builder: flatbuffers.Builder, numElems: number): void;
    static addBurnMagnitudeFixedSigmaMS(builder: flatbuffers.Builder, BURN_MAGNITUDE_FIXED_SIGMA_M_S: number): void;
    static addBurnMagnitudeProportionalSigma(builder: flatbuffers.Builder, BURN_MAGNITUDE_PROPORTIONAL_SIGMA: number): void;
    static addBurnPointingFixedSigmaMS(builder: flatbuffers.Builder, BURN_POINTING_FIXED_SIGMA_M_S: number): void;
    static addBurnPointingProportionalSigmaRad(builder: flatbuffers.Builder, BURN_POINTING_PROPORTIONAL_SIGMA_RAD: number): void;
    static addBurnErrorSource(builder: flatbuffers.Builder, BURN_ERROR_SOURCEOffset: flatbuffers.Offset): void;
    static addStateCovarianceRic(builder: flatbuffers.Builder, STATE_COVARIANCE_RICOffset: flatbuffers.Offset): void;
    static createStateCovarianceRicVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createStateCovarianceRicVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startStateCovarianceRicVector(builder: flatbuffers.Builder, numElems: number): void;
    static addStateCovarianceSource(builder: flatbuffers.Builder, STATE_COVARIANCE_SOURCEOffset: flatbuffers.Offset): void;
    static addDensityScaleSigma(builder: flatbuffers.Builder, DENSITY_SCALE_SIGMA: number): void;
    static addDensityProfileSigma(builder: flatbuffers.Builder, DENSITY_PROFILE_SIGMA: number): void;
    static addDensityProfileCorrelationKm(builder: flatbuffers.Builder, DENSITY_PROFILE_CORRELATION_KM: number): void;
    static addDensityErrorSource(builder: flatbuffers.Builder, DENSITY_ERROR_SOURCEOffset: flatbuffers.Offset): void;
    static addF107Sigma(builder: flatbuffers.Builder, F107_SIGMA: number): void;
    static addApSigma(builder: flatbuffers.Builder, AP_SIGMA: number): void;
    static addSpaceWeatherErrorSource(builder: flatbuffers.Builder, SPACE_WEATHER_ERROR_SOURCEOffset: flatbuffers.Offset): void;
    static addBallisticCoefficientSigma(builder: flatbuffers.Builder, BALLISTIC_COEFFICIENT_SIGMA: number): void;
    static addLiftToDragSigma(builder: flatbuffers.Builder, LIFT_TO_DRAG_SIGMA: number): void;
    static addBankSigmaDeg(builder: flatbuffers.Builder, BANK_SIGMA_DEG: number): void;
    static addVehicleErrorSource(builder: flatbuffers.Builder, VEHICLE_ERROR_SOURCEOffset: flatbuffers.Offset): void;
    static addWindSigmaMS(builder: flatbuffers.Builder, WIND_SIGMA_M_S: number): void;
    static addWindCorrelationKm(builder: flatbuffers.Builder, WIND_CORRELATION_KM: number): void;
    static addWindErrorSource(builder: flatbuffers.Builder, WIND_ERROR_SOURCEOffset: flatbuffers.Offset): void;
    static endmplDispersion(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createmplDispersion(builder: flatbuffers.Builder, SAMPLES: number, SEED: bigint, CONFIDENCE_PERCENTOffset: flatbuffers.Offset, BURN_MAGNITUDE_FIXED_SIGMA_M_S: number, BURN_MAGNITUDE_PROPORTIONAL_SIGMA: number, BURN_POINTING_FIXED_SIGMA_M_S: number, BURN_POINTING_PROPORTIONAL_SIGMA_RAD: number, BURN_ERROR_SOURCEOffset: flatbuffers.Offset, STATE_COVARIANCE_RICOffset: flatbuffers.Offset, STATE_COVARIANCE_SOURCEOffset: flatbuffers.Offset, DENSITY_SCALE_SIGMA: number, DENSITY_PROFILE_SIGMA: number, DENSITY_PROFILE_CORRELATION_KM: number, DENSITY_ERROR_SOURCEOffset: flatbuffers.Offset, F107_SIGMA: number, AP_SIGMA: number, SPACE_WEATHER_ERROR_SOURCEOffset: flatbuffers.Offset, BALLISTIC_COEFFICIENT_SIGMA: number, LIFT_TO_DRAG_SIGMA: number, BANK_SIGMA_DEG: number, VEHICLE_ERROR_SOURCEOffset: flatbuffers.Offset, WIND_SIGMA_M_S: number, WIND_CORRELATION_KM: number, WIND_ERROR_SOURCEOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): mplDispersionT;
    unpackTo(_o: mplDispersionT): void;
}
export declare class mplDispersionT implements flatbuffers.IGeneratedObject {
    SAMPLES: number;
    SEED: bigint;
    CONFIDENCE_PERCENT: (number)[];
    BURN_MAGNITUDE_FIXED_SIGMA_M_S: number;
    BURN_MAGNITUDE_PROPORTIONAL_SIGMA: number;
    BURN_POINTING_FIXED_SIGMA_M_S: number;
    BURN_POINTING_PROPORTIONAL_SIGMA_RAD: number;
    BURN_ERROR_SOURCE: string | Uint8Array | null;
    STATE_COVARIANCE_RIC: (number)[];
    STATE_COVARIANCE_SOURCE: string | Uint8Array | null;
    DENSITY_SCALE_SIGMA: number;
    DENSITY_PROFILE_SIGMA: number;
    DENSITY_PROFILE_CORRELATION_KM: number;
    DENSITY_ERROR_SOURCE: string | Uint8Array | null;
    F107_SIGMA: number;
    AP_SIGMA: number;
    SPACE_WEATHER_ERROR_SOURCE: string | Uint8Array | null;
    BALLISTIC_COEFFICIENT_SIGMA: number;
    LIFT_TO_DRAG_SIGMA: number;
    BANK_SIGMA_DEG: number;
    VEHICLE_ERROR_SOURCE: string | Uint8Array | null;
    WIND_SIGMA_M_S: number;
    WIND_CORRELATION_KM: number;
    WIND_ERROR_SOURCE: string | Uint8Array | null;
    constructor(SAMPLES?: number, SEED?: bigint, CONFIDENCE_PERCENT?: (number)[], BURN_MAGNITUDE_FIXED_SIGMA_M_S?: number, BURN_MAGNITUDE_PROPORTIONAL_SIGMA?: number, BURN_POINTING_FIXED_SIGMA_M_S?: number, BURN_POINTING_PROPORTIONAL_SIGMA_RAD?: number, BURN_ERROR_SOURCE?: string | Uint8Array | null, STATE_COVARIANCE_RIC?: (number)[], STATE_COVARIANCE_SOURCE?: string | Uint8Array | null, DENSITY_SCALE_SIGMA?: number, DENSITY_PROFILE_SIGMA?: number, DENSITY_PROFILE_CORRELATION_KM?: number, DENSITY_ERROR_SOURCE?: string | Uint8Array | null, F107_SIGMA?: number, AP_SIGMA?: number, SPACE_WEATHER_ERROR_SOURCE?: string | Uint8Array | null, BALLISTIC_COEFFICIENT_SIGMA?: number, LIFT_TO_DRAG_SIGMA?: number, BANK_SIGMA_DEG?: number, VEHICLE_ERROR_SOURCE?: string | Uint8Array | null, WIND_SIGMA_M_S?: number, WIND_CORRELATION_KM?: number, WIND_ERROR_SOURCE?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=mplDispersion.d.ts.map