/**
 * Maneuver operation or closed-loop control law. Append new values only.
 */
export declare enum mvwOperationKind {
    UNSPECIFIED = 0,
    IMPULSIVE_PLAN = 1,
    FINITE_BURN_PLAN = 2,
    HCW_LQR = 3,
    SSJ2_LQR = 4,
    HCW_NO_RADIAL_LQR = 5,
    SSJ2_NO_RADIAL_LQR = 6,
    CURVILINEAR_RIC_PD = 7,
    HCW_MPC = 8,
    SSJ2_MPC = 9,
    RMOE_CONTROL = 10,
    LOW_THRUST_QLAW = 11,
    STATIONKEEPING_COE = 12,
    UPSET_RECOVERY_TRADE = 13,
    ORBITAL_CALCULATOR = 14,
    PROPORTIONAL_NAV = 15,
    PURSUIT_EVASION = 16
}
//# sourceMappingURL=mvwOperationKind.d.ts.map