/**
 * Room visibility and encryption mode. Append new values only.
 */
export declare enum srmVisibility {
    /**
     * Visibility not specified.
     */
    UNSPECIFIED = 0,
    /**
     * Public room readable signed-out; posting requires a valid author signature.
     */
    PUBLIC = 1,
    /**
     * End-to-end encrypted room; content key wrapped per member via $ENC/$KMF envelopes.
     */
    PRIVATE_E2EE = 2,
    /**
     * End-to-end encrypted room keyed from a shared invite secret carried in a URL fragment.
     */
    INVITE_LINK_E2EE = 3,
    /**
     * Immutable 1:1 encrypted direct message room between two fixed participants.
     */
    DIRECT_MESSAGE = 4
}
//# sourceMappingURL=srmVisibility.d.ts.map