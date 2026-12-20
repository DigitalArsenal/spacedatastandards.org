/**
 * Epistemic fog-of-war enforcement posture. Append new values only.
 */
export declare enum opsFogMode {
    /**
     * Fog mode not specified.
     */
    UNSPECIFIED = 0,
    /**
     * Full shared visibility across all participants.
     */
    FULL_VISIBILITY = 1,
    /**
     * Cryptographically compartmentalized per-faction $GSD belief state enforced by referee.
     */
    COMPARTMENTED_GSD = 2,
    /**
     * Serverless optimistic covert-track commitments verified at detection or match reveal.
     */
    OPTIMISTIC_COVERT_COMMIT = 3
}
//# sourceMappingURL=opsFogMode.d.ts.map