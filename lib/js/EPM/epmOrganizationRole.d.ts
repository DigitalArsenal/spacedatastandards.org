/**
 * What an organization does, as its sources state it. ORDINALS ARE WIRE
 * VALUES: members are appended only, never reordered or reused.
 */
export declare enum epmOrganizationRole {
    /**
     * Not stated; never written into ORGANIZATION_ROLES
     */
    UNSPECIFIED = 0,
    /**
     * Operates spacecraft or a constellation
     */
    OPERATOR = 1,
    /**
     * Sells launch services
     */
    LAUNCH_PROVIDER = 2,
    /**
     * Builds spacecraft or spacecraft buses
     */
    SATELLITE_MANUFACTURER = 3,
    /**
     * Builds launch vehicles, their stages or their engines
     */
    LAUNCH_VEHICLE_MANUFACTURER = 4,
    /**
     * Supplies spacecraft components, subsystems or instruments
     */
    COMPONENT_SUPPLIER = 5,
    /**
     * Builds or runs ground stations, ground networks or mission operations
     */
    GROUND_SEGMENT = 6,
    /**
     * Provides space situational awareness data or services
     */
    SSA_PROVIDER = 7,
    /**
     * Prime contractor for defense systems
     */
    DEFENSE_PRIME = 8,
    /**
     * Builds or operates uncrewed aircraft systems
     */
    DRONE_UAS = 9,
    /**
     * Builds systems that detect or defeat uncrewed aircraft
     */
    COUNTER_UAS = 10,
    /**
     * Builds autonomy, flight or mission software
     */
    SOFTWARE_AUTONOMY = 11,
    /**
     * A government agency
     */
    AGENCY = 12
}
//# sourceMappingURL=epmOrganizationRole.d.ts.map