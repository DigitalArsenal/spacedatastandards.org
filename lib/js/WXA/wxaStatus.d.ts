/**
 * CAP v1.2 handling status of the alert message. Append new values only;
 * never reorder or reuse existing values.
 */
export declare enum wxaStatus {
    /**
     * Actionable by all targeted recipients.
     */
    Actual = 0,
    /**
     * Actionable only by designated exercise participants.
     */
    Exercise = 1,
    /**
     * For messages that support alert network internal functions.
     */
    System = 2,
    /**
     * Technical testing only; all recipients disregard.
     */
    Test = 3,
    /**
     * Preliminary template or draft, not actionable in its current form.
     */
    Draft = 4
}
//# sourceMappingURL=wxaStatus.d.ts.map