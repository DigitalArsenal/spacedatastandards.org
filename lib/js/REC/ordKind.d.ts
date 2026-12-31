/**
 * Kind of operational command or scenario mutation. Append new values only.
 */
export declare enum ordKind {
    /**
     * Order kind not specified.
     */
    UNSPECIFIED = 0,
    /**
     * Fine-grained CRDT scenario mutation (site, sensor, group, card input, RIC box).
     */
    SCENARIO_PATCH = 1,
    /**
     * Spacecraft maneuver burn command ($MNV / $MPL payload).
     */
    MANEUVER_BURN = 2,
    /**
     * Sensor or ground-site tasking command ($SEN / $SNR / $SLO payload).
     */
    SENSOR_TASK = 3,
    /**
     * RF emitter, comms, or EW jamming command ($RFE / $EWR / $COM payload).
     */
    RF_EW_ACTION = 4,
    /**
     * Kinetic, direct-ascent, or directed-energy weapon engagement ($WPN / $MSL / $COA payload).
     */
    WEAPON_ENGAGE = 5,
    /**
     * Cyber or ground-segment outage/disruption command ($GSD outage payload).
     */
    CYBER_ACTION = 6,
    /**
     * Instructor exercise inject (sensor outage, jammer, unplanned burn, weather surge).
     */
    EXERCISE_INJECT = 7,
    /**
     * Synchronized clock control or authority transfer command.
     */
    CLOCK_CONTROL = 8,
    /**
     * Simultaneous-turn cryptographic commitment (COMMIT_HASH_SHA256 only; payload withheld).
     */
    TURN_COMMIT = 9,
    /**
     * Simultaneous-turn reveal matching a prior TURN_COMMIT (supplies REVEAL_NONCE + RNG_SEED_SHARE + payload).
     */
    TURN_REVEAL = 10,
    /**
     * Cancellation or revocation of a previously submitted unexecuted order.
     */
    CANCEL_ORDER = 11,
    /**
     * Tactical unit movement command to a designated surface or orbital waypoint.
     */
    UNIT_MOVE = 12,
    /**
     * Tactical unit hold-position or station-keeping command.
     */
    UNIT_HOLD = 13,
    /**
     * Tactical unit area-patrol command around a waypoint.
     */
    UNIT_PATROL = 14,
    /**
     * Tactical direct-fire, artillery, missile, or authorized nuclear fire mission command.
     */
    UNIT_FIRE_MISSION = 15,
    /**
     * Tactical field or depot unit repair command.
     */
    UNIT_REPAIR = 16,
    /**
     * Tactical unit recovery or towing command.
     */
    UNIT_TOW = 17,
    /**
     * Direct kinetic projectile or warhead impact hit event.
     */
    DIRECT_IMPACT_HIT = 18
}
//# sourceMappingURL=ordKind.d.ts.map