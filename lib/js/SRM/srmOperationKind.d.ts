/**
 * Operational purpose of a room or compartment. Append new values only.
 */
export declare enum srmOperationKind {
    /**
     * Purpose not specified (defaults to general social/scenario chat).
     */
    UNSPECIFIED = 0,
    /**
     * General social chat or 1:1 DM room.
     */
    SOCIAL_CHAT = 1,
    /**
     * Collaborative 4D scenario authoring room.
     */
    COLLAB_SCENARIO = 2,
    /**
     * Instructor-led training or LVC exercise room.
     */
    EXERCISE_TRAINING = 3,
    /**
     * PvP wargaming lobby or faction compartment room.
     */
    PVP_WARGAME = 4,
    /**
     * Live operational common operating picture (COP) and BFT tracking net.
     */
    LIVE_OPS_NET = 5
}
//# sourceMappingURL=srmOperationKind.d.ts.map