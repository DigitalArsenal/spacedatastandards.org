import * as flatbuffers from 'flatbuffers';
import { PVSVector, PVSVectorT } from './PVSVector.js';
import { pvsProjectileKind } from './pvsProjectileKind.js';
/**
 * One shot that left a weapon during the call.
 */
export declare class PVSShot implements flatbuffers.IUnpackableObject<PVSShotT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVSShot;
    static getRootAsPVSShot(bb: flatbuffers.ByteBuffer, obj?: PVSShot): PVSShot;
    static getSizePrefixedRootAsPVSShot(bb: flatbuffers.ByteBuffer, obj?: PVSShot): PVSShot;
    /**
     * The weapon's place in PVD.WEAPONS, from 0.
     */
    WEAPON_INDEX(): number;
    KIND(): pvsProjectileKind;
    /**
     * mm.
     */
    CALIBER_MM(): number;
    /**
     * The muzzle in body axes as it fired, m.
     */
    MUZZLE_POSITION_BODY_M(obj?: PVSVector): PVSVector | null;
    /**
     * Of the projectile relative to the vehicle, along body axes, m/s.
     */
    MUZZLE_VELOCITY_BODY_M_S(obj?: PVSVector): PVSVector | null;
    /**
     * Size of the impulse the shot gave the vehicle, N s.
     */
    RECOIL_IMPULSE_NS(): number;
    /**
     * Impulse counteracted by the weapon's recoil compensator on this shot, N s; 0 when switched off.
     */
    COMPENSATOR_IMPULSE_NS(): number;
    static startPVSShot(builder: flatbuffers.Builder): void;
    static addWeaponIndex(builder: flatbuffers.Builder, WEAPON_INDEX: number): void;
    static addKind(builder: flatbuffers.Builder, KIND: pvsProjectileKind): void;
    static addCaliberMm(builder: flatbuffers.Builder, CALIBER_MM: number): void;
    static addMuzzlePositionBodyM(builder: flatbuffers.Builder, MUZZLE_POSITION_BODY_MOffset: flatbuffers.Offset): void;
    static addMuzzleVelocityBodyMS(builder: flatbuffers.Builder, MUZZLE_VELOCITY_BODY_M_SOffset: flatbuffers.Offset): void;
    static addRecoilImpulseNs(builder: flatbuffers.Builder, RECOIL_IMPULSE_NS: number): void;
    static addCompensatorImpulseNs(builder: flatbuffers.Builder, COMPENSATOR_IMPULSE_NS: number): void;
    static endPVSShot(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): PVSShotT;
    unpackTo(_o: PVSShotT): void;
}
export declare class PVSShotT implements flatbuffers.IGeneratedObject {
    WEAPON_INDEX: number;
    KIND: pvsProjectileKind;
    CALIBER_MM: number;
    MUZZLE_POSITION_BODY_M: PVSVectorT | null;
    MUZZLE_VELOCITY_BODY_M_S: PVSVectorT | null;
    RECOIL_IMPULSE_NS: number;
    COMPENSATOR_IMPULSE_NS: number;
    constructor(WEAPON_INDEX?: number, KIND?: pvsProjectileKind, CALIBER_MM?: number, MUZZLE_POSITION_BODY_M?: PVSVectorT | null, MUZZLE_VELOCITY_BODY_M_S?: PVSVectorT | null, RECOIL_IMPULSE_NS?: number, COMPENSATOR_IMPULSE_NS?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVSShot.d.ts.map