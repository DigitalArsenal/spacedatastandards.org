/**
 * Empirical horizontal neutral-wind model added to the drag relative velocity
 * (consumed by FFM's plugin_set_drag_options). Append new values only.
 */
export declare enum ocmHorizontalWindModel {
    /**
     * Not stated: the propagator uses its own default (no wind for FFM).
     */
    UNSPECIFIED = 0,
    /**
     * No horizontal neutral wind (co-rotating or inertial background only).
     */
    NONE = 1,
    /**
     * HWM14 quiet-time horizontal neutral winds only (Drob et al. 2015, Earth
     * and Space Science 2, 301-319; DWM07 geomagnetic disturbance omitted).
     */
    HWM14_QUIET = 2,
    /**
     * HWM14 total horizontal neutral winds (quiet-time winds plus DWM07
     * geomagnetic disturbance winds driven by 3-hour ap).
     */
    HWM14_TOTAL = 3
}
//# sourceMappingURL=ocmHorizontalWindModel.d.ts.map