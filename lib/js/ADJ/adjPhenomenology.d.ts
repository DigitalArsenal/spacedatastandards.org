/**
 * Combat or disruption phenomenology resolved by an engagement event. Append new values only.
 */
export declare enum adjPhenomenology {
    /**
     * Phenomenology not specified.
     */
    UNSPECIFIED = 0,
    /**
     * Co-orbital rendezvous / proximity kinetic or grappling engagement.
     */
    CO_ORBITAL_KINETIC = 1,
    /**
     * Direct-ascent ASAT or exo-atmospheric ballistic intercept.
     */
    DIRECT_ASCENT_INTERCEPT = 2,
    /**
     * Directed-energy laser dazzling or optical sensor blinding.
     */
    DIRECTED_ENERGY_DAZZLE = 3,
    /**
     * Directed-energy thermal or high-power microwave (HPM) kill/degradation.
     */
    DIRECTED_ENERGY_KILL = 4,
    /**
     * RF uplink, downlink, or crosslink jamming / denial.
     */
    RF_JAMMING = 5,
    /**
     * GNSS signal denial or spoofing.
     */
    GNSS_DENIAL_SPOOF = 6,
    /**
     * Ground-segment or TT&C cyber disruption / station outage.
     */
    CYBER_TTC_DISRUPTION = 7,
    /**
     * Secondary debris cloud fragment impact ($SBM).
     */
    DEBRIS_IMPACT = 8,
    /**
     * Multi-domain air, surface, or ground kinetic/EW engagement.
     */
    MULTI_DOMAIN_ENGAGEMENT = 9,
    /**
     * Conventional high-explosive or thermobaric surface/air detonation ($BLT).
     */
    CONVENTIONAL_BLAST = 10,
    /**
     * Nuclear fission or thermonuclear detonation ($BLT).
     */
    NUCLEAR_DETONATION = 11,
    /**
     * High-altitude or localized nuclear electromagnetic pulse ($BLT).
     */
    NUCLEAR_EMP = 12
}
//# sourceMappingURL=adjPhenomenology.d.ts.map