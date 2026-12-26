/**
 * What one antenna of an array is doing. Append new values only.
 */
export declare enum ArrayElementStatus {
    /**
     * Not stated
     */
    UNKNOWN = 0,
    TRACKING = 1,
    /**
     * On its way to a new direction
     */
    SLEWING = 2,
    /**
     * Parked
     */
    STOWED = 3,
    CALIBRATING = 4,
    /**
     * Out of service
     */
    FAULTED = 5
}
//# sourceMappingURL=ArrayElementStatus.d.ts.map