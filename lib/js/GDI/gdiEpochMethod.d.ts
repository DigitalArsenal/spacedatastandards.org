/**
 * How the capture time in IMAGE_TIME was determined. Append new values only.
 */
export declare enum gdiEpochMethod {
    /**
     * Not stated. Never read as a logged shutter time.
     */
    UNSPECIFIED = 0,
    /**
     * The camera or its operator logged the time when the shutter fired.
     */
    ONBOARD_SHUTTER_LOG = 1,
    /**
     * The shutter event was matched to time-tagged telemetry.
     */
    TELEMETRY_SYNC = 2,
    /**
     * Solved from the limb, horizon or coastlines in the picture and the
     * ephemeris in EPHEMERIS_REF.
     */
    EPHEMERIS_LIMB_FIT = 3,
    /**
     * Solved from where the day-night terminator lies in the picture.
     */
    SOLAR_TERMINATOR_FIT = 4,
    /**
     * Matched to the clouds in other imagery of known time.
     */
    CLOUD_FEATURE_MATCH = 5,
    /**
     * Judged by a person, without a solver.
     */
    MANUAL_ESTIMATE = 6
}
//# sourceMappingURL=gdiEpochMethod.d.ts.map