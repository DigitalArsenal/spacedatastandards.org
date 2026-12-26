/**
 * What a sounding platform does with its altitude. Append new values only.
 */
export declare enum SoundingControlMode {
    /**
     * Not stated
     */
    UNSPECIFIED = 0,
    /**
     * Rising
     */
    ASCENDING = 1,
    /**
     * Sinking
     */
    DESCENDING = 2,
    /**
     * Drifting at the altitude it is in balance at
     */
    FLOAT = 3,
    /**
     * Steering to an altitude chosen for its wind
     */
    CONTROLLED_ALTITUDE = 4
}
//# sourceMappingURL=SoundingControlMode.d.ts.map