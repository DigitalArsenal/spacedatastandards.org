/**
 * Category of target referenced by a social relationship edge. Append new values only.
 */
export declare enum flwTargetKind {
    /**
     * Target kind not specified.
     */
    UNSPECIFIED = 0,
    /**
     * Individual user or organization identified by $EPM signing public key hex.
     */
    USER = 1,
    /**
     * SDN data or service provider node identified by libp2p PeerID.
     */
    PROVIDER_NODE = 2,
    /**
     * Social or scenario collaboration room identified by $SRM.ROOM_ID.
     */
    ROOM = 3
}
//# sourceMappingURL=flwTargetKind.d.ts.map