/**
 * What a quantity of a site measures. Ordinals are wire values: append only.
 */
export declare enum sitQuantityKind {
    /**
     * Not stated
     */
    UNSPECIFIED = 0,
    /**
     * Electrical generating capacity, MW
     */
    ELECTRICAL_CAPACITY = 1,
    /**
     * Thermal power, MW
     */
    THERMAL_POWER = 2,
    /**
     * Number of reactor or generating units (UNITS empty)
     */
    REACTOR_UNITS = 3,
    /**
     * Height above mean sea level, m
     */
    ELEVATION = 4,
    /**
     * Rain rate exceeded for 0.01 % of an average year (R0.01, the input of ITU-R P.618 rain
     * attenuation), mm/h
     */
    RAIN_RATE_0_01_PERCENT = 5,
    /**
     * Mean annual rain height above mean sea level (ITU-R P.839), km
     */
    RAIN_HEIGHT = 6
}
//# sourceMappingURL=sitQuantityKind.d.ts.map