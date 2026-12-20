/**
 * Which weather the value used. Append new values only; never reorder or reuse a value.
 */
export declare enum msrWeatherSource {
    /**
     * Not stated. A reader refuses to present the figure of a weather task with UNSPECIFIED.
     */
    UNSPECIFIED = 0,
    /**
     * No weather applied: the measure does not depend on it.
     */
    NONE = 1,
    /**
     * Published $WXF fields (a cloud or rain field of a model run or analysis), among INPUTS.
     */
    WXF_FIELD = 2,
    /**
     * The ITU-R statistical model of the site and the percentage of time, not an observed or
     * forecast field.
     */
    ITU_STATISTICAL = 3
}
//# sourceMappingURL=msrWeatherSource.d.ts.map