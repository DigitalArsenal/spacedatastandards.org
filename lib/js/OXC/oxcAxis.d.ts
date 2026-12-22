/**
 * Direction of a velocity change or an acceleration, in the orbit's own axes
 * at that time (U, V, W of $MNV). Append new values only.
 */
export declare enum oxcAxis {
    UNSPECIFIED = 0,
    /**
     * U: along the radius.
     */
    RADIAL = 1,
    /**
     * V: across the radius in the orbit plane, along the motion.
     */
    IN_TRACK = 2,
    /**
     * W: along the orbit normal.
     */
    CROSS_TRACK = 3
}
//# sourceMappingURL=oxcAxis.d.ts.map