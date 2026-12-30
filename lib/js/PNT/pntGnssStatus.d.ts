/**
 * State of GNSS at the platform. Append new values only.
 */
export declare enum pntGnssStatus {
    /**
     * Not stated.
     */
    UNSPECIFIED = 0,
    AVAILABLE = 1,
    /**
     * Usable with reduced accuracy.
     */
    DEGRADED = 2,
    /**
     * Drowned out by interference.
     */
    JAMMED = 3,
    /**
     * Counterfeit signals present.
     */
    SPOOFED = 4,
    /**
     * No signal, whatever the cause.
     */
    DENIED = 5
}
//# sourceMappingURL=pntGnssStatus.d.ts.map