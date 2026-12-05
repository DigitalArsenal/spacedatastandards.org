export declare enum keyMaterialEncoding {
    Unknown = 0,
    RawBytes = 1,
    Seed32 = 2,
    PublicKey32 = 3,
    /**
     * 64-byte seed (ML-KEM d || z).
     */
    Seed64 = 4,
    /**
     * Raw ML-KEM encapsulation key (FIPS 203 byte encoding).
     */
    MlKemPublic = 5,
    /**
     * Raw ML-DSA verification key (FIPS 204 byte encoding).
     */
    MlDsaPublic = 6,
    /**
     * Hybrid public key: X25519 public key followed by the ML-KEM public key.
     */
    HybridPublic = 7,
    /**
     * Raw SLH-DSA public key (FIPS 205 byte encoding).
     */
    SlhDsaPublic = 8
}
//# sourceMappingURL=keyMaterialEncoding.d.ts.map