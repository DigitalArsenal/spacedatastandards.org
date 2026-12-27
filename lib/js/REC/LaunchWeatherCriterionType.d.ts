/**
 * What a launch weather criterion is about. Append new values only.
 */
export declare enum LaunchWeatherCriterionType {
    /**
     * Not stated.
     */
    UNSPECIFIED = 0,
    /**
     * Speed of the wind aloft.
     */
    UPPER_LEVEL_WIND = 1,
    /**
     * Change of the wind with height.
     */
    WIND_SHEAR = 2,
    /**
     * Wind at the pad.
     */
    SURFACE_WIND = 3,
    /**
     * Lightning, or convective cloud that can cause it.
     */
    LIGHTNING_CONVECTIVE = 4,
    /**
     * Thick cloud layers.
     */
    THICK_CLOUD = 5,
    /**
     * Temperature at the pad.
     */
    SURFACE_TEMPERATURE = 6,
    /**
     * Rain, hail or snow.
     */
    PRECIPITATION = 7,
    /**
     * Radiation from the Sun.
     */
    SOLAR_RADIATION = 8,
    /**
     * State of the sea at an offshore platform, WMO code 0 to 9 (code table
     * 3700). The values are codes: THRESHOLD_UNITS is "1".
     */
    SEA_STATE = 9,
    /**
     * Significant wave height at an offshore platform, m. $SIT
     * OFFSHORE_CONSTRAINTS has the platform's own limits.
     */
    SIGNIFICANT_WAVE_HEIGHT = 10
}
//# sourceMappingURL=LaunchWeatherCriterionType.d.ts.map