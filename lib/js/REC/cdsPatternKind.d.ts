/**
 * How a pattern places its satellites. In WALKER_DELTA, WALKER_STAR and
 * EXPLICIT patterns every satellite flies a circular orbit of one radius and
 * one inclination; in ELLIPTICAL patterns each satellite flies its own orbit.
 */
export declare enum cdsPatternKind {
    /**
     * Walker Delta T/P/F: P planes with ascending nodes 360/P degrees apart,
     * T/P satellites equally spaced in each, and satellites in adjacent planes
     * offset in argument of latitude by F * 360 / T degrees.
     */
    WALKER_DELTA = 0,
    /**
     * Walker Star T/P/F: as WALKER_DELTA with ascending nodes 180/P degrees
     * apart, so the planes span half a circle of node longitude.
     */
    WALKER_STAR = 1,
    /**
     * Ascending node and argument of latitude given for each satellite
     * (RAAN_DEG and ARGUMENT_OF_LATITUDE_DEG), for any circular pattern of one
     * radius and one inclination: polar streets of coverage, uneven plane spacing.
     */
    EXPLICIT = 2,
    /**
     * Each satellite's orbit given by its elements (ORBITS), elliptical or
     * circular, of any size, shape and orientation. Measured by the minimum look
     * angle, not by RMAX,n.
     */
    ELLIPTICAL = 3
}
//# sourceMappingURL=cdsPatternKind.d.ts.map