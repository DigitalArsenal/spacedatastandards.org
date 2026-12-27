/**
 * State of a part that moves or deploys. Append new values only.
 */
export declare enum oppElementDeployState {
    /**
     * Not seen, or not stated
     */
    UNKNOWN = 0,
    CLOSED = 1,
    OPEN = 2,
    /**
     * Between open and closed, or between stowed and deployed
     */
    PARTIAL = 3,
    DEPLOYED = 4,
    FOLDED = 5,
    STOWED = 6
}
//# sourceMappingURL=oppElementDeployState.d.ts.map