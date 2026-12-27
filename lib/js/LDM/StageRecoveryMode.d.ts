/**
 * How a stage comes back after its burn.
 * ORDINALS ARE WIRE VALUES: append new values only, never reorder or reuse.
 */
export declare enum StageRecoveryMode {
    /**
     * Not stated.
     */
    UNSPECIFIED = 0,
    /**
     * It does not come back.
     */
    EXPENDABLE = 1,
    /**
     * It lands upright on its engines, on land or on a ship.
     */
    VTVL_PROPULSIVE = 2,
    /**
     * Arms on a tower catch it as it hovers on its engines.
     */
    TOWER_CATCH = 3,
    /**
     * It glides on wings to a runway.
     */
    WINGED_RUNWAY = 4,
    /**
     * It comes down under parachutes.
     */
    PARACHUTE = 5,
    /**
     * A stated way that no other member names.
     */
    OTHER = 6
}
//# sourceMappingURL=StageRecoveryMode.d.ts.map