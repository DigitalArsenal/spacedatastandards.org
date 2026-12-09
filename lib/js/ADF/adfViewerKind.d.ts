/**
 * Real-data interactive viewer panel kind for a finding card. Append new values only.
 */
export declare enum adfViewerKind {
    /**
     * Viewer kind not stated.
     */
    UNSPECIFIED = 0,
    /**
     * 3D Solar System heliocentric orbit and/or unlinked detection positions.
     */
    SOLAR_ORBIT = 1,
    /**
     * Measured light curve, SED, spectrum, astrometric wobble, or residual graph.
     */
    DATA_PLOT = 2,
    /**
     * Telescope cutout plates only (survey image blink / plate comparison).
     */
    SKY_CUTOUT = 3,
    /**
     * All-sky Mollweide footprint and candidate map.
     */
    SKY_MAP = 4,
    /**
     * Author-supplied compressed static figure image.
     */
    FIGURE = 5
}
//# sourceMappingURL=adfViewerKind.d.ts.map