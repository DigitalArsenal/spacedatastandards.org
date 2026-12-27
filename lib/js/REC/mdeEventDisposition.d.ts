/**
 * What a detector makes of an event once it has compared the change with what
 * propulsion can do. Append new values only; never reorder or reuse existing
 * values.
 */
export declare enum mdeEventDisposition {
    /**
     * Not compared, or not stated.
     */
    UNSPECIFIED = 0,
    /**
     * The object maneuvered.
     */
    CONFIRMED_MANEUVER = 1,
    /**
     * The element sets before and after the change seem to belong to two
     * objects whose catalog numbers were exchanged. CANDIDATE_SWAP_NORAD_ID
     * names the other one when it is known. No $MNV is emitted for it.
     */
    SUSPECTED_CATALOG_CROSSTAG = 2,
    /**
     * No propulsion explains the change, and nothing points to an exchange. No
     * $MNV is emitted for it.
     */
    QUARANTINED_UNPHYSICAL = 3
}
//# sourceMappingURL=mdeEventDisposition.d.ts.map