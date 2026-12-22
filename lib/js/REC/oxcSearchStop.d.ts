/**
 * Why the search of one explanation ended. Append new values only.
 */
export declare enum oxcSearchStop {
    UNSPECIFIED = 0,
    /**
     * Only the values given were tried, or it has no quantity to vary.
     */
    NOT_REFINED = 1,
    /**
     * The last round met STOP_CHI2.
     */
    CONVERGED = 2,
    /**
     * ROUND_LIMIT was reached first: a better candidate may remain.
     */
    ROUND_LIMIT = 3
}
//# sourceMappingURL=oxcSearchStop.d.ts.map