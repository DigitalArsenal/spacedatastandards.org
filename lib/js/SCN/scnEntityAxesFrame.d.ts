/**
 * Per-object or group entity-axes reference frame for SCNDisplayStyle
 * (#2941). Distinct from SCNBodyDisplay.AXES_FRAME, which controls the
 * centered globe. Append new values only; never reorder or reuse existing
 * ordinals.
 */
export declare enum scnEntityAxesFrame {
    /**
     * No override; object, group, or folder inherits its default frame.
     */
    UNSPECIFIED = 0,
    /**
     * Local velocity axes aligned with instantaneous motion or displayed path
     * tangent (falls back to ENU for stationary surface sites).
     */
    VELOCITY = 1,
    /**
     * Orbital Local Vertical Local Horizontal (along-track, orbit normal,
     * radial). Distinct from geodetic VVLH.
     */
    LVLH = 2,
    /**
     * Host spacecraft or entity body-fixed attitude orientation.
     */
    BODY = 3,
    /**
     * Radial, In-track, Cross-track orbital frame.
     */
    RIC = 4,
    /**
     * Geodetic Vehicle Velocity Local Horizontal (local horizontal / local up).
     * Distinct from orbital LVLH.
     */
    VVLH = 5,
    /**
     * Topocentric East-North-Up local tangent frame.
     */
    ENU = 6,
    /**
     * Topocentric North-East-Down local tangent frame.
     */
    NED = 7,
    /**
     * Topocentric North-East-Up local tangent frame.
     */
    NEU = 8,
    /**
     * True Equator Mean Equinox of Date frame.
     */
    TEME = 9,
    /**
     * Central-body fixed rotating frame (e.g. ECEF / ITRF).
     */
    FIXED = 10,
    /**
     * Central-body inertial frame (e.g. ICRF / GCRF / EME2000).
     */
    INERTIAL = 11
}
//# sourceMappingURL=scnEntityAxesFrame.d.ts.map