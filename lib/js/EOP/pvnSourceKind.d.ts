/**
 * What kind of data a source supplies.
 */
export declare enum pvnSourceKind {
    /**
     * Not stated
     */
    Unspecified = 0,
    /**
     * Element sets of a catalog
     */
    ElementSet = 1,
    /**
     * Ephemerides: states over time, from an operator or a precise-orbit service
     */
    Ephemeris = 2,
    /**
     * Observations (ranges, angles, other measurements) that states are
     * estimated from
     */
    Observation = 3,
    /**
     * Reference registers of sites and facilities (status, dates, identity)
     */
    Reference = 4,
    /**
     * Forecasts: values a centre predicts for a time not yet observed. A record
     * that holds any forecast value is at most Forecast, never Observation.
     */
    Forecast = 5,
    /**
     * Modelled values: worked out from other values or a long mean, not
     * measured and not forecast by a centre. A record that holds any such value
     * is Model. The least observed kind a record holds names it.
     */
    Model = 6
}
//# sourceMappingURL=pvnSourceKind.d.ts.map