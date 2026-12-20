/**
 * Scoped operational capability granted to a delegated device. Append new values only.
 */
export declare enum dvaScope {
    /**
     * Scope unspecified.
     */
    UNSPECIFIED = 0,
    /**
     * Sign and decrypt $CHT social/scenario chat and $PRS presence frames.
     */
    CHAT_AND_PRESENCE = 1,
    /**
     * Sign $SCN scenario revisions and $ORD live collaborative edits.
     */
    SCENARIO_EDIT = 2,
    /**
     * Issue tactical/wargame $ORD orders and commitments.
     */
    WARGAME_ORDERS = 3,
    /**
     * Emit signed real-world $COT / $TRK GNSS position beacons.
     */
    LIVE_COT_POSITION = 4,
    /**
     * Authorize room membership changes and $SRM key rotations.
     */
    ROOM_ADMIN = 5,
    /**
     * Approve desktop/kiosk console sign-in challenges ($ACT).
     */
    CONSOLE_LOGIN_APPROVE = 6
}
//# sourceMappingURL=dvaScope.d.ts.map