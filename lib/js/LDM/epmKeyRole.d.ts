/**
 * Functional role of a cryptographic key within an EPM. ORDINALS ARE WIRE
 * VALUES: members are appended only, never reordered or reused. Separates
 * classical libp2p transport PeerID keys (Ed25519 / Secp256k1) from
 * post-quantum root identity signing (ML-DSA-65), hybrid encryption
 * (X25519+ML-KEM-768), and publication signing keys.
 */
export declare enum epmKeyRole {
    /**
     * Not stated (legacy records predating KEY_ROLE)
     */
    UNSPECIFIED = 0,
    /**
     * Classical libp2p transport PeerID key
     */
    TRANSPORT_PEER_ID = 1,
    /**
     * Root entity identity signing key (e.g., ML-DSA-65 or Ed25519)
     */
    IDENTITY_SIGNING = 2,
    /**
     * Entity encryption / key-encapsulation key (e.g., X25519+ML-KEM-768)
     */
    ENCRYPTION = 3,
    /**
     * Dedicated dataset/record publication signing key
     */
    PUBLICATION_SIGNING = 4
}
//# sourceMappingURL=epmKeyRole.d.ts.map