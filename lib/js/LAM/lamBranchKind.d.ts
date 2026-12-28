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
    OTHER = 8,
    /**
     * An independently targetable reentry vehicle separated from a post-boost bus.
     */
    MIRV_RV = 9,
    /**
     * A hypersonic boost-glide vehicle separated from its booster.
     */
    GLIDE_VEHICLE = 10,
    /**
     * A penetration aid or decoy deployed in midcourse.
     */
    DECOY = 11,
    /**
     * A post-boost vehicle / warhead dispense bus after final main-stage separation.
     */
    POST_BOOST_VEHICLE = 12,
    /**
     * A missile-defense or counter-strike interceptor branch.
     */
    INTERCEPTOR = 13
}
//# sourceMappingURL=lamBranchKind.d.ts.map