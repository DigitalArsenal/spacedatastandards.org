/**
 * Which part of the task's AREA a row covers. Append new values only; never reorder or reuse a value.
 */
export declare enum msrAreaPart {
    /**
     * Not partitioned: the row covers the task's whole AREA, as every row written before this enum
     * does and every row of a task with no jammer. There is no separate WHOLE value.
     */
    UNSPECIFIED = 0,
    /**
     * Only the sampled points of AREA inside the denial area of the case's ADD_JAMMER degradations.
     */
    INSIDE_DENIAL = 1,
    /**
     * Only the sampled points of AREA outside it.
     */
    OUTSIDE_DENIAL = 2
}
//# sourceMappingURL=msrAreaPart.d.ts.map