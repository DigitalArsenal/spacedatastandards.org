/**
 * Where a stated figure comes from.
 * ORDINALS ARE WIRE VALUES: append new values only, never reorder or reuse.
 */
export declare enum rocFigureBasis {
    /**
     * Not stated. A reader refuses a figure with this basis.
     */
    UNSPECIFIED = 0,
    /**
     * Published by the maker or an operator.
     */
    PUBLISHED = 1,
    /**
     * Measured, in flight or on a test stand.
     */
    MEASURED = 2,
    /**
     * Computed by a published engine or plume analysis.
     */
    MODELED = 3,
    /**
     * Worked out from other sourced figures; NOTES says how.
     */
    DERIVED = 4,
    /**
     * Taken without a primary source; NOTES says why. A product made from it
     * repeats it among its assumptions.
     */
    ASSUMED = 5
}
//# sourceMappingURL=rocFigureBasis.d.ts.map