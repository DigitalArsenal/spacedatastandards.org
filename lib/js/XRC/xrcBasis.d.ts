/**
 * Basis of a step or artifact. An observed call can return a derived
 * product or a hypothetical scenario. Each carries its own basis.
 */
export declare enum xrcBasis {
    UNKNOWN = 0,
    /**
     * Directly recorded from the call or the source.
     */
    OBSERVED = 1,
    /**
     * Scheduled or proposed, with no assertion of execution.
     */
    PLANNED = 2,
    /**
     * Computed or inferred from other evidence.
     */
    DERIVED = 3,
    /**
     * Describes a counterfactual case.
     */
    HYPOTHETICAL = 4
}
//# sourceMappingURL=xrcBasis.d.ts.map