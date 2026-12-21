/**
 * Access policy governing who may fetch or decrypt the publication artifacts.
 * ORDINALS ARE WIRE VALUES: append new values only, never reorder or reuse.
 */
export declare enum dpmAccessPolicy {
    /**
     * Not stated (legacy manifests)
     */
    UNSPECIFIED = 0,
    /**
     * Private end-to-end encrypted (keyed only to named recipients)
     */
    PRIVATE_E2EE = 1,
    /**
     * Organization cluster / TreeKEM group access ($OGR)
     */
    ORG_CLUSTER = 2,
    /**
     * Marketplace / grant-mediated access ($ACL)
     */
    ACL_GRANTED = 3,
    /**
     * Publicly retrievable via open gateway
     */
    PUBLIC_GATEWAY = 4
}
//# sourceMappingURL=dpmAccessPolicy.d.ts.map