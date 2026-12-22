/**
 * How the states in one trajectory provenance interval were produced.
 * Append new values only; never reorder or reuse existing values.
 */
export declare enum ppeIntervalSourceKind {
    /**
     * Not stated.
     */
    UNSPECIFIED = 0,
    /**
     * Official or post-flight reconstructed trajectory (e.g., SPK/Horizons reconstruction).
     */
    RECONSTRUCTION = 1,
    /**
     * Gap-fill segment bridging disjoint source intervals.
     */
    GAP_FILL = 2,
    /**
     * Direct observation-derived interval (radiometric, radar, optical tracking).
     */
    OBSERVATION = 3,
    /**
     * Interpolated interval between authoritative state anchors.
     */
    INTERPOLATION = 4,
    /**
     * Numerically propagated or modeled trajectory interval (e.g., CR3BP or force model).
     */
    MODELED = 5
}
//# sourceMappingURL=ppeIntervalSourceKind.d.ts.map