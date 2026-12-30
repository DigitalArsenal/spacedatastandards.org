/**
 * Standing of the object under the UN Registration Convention, as the UNOOSA
 * register shows it. ORDINALS ARE WIRE VALUES. Append new values only.
 */
export declare enum catUnRegistrationStatus {
    /**
     * Not checked, or not stated.
     */
    UNSPECIFIED = 0,
    /**
     * Found in the register.
     */
    REGISTERED = 1,
    /**
     * Looked for in the register and not found. The register lags launches, so
     * this is not by itself a breach of the Convention.
     */
    UNREGISTERED = 2,
    /**
     * The State of registry has said it will notify the UN, or its notification
     * is not published yet.
     */
    PENDING_NOTIFICATION = 3,
    /**
     * Debris, which States do not register one by one.
     */
    EXEMPT_DEBRIS = 4
}
//# sourceMappingURL=catUnRegistrationStatus.d.ts.map