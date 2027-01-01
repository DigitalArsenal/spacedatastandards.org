/**
 * Maneuver behaviour of an object, learned from its element sets and its
 * $MNV history. Append new values only; never reorder or reuse values.
 */
export declare enum mdeManeuverRegime {
    UNSPECIFIED = 0,
    /**
     * No propulsive activity found: no predicted burns, no maneuver hazard.
     */
    PASSIVE = 1,
    /**
     * Burns recur on a period.
     */
    PERIODIC_CADENCE = 2,
    /**
     * Burns keep an element inside a control box.
     */
    DEADBAND_BOX = 3,
    /**
     * Continuous or quasi-continuous low thrust.
     */
    CONTINUOUS_LOW_THRUST = 4,
    /**
     * Active, with no period or box that predicts the next burn.
     */
    STOCHASTIC_ACTIVE = 5
}
//# sourceMappingURL=mdeManeuverRegime.d.ts.map