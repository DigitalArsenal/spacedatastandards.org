/**
 * Orbit Explanation Comparison (OXC)
 * Description
 * Which physical explanation of an orbit change predicts the object's later
 * orbit? Each explanation (nothing changed, a density error, a density ramp,
 * a density pulse, a drag-area change, one impulse, sustained thrust, or a
 * trajectory supplied from elsewhere) is fitted on the epochs up to a decision time only. Its
 * forecast is then fixed and scored on the later epochs, the holdout, which
 * never changes the ranking.
 *
 * The ranking is by BIC on the fit arc: chi-square plus the parameter count
 * times the natural log of the number of fitted values. The outcome is one of
 * four: one explanation is resolved within the set compared, the best two are
 * too close to separate, the best one does not fit, or the orbit record they
 * all start from is itself a bad fit. No outcome states an operator's intent.
 *
 * The same record carries the other likelihood scores of the comparison: a
 * weighted set of predictive draws scored against one observed vector (a
 * normalized Gaussian mixture), and the Monte Carlo error of the difference
 * between two such scores.
 *
 * Exactly one of ARC_COVARIANCE, COMPARISON, DRAW_REQUEST, DRAW_SCORE and
 * DRAW_MARGIN is set. Times are UTC, ISO 8601. States are x, y, z (km) and
 * x, y, z rates (km/s). A number that was not computed is NaN.
 *
 * $IHE evaluates intent and $MDE carries maneuver detection evidence; an OXC
 * carries neither. The method follows ORBINT, part of Orbital Engineering
 * Lab by Adam Cohen (Apache-2.0),
 * https://github.com/adamcohen8/orbital-engineering-lab.
 * A physical explanation. Append new values only; never reorder or reuse
 * existing values.
 */
export declare enum oxcMechanism {
    /**
     * Not one of the kinds below; EXPLANATION_ID names it.
     */
    OTHER = 0,
    /**
     * The force model holds and nothing changed.
     */
    PASSIVE = 1,
    /**
     * The atmospheric density is wrong by a constant factor.
     */
    DENSITY_ERROR = 2,
    /**
     * The density ramps linearly to a new level by CHANGE_TIME.
     */
    DENSITY_RAMP = 3,
    /**
     * The effective drag area ramps linearly to a new level by CHANGE_TIME.
     */
    DRAG_AREA_RAMP = 4,
    /**
     * One instantaneous velocity change.
     */
    IMPULSIVE = 5,
    /**
     * A constant acceleration over a finite window.
     */
    SUSTAINED_THRUST = 6,
    /**
     * The atmospheric density rises to a factor and falls back, as in a
     * geomagnetic storm. Not part of ORBINT.
     */
    DENSITY_PULSE = 7
}
//# sourceMappingURL=oxcMechanism.d.ts.map