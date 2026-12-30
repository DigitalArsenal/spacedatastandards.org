/**
 * How the solar array deploys, and whether it can be stowed again. Append new
 * values only; never reorder or reuse existing values.
 */
export declare enum ppsDeployableType {
    /**
     * Not stated.
     */
    UNSPECIFIED = 0,
    /**
     * Body-mounted or rigid: it does not deploy.
     */
    FIXED = 1,
    /**
     * Folded panels, deployed once.
     */
    FOLDED_ONE_SHOT = 2,
    /**
     * Rolled blanket, deployed once (ROSA, iROSA).
     */
    ROLL_OUT_ONE_SHOT = 3,
    /**
     * Rolled blanket that can be rolled up and deployed again.
     */
    ROLL_OUT_RETRACTABLE = 4,
    /**
     * Folded panels that can be stowed and deployed again.
     */
    FOLDED_RETRACTABLE = 5
}
//# sourceMappingURL=ppsDeployableType.d.ts.map