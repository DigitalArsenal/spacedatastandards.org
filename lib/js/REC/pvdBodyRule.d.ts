/**
 * Which bodies a vehicle suits. Append new values only; never reorder or reuse
 * existing values.
 */
export declare enum pvdBodyRule {
    UNSPECIFIED = 0,
    /**
     * Those in BODY_NAIF_IDS, and no others.
     */
    LISTED = 1,
    /**
     * Every body with solid ground.
     */
    SOLID_GROUND = 2,
    /**
     * Every body.
     */
    ANY = 3
}
//# sourceMappingURL=pvdBodyRule.d.ts.map