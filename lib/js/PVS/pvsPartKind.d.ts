/**
 * What a moving part is. Append new values only; never reorder or reuse
 * existing values.
 */
export declare enum pvsPartKind {
    UNSPECIFIED = 0,
    ELEVATOR = 1,
    AILERON = 2,
    RUDDER = 3,
    /**
     * Elevator and aileron in one.
     */
    ELEVON = 4,
    FLAP = 5,
    SLAT = 6,
    SPOILER = 7,
    SPEED_BRAKE = 8,
    LANDING_GEAR = 9,
    /**
     * An engine nozzle that turns.
     */
    NOZZLE = 10,
    /**
     * The larger arm of a rocker-bogie suspension.
     */
    ROCKER = 11,
    /**
     * The smaller arm, pivoted on the rocker.
     */
    BOGIE = 12,
    /**
     * It turns to the side and carries a weapon.
     */
    TURRET = 13,
    /**
     * The barrel of a weapon, raised and lowered on its turret or mount.
     */
    BARREL = 14,
    /**
     * The track on the left and on the right side of a tracked vehicle.
     */
    TRACK_LEFT = 15,
    TRACK_RIGHT = 16,
    GRID_FIN = 17,
    LANDING_LEG = 18,
    DOCKING_PORT = 19,
    CATCH_ARM = 20,
    CREW_ARM = 21,
    LIFT = 22,
    HATCH = 23,
    RAMP = 24,
    HOIST = 25,
    TIE_DOWN = 26,
    PARACHUTE_CANOPY = 27,
    FAIRING_HALF = 28,
    ROBOTIC_ARM_JOINT = 29,
    HOLD_DOWN_CLAMP = 30
}
//# sourceMappingURL=pvsPartKind.d.ts.map