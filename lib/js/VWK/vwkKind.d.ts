/**
 * Vehicle Wake (VWK)
 * Description
 * What a vehicle did to the air and the water it passed through: the tunnel it
 * opened in a cloud, the wake and spray it raised low over water, the vapor and
 * vortices behind its wings. Each segment is one straight piece of that trace,
 * written once when it is over and never changed. A session's segments and a
 * clock are all a reader needs to draw it.
 *
 * Any clock time is drawn directly. Nothing is stepped or remembered between
 * frames, so a clock that jumps, stops or runs backwards needs nothing new. For
 * a clock time t and the point at share u of a segment, 0 at its start and 1 at
 * its end:
 *   place    = START_POSITION_FIXED_M + u (END_POSITION_FIXED_M - START_POSITION_FIXED_M)
 *   age      = t - (START_EPOCH_TAI_S + u (END_EPOCH_TAI_S - START_EPOCH_TAI_S))
 *   strength = 0 for age < 0, else exp(-age / DECAY_S)
 * strength is the share of the disturbance that is left there. It never
 * reaches 0: a reader that stops drawing a segment picks the strength at which
 * it does. The places turn with the center and do not drift with wind or current.
 * What a disturbance of this strength looks like is the reader's to work out.
 *
 * Units are SI and in the field name. Epochs, fixed axes and the center are those
 * of $PVS. A number that was not stated is NaN, and an absent struct was not
 * stated; 0 is a statement. A reader leaves out a segment that lacks an epoch, a
 * position or DECAY_S.
 *
 * $PVS carries the flight itself, $PFT a trail of matter that drifts and spreads
 * (smoke, exhaust, contrails), $GCT the cloud and $WXF the weather.
 * What was disturbed, and how. Append new values only; never reorder or reuse
 * existing values.
 */
export declare enum vwkKind {
    /**
     * Not stated. A reader does not draw it.
     */
    UNSPECIFIED = 0,
    /**
     * A tunnel through cloud, from where the vehicle entered to where it left.
     */
    CLOUD_PUNCH = 1,
    /**
     * Waves, foam and spray on water that the vehicle passed low over, or on.
     */
    WATER_WAKE = 2,
    /**
     * Wingtip vortices and condensed vapor, from high load factor or from flight
     * near the speed of sound.
     */
    VAPOR_VORTEX = 3
}
//# sourceMappingURL=vwkKind.d.ts.map