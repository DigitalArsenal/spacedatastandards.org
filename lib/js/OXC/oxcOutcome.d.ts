/**
 * Result of a comparison. Append new values only.
 */
export declare enum oxcOutcome {
    /**
     * No comparison was made yet.
     */
    UNSPECIFIED = 0,
    /**
     * The best explanation fits, and beats every other one compared by at
     * least MIN_BIC_MARGIN. It says nothing about explanations not compared.
     */
    RESOLVED_WITHIN_MODEL_SET = 1,
    /**
     * The best explanation fits, but another is within MIN_BIC_MARGIN.
     */
    AMBIGUOUS = 2,
    /**
     * The best explanation does not fit the fit arc: its upper tail is under
     * MINIMUM_FIT_TAIL.
     */
    NO_SUPPORTED_HYPOTHESIS = 3,
    /**
     * The orbit record every candidate starts from fits its own data badly
     * (START_FIT), so the scores are given but explain nothing.
     */
    POOR_START_SET = 4,
    /**
     * A burn would be resolved, but a geomagnetic storm disturbed the arc
     * (SPACE_WEATHER), and a burn and storm drag cannot be told apart there.
     */
    BURN_OR_STORM_DRAG = 5,
    /**
     * A burn would be resolved, but SPACE_WEATHER does not show whether a
     * geomagnetic storm disturbed the arc.
     */
    BURN_SPACE_WEATHER_UNKNOWN = 6,
    /**
     * A burn would be resolved, but over an earlier arc of the same object
     * (EARLIER_ARC) the unchanged orbit missed by more than the stated errors
     * allow, so they are too small to claim a burn for it.
     */
    BURN_ERRORS_TOO_SMALL = 7
}
//# sourceMappingURL=oxcOutcome.d.ts.map