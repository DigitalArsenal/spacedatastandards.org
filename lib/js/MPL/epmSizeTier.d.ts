/**
 * Coarse organization size tier, ordered strictly small to large.
 * ORDINALS ARE WIRE VALUES: members are appended only, never reordered or
 * reused.
 *
 * A tier MUST be derived from a sourced quantitative metric in
 * EPMOrganizationSize using these normative thresholds (never guessed;
 * omit ORGANIZATION_SIZE or leave TIER UNSPECIFIED when no sourced basis
 * is available):
 * - EMPLOYEES (headcount):
 *     STARTUP_SEED:    1 to 14
 *     STARTUP_GROWTH:  15 to 49
 *     SMALL:           50 to 499
 *     MID:             500 to 4,999
 *     LARGE:           5,000 to 24,999
 *     PRIME:           25,000 or more
 * - ANNUAL_REVENUE_USD (whole USD per fiscal year):
 *     STARTUP_SEED:    1 to 1,999,999
 *     STARTUP_GROWTH:  2,000,000 to 9,999,999
 *     SMALL:           10,000,000 to 99,999,999
 *     MID:             100,000,000 to 999,999,999
 *     LARGE:           1,000,000,000 to 9,999,999,999
 *     PRIME:           10,000,000,000 or more
 * - SATELLITES_OPERATED (active spacecraft):
 *     STARTUP_SEED:    1 to 2
 *     STARTUP_GROWTH:  3 to 9
 *     SMALL:           10 to 29
 *     MID:             30 to 99
 *     LARGE:           100 to 499
 *     PRIME:           500 or more
 * - LAUNCHES (cumulative orbital launch attempts):
 *     STARTUP_SEED:    1 to 2
 *     STARTUP_GROWTH:  3 to 9
 *     SMALL:           10 to 24
 *     MID:             25 to 99
 *     LARGE:           100 to 499
 *     PRIME:           500 or more
 */
export declare enum epmSizeTier {
    /**
     * Not stated or no sourced basis available
     */
    UNSPECIFIED = 0,
    /**
     * Seed-stage startup
     */
    STARTUP_SEED = 1,
    /**
     * Growth-stage startup
     */
    STARTUP_GROWTH = 2,
    /**
     * Small organization
     */
    SMALL = 3,
    /**
     * Mid-size organization
     */
    MID = 4,
    /**
     * Large organization
     */
    LARGE = 5,
    /**
     * Major prime contractor or top-scale enterprise
     */
    PRIME = 6
}
//# sourceMappingURL=epmSizeTier.d.ts.map