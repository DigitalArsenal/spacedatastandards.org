/**
 * What the vehicle's position and heading rest on. Append new values only.
 */
export declare enum gvhNavSolutionSource {
    /**
     * Not stated
     */
    UNSPECIFIED = 0,
    /**
     * Satellite navigation
     */
    GNSS = 1,
    /**
     * Cameras matched to the terrain
     */
    VISION_TERRAIN_RELATIVE = 2,
    /**
     * Radio beacon on a lander
     */
    LANDER_BEACON = 3,
    /**
     * Navigation signals of a LunaNet relay
     */
    LUNANET_RELAY = 4,
    /**
     * Wheel odometry and inertial sensors from a known start
     */
    DEAD_RECKONING = 5,
    /**
     * Sun, stars or the polarization of the sky
     */
    CELESTIAL_POLARIZATION = 6,
    /**
     * Several of these together
     */
    FUSED_MULTI_SENSOR = 7
}
//# sourceMappingURL=gvhNavSolutionSource.d.ts.map