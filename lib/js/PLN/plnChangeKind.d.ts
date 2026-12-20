/**
 * What one change of a course of action does. Append new values only; never reorder or reuse a
 * value.
 */
export declare enum plnChangeKind {
    /**
     * Not stated. A reader refuses a change whose KIND is UNSPECIFIED.
     */
    UNSPECIFIED = 0,
    /**
     * An object is added to the task's set: a catalog object by NORAD_CAT_ID, otherwise the entity
     * TARGET_ID described by the record RECORD_STANDARD / RECORD_CID (such as "OMM" for a planned
     * satellite).
     */
    ADD_ENTITY = 1,
    /**
     * An object is taken out of the task's set: NORAD_CAT_ID for a catalog object, otherwise
     * TARGET_ID.
     */
    REMOVE_ENTITY = 2,
    /**
     * A ground site is added: TARGET_ID is its $SIT ID, RECORD_STANDARD "SIT" and RECORD_CID its
     * revision.
     */
    ADD_SITE = 3,
    /**
     * A ground site is taken out: TARGET_ID is its $SIT ID.
     */
    REMOVE_SITE = 4,
    /**
     * A link is added: TARGET_ID is its ID, described by the record RECORD_STANDARD / RECORD_CID.
     */
    ADD_LINK = 5,
    /**
     * A link is taken out: TARGET_ID is the link's ID in the scenario.
     */
    REMOVE_LINK = 6
}
//# sourceMappingURL=plnChangeKind.d.ts.map