/**
 * How a pattern places its satellites. Every satellite of a pattern flies a
 * circular orbit of one radius and one inclination.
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
    EXPLICIT = 2
}
//# sourceMappingURL=cdsPatternKind.d.ts.map