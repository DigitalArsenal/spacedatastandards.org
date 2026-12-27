/**
 * Where a subsatellite is, seen from the object that released it. Append new
 * values only.
 */
export declare enum iheCustodyState {
    /**
     * Not known, or not stated
     */
    UNKNOWN = 0,
    /**
     * Joined to its carrier
     */
    ATTACHED = 1,
    /**
     * Flying by itself near its carrier
     */
    FREE_COORBITING = 2,
    /**
     * Captured again after a release
     */
    RECAPTURED = 3,
    /**
     * In the carrier's payload bay
     */
    INSIDE_BAY = 4
}
//# sourceMappingURL=iheCustodyState.d.ts.map