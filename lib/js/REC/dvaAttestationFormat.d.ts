/**
 * Platform attestation evidence format carried in ATTESTATION_BLOB. Append new values only.
 */
export declare enum dvaAttestationFormat {
    /**
     * No platform attestation attached.
     */
    NONE = 0,
    /**
     * Apple DeviceCheck App Attest CBOR attestation object.
     */
    APPLE_APP_ATTEST_CBOR = 1,
    /**
     * Android Key Attestation DER X.509 certificate chain.
     */
    ANDROID_KEY_ATTEST_X509 = 2,
    /**
     * TCG TPM 2.0 quote and endorsement certificate chain.
     */
    TPM2_QUOTE = 3,
    /**
     * WebAuthn / FIDO2 packed or TPM attestation statement.
     */
    WEBAUTHN_ATTESTATION = 4
}
//# sourceMappingURL=dvaAttestationFormat.d.ts.map