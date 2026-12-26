/**
 * How a dock lifts or dries a ship. Ordinals are wire values: append only.
 */
export declare enum sitDryDockKind {
    /**
     * Not stated
     */
    UNSPECIFIED = 0,
    /**
     * A basin in the ground, closed by a gate and pumped dry
     */
    GRAVING_DOCK = 1,
    /**
     * A floating structure that sinks to take the ship and rises with it
     */
    FLOATING_DOCK = 2,
    /**
     * Rails on which the ship is hauled out of the water
     */
    MARINE_RAILWAY = 3,
    /**
     * A platform that hoists the ship to the level of the yard
     */
    SHIP_LIFT = 4,
    /**
     * A stated kind that no other member names
     */
    OTHER = 5
}
//# sourceMappingURL=sitDryDockKind.d.ts.map