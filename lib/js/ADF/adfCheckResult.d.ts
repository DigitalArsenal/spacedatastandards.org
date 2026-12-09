/**
 * Outcome of one automated hygiene, deduplication, or external catalog check. Append new values only.
 */
export declare enum adfCheckResult {
    /**
     * Result not stated.
     */
    UNSPECIFIED = 0,
    /**
     * Check succeeded with zero blocking matches or issues.
     */
    CLEAR = 1,
    /**
     * Host star is cataloged as expected; claimed companion/phenomenon not cataloged.
     */
    HOST_CATALOGUED = 2,
    /**
     * Existing catalog object, literature work, or duplicate finding matched.
     */
    MATCH_FOUND = 3,
    /**
     * Advisory warning requiring discoverer review.
     */
    WARN = 4,
    /**
     * Hard validation failure blocking publication.
     */
    FAIL = 5,
    /**
     * External catalog service timed out, errored, or returned unparseable output.
     */
    UNAVAILABLE = 6,
    /**
     * Check intentionally skipped for this finding class or offline mode.
     */
    SKIPPED = 7
}
//# sourceMappingURL=adfCheckResult.d.ts.map