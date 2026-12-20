/**
 * Why a window is NOT_USABLE. A window can fail for several reasons at once; UNUSABLE_REASONS lists
 * each. Append new values only; never reorder or reuse a value.
 */
export declare enum acwUnusableReason {
    UNSPECIFIED = 0,
    /**
     * The cloud fraction over the line-of-sight footprint exceeds the task's maximum.
     */
    CLOUD = 1,
    /**
     * The sun is below the task's minimum elevation at the target.
     */
    SUN_ELEVATION = 2,
    /**
     * The off-nadir angle exceeds the sensor's or the task's maximum.
     */
    OFF_NADIR = 3,
    /**
     * The target is outside the sensor's field of regard.
     */
    FIELD_OF_REGARD = 4
}
//# sourceMappingURL=acwUnusableReason.d.ts.map