/**
 * What a figure is, and its canonical unit. Append new values only; never reorder or reuse a value.
 */
export declare enum mlcFigureKind {
    UNSPECIFIED = 0,
    /**
     * Total delta-V of the plan, m/s.
     */
    DELTA_V_M_S = 1,
    /**
     * Propellant the plan uses, kg.
     */
    PROPELLANT_KG = 2,
    /**
     * Propellant remaining after the plan, kg.
     */
    PROPELLANT_REMAINING_AFTER_KG = 3,
    /**
     * Propellant the plan uses as a percent (0 to 100) of the propellant remaining before it.
     */
    PERCENT_OF_REMAINING_PROPELLANT = 4,
    /**
     * Lifetime before the plan, s: the shorter of the decay lifetime and the propellant-limited life.
     */
    LIFETIME_BEFORE_S = 5,
    /**
     * Lifetime after the plan, s.
     */
    LIFETIME_AFTER_S = 6,
    /**
     * LIFETIME_AFTER_S minus LIFETIME_BEFORE_S, s (negative: shortened).
     */
    LIFETIME_CHANGE_S = 7,
    /**
     * The change in lifetime as a percent of the design life.
     */
    PERCENT_OF_DESIGN_LIFE = 8,
    /**
     * Lowest battery energy over the plan's period, Wh.
     */
    MIN_BATTERY_WH = 9,
    /**
     * Lowest battery state of charge over the plan's period, percent (0 to 100).
     */
    MIN_STATE_OF_CHARGE_PERCENT = 10,
    /**
     * Load that could not be served over the plan's period, Wh.
     */
    UNMET_LOAD_WH = 11
}
//# sourceMappingURL=mlcFigureKind.d.ts.map