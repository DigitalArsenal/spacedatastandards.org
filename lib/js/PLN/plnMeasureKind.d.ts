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
    PERCENT_TIME_IN_VIEW = 1
}
//# sourceMappingURL=plnMeasureKind.d.ts.map