/**
 * Signaling or PTT floor-control message kind. Append new values only.
 */
export declare enum wrsKind {
    /**
     * Message kind not specified.
     */
    UNSPECIFIED = 0,
    /**
     * WebRTC SDP offer initiating a DataChannel or media session.
     */
    SDP_OFFER = 1,
    /**
     * WebRTC SDP answer completing negotiation.
     */
    SDP_ANSWER = 2,
    /**
     * Trickle ICE candidate.
     */
    ICE_CANDIDATE = 3,
    /**
     * Graceful peer WebRTC session teardown.
     */
    HANGUP = 4,
    /**
     * Tactical PTT voice net floor request.
     */
    PTT_REQUEST = 5,
    /**
     * Tactical PTT floor grant (includes lease TTL).
     */
    PTT_GRANT = 6,
    /**
     * Tactical PTT floor release.
     */
    PTT_RELEASE = 7
}
//# sourceMappingURL=wrsKind.d.ts.map