/**
 * How much the module helps the pilot. Append new values only; never reorder
 * or reuse existing values.
 */
export declare enum pvsAssist {
    /**
     * The vehicle's own default.
     */
    UNSPECIFIED = 0,
    /**
     * None: the controls act on the vehicle directly.
     */
    OFF = 1,
    /**
     * Turning is damped when the controls are let go.
     */
    DAMP_RATES = 2,
    /**
     * The attitude is held when the controls are let go.
     */
    HOLD_ATTITUDE = 3,
    /**
     * The velocity is held when the controls are let go: speed and height for an
     * aircraft, speed for a rover, velocity relative to the center for a
     * spacecraft.
     */
    HOLD_VELOCITY = 4,
    /**
     * Nose along the motion relative to the center.
     */
    POINT_PROGRADE = 5,
    /**
     * Nose against it.
     */
    POINT_RETROGRADE = 6,
    /**
     * Nose toward the center.
     */
    POINT_TO_CENTER = 7,
    /**
     * Nose away from it.
     */
    POINT_FROM_CENTER = 8,
    /**
     * Nose toward PVSControls.TARGET_NAIF_ID.
     */
    POINT_TO_TARGET = 9,
    /**
     * Flies to PVSControls.TARGET_NAIF_ID, turns around, brakes and enters an
     * orbit around it. PVSOutput.TRANSFER_PHASE says how far it is.
     */
    TRANSFER_TO_TARGET = 10,
    /**
     * Nose along orbital angular momentum (+normal).
     */
    POINT_NORMAL = 11,
    /**
     * Nose against orbital angular momentum (-normal).
     */
    POINT_ANTI_NORMAL = 12,
    /**
     * Closed-loop rocket ascent guidance (pitch program + PEG).
     */
    ASCENT_GUIDANCE = 13,
    /**
     * Closed-loop powered descent and landing guidance.
     */
    POWERED_DESCENT = 14,
    /**
     * Hover hold over surface or landing pad.
     */
    HOVER_HOLD = 15,
    /**
     * Automated booster boostback, entry, and VTVL/catch recovery guidance.
     */
    BOOSTER_RECOVERY = 16,
    /**
     * Autonomous surface waypoint route following.
     */
    FOLLOW_ROUTE = 17
}
//# sourceMappingURL=pvsAssist.d.ts.map