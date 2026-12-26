/**
 * How the elements of an antenna array are laid out. Append new values only.
 */
export declare enum senArrayTopology {
    /**
     * Not stated
     */
    UNSPECIFIED = 0,
    /**
     * Circularly disposed antenna array (CDAA, Wullenweber): elements in one or more rings
     */
    CDAA_CIRCULAR = 1,
    /**
     * Elements along a line
     */
    LINEAR = 2,
    /**
     * Active electronically scanned array on a plane
     */
    PLANAR_AESA = 3,
    /**
     * Adcock direction-finding array: opposed pairs of vertical elements
     */
    ADCOCK_DF = 4,
    /**
     * Parabolic reflector with a feed
     */
    PARABOLIC_DISH = 5
}
//# sourceMappingURL=senArrayTopology.d.ts.map