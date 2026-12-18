/**
 * Why a hazard notice is linked to this launch. A link states every basis
 * it rests on. Ordinals are wire values: append only; never reorder or reuse.
 */
export declare enum lamHazardMatchBasis {
    /**
     * Not a basis; never written.
     */
    UNSPECIFIED = 0,
    /**
     * The notice's VOLUME_TYPE is SPACE_OPERATIONS.
     */
    SPACE_OPERATIONS_TYPE = 1,
    /**
     * The notice text names space activity (a launch, rocket, space flight,
     * reentry or debris); the words matched are in MATCHED_TERMS.
     */
    SPACE_TERMS = 2,
    /**
     * The notice text names this launch's mission or vehicle, or the
     * operator's designator for it; the words matched are in MATCHED_TERMS.
     */
    NAME_IN_TEXT = 3,
    /**
     * The notice's period overlaps the launch window.
     */
    WINDOW_OVERLAP = 4,
    /**
     * The notice's period overlaps a backup day of the launch window and not
     * the primary window.
     */
    BACKUP_DAY_OVERLAP = 5,
    /**
     * A polygon of the notice lies at or near the launch pad.
     */
    NEAR_PAD = 6,
    /**
     * A polygon of the notice lies along the ascent bearing from the pad,
     * within the vehicle's reach.
     */
    ASCENT_BEARING = 7
}
//# sourceMappingURL=lamHazardMatchBasis.d.ts.map