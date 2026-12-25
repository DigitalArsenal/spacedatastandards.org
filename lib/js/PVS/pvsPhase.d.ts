/**
 * Where the vehicle is. Append new values only; never reorder or reuse
 * existing values.
 */
export declare enum pvsPhase {
    UNSPECIFIED = 0,
    /**
     * Something on the vehicle touches the ground.
     */
    ON_GROUND = 1,
    /**
     * Flying where the air matters.
     */
    IN_AIR = 2,
    /**
     * Flying where it does not.
     */
    IN_SPACE = 3,
    /**
     * Wrecked. The state no longer changes until a new START.
     */
    WRECKED = 4
}
//# sourceMappingURL=pvsPhase.d.ts.map