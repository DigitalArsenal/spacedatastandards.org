/**
 * The part of a flight a path or a hazard polygon belongs to. Ordinals are
 * wire values: append only; never reorder or reuse.
 */
export declare enum lamBranchKind {
    /**
     * Not assigned.
     */
    UNSPECIFIED = 0,
    /**
     * The ascent from the pad to orbit insertion: the path of the LAM's
     * top-level samples. Used for hazard polygons only; no branch has this
     * kind.
     */
    ASCENT_CORRIDOR = 1,
    /**
     * A booster flying back to a landing zone or a droneship.
     */
    BOOSTER_RETURN = 2,
    /**
     * A spent booster or stage falling to the sea or ground unrecovered.
     */
    BOOSTER_DROP = 3,
    /**
     * Payload fairing halves falling or recovered.
     */
    FAIRING = 4,
    /**
     * The upper stage's deorbit and reentry after payload separation.
     */
    UPPER_STAGE_DISPOSAL = 5,
    /**
     * A reusable upper stage's reentry and its splashdown or landing.
     */
    SHIP_REENTRY = 6,
    /**
     * The orbit after insertion, propagated from INSERTION.
     */
    ESTIMATED_ORBIT = 7,
    /**
     * None of the above; the branch's NAME says what it is.
     */
    OTHER = 8
}
//# sourceMappingURL=lamBranchKind.d.ts.map