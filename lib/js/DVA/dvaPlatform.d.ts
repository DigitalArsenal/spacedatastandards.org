/**
 * Hardware security platform hosting the delegated device keys. Append new values only.
 */
export declare enum dvaPlatform {
    /**
     * Platform not specified.
     */
    UNSPECIFIED = 0,
    /**
     * Apple iOS / watchOS / macOS Secure Enclave.
     */
    APPLE_SECURE_ENCLAVE = 1,
    /**
     * Android StrongBox Hardware Security Module.
     */
    ANDROID_STRONGBOX = 2,
    /**
     * Android TEE (Trusted Execution Environment, non-StrongBox).
     */
    ANDROID_TEE = 3,
    /**
     * Desktop or server TPM 2.0 module.
     */
    TPM2 = 4,
    /**
     * Dedicated external hardware wallet / FIDO2 security key.
     */
    HARDWARE_TOKEN = 5,
    /**
     * Software-only keystore (capped at trust tier <= 4).
     */
    SOFTWARE = 6
}
//# sourceMappingURL=dvaPlatform.d.ts.map