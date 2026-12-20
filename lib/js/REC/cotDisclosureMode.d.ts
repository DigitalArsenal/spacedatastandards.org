/**
 * Real-world GNSS OPSEC disclosure posture for live $COT beacons. Append new values only.
 */
export declare enum cotDisclosureMode {
    /**
     * Disclosure mode not specified.
     */
    UNSPECIFIED = 0,
    /**
     * Exact WGS84 coordinates (permitted only in PRIVATE_E2EE rooms).
     */
    EXACT = 1,
    /**
     * Position quantized to an H3 hexagonal cell of resolution H3_RESOLUTION.
     */
    H3_COARSENED = 2,
    /**
     * Real-world movement delta mapped onto a synthetic training/exercise theater.
     */
    SYNTHETIC_OFFSET = 3
}
//# sourceMappingURL=cotDisclosureMode.d.ts.map