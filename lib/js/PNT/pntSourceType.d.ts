/**
 * What a fix rests on. Append new values only.
 */
export declare enum pntSourceType {
    /**
     * Not stated.
     */
    UNSPECIFIED = 0,
    /**
     * Satellite navigation.
     */
    GNSS = 1,
    /**
     * Star tracking.
     */
    CELESTIAL_STAR = 2,
    /**
     * Direction of the Sun.
     */
    CELESTIAL_SUN = 3,
    /**
     * Direction of the Moon.
     */
    CELESTIAL_MOON = 4,
    /**
     * Polarization pattern of skylight.
     */
    SKY_POLARIZATION = 5,
    /**
     * Magnetic field: compass or anomaly map.
     */
    MAGNETIC = 6,
    /**
     * Inertial sensors from a known start.
     */
    INERTIAL = 7,
    /**
     * Camera images: visual odometry or matched features.
     */
    VISION_OPTICAL = 8,
    /**
     * Terrain heights or images matched to a map.
     */
    TERRAIN_RELATIVE = 9,
    /**
     * Radio signals that were not sent for navigation.
     */
    RF_OPPORTUNITY = 10,
    /**
     * Several sources in one solution; CONTRIBUTING_SOURCES lists them.
     */
    FUSED = 11
}
//# sourceMappingURL=pntSourceType.d.ts.map