/**
 * Progress of a comparison. Append new values only.
 */
export declare enum oxcRunStatus {
    UNSPECIFIED = 0,
    /**
     * The orbit record must first be flown to the first observation: its set
     * there is needed before the candidates can be written.
     */
    NEEDS_START_SET = 1,
    /**
     * The candidates were written and wait for a propagator's trajectories.
     */
    NEEDS_PROPAGATION = 2,
    /**
     * The comparison ran.
     */
    COMPARED = 3
}
//# sourceMappingURL=oxcRunStatus.d.ts.map