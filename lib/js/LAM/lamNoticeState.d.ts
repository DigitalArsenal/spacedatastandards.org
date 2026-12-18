/**
 * Whether a linked notice still stands, judged against the other notices
 * the link was made from. Ordinals are wire values: append only.
 */
export declare enum lamNoticeState {
    /**
     * Not stated.
     */
    UNSPECIFIED = 0,
    /**
     * No notice replaces or cancels it.
     */
    CURRENT = 1,
    /**
     * A REPLACE notice names it in SUPERSEDES_ID; the replacement is linked
     * in its own entry.
     */
    SUPERSEDED = 2,
    /**
     * A CANCEL notice names it in SUPERSEDES_ID.
     */
    CANCELLED = 3
}
//# sourceMappingURL=lamNoticeState.d.ts.map