import * as flatbuffers from 'flatbuffers';
import { pvdWeaponKind } from './pvdWeaponKind.js';
/**
 * One weapon the vehicle carries.
 */
export declare class PVDWeapon implements flatbuffers.IUnpackableObject<PVDWeaponT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVDWeapon;
    static getRootAsPVDWeapon(bb: flatbuffers.ByteBuffer, obj?: PVDWeapon): PVDWeapon;
    static getSizePrefixedRootAsPVDWeapon(bb: flatbuffers.ByteBuffer, obj?: PVDWeapon): PVDWeapon;
    /**
     * As a menu shows it.
     */
    NAME(): string;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    KIND(): pvdWeaponKind;
    /**
     * Bore of the barrel, mm.
     */
    CALIBER_MM(): number;
    /**
     * Speed of the projectile as it leaves the barrel, m/s.
     */
    MUZZLE_SPEED_M_S(): number;
    /**
     * Rounds per minute.
     */
    RATE_OF_FIRE_RPM(): number;
    /**
     * From one shot until the next is ready, s.
     */
    RELOAD_S(): number;
    /**
     * Rounds on board with a full load.
     */
    AMMO_CAPACITY(): number;
    /**
     * Lowest and highest the barrel points, degrees; positive is up.
     */
    ELEVATION_MIN_DEG(): number;
    ELEVATION_MAX_DEG(): number;
    /**
     * Fastest the weapon turns to the side, degrees per second.
     */
    TRAVERSE_RATE_DEG_S(): number;
    /**
     * True when the weapon carries a switchable counter-recoil compensator (e.g. cold-gas thruster).
     */
    HAS_RECOIL_COMPENSATOR(): boolean;
    /**
     * Fraction of recoil impulse and trunnion torque neutralized when the compensator is on, 0 to 1.
     */
    RECOIL_COMPENSATOR_FRACTION(): number;
    /**
     * Exhaust speed of a gas-driven recoil compensator jet, m/s.
     */
    COMPENSATOR_EXHAUST_SPEED_M_S(): number;
    /**
     * Mass of a single fired projectile or penetrator, kg (NaN when not stated).
     */
    PROJECTILE_MASS_KG(): number;
    /**
     * Recoil impulse imparted to the vehicle per shot, N*s (NaN when not stated).
     */
    RECOIL_IMPULSE_N_S(): number;
    static startPVDWeapon(builder: flatbuffers.Builder): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addKind(builder: flatbuffers.Builder, KIND: pvdWeaponKind): void;
    static addCaliberMm(builder: flatbuffers.Builder, CALIBER_MM: number): void;
    static addMuzzleSpeedMS(builder: flatbuffers.Builder, MUZZLE_SPEED_M_S: number): void;
    static addRateOfFireRpm(builder: flatbuffers.Builder, RATE_OF_FIRE_RPM: number): void;
    static addReloadS(builder: flatbuffers.Builder, RELOAD_S: number): void;
    static addAmmoCapacity(builder: flatbuffers.Builder, AMMO_CAPACITY: number): void;
    static addElevationMinDeg(builder: flatbuffers.Builder, ELEVATION_MIN_DEG: number): void;
    static addElevationMaxDeg(builder: flatbuffers.Builder, ELEVATION_MAX_DEG: number): void;
    static addTraverseRateDegS(builder: flatbuffers.Builder, TRAVERSE_RATE_DEG_S: number): void;
    static addHasRecoilCompensator(builder: flatbuffers.Builder, HAS_RECOIL_COMPENSATOR: boolean): void;
    static addRecoilCompensatorFraction(builder: flatbuffers.Builder, RECOIL_COMPENSATOR_FRACTION: number): void;
    static addCompensatorExhaustSpeedMS(builder: flatbuffers.Builder, COMPENSATOR_EXHAUST_SPEED_M_S: number): void;
    static addProjectileMassKg(builder: flatbuffers.Builder, PROJECTILE_MASS_KG: number): void;
    static addRecoilImpulseNS(builder: flatbuffers.Builder, RECOIL_IMPULSE_N_S: number): void;
    static endPVDWeapon(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPVDWeapon(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset, KIND: pvdWeaponKind, CALIBER_MM: number, MUZZLE_SPEED_M_S: number, RATE_OF_FIRE_RPM: number, RELOAD_S: number, AMMO_CAPACITY: number, ELEVATION_MIN_DEG: number, ELEVATION_MAX_DEG: number, TRAVERSE_RATE_DEG_S: number, HAS_RECOIL_COMPENSATOR: boolean, RECOIL_COMPENSATOR_FRACTION: number, COMPENSATOR_EXHAUST_SPEED_M_S: number, PROJECTILE_MASS_KG: number, RECOIL_IMPULSE_N_S: number): flatbuffers.Offset;
    unpack(): PVDWeaponT;
    unpackTo(_o: PVDWeaponT): void;
}
export declare class PVDWeaponT implements flatbuffers.IGeneratedObject {
    NAME: string | Uint8Array | null;
    KIND: pvdWeaponKind;
    CALIBER_MM: number;
    MUZZLE_SPEED_M_S: number;
    RATE_OF_FIRE_RPM: number;
    RELOAD_S: number;
    AMMO_CAPACITY: number;
    ELEVATION_MIN_DEG: number;
    ELEVATION_MAX_DEG: number;
    TRAVERSE_RATE_DEG_S: number;
    HAS_RECOIL_COMPENSATOR: boolean;
    RECOIL_COMPENSATOR_FRACTION: number;
    COMPENSATOR_EXHAUST_SPEED_M_S: number;
    PROJECTILE_MASS_KG: number;
    RECOIL_IMPULSE_N_S: number;
    constructor(NAME?: string | Uint8Array | null, KIND?: pvdWeaponKind, CALIBER_MM?: number, MUZZLE_SPEED_M_S?: number, RATE_OF_FIRE_RPM?: number, RELOAD_S?: number, AMMO_CAPACITY?: number, ELEVATION_MIN_DEG?: number, ELEVATION_MAX_DEG?: number, TRAVERSE_RATE_DEG_S?: number, HAS_RECOIL_COMPENSATOR?: boolean, RECOIL_COMPENSATOR_FRACTION?: number, COMPENSATOR_EXHAUST_SPEED_M_S?: number, PROJECTILE_MASS_KG?: number, RECOIL_IMPULSE_N_S?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVDWeapon.d.ts.map