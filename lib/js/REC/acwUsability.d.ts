/**
 * Whether an optical sensor can use an access window, given the weather and the sun and viewing
 * geometry. Append new values only; never reorder or reuse a value.
 */
export declare enum acwUsability {
    /**
     * Not evaluated, or the weather product needed was not available. Never read as usable.
     */
    UNKNOWN = 0,
    USABLE = 1,
    NOT_USABLE = 2
}
//# sourceMappingURL=acwUsability.d.ts.map