/**
 * How the air the vehicle flew through was known. Append new values only;
 * never reorder or reuse existing values.
 */
export declare enum pvsAirBasis {
    UNSPECIFIED = 0,
    /**
     * The caller's PVSAir.
     */
    GIVEN = 1,
    /**
     * The module's own standard atmosphere, for what PVSAir did not state.
     */
    STANDARD_ATMOSPHERE = 2,
    /**
     * No air.
     */
    VACUUM = 3
}
//# sourceMappingURL=pvsAirBasis.d.ts.map