/**
 * Resolution disposition of an adjudicated engagement. Append new values only.
 */
export declare enum adjOutcome {
    /**
     * Outcome not specified.
     */
    UNSPECIFIED = 0,
    /**
     * Shot / action aborted or blocked by ROE, propellant, or comm outage ($GSD).
     */
    BLOCKED = 1,
    /**
     * Engagement missed or failed to exceed burnthrough / damage threshold.
     */
    MISS_OR_NO_EFFECT = 2,
    /**
     * Target subsystem degraded (temporary dazzle, link degradation, partial damage).
     */
    DEGRADED = 3,
    /**
     * Target mission-killed (primary payload or TT&C lost; bus intact).
     */
    MISSION_KILL = 4,
    /**
     * Target catastrophically destroyed (structural breakup / debris event).
     */
    CATASTROPHIC_KILL = 5
}
//# sourceMappingURL=adjOutcome.d.ts.map