/**
 * The atmosphere the drag of a set reads, PERTURBATIONS.ATMOSPHERIC_MODEL of its $OCM as the $ATM pair
 * {MODEL, YEAR}. The ordinals are this enum's own: $PCF pcfAtmosphereFamily, named beside each, has other
 * ordinals and no DTM2020. See "Atmosphere" above for what each may be combined with. Append new values only.
 */
export declare enum morAtmosphereModel {
    /**
     * The theory's own: none for SGP4, {JXX, 1970} for SGP4XP and AP.
     */
    THEORY = 0,
    /**
     * {JXX, 1970}, Jacchia 1970. $PCF JACCHIA70 (8).
     */
    JXX_1970 = 1,
    /**
     * {NRLMSIS00E, 2000}, NRLMSISE-00. $PCF NRLMSISE00 (1).
     */
    NRLMSIS00E_2000 = 2,
    /**
     * {DTM_XX, 2020}, DTM2020. No $PCF value.
     */
    DTM2020 = 3,
    /**
     * {JB08, 2008}, Jacchia-Bowman 2008. $PCF JB2008 (6).
     */
    JB2008 = 4
}
//# sourceMappingURL=morAtmosphereModel.d.ts.map