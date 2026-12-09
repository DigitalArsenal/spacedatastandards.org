/**
 * Lifecycle status of an active region on the visible solar disk. Append new values only.
 */
export declare enum sroRegionLifecycle {
    /**
     * Lifecycle status not stated.
     */
    UNSPECIFIED = 0,
    /**
     * Newly emerged or newly numbered region (e.g., within 24 hours of first_date).
     */
    NEW = 1,
    /**
     * Established active region on the visible disk.
     */
    ACTIVE = 2,
    /**
     * Decayed region or recently unnumbered plage remnant (e.g., parenthesized label).
     */
    DECAYED = 3,
    /**
     * Region rotating onto the east solar limb.
     */
    LIMB_ROTATING_IN = 4,
    /**
     * Region rotating off the west solar limb.
     */
    LIMB_ROTATING_OUT = 5
}
//# sourceMappingURL=sroRegionLifecycle.d.ts.map