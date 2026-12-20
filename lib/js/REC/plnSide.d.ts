/**
 * Whose satellites a task's set is, as the plan's author sees them: sides are relative to the
 * plan, not exercise colors ($OPS opsFactionSide). Append new values only; never reorder or reuse
 * a value.
 */
export declare enum plnSide {
    /**
     * Not stated: the plan's own satellites, which it tasks, as every task written before SET_SIDE.
     * There is no separate OWN value.
     */
    UNSPECIFIED = 0,
    /**
     * Allied, partner or commercial satellites that support the plan and that it does not task.
     */
    FRIENDLY = 1,
    /**
     * The other side's satellites: the measure is that side's capability over AREA, such as its
     * coverage of it.
     */
    ADVERSARY = 2,
    /**
     * Satellites of neither side.
     */
    NEUTRAL = 3
}
//# sourceMappingURL=plnSide.d.ts.map