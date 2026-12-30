/**
 * Where the vehicle's power comes from. GVHEngineType is the machine that
 * drives it. Append new values only.
 */
export declare enum gvhPowerSource {
    /**
     * Not stated
     */
    UNSPECIFIED = 0,
    /**
     * Fuel burned in an engine
     */
    FUEL_INTERNAL_COMBUSTION = 1,
    /**
     * Battery charged elsewhere
     */
    BATTERY = 2,
    /**
     * Battery charged by the vehicle's own solar array
     */
    SOLAR_BATTERY = 3,
    /**
     * Radioisotope thermoelectric generator
     */
    RTG_RADIOISOTOPE = 4,
    /**
     * Fission reactor
     */
    NUCLEAR_FISSION = 5,
    /**
     * Engine and battery together
     */
    HYBRID_ELECTRIC = 6
}
//# sourceMappingURL=gvhPowerSource.d.ts.map