/**
 * One exoplanet and its independently sourced parameters. Column stems follow
 * NASA Exoplanet Archive PSCompPars (uppercase at the SDS boundary):
 * https://exoplanetarchive.ipac.caltech.edu/docs/API_PS_columns.html
 * Composite parameters need not form one self-consistent orbital solution.
 * Never propagate a citation from one parameter to another or assume an epoch.
 */
export declare enum exoDisposition {
    UNSPECIFIED = 0,
    CONFIRMED = 1,
    CANDIDATE = 2,
    DISPUTED = 3,
    RETRACTED = 4,
    /**
     * Shown to be no planet: an eclipsing binary, a blend or an artifact.
     * STATUS_REFERENCE says which. Appended 1.389.0.
     */
    FALSE_POSITIVE = 5
}
//# sourceMappingURL=exoDisposition.d.ts.map