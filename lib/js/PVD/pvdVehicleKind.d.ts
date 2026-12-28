/**
 * Piloted Vehicle Description (PVD)
 * Description
 * One vehicle that a simulation module lets somebody steer, as a menu shows it:
 * what it is, which bodies it suits, where its figures come from, and which 3D
 * model stands for it. A module gives one PVD for each vehicle it offers, so a
 * console lists them without knowing any by name. $PVS flies or drives it.
 *
 * A number not stated is NaN, a count not stated is -1. Body axes are those of
 * $PVS: +X forward, +Y to the right, +Z down.
 * Kind of vehicle. Append new values only; never reorder or reuse existing
 * values.
 */
export declare enum pvdVehicleKind {
    UNSPECIFIED = 0,
    AIRCRAFT = 1,
    ROVER = 2,
    SPACECRAFT = 3,
    /**
     * An armored ground vehicle, such as a tank.
     */
    ARMORED = 4
}
//# sourceMappingURL=pvdVehicleKind.d.ts.map