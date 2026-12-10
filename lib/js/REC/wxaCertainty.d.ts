/**
 * CAP v1.2 certainty classification. Append new values only; never reorder or
 * reuse existing values.
 */
export declare enum wxaCertainty {
    /**
     * Determined to have occurred or to be ongoing.
     */
    Observed = 0,
    /**
     * Likely (probability > ~50%).
     */
    Likely = 1,
    /**
     * Possible but not likely (probability <= ~50%).
     */
    Possible = 2,
    /**
     * Not expected to occur (probability ~0%).
     */
    Unlikely = 3,
    /**
     * Certainty unknown or unstated.
     */
    Unknown = 4
}
//# sourceMappingURL=wxaCertainty.d.ts.map