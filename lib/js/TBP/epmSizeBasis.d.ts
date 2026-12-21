/**
 * Quantitative basis on which an organization's size metric and size tier
 * are stated. ORDINALS ARE WIRE VALUES: members are appended only, never
 * reordered or reused.
 */
export declare enum epmSizeBasis {
    /**
     * Not stated
     */
    UNSPECIFIED = 0,
    /**
     * Employee headcount (whole count of personnel)
     */
    EMPLOYEES = 1,
    /**
     * Annual revenue in whole United States dollars (USD)
     */
    ANNUAL_REVENUE_USD = 2,
    /**
     * Number of active spacecraft operated by the organization
     */
    SATELLITES_OPERATED = 3,
    /**
     * Cumulative orbital launch attempts conducted as launch provider
     */
    LAUNCHES = 4
}
//# sourceMappingURL=epmSizeBasis.d.ts.map