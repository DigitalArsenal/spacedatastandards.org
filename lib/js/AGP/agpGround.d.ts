/**
 * The ground under a solved antenna.
 */
export declare enum agpGround {
    UNSPECIFIED = 0,
    /**
     * No ground: the antenna alone in free space.
     */
    FREE_SPACE = 1,
    /**
     * A perfectly conducting plane at Z = 0.
     */
    PERFECT = 2,
    /**
     * A finite ground at Z = 0 by the reflection-coefficient approximation.
     */
    FINITE_REFLECTION_COEFFICIENT = 3,
    /**
     * A finite ground at Z = 0 by the Sommerfeld/Norton solution.
     */
    FINITE_SOMMERFELD_NORTON = 4
}
//# sourceMappingURL=agpGround.d.ts.map