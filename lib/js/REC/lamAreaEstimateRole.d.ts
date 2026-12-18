/**
 * How the trajectory estimate on this LAM used a hazard polygon. Ordinals
 * are wire values: append only.
 */
export declare enum lamAreaEstimateRole {
    /**
     * Not used, or no estimate on this LAM.
     */
    UNUSED = 0,
    /**
     * The launch azimuth in AZIMUTH_FIT was fitted to this polygon.
     */
    FITTED = 1,
    /**
     * The estimate was checked against this polygon after the fit; its
     * disagreement is carried in the INSERTION uncertainties.
     */
    CHECKED = 2
}
//# sourceMappingURL=lamAreaEstimateRole.d.ts.map