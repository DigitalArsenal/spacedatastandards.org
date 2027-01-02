/**
 * Scheme that maps a LEVEL/X/Y address to a region of the ellipsoid. The
 * scheme is stated, never inferred from tile counts. Ordinals are wire
 * values: append only; never reorder or reuse.
 */
export declare enum dttTilingScheme {
    /**
     * The scheme this tile is addressed in is not stated. Ordinal 0 so an
     * unset field can never be read as a real scheme.
     */
    UNSPECIFIED = 0,
    /**
     * Equirectangular geographic scheme on WGS 84, two root tiles at level 0
     * covering [-180,0] and [0,180] degrees of longitude.
     */
    GEOGRAPHIC_WGS84 = 1,
    /**
     * Single-root equirectangular geographic scheme, one root tile at level 0.
     */
    GEOGRAPHIC_SINGLE_ROOT = 2,
    /**
     * Spherical Mercator scheme, one square root tile at level 0.
     */
    WEB_MERCATOR = 3,
    /**
     * A scheme this enum does not model; the publisher states it out of band
     * and the tile is not addressable by a consumer that does not know it.
     */
    CUSTOM = 4,
    /**
     * Equirectangular geographic scheme on the reference body named by
     * CENTER_NAME, two root tiles at level 0 covering [-180,0] and [0,180]
     * degrees of planetocentric longitude (GEOGRAPHIC_WGS84's addressing, on any
     * body). The body's shape is REFERENCE_RADII_M. Added in 1.191.0.
     */
    GEOGRAPHIC_TWO_ROOT_BODY = 5,
    /**
     * Square tiles in a polar stereographic plane on the reference sphere of
     * CENTER_NAME's body (REFERENCE_RADII_M, one value R), true scale at the
     * pole: the plane of the polar products a pole's relief is published in,
     * where a geographic tile is a sliver. A point at planetocentric latitude
     * phi and east longitude lambda lies at rho = 2 R tan(45 - |phi|/2),
     * X = rho sin(lambda - lambda0), Y = -s rho cos(lambda - lambda0), with s
     * +1 on a north-pole plane and -1 on a south-pole one
     * (PROJECTION_ORIGIN_LATITUDE_DEG 90 or -90) and lambda0
     * PROJECTION_CENTRAL_MERIDIAN_DEG (in the south lambda0 runs up the +Y
     * axis, in the north down the -Y axis, as the polar products draw them).
     * The level-0 tile is the square from GRID_ORIGIN_X_M to GRID_ORIGIN_X_M +
     * GRID_ROOT_SIZE_M in X and from GRID_ORIGIN_Y_M - GRID_ROOT_SIZE_M to
     * GRID_ORIGIN_Y_M in Y; each level halves the side. X counts columns
     * toward +X from GRID_ORIGIN_X_M and Y counts rows toward -Y from
     * GRID_ORIGIN_Y_M (ROW_ORIGIN_NORTH true: row 0 is the +Y edge). A tile
     * whose square holds no published relief is not published. Added in
     * 1.191.2.
     */
    POLAR_STEREOGRAPHIC_BODY = 6
}
//# sourceMappingURL=dttTilingScheme.d.ts.map