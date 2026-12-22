/**
 * Whether a geomagnetic storm disturbed an arc. Append new values only.
 */
export declare enum oxcStormState {
    UNSPECIFIED = 0,
    /**
     * Every 3-hour interval of the window is observed and below the threshold.
     */
    NO_STORM = 1,
    STORM = 2,
    /**
     * No storm is seen, but part of the window is not observed, or only a daily
     * Ap that leaves it open.
     */
    UNKNOWN = 3
}
//# sourceMappingURL=oxcStormState.d.ts.map