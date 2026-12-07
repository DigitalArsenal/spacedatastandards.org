/**
 * Entity reference kind for clickable in-chat deep-link mentions. Append new values only.
 */
export declare enum chtMentionKind {
    /**
     * Mention kind not specified.
     */
    UNSPECIFIED = 0,
    /**
     * Catalog satellite or space object (NORAD_CAT_ID or OBJECT_ID).
     */
    CATALOG_OBJECT = 1,
    /**
     * Ground site or sensor ($SIT / $SNR).
     */
    SITE_OR_SENSOR = 2,
    /**
     * Scenario epoch or UTC timestamp jump target.
     */
    EPOCH = 3,
    /**
     * User or entity profile ($EPM signing public key).
     */
    USER = 4,
    /**
     * Room reference ($SRM.ROOM_ID).
     */
    ROOM = 5,
    /**
     * Scenario revision reference ($REC CID).
     */
    SCENARIO_CID = 6
}
//# sourceMappingURL=chtMentionKind.d.ts.map