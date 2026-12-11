/**
 * What a milestone is. Append new values only; never reorder or reuse
 * existing values.
 */
export declare enum mlsMilestoneKind {
    /**
     * Not stated.
     */
    UNSPECIFIED = 0,
    /**
     * The vehicle leaves the pad.
     */
    LIFTOFF = 1,
    /**
     * A part leaves the vehicle: a booster, a stage, a fairing, a module.
     */
    STAGING = 2,
    /**
     * The vehicle reaches orbit.
     */
    ORBIT_INSERTION = 3,
    /**
     * Trans-lunar injection: the burn that leaves Earth orbit for the Moon.
     */
    TLI = 4,
    /**
     * Closest approach to the body named by BODY_NAIF_ID.
     */
    FLYBY = 5,
    /**
     * The vehicle enters the atmosphere of the body named by BODY_NAIF_ID.
     */
    ENTRY_INTERFACE = 6,
    /**
     * Touchdown on land.
     */
    LANDING = 7,
    /**
     * Touchdown on water.
     */
    SPLASHDOWN = 8,
    /**
     * A stated milestone of a kind not listed here; NAME says what it is.
     */
    OTHER = 9
}
//# sourceMappingURL=mlsMilestoneKind.d.ts.map