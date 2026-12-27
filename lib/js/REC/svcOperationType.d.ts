/**
 * What the servicer does. Append new values only.
 */
export declare enum svcOperationType {
    /**
     * Not stated
     */
    UNKNOWN = 0,
    /**
     * Docks and takes over the client's attitude and orbit control
     */
    LIFE_EXTENSION_DOCK = 1,
    /**
     * Installs a propulsion module, such as a Mission Extension Pod, and leaves
     */
    MEP_INSTALL = 2,
    /**
     * Looks at the client from close by
     */
    INSPECTION = 3,
    REPAIR = 4,
    /**
     * Moves the client to another orbit or slot
     */
    RELOCATION = 5,
    /**
     * Transfers propellant
     */
    REFUEL = 6,
    /**
     * Takes the client out of its orbit for disposal
     */
    DEORBIT_TOW = 7,
    /**
     * Stays berthed to a station and holds its cargo
     */
    BERTHED_LOGISTICS = 8,
    /**
     * A stated operation that no other member names
     */
    OTHER = 9
}
//# sourceMappingURL=svcOperationType.d.ts.map