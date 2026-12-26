/**
 * What one direction of a link carries. Append new values only.
 */
export declare enum linkSignalContent {
    /**
     * Not stated.
     */
    UNSPECIFIED = 0,
    /**
     * No signal (DSN Now signalType "none").
     */
    NONE = 1,
    /**
     * Unmodulated carrier only (DSN Now signalType "carrier").
     */
    CARRIER = 2,
    /**
     * Carrier modulated with data (DSN Now signalType "data").
     */
    DATA = 3,
    /**
     * Single photons that carry a quantum key. Appended 1.389.0
     */
    QUANTUM_SINGLE_PHOTON = 4,
    /**
     * Photons of entangled pairs
     */
    QUANTUM_ENTANGLEMENT = 5,
    /**
     * Photons measured jointly to entangle two distant nodes (entanglement swapping)
     */
    QUANTUM_ENTANGLEMENT_SWAP = 6
}
//# sourceMappingURL=linkSignalContent.d.ts.map