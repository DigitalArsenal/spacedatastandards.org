/**
 * How a launch escape system pulls or pushes the crew clear.
 * ORDINALS ARE WIRE VALUES: append new values only, never reorder or reuse.
 */
export declare enum rocEscapeType {
    /**
     * Not stated.
     */
    UNSPECIFIED = 0,
    /**
     * Motors on a tower above the crew module pull it away.
     */
    TRACTOR_TOWER = 1,
    /**
     * Motors in the crew or service module push it away.
     */
    PUSHER_INTEGRATED = 2,
    /**
     * Each crew member leaves on an ejection seat.
     */
    EJECTION_SEAT = 3
}
//# sourceMappingURL=rocEscapeType.d.ts.map