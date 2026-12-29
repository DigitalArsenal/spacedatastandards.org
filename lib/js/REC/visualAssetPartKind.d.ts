/**
 * What a part of a vehicle model is. Append new values only; never reorder or reuse existing values.
 */
export declare enum visualAssetPartKind {
    /**
     * Not stated.
     */
    UNSPECIFIED = 0,
    /**
     * A stage of the vehicle, numbered by STAGE_NUMBER.
     */
    STAGE = 1,
    /**
     * A strap-on booster.
     */
    BOOSTER = 2,
    /**
     * A payload fairing or one of its panels.
     */
    FAIRING = 3,
    /**
     * A capsule, crewed or not.
     */
    CAPSULE = 4,
    /**
     * A part of a kind not listed here; NAME says what it is.
     */
    OTHER = 5,
    ENGINE_CLUSTER = 6,
    INTERSTAGE = 7,
    GRID_FIN = 8,
    LANDING_LEG = 9,
    PARACHUTE = 10,
    DOCKING_PORT = 11,
    ROBOTIC_ARM = 12,
    OUTPOST_MODULE = 13,
    PAD_STRUCTURE = 14
}
//# sourceMappingURL=visualAssetPartKind.d.ts.map