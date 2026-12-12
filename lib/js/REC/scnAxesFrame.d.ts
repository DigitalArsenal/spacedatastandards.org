/**
 * Orientation of the axes drawn at a scenario reference. UNSET leaves
 * the frame to the inherited display style or the viewer's default.
 */
export declare enum scnAxesFrame {
    UNSET = 0,
    VELOCITY = 1,
    RIC = 2,
    ENU = 3,
    FIXED = 4,
    INERTIAL = 5,
    /**
     * True equator, mean equinox of date.
     */
    TEME = 6,
    /**
     * OrbPro's native VVLH. X follows the horizontal component of
     * body-fixed velocity, Z points along geodetic up and Y is Z cross X.
     */
    VVLH = 7,
    /**
     * Local north, east and down.
     */
    NED = 8,
    /**
     * OrbPro's NEU transform orders its axes north, up and east.
     */
    NEU = 9,
    /**
     * Nadir-pointing LVLH. X follows the horizontal component of inertial
     * velocity, Y points opposite the orbit normal and Z points toward
     * the central body's center. In RIC coordinates these are +I, -C, -R.
     */
    LVLH = 10,
    /**
     * The object's own orientation at the scene time.
     */
    BODY = 11
}
//# sourceMappingURL=scnAxesFrame.d.ts.map