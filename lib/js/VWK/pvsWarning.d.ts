/**
 * Something the pilot must know. Append new values only; never reorder or
 * reuse existing values.
 */
export declare enum pvsWarning {
    UNSPECIFIED = 0,
    STALL = 1,
    /**
     * Faster than the vehicle allows.
     */
    OVERSPEED = 2,
    /**
     * More load factor than the vehicle allows.
     */
    OVERLOAD = 3,
    /**
     * The ground is close on the present path.
     */
    GROUND_PROXIMITY = 4,
    /**
     * Low and slow with the landing gear not down.
     */
    GEAR_NOT_DOWN = 5,
    /**
     * Fuel or battery nearly used up.
     */
    ENERGY_LOW = 6,
    /**
     * Fuel or battery used up.
     */
    ENERGY_OUT = 7,
    /**
     * An engine or motor has stopped that should run.
     */
    ENGINE_OUT = 8,
    /**
     * Wheels turn without gripping.
     */
    WHEEL_SLIP = 9,
    /**
     * The wheels turn and the vehicle does not move.
     */
    STUCK = 10,
    /**
     * About to tip over.
     */
    TIP_RISK = 11,
    /**
     * On its side or its back.
     */
    TIPPED_OVER = 12,
    /**
     * It touched down harder than it is built for.
     */
    HARD_LANDING = 13,
    /**
     * It hit the ground or something on it and is wrecked.
     */
    CRASHED = 14,
    /**
     * Outside the ground patch: the ground below is not known.
     */
    OFF_GROUND_PATCH = 15,
    /**
     * Outside the range the vehicle's data cover, so the motion is less certain.
     */
    OUTSIDE_MODEL_RANGE = 16,
    /**
     * Below the top of an atmosphere whose drag the module does not model.
     */
    IN_UNMODELED_AIR = 17,
    /**
     * The lowest point of the orbit is under the ground.
     */
    IMPACT_COURSE = 18,
    /**
     * No lasting circular orbit exists around this body, as at Phobos; a distant
     * retrograde one is flown instead.
     */
    NO_CLOSED_ORBIT = 19,
    /**
     * So fast that Newtonian motion no longer holds.
     */
    NEAR_LIGHT_SPEED = 20,
    /**
     * Aerothermal heat flux exceeded structural thermal limit.
     */
    OVERHEAT = 21,
    /**
     * Structural axial or bending Margin of Safety went negative.
     */
    STRUCTURAL_OVERLOAD = 22,
    /**
     * Parachute deployed outside its dynamic-pressure or speed envelope.
     */
    CHUTE_SHRED = 23,
    /**
     * Launch escape or abort sequence is active.
     */
    ABORT_ACTIVE = 24,
    /**
     * Engines running while pad hold-down clamps remain engaged.
     */
    PAD_CLAMPED = 25,
    /**
     * Trajectory or catch approach outside safety corridor.
     */
    OUT_OF_CORRIDOR = 26
}
//# sourceMappingURL=pvsWarning.d.ts.map