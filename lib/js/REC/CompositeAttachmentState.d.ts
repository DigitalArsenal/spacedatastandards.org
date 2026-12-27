/**
 * Whether two modules of a composite spacecraft are joined. Append new values only.
 */
export declare enum CompositeAttachmentState {
    /**
     * Not known, or not stated
     */
    UNKNOWN = 0,
    /**
     * Joined
     */
    ATTACHED = 1,
    /**
     * Apart
     */
    SEPARATED = 2,
    /**
     * Told to separate, and nothing confirms that they did
     */
    SEPARATION_COMMANDED_UNCONFIRMED = 3
}
//# sourceMappingURL=CompositeAttachmentState.d.ts.map