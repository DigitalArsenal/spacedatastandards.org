export declare enum eventCategory {
    ANOMALY = 0,
    FAILURE = 1,
    RETIREMENT = 2,
    DEORBIT = 3,
    BREAKUP = 4,
    COLLISION = 5,
    STATUS_CHANGE = 6,
    REPOSITIONING = 7,
    UNKNOWN = 8,
    /**
     * Modules of one spacecraft come apart. A writer sets RESULT on this and on
     * every later category: left out, it reads TOTAL_LOSS
     */
    SEPARATION = 9,
    /**
     * An object is let go
     */
    RELEASE = 10,
    /**
     * An object or a part is put into use
     */
    DEPLOYMENT = 11,
    /**
     * An object is taken hold of for the first time
     */
    CAPTURE = 12,
    /**
     * An object that was released is taken hold of again
     */
    RECAPTURE = 13,
    /**
     * Two spacecraft dock
     */
    DOCK = 14,
    /**
     * Two spacecraft undock
     */
    UNDOCK = 15,
    /**
     * A servicer docks to its client; $SVC describes the operation
     */
    SERVICING_DOCK = 16,
    /**
     * A payload or module is installed on a spacecraft in orbit
     */
    PAYLOAD_INSTALL = 17,
    /**
     * Propellant is transferred; $SVC describes the transfer
     */
    REFUEL = 18,
    /**
     * A spacecraft is berthed to a station by an arm
     */
    BERTH = 19,
    /**
     * A berthed spacecraft leaves
     */
    UNBERTH = 20,
    /**
     * A deployable appendage such as a solar array is retracted or stowed
     */
    RETRACTION = 21,
    /**
     * A deployable appendage is set to a partial extension; EXTENSION_FRACTION says how far
     */
    PARTIAL_DEPLOYMENT = 22
}
//# sourceMappingURL=eventCategory.d.ts.map