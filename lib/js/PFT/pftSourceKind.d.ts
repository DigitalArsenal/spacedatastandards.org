/**
 * What left the trail.
 * ORDINALS ARE WIRE VALUES: append new values only, never reorder or reuse.
 */
export declare enum pftSourceKind {
    /**
     * Not stated.
     */
    UNSPECIFIED = 0,
    /**
     * The exhaust of a launch vehicle's ascent.
     */
    LAUNCH_EXHAUST = 1,
    /**
     * The wake of a body entering the atmosphere.
     */
    REENTRY_WAKE = 2,
    /**
     * Smoke of a fire.
     */
    FIRE_SMOKE = 3,
    /**
     * Volcanic ash.
     */
    VOLCANIC_ASH = 4,
    /**
     * The condensation trail of an aircraft.
     */
    AIRCRAFT_CONTRAIL = 5,
    /**
     * Something this enum cannot express; NAME says what.
     */
    OTHER = 99
}
//# sourceMappingURL=pftSourceKind.d.ts.map