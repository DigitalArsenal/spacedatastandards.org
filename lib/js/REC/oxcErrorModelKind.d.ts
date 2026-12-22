/**
 * How the predictions' own error is modeled. Append new values only.
 */
export declare enum oxcErrorModelKind {
    UNSPECIFIED = 0,
    /**
     * Independent from epoch to epoch: MODEL_SIGMA_POSITION_KM and
     * MODEL_SIGMA_VELOCITY_KM_S alone.
     */
    INDEPENDENT = 1,
    /**
     * Those two, the error of the orbit record as consider parameters, and a
     * covariance of the rest. Consider parameters are not fitted; their
     * uncertainty is carried into the covariance of the whole arc, so it is
     * correlated between epochs.
     */
    CONSIDER_PARAMETERS = 2
}
//# sourceMappingURL=oxcErrorModelKind.d.ts.map