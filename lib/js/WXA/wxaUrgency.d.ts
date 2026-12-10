/**
 * CAP v1.2 urgency classification. Append new values only; never reorder or
 * reuse existing values.
 */
export declare enum wxaUrgency {
    /**
     * Responsive action should be taken immediately.
     */
    Immediate = 0,
    /**
     * Responsive action should be taken soon (within the next hour).
     */
    Expected = 1,
    /**
     * Responsive action should be taken in the near future.
     */
    Future = 2,
    /**
     * Responsive action is no longer required.
     */
    Past = 3,
    /**
     * Urgency unknown or unstated.
     */
    Unknown = 4
}
//# sourceMappingURL=wxaUrgency.d.ts.map