/**
 * How a puff was released, which fixes how it grows while it rises.
 * ORDINALS ARE WIRE VALUES: append new values only, never reorder or reuse.
 */
export declare enum pftReleaseShape {
    /**
     * Not stated.
     */
    UNSPECIFIED = 0,
    /**
     * A piece of a line, released along a path. GROWTH_EXPONENT is 3 while it
     * rises by itself, and 4 when a ball takes it up.
     */
    LINE = 1,
    /**
     * A ball: matter gathered in one place, such as the cloud at a launch pad.
     * GROWTH_EXPONENT is 4. A ball that took time to gather may be held as
     * several puffs, by time of release.
     */
    BALL = 2
}
//# sourceMappingURL=pftReleaseShape.d.ts.map