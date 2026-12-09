/**
 * Geometric shape representation for BFT features. Append new values only.
 */
export declare enum bftGeometryType {
    /**
     * Geometry type not stated.
     */
    UNSPECIFIED = 0,
    /**
     * Point anchor at (LATITUDE_DEG, LONGITUDE_DEG).
     */
    POINT = 1,
    /**
     * Open polyline or multi-polyline in LONGITUDES_DEG / LATITUDES_DEG.
     */
    POLYLINE = 2,
    /**
     * Closed polygon or multi-ring polygon in LONGITUDES_DEG / LATITUDES_DEG.
     */
    POLYGON = 3,
    /**
     * Surface circle centered at (LATITUDE_DEG, LONGITUDE_DEG) with diameter DIAMETER_KM.
     */
    CIRCLE = 4,
    /**
     * Equatorial ring annulus bounded by INNER_RADIUS_KM and OUTER_RADIUS_KM.
     */
    ANNULUS = 5
}
//# sourceMappingURL=bftGeometryType.d.ts.map