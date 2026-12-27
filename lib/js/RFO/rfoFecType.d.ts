/**
 * Forward error correction of a signal. Append new values only.
 */
export declare enum rfoFecType {
    /**
     * Not known, or not stated
     */
    UNKNOWN = 0,
    /**
     * The signal has none
     */
    NONE = 1,
    CONVOLUTIONAL = 2,
    TURBO = 3,
    LDPC = 4,
    REED_SOLOMON = 5,
    BCH = 6,
    /**
     * An inner and an outer code
     */
    CONCATENATED = 7
}
//# sourceMappingURL=rfoFecType.d.ts.map