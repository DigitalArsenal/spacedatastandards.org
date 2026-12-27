/**
 * What a callout points at. Append new values only.
 */
export declare enum aniCalloutFeatureType {
    /**
     * Not identified, or not stated
     */
    UNKNOWN = 0,
    PAYLOAD_BAY = 1,
    BAY_DOOR = 2,
    SOLAR_ARRAY = 3,
    /**
     * Something inside the bay
     */
    INTERNAL_COMPONENT = 4,
    /**
     * Another object docked to the target
     */
    DOCKED_OBJECT = 5,
    /**
     * Another object flying near the target
     */
    RELEASED_OBJECT = 6,
    ANTENNA = 7,
    THRUSTER = 8,
    /**
     * A named feature that no other member names
     */
    OTHER = 9
}
//# sourceMappingURL=aniCalloutFeatureType.d.ts.map