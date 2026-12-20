/**
 * Where a value comes from. Append new values only; never reorder or reuse a value.
 */
export declare enum msrBasis {
    /**
     * Not stated. A reader refuses to present an UNSPECIFIED value.
     */
    UNSPECIFIED = 0,
    /**
     * Computed by a module from the records in INPUTS with the stated method and settings.
     */
    COMPUTED = 1,
    /**
     * Argued from stated facts without a computation.
     */
    REASONED = 2,
    /**
     * Assumed by the planner.
     */
    ASSUMED = 3
}
//# sourceMappingURL=msrBasis.d.ts.map