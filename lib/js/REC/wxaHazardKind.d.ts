/**
 * Weather Alert / Advisory (WXA)
 * Description
 * Canonical severe weather, hydrological, marine, and fire-weather alert or
 * advisory record aligned to OASIS CAP v1.2 and NWS/WMO alerting feeds.
 * Carries exact issuance, effective, onset, and expiration timestamps
 * alongside the data-availability timestamp (RETRIEVED_AT), warning polygon
 * vertices and 3D camera jump centroid, linked 3D storm/flood content
 * identifiers (WXF_TILESET_CID, FLOOD_MESH_CID) and physical metrics, and
 * upstream attribution. All filterable scalar, string, and enum fields
 * precede vector fields so FlatSQL projects every query column. Every epoch
 * is Unix milliseconds UTC.
 * Primary meteorological or hydrological hazard category. Append new values
 * only; never reorder or reuse existing values.
 */
export declare enum wxaHazardKind {
    /**
     * Tornado warning, watch, or advisory.
     */
    Tornado = 0,
    /**
     * Severe thunderstorm warning, watch, or advisory.
     */
    SevereThunderstorm = 1,
    /**
     * Flash flood warning, watch, or advisory.
     */
    FlashFlood = 2,
    /**
     * Areal or riverine flood warning, watch, or advisory.
     */
    Flood = 3,
    /**
     * Tropical storm, hurricane, or typhoon warning, watch, or advisory.
     */
    TropicalCyclone = 4,
    /**
     * Winter storm, blizzard, ice storm, or heavy snow alert.
     */
    WinterStorm = 5,
    /**
     * Extreme wind, high wind, or derecho alert.
     */
    ExtremeWind = 6,
    /**
     * Special marine warning or gale/storm marine alert.
     */
    SpecialMarine = 7,
    /**
     * Red flag warning or fire weather watch.
     */
    FireWeather = 8,
    /**
     * Hazard class not enumerated above; EVENT carries the official label.
     */
    Other = 9
}
//# sourceMappingURL=wxaHazardKind.d.ts.map