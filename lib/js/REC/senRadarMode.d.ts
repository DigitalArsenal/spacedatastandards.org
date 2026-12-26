/**
 * Who transmits the signal that a radar or receiver measures. Append new values only.
 */
export declare enum senRadarMode {
    /**
     * Not stated, or not a radar
     */
    UNSPECIFIED = 0,
    /**
     * The sensor transmits and receives at one place
     */
    ACTIVE_MONOSTATIC = 1,
    /**
     * Passive coherent location with one receiver: it measures the echo of one of ILLUMINATORS
     */
    PASSIVE_BISTATIC_PCL = 2,
    /**
     * Passive coherent location with several transmitters or receivers
     */
    PASSIVE_MULTISTATIC_PCL = 3,
    /**
     * It receives what the target itself transmits (ESM); a silent target is not seen
     */
    PASSIVE_RF_ESM = 4
}
//# sourceMappingURL=senRadarMode.d.ts.map