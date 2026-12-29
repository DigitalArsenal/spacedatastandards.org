/**
 * Family of a periodic orbit. Append new values only; never reorder or reuse
 * existing values.
 */
export declare enum tbpOrbitFamily {
    Unspecified = 0,
    /**
     * Halo orbit whose largest out-of-plane excursion is north (+Z).
     */
    HaloNorthern = 1,
    /**
     * Halo orbit whose largest out-of-plane excursion is south (-Z).
     */
    HaloSouthern = 2,
    /**
     * Planar Lyapunov orbit.
     */
    PlanarLyapunov = 3,
    /**
     * Vertical Lyapunov orbit.
     */
    VerticalLyapunov = 4,
    /**
     * Near-rectilinear halo orbit (the high-amplitude end of the halo family).
     */
    NearRectilinearHalo = 5,
    /**
     * Distant retrograde orbit about the smaller primary.
     */
    DistantRetrograde = 6,
    /**
     * Butterfly orbit.
     */
    Butterfly = 7,
    /**
     * Axial orbit.
     */
    Axial = 8,
    /**
     * Short- or long-period orbit about L4 or L5.
     */
    LongShortPeriod = 9,
    /**
     * Northern-hemisphere sidereal-resonant tulip-shaped CR3BP orbit.
     */
    TulipNorthern = 10,
    /**
     * Southern-hemisphere sidereal-resonant tulip-shaped CR3BP orbit.
     */
    TulipSouthern = 11,
    /**
     * Northern-hemisphere multi-petal pumpkin-shaped CR3BP orbit.
     */
    PumpkinNorthern = 12,
    /**
     * Southern-hemisphere multi-petal pumpkin-shaped CR3BP orbit.
     */
    PumpkinSouthern = 13,
    /**
     * Quasi-periodic Lissajous orbit about a collinear libration point.
     */
    Lissajous = 14,
    /**
     * Short-period periodic orbit family about triangular libration points L4 or L5.
     */
    ShortPeriod = 15,
    /**
     * Long-period periodic orbit family about triangular libration points L4 or L5.
     */
    LongPeriod = 16,
    /**
     * Multi-body Earth-Moon or interplanetary cycler trajectory.
     */
    Cycler = 17,
    /**
     * CR3BP-solved resonant multi-body relay orbit.
     */
    Resonant = 18
}
//# sourceMappingURL=tbpOrbitFamily.d.ts.map