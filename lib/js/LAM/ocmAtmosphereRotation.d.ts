/**
 * Whether the drag atmosphere co-rotates with the central body. Append new
 * values only.
 */
export declare enum ocmAtmosphereRotation {
    /**
     * Not stated: the propagator uses its own default (co-rotating for FFM).
     */
    UNSPECIFIED = 0,
    /**
     * Non-rotating (inertial) atmosphere: central-body rotation velocity is
     * not subtracted from the spacecraft velocity.
     */
    NON_ROTATING = 1,
    /**
     * Atmosphere co-rotates rigidly with the central body
     * (v_rel = v - omega x r).
     */
    COROTATING = 2
}
//# sourceMappingURL=ocmAtmosphereRotation.d.ts.map