import * as flatbuffers from 'flatbuffers';
/**
 * One weapon as it is now.
 */
export declare class PVSWeaponState implements flatbuffers.IUnpackableObject<PVSWeaponStateT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVSWeaponState;
    static getRootAsPVSWeaponState(bb: flatbuffers.ByteBuffer, obj?: PVSWeaponState): PVSWeaponState;
    static getSizePrefixedRootAsPVSWeaponState(bb: flatbuffers.ByteBuffer, obj?: PVSWeaponState): PVSWeaponState;
    /**
     * The weapon's place in PVD.WEAPONS, from 0.
     */
    WEAPON_INDEX(): number;
    /**
     * Until it can fire again, s.
     */
    RELOAD_REMAINING_S(): number;
    /**
     * Rounds left; -1 is not stated.
     */
    AMMO_REMAINING(): number;
    /**
     * False while it cannot fire.
     */
    READY(): boolean;
    /**
     * True when this weapon's recoil compensator is switched on.
     */
    COMPENSATOR_ENABLED(): boolean;
    /**
     * True while this weapon's counter-recoil thruster is actively firing.
     */
    COMPENSATOR_ACTIVE(): boolean;
    static startPVSWeaponState(builder: flatbuffers.Builder): void;
    static addWeaponIndex(builder: flatbuffers.Builder, WEAPON_INDEX: number): void;
    static addReloadRemainingS(builder: flatbuffers.Builder, RELOAD_REMAINING_S: number): void;
    static addAmmoRemaining(builder: flatbuffers.Builder, AMMO_REMAINING: number): void;
    static addReady(builder: flatbuffers.Builder, READY: boolean): void;
    static addCompensatorEnabled(builder: flatbuffers.Builder, COMPENSATOR_ENABLED: boolean): void;
    static addCompensatorActive(builder: flatbuffers.Builder, COMPENSATOR_ACTIVE: boolean): void;
    static endPVSWeaponState(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPVSWeaponState(builder: flatbuffers.Builder, WEAPON_INDEX: number, RELOAD_REMAINING_S: number, AMMO_REMAINING: number, READY: boolean, COMPENSATOR_ENABLED: boolean, COMPENSATOR_ACTIVE: boolean): flatbuffers.Offset;
    unpack(): PVSWeaponStateT;
    unpackTo(_o: PVSWeaponStateT): void;
}
export declare class PVSWeaponStateT implements flatbuffers.IGeneratedObject {
    WEAPON_INDEX: number;
    RELOAD_REMAINING_S: number;
    AMMO_REMAINING: number;
    READY: boolean;
    COMPENSATOR_ENABLED: boolean;
    COMPENSATOR_ACTIVE: boolean;
    constructor(WEAPON_INDEX?: number, RELOAD_REMAINING_S?: number, AMMO_REMAINING?: number, READY?: boolean, COMPENSATOR_ENABLED?: boolean, COMPENSATOR_ACTIVE?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVSWeaponState.d.ts.map