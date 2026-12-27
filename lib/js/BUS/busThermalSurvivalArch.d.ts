/**
 * How a spacecraft or lander lives through a lunar night. Append new values only.
 */
export declare enum busThermalSurvivalArch {
    /**
     * Not stated
     */
    UNSPECIFIED = 0,
    /**
     * Radioisotope heater units
     */
    RHU = 1,
    /**
     * Radioisotope generator, such as an MMRTG: electricity and heat
     */
    RTG_MMRTG = 2,
    /**
     * Heaters on batteries
     */
    BATTERY_HEATER = 3,
    /**
     * Fuel cell that sunlight charges again
     */
    REGENERATIVE_FUEL_CELL = 4,
    /**
     * Heat stored in a material that melts and freezes
     */
    PHASE_CHANGE_THERMAL_MASS = 5,
    /**
     * Two or more of these together
     */
    HYBRID = 6
}
//# sourceMappingURL=busThermalSurvivalArch.d.ts.map