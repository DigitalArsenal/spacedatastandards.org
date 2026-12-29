/**
 * Product kind. A bus is a platform; a payload covers every part, component and instrument.
 */
export declare enum spcProductKind {
    UNSPECIFIED = 0,
    BUS = 1,
    PAYLOAD = 2,
    /**
     * Rocket stage or propellant tank assembly.
     */
    LAUNCH_STAGE = 3,
    /**
     * Rocket engine, thruster, or solid motor assembly.
     */
    PROPULSION = 4,
    /**
     * Fairing, interstage, adapter, decoupler, or truss module.
     */
    STRUCTURE = 5,
    /**
     * Parachute pack, heat shield, grid fin, or landing leg assembly.
     */
    RECOVERY = 6
}
//# sourceMappingURL=spcProductKind.d.ts.map