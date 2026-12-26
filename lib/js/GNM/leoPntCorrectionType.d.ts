/**
 * What a LEO navigation signal corrects or adds. Append new values only.
 */
export declare enum leoPntCorrectionType {
    /**
     * None, or not stated
     */
    NONE = 0,
    /**
     * Precise point positioning: precise orbits and clocks
     */
    PPP = 1,
    /**
     * Real-time kinematic: observations of a reference station
     */
    RTK = 2,
    /**
     * State space representation: each error by itself
     */
    SSR = 3,
    /**
     * Integrity: which satellites not to trust
     */
    INTEGRITY = 4,
    /**
     * The signal's own Doppler shift, as a further measurement
     */
    DOPPLER_RANGING = 5
}
//# sourceMappingURL=leoPntCorrectionType.d.ts.map