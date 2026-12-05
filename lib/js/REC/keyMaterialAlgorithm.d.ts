export declare enum keyMaterialAlgorithm {
    Unknown = 0,
    Ed25519Seed = 1,
    Ed25519Public = 2,
    X25519Private = 3,
    X25519Public = 4,
    Aes256Gcm = 5,
    Opaque = 6,
    Secp256k1Public = 7,
    /**
     * ML-KEM-768 (FIPS 203) 64-byte seed (d || z).
     */
    MlKem768Seed = 8,
    /**
     * ML-KEM-768 encapsulation key, 1184 bytes.
     */
    MlKem768Public = 9,
    /**
     * ML-KEM-1024 (FIPS 203) 64-byte seed (d || z).
     */
    MlKem1024Seed = 10,
    /**
     * ML-KEM-1024 encapsulation key, 1568 bytes.
     */
    MlKem1024Public = 11,
    /**
     * ML-DSA-65 (FIPS 204) 32-byte seed (xi).
     */
    MlDsa65Seed = 12,
    /**
     * ML-DSA-65 verification key, 1952 bytes.
     */
    MlDsa65Public = 13,
    /**
     * ML-DSA-87 (FIPS 204) 32-byte seed (xi).
     */
    MlDsa87Seed = 14,
    /**
     * ML-DSA-87 verification key, 2592 bytes.
     */
    MlDsa87Public = 15,
    /**
     * Hybrid X25519 + ML-KEM-768 seed: 32-byte X25519 private key followed by
     * the 64-byte ML-KEM-768 seed.
     */
    HybridX25519MlKem768Seed = 16,
    /**
     * Hybrid X25519 + ML-KEM-768 public key: 32-byte X25519 public key
     * followed by the 1184-byte ML-KEM-768 encapsulation key (1216 bytes).
     */
    HybridX25519MlKem768Public = 17,
    /**
     * SLH-DSA-SHA2-256s (FIPS 205) private seed material.
     */
    SlhDsaSha2256sSeed = 18,
    /**
     * SLH-DSA-SHA2-256s public key, 64 bytes.
     */
    SlhDsaSha2256sPublic = 19
}
//# sourceMappingURL=keyMaterialAlgorithm.d.ts.map