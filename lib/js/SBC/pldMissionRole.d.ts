/**
 * What a payload is for. Append new values only.
 */
export declare enum pldMissionRole {
    /**
     * Not stated
     */
    UNSPECIFIED = 0,
    COMMUNICATIONS = 1,
    EARTH_OBSERVATION = 2,
    NAVIGATION = 3,
    SCIENCE = 4,
    /**
     * Computing in orbit; COMPUTE_PAYLOAD describes it
     */
    COMPUTE = 5,
    /**
     * Sends power by microwaves
     */
    WPT_MICROWAVE = 6,
    /**
     * Sends power by light
     */
    WPT_OPTICAL = 7,
    /**
     * Relays other spacecraft's data
     */
    RELAY = 8,
    /**
     * A stated role that no other member names
     */
    OTHER = 9,
    /**
     * Warns of missile launches
     */
    EARLY_WARNING = 10,
    /**
     * Relays strategic communications
     */
    STRATEGIC_COMMS_RELAY = 11,
    /**
     * Command, control, communications and intelligence
     */
    C3I = 12,
    /**
     * Relays data between other users; RELAY is for other spacecraft's data
     */
    DATA_RELAY = 13,
    /**
     * Collects signals
     */
    SIGINT = 14
}
//# sourceMappingURL=pldMissionRole.d.ts.map