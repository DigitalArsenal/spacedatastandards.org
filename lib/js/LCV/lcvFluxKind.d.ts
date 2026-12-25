/**
 * What the brightness of a series measures. Append new values only.
 */
export declare enum lcvFluxKind {
    UNSPECIFIED = 0,
    /**
     * Total brightness of the target.
     */
    TOTAL = 1,
    /**
     * Signed difference from a reference image; may be negative.
     */
    DIFFERENCE = 2,
    /**
     * Difference plus the reference image's flux.
     */
    DIFFERENCE_PLUS_REFERENCE = 3
}
//# sourceMappingURL=lcvFluxKind.d.ts.map