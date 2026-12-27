/**
 * Where an upper-air profile comes from. Append new values only.
 */
export declare enum UpperAirSourceType {
    /**
     * Not stated
     */
    UNSPECIFIED = 0,
    /**
     * Measured by a balloon on its way up
     */
    RADIOSONDE = 1,
    /**
     * Measured by a sonde dropped from an aircraft
     */
    DROPSONDE = 2,
    /**
     * Column of the GFS forecast
     */
    NWP_GFS = 3,
    /**
     * Column of an ECMWF forecast
     */
    NWP_ECMWF = 4,
    /**
     * Column of the AROME forecast
     */
    NWP_AROME = 5,
    /**
     * Column of a reanalysis
     */
    REANALYSIS = 6,
    /**
     * Measured by a Doppler lidar
     */
    DOPPLER_LIDAR = 7
}
//# sourceMappingURL=UpperAirSourceType.d.ts.map