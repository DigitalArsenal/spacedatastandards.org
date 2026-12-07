/**
 * Live collaborator activity state in a room. Append new values only.
 */
export declare enum prsActivity {
    /**
     * Collaborator disconnected or explicitly went offline.
     */
    OFFLINE = 0,
    /**
     * Collaborator is active in the room.
     */
    ONLINE = 1,
    /**
     * Collaborator is actively composing a chat message.
     */
    TYPING = 2,
    /**
     * Collaborator is broadcasting live scenario clock, focus, and camera state.
     */
    PRESENTING = 3
}
//# sourceMappingURL=prsActivity.d.ts.map