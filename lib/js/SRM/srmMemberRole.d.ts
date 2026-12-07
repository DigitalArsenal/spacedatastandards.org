/**
 * Member role inside a social or scenario room. Append new values only.
 */
export declare enum srmMemberRole {
    /**
     * Role not specified.
     */
    UNSPECIFIED = 0,
    /**
     * Read-only room participant.
     */
    VIEWER = 1,
    /**
     * Participant permitted to send messages, annotations, and scenario revisions.
     */
    COLLABORATOR = 2,
    /**
     * Participant permitted to moderate messages and manage non-owner members.
     */
    MODERATOR = 3,
    /**
     * Room owner with full membership, key-rotation, and archival authority.
     */
    OWNER = 4
}
//# sourceMappingURL=srmMemberRole.d.ts.map