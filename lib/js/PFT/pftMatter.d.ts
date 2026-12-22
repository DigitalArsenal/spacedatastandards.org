/**
 * Kind of matter in a trail.
 * ORDINALS ARE WIRE VALUES: append new values only, never reorder or reuse.
 */
export declare enum pftMatter {
    /**
     * Not stated. A reader does not draw it.
     */
    UNSPECIFIED = 0,
    /**
     * Soot (black carbon).
     */
    SOOT = 1,
    /**
     * Alumina, Al2O3.
     */
    ALUMINA = 2,
    /**
     * Condensed water, liquid or ice.
     */
    CONDENSED_WATER = 3,
    /**
     * Water vapour. It is not visible; its extinction area is 0.
     */
    WATER_VAPOR = 4,
    /**
     * Dust or ash of mineral origin.
     */
    MINERAL_DUST = 5
}
//# sourceMappingURL=pftMatter.d.ts.map