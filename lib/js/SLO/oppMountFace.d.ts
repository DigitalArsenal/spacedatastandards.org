/**
 * The face of the object a surface is mounted on, named by where that face
 * points in the object's nominal attitude: flying along its velocity with its
 * top away from the central body. In that attitude the body axes are +X
 * toward RAM, +Y toward ORBIT_NORMAL and +Z toward ZENITH. Append new values
 * only; never reorder or reuse existing values.
 */
export declare enum oppMountFace {
    UNSPECIFIED = 0,
    /**
     * Along the velocity.
     */
    RAM = 1,
    /**
     * Against the velocity.
     */
    WAKE = 2,
    /**
     * Away from the central body.
     */
    ZENITH = 3,
    /**
     * Toward the central body.
     */
    NADIR = 4,
    /**
     * Along the orbit's angular momentum.
     */
    ORBIT_NORMAL = 5,
    /**
     * Against the orbit's angular momentum.
     */
    ANTI_NORMAL = 6
}
//# sourceMappingURL=oppMountFace.d.ts.map