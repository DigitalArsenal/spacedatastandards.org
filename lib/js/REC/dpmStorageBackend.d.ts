/**
 * Pluggable storage backend hosting the dataset publication artifacts.
 * ORDINALS ARE WIRE VALUES: append new values only, never reorder or reuse.
 */
export declare enum dpmStorageBackend {
    /**
     * Not stated (legacy manifests or transport-inferred)
     */
    UNSPECIFIED = 0,
    /**
     * IPFS Kubo / IPLD blockstore node
     */
    KUBO = 1,
    /**
     * Cloudflare R2 object storage
     */
    R2 = 2,
    /**
     * S3-compatible object storage
     */
    S3 = 3,
    /**
     * HTTP/HTTPS CDN gateway
     */
    CDN_GATEWAY = 4,
    /**
     * Google Drive backend
     */
    GOOGLE_DRIVE = 5,
    /**
     * Direct SDN peer node storage
     */
    PEER_NODE = 6
}
//# sourceMappingURL=dpmStorageBackend.d.ts.map