/**
 * Simulation and governance execution mode. Append new values only.
 */
export declare enum opsMode {
    /**
     * Execution mode not specified.
     */
    UNSPECIFIED = 0,
    /**
     * Open or private collaborative scenario editing with shared truth.
     */
    FREE_COLLAB = 1,
    /**
     * Instructor-led training or LVC exercise with dynamic injects and AAR scoring.
     */
    EXERCISE = 2,
    /**
     * Fog-of-war PvP wargame adjudicated by a White-Cell or federated SDN referee
     * with per-faction $GSD belief projection and post-match full-truth verification.
     */
    PVP_REFEREE = 3,
    /**
     * Serverless peer-to-peer PvP wargame using simultaneous commit-reveal lockstep.
     */
    PVP_COMMIT_REVEAL = 4,
    /**
     * Live operational common operating picture (COP) integrating real-world $COT/$TRK feeds.
     */
    LIVE_OPS = 5
}
//# sourceMappingURL=opsMode.d.ts.map