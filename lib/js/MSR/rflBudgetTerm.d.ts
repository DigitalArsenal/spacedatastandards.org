/**
 * A named term of the link budget. Used to declare which quantity a
 * threshold, a contour or a best-server selection is stated against, so a
 * consumer never has to infer it from a units string.
 *
 * ORDINALS ARE WIRE VALUES. New terms are APPENDED ONLY.
 */
export declare enum rflBudgetTerm {
    UNSPECIFIED = 0,
    RANGE = 1,
    RANGE_RATE = 2,
    AZIMUTH = 3,
    ELEVATION = 4,
    DOPPLER_SHIFT = 5,
    EIRP = 6,
    TRANSMIT_ANTENNA_GAIN = 7,
    RECEIVE_ANTENNA_GAIN = 8,
    FREE_SPACE_PATH_LOSS = 9,
    GASEOUS_ABSORPTION_LOSS = 10,
    RAIN_LOSS = 11,
    CLOUD_FOG_LOSS = 12,
    SCINTILLATION_LOSS = 13,
    TERRAIN_DIFFRACTION_LOSS = 14,
    /**
     * Loss caused by an obstacle with stated `$RFS` material properties.
     */
    OBSTRUCTION_LOSS = 15,
    POLARIZATION_LOSS = 16,
    POINTING_LOSS = 17,
    IMPLEMENTATION_LOSS = 18,
    RECEIVED_POWER = 19,
    SYSTEM_NOISE_TEMPERATURE = 20,
    GAIN_TO_NOISE_TEMPERATURE = 21,
    CARRIER_TO_NOISE_DENSITY = 22,
    CARRIER_TO_NOISE = 23,
    ENERGY_PER_BIT_TO_NOISE_DENSITY = 24,
    BIT_ERROR_RATE = 25,
    LINK_MARGIN = 26,
    CHANNEL_CAPACITY = 27,
    INTERFERENCE_POWER = 28,
    CARRIER_TO_NOISE_PLUS_INTERFERENCE = 29,
    SIGNAL_TO_INTERFERENCE_PLUS_NOISE = 30,
    /**
     * Energy per transmitted symbol divided by noise spectral density.
     */
    SYMBOL_ENERGY_TO_NOISE_DENSITY = 31,
    /**
     * Error probability for a decoded transport block or frame.
     */
    BLOCK_ERROR_RATE = 32,
    /**
     * Delivered information bits per second per hertz.
     */
    SPECTRAL_EFFICIENCY = 33,
    /**
     * Data rate delivered by the selected modulation and coding entry.
     */
    ACHIEVED_DATA_RATE = 34,
    /**
     * Margin above the threshold of the selected adaptive entry.
     */
    ACM_MARGIN = 35,
    /**
     * The jammer's received power over the wanted signal's received power at the receiver, in dB
     * (J/S). A $CVP states this metric with THRESHOLD_VALUE the receiver's tolerance and
     * THRESHOLD_COMPARISON GREATER_THAN_OR_EQUAL: the zone is where the receiver loses the signal.
     */
    JAMMER_TO_SIGNAL = 36,
    /**
     * Not a term of a radio link: how well an optical scene, such as a launch plume in twilight, can
     * be seen from a place, from 0 (not at all) to 1 (best), dimensionless ("1"). It is the METRIC of
     * a $CVG map or a $CVP contour of visibility; $CVG.PLUME_VISIBILITY_REF_ID names the launch's $LAM.
     */
    OPTICAL_VISIBILITY_SCORE = 37,
    /**
     * Geometric Dilution of Precision (dimensionless) for PNT coverage grids.
     */
    GDOP = 38,
    /**
     * Position Dilution of Precision (dimensionless) for PNT coverage grids.
     */
    PDOP = 39,
    /**
     * Time Dilution of Precision (dimensionless) for PNT coverage grids.
     */
    TDOP = 40
}
//# sourceMappingURL=rflBudgetTerm.d.ts.map