/**
 * Where a launch stood when the event took place. How a flight ended is
 * launchOutcome. Append new values only.
 */
export declare enum lneCountdownState {
    /**
     * Not stated
     */
    UNSPECIFIED = 0,
    /**
     * A launch time is set and the countdown has not begun
     */
    SCHEDULED = 1,
    /**
     * The countdown runs
     */
    COUNTDOWN = 2,
    /**
     * The countdown is stopped and can go on
     */
    COUNTDOWN_HOLD = 3,
    /**
     * This launch attempt is over without a liftoff
     */
    SCRUBBED = 4,
    /**
     * A new launch time is set after a scrub or delay
     */
    RESCHEDULED = 5,
    /**
     * The vehicle has left the pad
     */
    LIFTOFF = 6
}
//# sourceMappingURL=lneCountdownState.d.ts.map