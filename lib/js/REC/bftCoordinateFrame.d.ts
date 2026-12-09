/**
 * Body-fixed coordinate convention for BFT coordinates. Append new values only.
 */
export declare enum bftCoordinateFrame {
    /**
     * Coordinate frame not stated.
     */
    UNSPECIFIED = 0,
    /**
     * IAU planetocentric latitude and east longitude (0..360 deg).
     */
    PLANETOCENTRIC_EAST = 1,
    /**
     * IAU planetographic latitude and west longitude (0..360 deg).
     */
    PLANETOGRAPHIC_WEST = 2,
    /**
     * WGS84 geodetic latitude (-90..90 deg) and east longitude (-180..180 deg).
     */
    WGS84 = 3,
    /**
     * Lunar Mean Earth / Polar Axis frame (LRO/LOLA east longitude).
     */
    MOON_ME = 4,
    /**
     * Jupiter System II atmospheric rotation frame.
     */
    SYSTEM_II = 5,
    /**
     * Gas giant System III magnetic rotation frame.
     */
    SYSTEM_III = 6,
    /**
     * Equatorial ring plane radial/azimuthal coordinates.
     */
    RING_PLANE = 7
}
//# sourceMappingURL=bftCoordinateFrame.d.ts.map