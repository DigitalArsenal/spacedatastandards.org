/**
 * Peer Registry Record - Durable trusted-peer registry state for an SDN node.
 *
 * PRR records describe one libp2p peer entry in a node's local peer registry.
 * The current registry is a projection over the latest PRR records by PEER_ID,
 * with deleted records acting as tombstones.
 * Trust category assigned to a peer in the local peer registry.
 * ORDINALS ARE WIRE VALUES: append new values only, never reorder or reuse.
 * Ordinals 0..4 align with PGP ownertrust: Untrusted (0 / Unknown), Limited
 * (1 / Marginal), Standard (2), Trusted (3 / Full), Admin (4). Ultimate (5)
 * represents root/node/hardware-attested Tier 5 trust, and Never (6)
 * represents explicit fail-closed distrust (hard veto). Producers mapping
 * internal negative sentinels (such as -1 for Never) MUST serialize Never as
 * ordinal 6 and NEVER write out-of-domain ordinals into `TRUST_LEVEL`.
 */
export declare enum peerRegistryTrustCategory {
    Untrusted = 0,
    Limited = 1,
    Standard = 2,
    Trusted = 3,
    Admin = 4,
    /**
     * Ultimate/root trust (node's own identity or hardware-attested Tier 5).
     */
    Ultimate = 5,
    /**
     * Deliberate explicit distrust (PGP ownertrust "n"): hard fail-closed veto.
     */
    Never = 6
}
//# sourceMappingURL=peerRegistryTrustCategory.d.ts.map