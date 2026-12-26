/**
 * What lights the object in the observation. Append new values only.
 */
export declare enum eooIlluminationRegime {
    /**
     * Not stated
     */
    UNSPECIFIED = 0,
    /**
     * The Sun
     */
    SOLAR_SUNLIT = 1,
    /**
     * Sunlight reflected by the Earth
     */
    EARTHSHINE = 2,
    /**
     * A lamp or laser, while the object is in the Earth's umbra
     */
    ACTIVE_ILLUMINATED_UMBRA = 3,
    /**
     * A lamp or laser, while the object is in the Earth's penumbra
     */
    ACTIVE_ILLUMINATED_PENUMBRA = 4,
    /**
     * Nothing: the object's own heat radiation is seen
     */
    SELF_EMITTED_THERMAL = 5
}
//# sourceMappingURL=eooIlluminationRegime.d.ts.map