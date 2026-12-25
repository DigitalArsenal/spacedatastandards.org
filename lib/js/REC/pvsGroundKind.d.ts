/**
 * What the ground is. Append new values only; never reorder or reuse existing
 * values.
 */
export declare enum pvsGroundKind {
    UNSPECIFIED = 0,
    /**
     * Rock, concrete, asphalt: it does not yield.
     */
    HARD = 1,
    /**
     * Soil, sand, regolith, snow: a wheel sinks into it.
     */
    DEFORMABLE = 2,
    /**
     * Open water; HEIGHTS_M is its surface.
     */
    WATER = 3
}
//# sourceMappingURL=pvsGroundKind.d.ts.map