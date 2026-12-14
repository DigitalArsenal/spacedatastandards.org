/**
 * Kind of a follow-up attached to an existing finding, as the source names it
 * (verbatim in ADFFollowUp.KIND_TEXT). Append new values only.
 */
export declare enum adfFollowUpKind {
    /**
     * Follow-up kind not stated, or a kind not listed here (see KIND_TEXT).
     */
    UNSPECIFIED = 0,
    /**
     * Further observation or analysis of the parent finding (source kind "follow-up").
     */
    FOLLOW_UP = 1,
    /**
     * Correction of a claim in the parent finding (source kind "correction").
     */
    CORRECTION = 2,
    /**
     * Independent audit of the parent finding's data and method (source kind "audit").
     */
    AUDIT = 3,
    /**
     * Short note on the parent finding (source kind "note").
     */
    NOTE = 4,
    /**
     * Earlier archival detection of the parent finding's object (source kind "precovery").
     */
    PRECOVERY = 5,
    /**
     * Refutation of the parent finding's claim (source kind "refutation").
     */
    REFUTATION = 6,
    /**
     * Refined measurement or model of the parent finding (source kind "refinement").
     */
    REFINEMENT = 7
}
//# sourceMappingURL=adfFollowUpKind.d.ts.map