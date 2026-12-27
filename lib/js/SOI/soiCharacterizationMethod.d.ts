/**
 * How the characterization was worked out. Append new values only.
 */
export declare enum soiCharacterizationMethod {
    /**
     * Not stated
     */
    UNKNOWN = 0,
    /**
     * Convex shape inverted from light curves
     */
    CONVEX_INVERSION = 1,
    /**
     * A model fitted to a light curve
     */
    LIGHT_CURVE_MODEL_FIT = 2,
    /**
     * Materials separated by their colors
     */
    MULTISPECTRAL_UNMIXING = 3,
    /**
     * A trained model
     */
    ML_INFERENCE = 4,
    /**
     * Two or more of these together
     */
    HYBRID = 5
}
//# sourceMappingURL=soiCharacterizationMethod.d.ts.map