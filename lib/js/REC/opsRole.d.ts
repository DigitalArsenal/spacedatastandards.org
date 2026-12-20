/**
 * Operational role inside an $OPS session. Append new values only.
 */
export declare enum opsRole {
    /**
     * Role not specified.
     */
    UNSPECIFIED = 0,
    /**
     * Read-only observer; cannot emit $ORD mutations or control entities.
     */
    OBSERVER = 1,
    /**
     * Operator permitted to issue $ORD commands for assigned entities within their faction.
     */
    OPERATOR = 2,
    /**
     * Faction commander with authority to assign operators and approve faction COA/orders.
     */
    COMMANDER = 3,
    /**
     * Exercise instructor permitted to inject events and control the session clock.
     */
    INSTRUCTOR = 4,
    /**
     * Adjudication referee (human White-Cell or attested SDN compute node) holding truth state.
     */
    REFEREE = 5,
    /**
     * Session owner with full governance, faction, and ROE authority.
     */
    OWNER = 6
}
//# sourceMappingURL=opsRole.d.ts.map