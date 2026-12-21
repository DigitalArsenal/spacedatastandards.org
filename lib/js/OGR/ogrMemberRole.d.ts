/**
 * Role held by a member within an organization group.
 * ORDINALS ARE WIRE VALUES: append new values only, never reorder or reuse.
 */
export declare enum ogrMemberRole {
    /**
     * Standard group member with group decryption/access privileges.
     */
    MEMBER = 0,
    /**
     * Administrator authorized to manage this group and its sub-groups.
     */
    GROUP_ADMIN = 1,
    /**
     * Organization-wide administrator authorized across the full org hierarchy.
     */
    ORG_ADMIN = 2
}
//# sourceMappingURL=ogrMemberRole.d.ts.map