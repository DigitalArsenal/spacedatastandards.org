export declare enum linkCategory {
    UPLINK = 0,
    DOWNLINK = 1,
    CROSSLINK = 2,
    INTER_SATELLITE = 3,
    GROUND_TO_GROUND = 4,
    RELAY = 5,
    /**
     * A beam that carries energy, not data (wireless power transmission). Appended 1.389.0
     */
    WPT_ENERGY_TRANSFER = 6,
    /**
     * Between two aircraft of one wireless mesh
     */
    AIR_TO_AIR_MESH = 7,
    /**
     * Command and control between an aircraft and its ground station
     */
    AIR_TO_GROUND_C2 = 8,
    /**
     * Between an aircraft and the ground, for any other purpose
     */
    AIR_TO_GROUND = 9,
    /**
     * Between an aircraft and a spacecraft
     */
    AIR_TO_SPACE = 10
}
//# sourceMappingURL=linkCategory.d.ts.map