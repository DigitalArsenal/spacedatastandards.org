/**
 * How the adopted distance was measured.
 * Append new values only; never reorder or reuse existing values.
 */
export declare enum ssyDistanceTechnique {
    UNSPECIFIED = 0,
    /**
     * The host's distance is adopted (no independent error).
     */
    HOST = 1,
    TRGB = 2,
    SBF = 3,
    TULLY_FISHER = 4,
    BARYONIC_TULLY_FISHER = 5,
    CMD = 6,
    RR_LYRAE = 7,
    HORIZONTAL_BRANCH = 8,
    /**
     * Numerical action model.
     */
    NUMERICAL_ACTION = 9,
    BRIGHTEST_STARS = 10,
    SUPERNOVA = 11,
    CEPHEID = 12,
    PARALLAX = 13,
    /**
     * Kinematic distance (dispersion profiles), as for globular clusters.
     */
    KINEMATIC = 14,
    /**
     * Stated verbatim in DISTANCE_METHOD_TEXT.
     */
    OTHER = 15,
    /**
     * Redshift alone, through the expansion law of COSMOLOGY. Appended 1.389.0.
     */
    REDSHIFT_HUBBLE_FLOW = 16,
    /**
     * Redshift corrected by a reconstructed velocity field (Cosmicflows).
     */
    COSMICFLOWS_RECONSTRUCTION = 17,
    /**
     * Fundamental plane of early-type galaxies.
     */
    FUNDAMENTAL_PLANE = 18,
    /**
     * Type Ia supernova; SUPERNOVA is any other type, or a type not stated.
     */
    SN_IA = 19
}
//# sourceMappingURL=ssyDistanceTechnique.d.ts.map