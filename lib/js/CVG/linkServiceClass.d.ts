/**
 * The service whose traffic a link carries. Append new values only.
 */
export declare enum linkServiceClass {
    /**
     * Not stated
     */
    UNSPECIFIED = 0,
    /**
     * Broadband internet to dedicated terminals
     */
    BROADBAND = 1,
    /**
     * Cellular service straight to unmodified phones
     */
    DIRECT_TO_CELL = 2,
    /**
     * Direct-to-cell traffic that shares the link with broadband traffic
     */
    MIXED_OFFLOAD = 3,
    /**
     * Narrowband service to things (IoT over a non-terrestrial network)
     */
    IOT_NTN = 4,
    /**
     * Traffic of other satellites on its way to a gateway
     */
    BACKHAUL_RELAY = 5,
    /**
     * Telemetry and commands of the spacecraft itself
     */
    TELEMETRY_CONTROL = 6
}
//# sourceMappingURL=linkServiceClass.d.ts.map