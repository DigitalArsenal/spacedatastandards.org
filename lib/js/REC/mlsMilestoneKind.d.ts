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
    OTHER = 9,
    /**
     * Primary rocket booster ascent burn phase.
     */
    BOOST = 10,
    /**
     * Sustained powered atmospheric or upper-stage flight phase.
     */
    POWERED_FLIGHT = 11,
    /**
     * Exo-atmospheric ballistic midcourse coast phase.
     */
    MIDCOURSE_COAST = 12,
    /**
     * Atmospheric hypersonic boost-glide phase.
     */
    HYPERSONIC_GLIDE = 13,
    /**
     * Sustained air-breathing cruise phase.
     */
    CRUISE = 14,
    /**
     * Post-boost vehicle bus activation and attitude/targeting deployment.
     */
    PBV_DEPLOYMENT = 15,
    /**
     * Reentry vehicle / MIRV separation from the post-boost bus.
     */
    MIRV_SEPARATION = 16,
    /**
     * Atmospheric reentry phase from entry interface through deceleration.
     */
    REENTRY = 17,
    /**
     * Terminal guidance / dive / homing phase.
     */
    TERMINAL = 18,
    /**
     * Defensive or offensive kinetic/proximity intercept event.
     */
    INTERCEPT = 19,
    /**
     * Kinetic or surface impact event.
     */
    IMPACT = 20,
    /**
     * Warhead detonation event.
     */
    DETONATION = 21,
    /**
     * Discrete propulsion burn segment (links via RECORD_CID to $MNV).
     */
    BURN = 22
}
//# sourceMappingURL=mlsMilestoneKind.d.ts.map