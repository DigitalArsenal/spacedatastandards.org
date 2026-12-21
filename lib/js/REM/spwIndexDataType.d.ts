/**
 * What a Kp, Ap or ap value is. Not stated is 0, so a record that predates the
 * field, or a producer that does not know, never reads as observed. The words
 * are those of F107DataType, plus two for values no source measured.
 */
export declare enum spwIndexDataType {
    /**
     * Not stated. Never read as observed.
     */
    NOT_STATED = 0,
    /**
     * Observed (the index centre's final or nowcast value)
     */
    OBS = 1,
    /**
     * Provider interpolation across a gap
     */
    INT = 2,
    /**
     * Predicted by a forecast centre: the 45-day Ap forecast, the 3-day Kp
     * forecast
     */
    PRD = 3,
    /**
     * Predicted from a monthly or longer-range model
     */
    PRM = 4,
    /**
     * Worked out from another index, as Kp from Ap through the Kp-ap table
     */
    DERIVED = 5,
    /**
     * A long mean (climatology) standing in for the day, as a 365-day mean Ap
     */
    MEAN = 6
}
//# sourceMappingURL=spwIndexDataType.d.ts.map