/**
 * Where the wind of a puff comes from.
 * ORDINALS ARE WIRE VALUES: append new values only, never reorder or reuse.
 */
export declare enum pftWindBasis {
    /**
     * Not stated.
     */
    UNSPECIFIED = 0,
    /**
     * Wind was given at the puff's heights.
     */
    GIVEN = 1,
    /**
     * Wind was given at other heights only, and the nearest of it is held here.
     * ASSUMPTIONS names the heights.
     */
    HELD = 2,
    /**
     * No wind was given at all. The wind and shear of the puff are 0 because
     * nothing is known, not because the air is calm.
     */
    NONE = 3
}
//# sourceMappingURL=pftWindBasis.d.ts.map