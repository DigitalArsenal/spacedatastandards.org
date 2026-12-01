/**
 * How a grid of gains was referenced.
 */
export declare enum agpGainKind {
    UNSPECIFIED = 0,
    /**
     * Radiation intensity against the power accepted at the feed, spread over
     * the sphere: NEC's "POWER GAINS". Structure and network losses lower it.
     */
    POWER = 1,
    /**
     * Radiation intensity against the radiated power, spread over the sphere:
     * NEC's "DIRECTIVE GAINS" (directivity).
     */
    DIRECTIVE = 2,
    /**
     * Radiation intensity against the power available from a source of
     * AGPGrid.REFERENCE_IMPEDANCE_OHM: power gain lowered by the mismatch.
     */
    REALIZED = 3
}
//# sourceMappingURL=agpGainKind.d.ts.map