/**
 * How far a propellant transfer has come. Append new values only.
 */
export declare enum svcTransferStatus {
    /**
     * Not begun, or not stated
     */
    PLANNED = 0,
    IN_PROGRESS = 1,
    COMPLETED = 2,
    /**
     * Ended with less than was planned
     */
    PARTIAL = 3,
    ABORTED = 4
}
//# sourceMappingURL=svcTransferStatus.d.ts.map