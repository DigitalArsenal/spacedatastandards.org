/**
 * The seven named parts of a space support request. Append new values only; never reorder or
 * reuse a value.
 */
export declare enum ssrPart {
    /**
     * Not stated. A reader ignores it.
     */
    UNSPECIFIED = 0,
    REQUESTER = 1,
    SUPPORTED_OPERATION = 2,
    CAPABILITY_REQUESTED = 3,
    AREA = 4,
    /**
     * START_TIME and STOP_TIME together.
     */
    PERIOD = 5,
    PRIORITY = 6,
    JUSTIFICATION = 7
}
//# sourceMappingURL=ssrPart.d.ts.map