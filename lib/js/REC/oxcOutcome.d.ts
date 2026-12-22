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
    POOR_START_SET = 4
}
//# sourceMappingURL=oxcOutcome.d.ts.map