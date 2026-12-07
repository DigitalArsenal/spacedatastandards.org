/**
 * Directed relationship asserted by the follower toward the target. Append new values only.
 */
export declare enum flwRelation {
    /**
     * Relationship not specified.
     */
    UNSPECIFIED = 0,
    /**
     * Subscribe to updates and highlight content from the target.
     */
    FOLLOW = 1,
    /**
     * Suppress notifications and feed visibility for the target locally.
     */
    MUTE = 2,
    /**
     * Reject direct messages and suppress all content from the target locally.
     */
    BLOCK = 3
}
//# sourceMappingURL=flwRelation.d.ts.map