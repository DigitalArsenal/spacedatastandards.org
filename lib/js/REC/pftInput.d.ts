/**
 * An input that a trail can lack.
 * ORDINALS ARE WIRE VALUES: append new values only, never reorder or reuse.
 */
export declare enum pftInput {
    /**
     * Not stated.
     */
    UNSPECIFIED = 0,
    /**
     * Wind over height. Without it the trail neither drifts nor shears.
     */
    WIND = 1,
    /**
     * Humidity over height. Without it condensed water is not worked out.
     */
    HUMIDITY = 2,
    /**
     * Measured or forecast temperature over height.
     */
    TEMPERATURE = 3,
    /**
     * Heights of the pressure levels that the weather is given on.
     */
    LEVEL_HEIGHTS = 4,
    /**
     * The vehicle's mass over time.
     */
    VEHICLE_MASS = 5,
    /**
     * Thrust or throttle over time.
     */
    THRUST = 6,
    /**
     * An exhaust figure of the vehicle; NOTE names it.
     */
    EXHAUST_FIGURE = 7,
    /**
     * Water thrown on the pad against noise and heat, and dust raised there.
     */
    PAD_WATER_AND_DUST = 8,
    /**
     * An input this enum cannot express; NOTE names it.
     */
    OTHER = 99
}
//# sourceMappingURL=pftInput.d.ts.map