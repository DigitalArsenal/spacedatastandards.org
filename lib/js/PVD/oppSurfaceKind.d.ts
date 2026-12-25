/**
 * Functional role of one exterior surface. Append new values only; never
 * reorder or reuse existing values.
 */
export declare enum oppSurfaceKind {
    UNSPECIFIED = 0,
    BUS_BODY = 1,
    SOLAR_ARRAY = 2,
    ANTENNA_DISH = 3,
    ANTENNA_PANEL = 4,
    RADIATOR = 5,
    THERMAL_BLANKET = 6,
    OPTICAL_APERTURE = 7,
    BOOM = 8,
    TRUSS = 9,
    TANK = 10,
    NOZZLE = 11,
    SHIELD = 12,
    DOCKING_INTERFACE = 13,
    OTHER = 14,
    /**
     * A wire or rod antenna.
     */
    ANTENNA_WHIP = 15,
    /**
     * The antenna of an imaging or tracking radar.
     */
    RADAR_ANTENNA = 16,
    /**
     * A body carried in order to be released, such as a kinetic rod.
     */
    KINETIC_PROJECTILE = 17,
    /**
     * An aperture that sends out a beam of directed energy.
     */
    BEAM_EMITTER = 18,
    /**
     * A capsule carried in order to be released and brought back through the
     * atmosphere to a ground point, heat shield first.
     */
    RETURN_CAPSULE = 19
}
//# sourceMappingURL=oppSurfaceKind.d.ts.map