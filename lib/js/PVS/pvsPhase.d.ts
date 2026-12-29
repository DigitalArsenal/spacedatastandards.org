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
    WRECKED = 4,
    /**
     * Clamped on launch pad awaiting liftoff release.
     */
    ON_PAD = 5,
    /**
     * Landed and resting on landing legs.
     */
    ON_LEGS = 6,
    /**
     * Docked to another orbital spacecraft or station.
     */
    DOCKED = 7,
    /**
     * Floating on ocean water following splashdown.
     */
    SPLASHED_DOWN = 8,
    /**
     * Captured and supported by launch tower catch arms.
     */
    CAUGHT = 9
}
//# sourceMappingURL=pvsPhase.d.ts.map