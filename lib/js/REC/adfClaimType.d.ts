/**
 * Scientific claim classification of an astronomical finding. Append new values only.
 */
export declare enum adfClaimType {
    /**
     * Claim type not stated.
     */
    UNSPECIFIED = 0,
    /**
     * New astronomical object or phenomenon candidate.
     */
    NEW_DISCOVERY = 1,
    /**
     * Orbital linkage across previously unlinked tracklets or epochs.
     */
    LINK = 2,
    /**
     * Recovery of a previously observed object at a new epoch.
     */
    RECOVERY = 3,
    /**
     * Archival precovery extending the observed arc backward in time.
     */
    PRECOVERY = 4,
    /**
     * Independent confirmation of an existing candidate finding.
     */
    CONFIRMATION = 5,
    /**
     * Clean null result over a defined survey footprint or sample.
     */
    NULL_RESULT = 6,
    /**
     * Independent refutation or non-detection of an existing candidate.
     */
    REFUTATION = 7,
    /**
     * A claim type not modeled by this enum (raw string in CLAIM_TYPE_TEXT).
     */
    OTHER = 8
}
//# sourceMappingURL=adfClaimType.d.ts.map