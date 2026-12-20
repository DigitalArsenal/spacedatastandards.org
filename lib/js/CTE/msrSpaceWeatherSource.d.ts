/**
 * Which space weather a value used, by the records among INPUTS. Append new values only; never
 * reorder or reuse a value.
 */
export declare enum msrSpaceWeatherSource {
    /**
     * Not stated. Never written in SPACE_WEATHER_SOURCES; a reader refuses a list that holds it.
     */
    UNSPECIFIED = 0,
    /**
     * No space-weather term applied. Written alone.
     */
    NONE = 1,
    /**
     * Published $SWS series (X-ray flux, proton flux, Kp, F10.7; observed or a model run).
     */
    SWS_SERIES = 2,
    /**
     * Issued $SWA messages (alerts, warnings, watches, with their NOAA scale level).
     */
    SWA_MESSAGE = 3,
    /**
     * Published $SPW indices (Kp, Ap, F10.7).
     */
    SPW_INDICES = 4,
    /**
     * Published $ION observations (S4, TEC).
     */
    ION_OBSERVATION = 5,
    /**
     * A climatological model of the ionosphere (the method in METHOD_ID) with no record of the
     * block's period among INPUTS.
     */
    CLIMATOLOGY = 6
}
//# sourceMappingURL=msrSpaceWeatherSource.d.ts.map