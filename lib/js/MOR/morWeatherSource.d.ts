/**
 * The ordinals and meanings of $PCF pcfWeatherSource, one for one: PERTURBATIONS.WEATHER_SOURCE of the $OCM,
 * but for UNSPECIFIED. Append new values only, with $PCF's.
 */
export declare enum morWeatherSource {
    /**
     * Not stated: the theory's own, which the $OCM states as NONE for SGP4 and THEORY_FLUX_MODEL for SGP4XP and
     * AP.
     */
    UNSPECIFIED = 0,
    /**
     * One set of fixed values for the whole arc. A record has no place for the values: never written, refused.
     */
    CONSTANT = 1,
    /**
     * The daily rows of the asset's $DPM DPMAsset.SPACE_WEATHER.
     */
    RECORDS = 2,
    /**
     * The theory's own generic flux model (SGP4XP and AP).
     */
    THEORY_FLUX_MODEL = 3,
    /**
     * No drag weather: SGP4's BSTAR.
     */
    NONE = 4
}
//# sourceMappingURL=morWeatherSource.d.ts.map