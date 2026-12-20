/**
 * What a task's measure of performance computes, and in which units its value is stated. Append
 * new values only; never reorder or reuse a value.
 */
export declare enum plnMeasureKind {
    /**
     * Not stated. A module refuses a task whose measure is UNSPECIFIED.
     */
    UNSPECIFIED = 0,
    /**
     * Percent (0 to 100) of each block of MOP_BLOCK_S seconds during which at least MOP_MIN_COUNT
     * members of the task's set are above MOP_MASK_DEG elevation as seen from AREA: from the point
     * when AREA is a Point, from every point of it at once when it is a Polygon or MultiPolygon.
     * The result's LONGEST_GAP_S is the longest interval in the block when that did not hold.
     */
    PERCENT_TIME_IN_VIEW = 1,
    /**
     * Percent (0 to 100) of each block during which at least MOP_MIN_COUNT members of the set have an
     * access to AREA that is USABLE ($ACW acwUsability): above MOP_MASK_DEG elevation, the cloud
     * fraction over the footprint at most MOP_MAX_CLOUD_FRACTION, the sun at least
     * MOP_MIN_SUN_ELEVATION_DEG above the horizon at AREA and the off-nadir angle at most
     * MOP_MAX_OFF_NADIR_DEG; a threshold that is NaN is not applied. LONGEST_GAP_S is the longest
     * interval in the block with no usable access.
     */
    PERCENT_USABLE_ACCESS_TIME = 2,
    /**
     * Percent (0 to 100) of each block during which the communication path from AREA through at
     * least MOP_MIN_COUNT members of the set closes: in view above MOP_MASK_DEG elevation with a link
     * margin of at least MOP_MIN_LINK_MARGIN_DB. The $MSR states its WEATHER_SOURCE.
     */
    PERCENT_PATH_AVAILABILITY = 3,
    /**
     * Percent (0 to 100) of each block during which at least MOP_MIN_COUNT members of the set (a
     * positioning, navigation and timing constellation) are above MOP_MASK_DEG elevation as seen from
     * AREA and the PDOP of the members in view is at most MOP_MAX_PDOP. A PDOP needs at least four
     * members, so MOP_MIN_COUNT below 4 is read as 4. From the point when AREA is a Point, at every
     * sampled point of it at once when it is a Polygon or MultiPolygon. LONGEST_GAP_S is the longest
     * interval in the block when that did not hold. A point inside the denial area of an ADD_JAMMER
     * degradation counts no member in view.
     */
    PERCENT_TIME_DOP_UNDER_LIMIT = 4
}
//# sourceMappingURL=plnMeasureKind.d.ts.map