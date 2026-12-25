/**
 * Key derivation function.
 * Ordinals are wire values: members are appended only.
 */
export declare enum KDF {
    HKDF_SHA256 = 0,
    /**
     * HKDF (RFC 5869) over SHA-384.
     */
    HKDF_SHA384 = 1,
    /**
     * SHAKE256 (FIPS 202) extendable-output function.
     */
    SHAKE256 = 2
}
//# sourceMappingURL=KDF.d.ts.map