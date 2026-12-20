/**
 * Whether a desired effect is reversible. Append new values only; never reorder or reuse a value.
 */
export declare enum cteEffectReversibility {
    /**
     * Not stated. The default; a reader never reads it as REVERSIBLE or IRREVERSIBLE.
     */
    UNSPECIFIED = 0,
    /**
     * The capability or function returns once the effect stops.
     */
    REVERSIBLE = 1,
    /**
     * The capability or function does not return once the effect stops.
     */
    IRREVERSIBLE = 2
}
//# sourceMappingURL=cteEffectReversibility.d.ts.map