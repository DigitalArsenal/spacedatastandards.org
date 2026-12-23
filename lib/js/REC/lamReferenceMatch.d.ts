/**
 * Whether an ascent's motion was taken from a flight of the same vehicle.
 * Ordinals are wire values: append only; never reorder or reuse.
 */
export declare enum lamReferenceMatch {
    /**
     * Not stated. A reader takes it as unknown, never as SAME_VEHICLE.
     */
    UNSPECIFIED = 0,
    /**
     * The reference is a flight of the launch's own vehicle, or of a version of
     * it whose staging times are the same.
     */
    SAME_VEHICLE = 1,
    /**
     * The reference is a flight of another vehicle, for want of one of the
     * launch's own. Staging times, heights and speeds of the samples are that
     * vehicle's: thrust, mass, exhaust and dropped stages of the launch's
     * vehicle do not follow from them.
     */
    OTHER_VEHICLE = 2
}
//# sourceMappingURL=lamReferenceMatch.d.ts.map