/**
 * Built-in ADCS attitude control law selector. Append new values only.
 */
export declare enum gncAttitudeLaw {
    ZERO_TORQUE = 0,
    QUATERNION_PD = 1,
    REACTION_WHEEL_PD = 2,
    REACTION_WHEEL_PID = 3,
    SMALL_ANGLE_LQR = 4,
    RIC_PD = 5,
    RIC_PID = 6,
    RIC_LQR = 7,
    ECI_DETUMBLE_PD = 8,
    RIC_DETUMBLE_PD = 9,
    MAGNETORQUER_BDOT = 10,
    WHEEL_DESATURATION = 11,
    CMG_STEERING = 12,
    DETUMBLE_THEN_SLEW = 13,
    MRP_FEEDBACK = 14,
    AERO_LIFT_AXIS = 15
}
//# sourceMappingURL=gncAttitudeLaw.d.ts.map