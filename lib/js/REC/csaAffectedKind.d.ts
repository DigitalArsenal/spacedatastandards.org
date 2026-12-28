/**
 * What an affected row is. Append new values only; never reorder or reuse a value.
 */
export declare enum csaAffectedKind {
    UNSPECIFIED = 0,
    SPACE_OBJECT = 1,
    GROUND_SITE = 2,
    /**
     * An individual building or urban structure footprint affected by a blast event.
     */
    BUILDING_STRUCTURE = 3,
    /**
     * A gridded urban population cell affected by a blast or fallout zone.
     */
    URBAN_POPULATION_CELL = 4
}
//# sourceMappingURL=csaAffectedKind.d.ts.map