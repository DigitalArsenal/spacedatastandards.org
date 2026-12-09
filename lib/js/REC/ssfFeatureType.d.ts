/**
 * Kind of solar synoptic feature. Append new values only.
 */
export declare enum ssfFeatureType {
    /**
     * Not stated. Ordinal 0 so an unset field is never read as a real kind.
     */
    UNSPECIFIED = 0,
    /**
     * Coronal hole polygon (equatorial or polar open-field region).
     */
    CORONAL_HOLE = 1,
    /**
     * Active or quiescent chromospheric filament (H-alpha / EUV absorption).
     */
    FILAMENT = 2,
    /**
     * Off-limb solar prominence extending above the photosphere.
     */
    PROMINENCE = 3,
    /**
     * Photospheric magnetic neutral line (polarity inversion line, PIL).
     */
    NEUTRAL_LINE = 4,
    /**
     * Heliospheric current sheet (PFSS source-surface neutral line, HCS).
     */
    HELIOSPHERIC_CURRENT_SHEET = 5,
    /**
     * Large-scale magnetic polarity sector marker (+ or -).
     */
    POLARITY_SECTOR_MARKER = 6,
    /**
     * Active region or sunspot group contour outline.
     */
    ACTIVE_REGION_OUTLINE = 7,
    /**
     * Coronal X-ray / EUV sigmoid structure.
     */
    SIGMOID = 8,
    /**
     * A solar feature kind this enum does not model.
     */
    CUSTOM = 9
}
//# sourceMappingURL=ssfFeatureType.d.ts.map