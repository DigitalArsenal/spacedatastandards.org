/**
 * Who decides what the spacecraft does next. Append new values only; $MNV
 * carries the same ordinals in AUTONOMY_LEVEL.
 */
export declare enum gncAutonomyLevel {
    /**
     * Not stated.
     */
    UNSPECIFIED = 0,
    /**
     * The ground computes and commands each action.
     */
    GROUND_COMMANDED = 1,
    /**
     * The spacecraft runs a sequence the ground computed.
     */
    ONBOARD_SEQUENCED = 2,
    /**
     * The spacecraft computes its actions and the ground can stop them.
     */
    SUPERVISED_AUTONOMY = 3,
    /**
     * The spacecraft computes and executes with no ground in the loop.
     */
    FULL_ONBOARD_AUTONOMY = 4
}
//# sourceMappingURL=gncAutonomyLevel.d.ts.map