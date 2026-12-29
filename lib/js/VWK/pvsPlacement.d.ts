/**
 * How PVSStartState places the vehicle. Append new values only; never reorder or
 * reuse existing values.
 */
export declare enum pvsPlacement {
    /**
     * Exactly as the state says.
     */
    AS_GIVEN = 0,
    /**
     * In steady flight: at the position and velocity given, the module finds the
     * attitude, trim and throttle that hold them, nose along the motion and wings
     * level. BODY_TO_FIXED is not read.
     */
    TRIMMED_FLIGHT = 1,
    /**
     * At rest on its wheels: the longitude and latitude of the position and the
     * heading of BODY_TO_FIXED are kept, and the module finds height, pitch and
     * roll on the ground patch. The velocity is not read.
     */
    ON_WHEELS = 2,
    /**
     * In a circular orbit the module works out, from ORBIT_HEIGHT_M,
     * ORBIT_NORMAL_INERTIAL and ORBIT_SIDE_INERTIAL. Position, velocity and
     * attitude are not read.
     */
    CIRCULAR_ORBIT = 3,
    /**
     * Standing vertically clamped on a real launch pad ($SIT.LAUNCH_PAD_SPEC).
     */
    ON_PAD = 4,
    /**
     * Standing on deployed landing legs on a solid celestial body.
     */
    ON_LEGS = 5,
    /**
     * Mechanically docked to a target spacecraft or station port.
     */
    DOCKED = 6,
    /**
     * Stowed and tied down inside a carrier payload bay.
     */
    STOWED = 7
}
//# sourceMappingURL=pvsPlacement.d.ts.map