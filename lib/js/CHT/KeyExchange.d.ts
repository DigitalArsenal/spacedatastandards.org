/**
 * Encryption Header for FlatBuffers field-level encryption
 * Key exchange algorithm used to derive the shared secret.
 * Ordinals are wire values: members are appended only.
 */
export declare enum KeyExchange {
    X25519 = 0,
    Secp256k1 = 1,
    P256 = 2,
    /**
     * Hybrid X25519 + ML-KEM-768 (FIPS 203). EPHEMERAL_PUBLIC_KEY carries the
     * 32-byte X25519 ephemeral public key; KEM_CIPHERTEXT carries the 1088-byte
     * ML-KEM-768 ciphertext. Both shared secrets feed KEY_DERIVATION.
     */
    X25519_MLKEM768 = 3,
    /**
     * Pure ML-KEM-768 (FIPS 203). EPHEMERAL_PUBLIC_KEY is an empty vector;
     * KEM_CIPHERTEXT carries the 1088-byte ciphertext.
     */
    MLKEM768 = 4,
    /**
     * Pure ML-KEM-1024 (FIPS 203). EPHEMERAL_PUBLIC_KEY is an empty vector;
     * KEM_CIPHERTEXT carries the 1568-byte ciphertext.
     */
    MLKEM1024 = 5
}
//# sourceMappingURL=KeyExchange.d.ts.map