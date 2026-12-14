/**
 * Health of the upstream as of LAST_CHECKED_AT_MS. Append new values only;
 * never reorder or reuse existing values.
 */
export declare enum dsrStatus {
    /**
     * Not probed yet.
     */
    UNSPECIFIED = 0,
    /**
     * The last probe succeeded.
     */
    OK = 1,
    /**
     * The upstream answered, but a resource of it failed or answered stale.
     */
    DEGRADED = 2,
    /**
     * The last probe failed; LAST_ERROR says how.
     */
    DOWN = 3
}
//# sourceMappingURL=dsrStatus.d.ts.map