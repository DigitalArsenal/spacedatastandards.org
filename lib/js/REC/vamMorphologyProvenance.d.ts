/**
 * What the shape of a model rests on. Append new values only; never reorder or reuse existing values.
 */
export declare enum vamMorphologyProvenance {
    /**
     * Not stated.
     */
    UNSPECIFIED = 0,
    /**
     * Drawings or CAD of the manufacturer.
     */
    MANUFACTURER_CAD = 1,
    /**
     * Resolved images taken from space (non-Earth imaging), checked.
     */
    VERIFIED_NEI = 2,
    /**
     * Resolved images taken with a telescope on the ground.
     */
    GROUND_TELESCOPE_MORPHOLOGY = 3,
    /**
     * Conjecture. A viewer shows such a model as one.
     */
    SPECULATIVE_ESTIMATE = 4,
    /**
     * Reconstructed or footprint-fitted directly from overhead satellite imagery ($GDI / $ANI).
     */
    SATELLITE_IMAGERY_DERIVED = 5
}
//# sourceMappingURL=vamMorphologyProvenance.d.ts.map