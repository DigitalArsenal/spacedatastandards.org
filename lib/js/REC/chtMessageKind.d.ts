/**
 * Kind of social message or scenario collaboration event. Append new values only.
 */
export declare enum chtMessageKind {
    /**
     * Message kind not specified.
     */
    UNSPECIFIED = 0,
    /**
     * Standard text or markdown chat message.
     */
    TEXT = 1,
    /**
     * Announces a newly pushed signed scenario revision ($REC CID and change summary).
     */
    SCENARIO_REVISION = 2,
    /**
     * Spatial or temporal annotation pinned to a catalog object, surface coordinate, or epoch.
     */
    ANNOTATION_PIN = 3,
    /**
     * Reaction attached to TARGET_MESSAGE_ID.
     */
    REACTION = 4,
    /**
     * Edit replacing the body of TARGET_MESSAGE_ID (must match original AUTHOR_PUBKEY).
     */
    EDIT = 5,
    /**
     * Signed deletion or moderator redaction of TARGET_MESSAGE_ID.
     */
    TOMBSTONE = 6,
    /**
     * System membership or key-rotation event notice.
     */
    SYSTEM_EVENT = 7
}
//# sourceMappingURL=chtMessageKind.d.ts.map