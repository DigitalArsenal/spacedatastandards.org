/**
 * A sensor or measurement the navigation solution uses. Append new values only.
 */
export declare enum gncNavSensorType {
    /**
     * Not stated.
     */
    UNSPECIFIED = 0,
    STAR_TRACKER = 1,
    /**
     * Center of brightness of the target body in a camera image.
     */
    OPTICAL_CENTROID = 2,
    /**
     * Surface landmarks in a camera image (terrain relative navigation).
     */
    OPTICAL_LANDMARK_TRN = 3,
    LIDAR_ALTIMETER = 4,
    /**
     * Range and Doppler from ground stations.
     */
    RADIOMETRIC_GROUND = 5,
    /**
     * Radio ranging to another spacecraft.
     */
    RF_INTERSATELLITE = 6,
    /**
     * Polarization of skylight.
     */
    CELESTIAL_POLARIZATION = 7,
    INERTIAL_IMU = 8,
    /**
     * Camera and inertial measurements in one filter.
     */
    FUSED_OPTICAL_INERTIAL = 9
}
//# sourceMappingURL=gncNavSensorType.d.ts.map