/**
 * Breakup event type. Selects the NASA Standard Satellite Breakup Model
 * (SSBM) branch used to generate the fragment population.
 * Append new values only; never reorder or reuse existing values.
 */
export declare enum sbmEventType {
    UNKNOWN = 0,
    EXPLOSION = 1,
    COLLISION = 2,
    /**
     * A fragment leaves a parent spacecraft at EPOCH with a relative delta-V,
     * as a natural or intentional release rather than a breakup. The parent is
     * the target object; FRAGMENTS carry the released pieces.
     */
    RELEASE = 3
}
//# sourceMappingURL=sbmEventType.d.ts.map