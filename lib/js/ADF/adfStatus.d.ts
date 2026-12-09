/**
 * Publication and review lifecycle status of an astronomical finding. Append new values only.
 */
export declare enum adfStatus {
    /**
     * Status not stated.
     */
    UNSPECIFIED = 0,
    /**
     * Unconfirmed candidate finding.
     */
    CANDIDATE = 1,
    /**
     * Submitted to an official clearing house (MPC, TNS, VSX, ExoFOP), pending.
     */
    REPORTED = 2,
    /**
     * Assigned an official provisional or permanent designation.
     */
    DESIGNATED = 3,
    /**
     * Independently confirmed astronomical discovery.
     */
    CONFIRMED = 4,
    /**
     * Withdrawn by its discoverer (never deleted; rationale in CORRECTIONS).
     */
    WITHDRAWN = 5,
    /**
     * Disputed by independent analysis or contradictory observations.
     */
    DISPUTED = 6
}
//# sourceMappingURL=adfStatus.d.ts.map