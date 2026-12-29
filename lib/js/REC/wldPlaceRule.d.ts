/**
 * How an entity's pose is anchored in the world. Append new values only.
 */
export declare enum wldPlaceRule {
    UNSPECIFIED = 0,
    /**
     * Anchored in the celestial body's fixed frame.
     */
    BODY_FIXED = 1,
    /**
     * Relative to PARENT_ENTITY_ID (seated crew, docked module, stowed rover).
     */
    PARENT_RELATIVE = 2,
    /**
     * Bound to a named VAMStation on PARENT_ENTITY_ID.
     */
    STATION_BOUND = 3,
    /**
     * Following a propagated orbital trajectory ($OCM/$OEM).
     */
    TRAJECTORY = 4,
    /**
     * Live piloted actor stepped by a $PVS physics module.
     */
    PILOTED = 5
}
//# sourceMappingURL=wldPlaceRule.d.ts.map