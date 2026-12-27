export declare enum maneuverCharacterization {
    IN_PLANE = 0,
    OUT_OF_PLANE = 1,
    COMBINED = 2,
    STATION_KEEPING = 3,
    ORBIT_RAISING = 4,
    ORBIT_LOWERING = 5,
    PHASING = 6,
    DEORBIT = 7,
    COLLISION_AVOIDANCE = 8,
    UNKNOWN = 9,
    /**
     * Post-launch drift toward an operational HEO apogee-longitude slot.
     */
    HEO_SLOT_ACQUISITION = 10,
    /**
     * Initial HEO apogee longitude or drift outside the constellation's historical envelope.
     */
    OFF_SLOT_INSERTION = 11,
    /**
     * Previously on-station satellite drifting off its operational slot.
     */
    OFF_STATION_DRIFT = 12
}
//# sourceMappingURL=maneuverCharacterization.d.ts.map