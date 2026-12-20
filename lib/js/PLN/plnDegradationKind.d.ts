/**
 * How a degraded case changes the plan's scenario. Append new values only; never reorder or reuse
 * a value.
 */
export declare enum plnDegradationKind {
    /**
     * Not stated.
     */
    UNSPECIFIED = 0,
    /**
     * An object or entity is lost: NORAD_CAT_ID for a catalog object, otherwise TARGET_ID.
     */
    REMOVE_ENTITY = 1,
    /**
     * A ground site is lost: TARGET_ID is its $SIT ID.
     */
    REMOVE_SITE = 2,
    /**
     * A link is lost: TARGET_ID is the link's ID in the scenario.
     */
    REMOVE_LINK = 3,
    /**
     * A jammer is added, as described by the record RECORD_STANDARD / RECORD_CID.
     */
    ADD_JAMMER = 4,
    /**
     * A weather condition is added, as described by the record RECORD_STANDARD / RECORD_CID.
     */
    ADD_WEATHER = 5
}
//# sourceMappingURL=plnDegradationKind.d.ts.map