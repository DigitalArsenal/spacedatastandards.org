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
     * A jammer is added, as described by the record RECORD_STANDARD / RECORD_CID. For a task whose
     * measure depends on a navigation signal (PERCENT_TIME_DOP_UNDER_LIMIT) the record is the jammer's
     * $CVP of GEOMETRY_KIND INTERFERENCE_ZONE, RECORD_STANDARD "CVP", whose METRIC is
     * $RFL rflBudgetTerm JAMMER_TO_SIGNAL: a sampled point inside the zone loses every member's signal.
     */
    ADD_JAMMER = 4,
    /**
     * A weather condition is added, as described by the record RECORD_STANDARD / RECORD_CID.
     */
    ADD_WEATHER = 5
}
//# sourceMappingURL=plnDegradationKind.d.ts.map