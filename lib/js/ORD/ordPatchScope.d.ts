/**
 * Mutation scope key for per-field causal LWW CRDT scenario patches (#2801). Append new values only.
 */
export declare enum ordPatchScope {
    /**
     * Not a scenario patch or scope unspecified.
     */
    UNSPECIFIED = 0,
    /**
     * Ground site position or radio definition ($SIT).
     */
    SITE_STATE = 1,
    /**
     * Sensor geometry, boresight, or loadout binding ($SNR / $SLO).
     */
    SENSOR_CONFIG = 2,
    /**
     * Spacecraft maneuver sequence ($MNV / $MPL).
     */
    MANEUVER_PLAN = 3,
    /**
     * Relative-motion RIC box bounds (hard-capped <= 100 km).
     */
    RIC_BOX = 4,
    /**
     * Entity group membership or styling ($EGP).
     */
    ENTITY_GROUP = 5,
    /**
     * Analysis card input parameters.
     */
    CARD_INPUT = 6,
    /**
     * Visual display style or reference frame override.
     */
    DISPLAY_STYLE = 7
}
//# sourceMappingURL=ordPatchScope.d.ts.map