/**
 * Vertical coordinate of the field. Append new values only; never reorder or
 * reuse existing values.
 */
export declare enum wxfLevelKind {
    /**
     * Earth's surface; LEVEL_VALUE is unused.
     */
    Surface = 0,
    /**
     * Fixed height above ground; LEVEL_VALUE in metres.
     */
    HeightAboveGround = 1,
    /**
     * Isobaric level; LEVEL_VALUE in pascal.
     */
    PressureLevel = 2,
    /**
     * Mean sea level; LEVEL_VALUE is unused.
     */
    MeanSeaLevel = 3,
    /**
     * Whole atmospheric column; LEVEL_VALUE is unused.
     */
    EntireAtmosphere = 4,
    /**
     * Top of atmosphere; LEVEL_VALUE is unused.
     */
    TopOfAtmosphere = 5,
    /**
     * The producer's diagnosed tropopause; LEVEL_VALUE is unused. Its height is
     * a GeopotentialHeight field at this level, never implied by a pressure.
     */
    Tropopause = 6,
    /**
     * Geometric height above the reference ellipsoid; LEVEL_VALUE in metres.
     * For fields defined at altitude rather than on pressure levels (for
     * example the upper atmosphere).
     */
    HeightAboveEllipsoid = 7,
    /**
     * The top of the cloud a satellite retrieval saw in each cell; the level
     * varies from cell to cell and LEVEL_VALUE is unused. The height itself
     * is a GeopotentialHeight field at this level (a Temperature field gives
     * the cloud-top temperature), never implied by the level.
     */
    CloudTop = 8,
    /**
     * Geometric height above mean sea level; LEVEL_VALUE in metres (e.g.
     * MRMS 3D reflectivity levels).
     */
    HeightAboveMeanSeaLevel = 9,
    /**
     * Radar beam elevation angle above local horizon; LEVEL_VALUE in degrees
     * (e.g. NEXRAD Level II sweeps).
     */
    RadarElevationAngle = 10
}
//# sourceMappingURL=wxfLevelKind.d.ts.map