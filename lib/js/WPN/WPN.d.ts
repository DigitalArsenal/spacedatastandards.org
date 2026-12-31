import * as flatbuffers from 'flatbuffers';
import { WPNDirectedEnergyParams, WPNDirectedEnergyParamsT } from './WPNDirectedEnergyParams.js';
import { WPNEngagementEnvelope, WPNEngagementEnvelopeT } from './WPNEngagementEnvelope.js';
import { WPNWarheadProfile, WPNWarheadProfileT } from './WPNWarheadProfile.js';
/**
 * Weapons and Munitions
 */
export declare class WPN implements flatbuffers.IUnpackableObject<WPNT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): WPN;
    static getRootAsWPN(bb: flatbuffers.ByteBuffer, obj?: WPN): WPN;
    static getSizePrefixedRootAsWPN(bb: flatbuffers.ByteBuffer, obj?: WPN): WPN;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    CALIBER(): number;
    MUZZLE_VELOCITY(): number;
    RATE_OF_FIRE(): number;
    DISPERSION(): number;
    AMMO_CAPACITY(): number;
    BURST_LENGTH(): number;
    RELOAD_TIME(): number;
    OVERHEAT_ROUNDS(): number;
    COOLDOWN_RATE(): number;
    ELEVATION_MIN(): number;
    ELEVATION_MAX(): number;
    TRAVERSE_MIN(): number;
    TRAVERSE_MAX(): number;
    SLEW_RATE(): number;
    WEAPON_TYPE(): number;
    FUZE_TYPE(): number;
    RESERVED(index: number): number | null;
    reservedLength(): number;
    reservedArray(): Uint8Array | null;
    /**
     * Canonical host entity identifier owning this weapon/capability.
     */
    ENTITY_ID(): string | null;
    ENTITY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Epoch as an ISO-8601 UTC timestamp.
     */
    EPOCH(): string | null;
    EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Reference frame code (e.g. "ECEF", "ECI_J2000", "RIC", "BODY").
     */
    REFERENCE_FRAME(): string | null;
    REFERENCE_FRAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Faction identifier ($OPS.FACTIONS[].FACTION_ID).
     */
    FACTION_ID(): string | null;
    FACTION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Human-readable weapon system name or designation.
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Orbital, directed-energy, and EW engagement envelope parameters.
     */
    ENGAGEMENT_ENVELOPE(obj?: WPNEngagementEnvelope): WPNEngagementEnvelope | null;
    /**
     * Optional warhead effect profile for kinetic, shaped-charge, or EFP munitions.
     */
    WARHEAD_PROFILE(obj?: WPNWarheadProfile): WPNWarheadProfile | null;
    /**
     * Optional directed-energy (HEL / HPM) emitter and engagement parameters.
     */
    DIRECTED_ENERGY_PARAMS(obj?: WPNDirectedEnergyParams): WPNDirectedEnergyParams | null;
    /**
     * Recoil impulse imparted to the mounting platform per shot, N*s (NaN when not stated).
     */
    RECOIL_IMPULSE_NS(): number;
    static startWPN(builder: flatbuffers.Builder): void;
    static addCaliber(builder: flatbuffers.Builder, CALIBER: number): void;
    static addMuzzleVelocity(builder: flatbuffers.Builder, MUZZLE_VELOCITY: number): void;
    static addRateOfFire(builder: flatbuffers.Builder, RATE_OF_FIRE: number): void;
    static addDispersion(builder: flatbuffers.Builder, DISPERSION: number): void;
    static addAmmoCapacity(builder: flatbuffers.Builder, AMMO_CAPACITY: number): void;
    static addBurstLength(builder: flatbuffers.Builder, BURST_LENGTH: number): void;
    static addReloadTime(builder: flatbuffers.Builder, RELOAD_TIME: number): void;
    static addOverheatRounds(builder: flatbuffers.Builder, OVERHEAT_ROUNDS: number): void;
    static addCooldownRate(builder: flatbuffers.Builder, COOLDOWN_RATE: number): void;
    static addElevationMin(builder: flatbuffers.Builder, ELEVATION_MIN: number): void;
    static addElevationMax(builder: flatbuffers.Builder, ELEVATION_MAX: number): void;
    static addTraverseMin(builder: flatbuffers.Builder, TRAVERSE_MIN: number): void;
    static addTraverseMax(builder: flatbuffers.Builder, TRAVERSE_MAX: number): void;
    static addSlewRate(builder: flatbuffers.Builder, SLEW_RATE: number): void;
    static addWeaponType(builder: flatbuffers.Builder, WEAPON_TYPE: number): void;
    static addFuzeType(builder: flatbuffers.Builder, FUZE_TYPE: number): void;
    static addReserved(builder: flatbuffers.Builder, RESERVEDOffset: flatbuffers.Offset): void;
    static createReservedVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startReservedVector(builder: flatbuffers.Builder, numElems: number): void;
    static addEntityId(builder: flatbuffers.Builder, ENTITY_IDOffset: flatbuffers.Offset): void;
    static addEpoch(builder: flatbuffers.Builder, EPOCHOffset: flatbuffers.Offset): void;
    static addReferenceFrame(builder: flatbuffers.Builder, REFERENCE_FRAMEOffset: flatbuffers.Offset): void;
    static addFactionId(builder: flatbuffers.Builder, FACTION_IDOffset: flatbuffers.Offset): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addEngagementEnvelope(builder: flatbuffers.Builder, ENGAGEMENT_ENVELOPEOffset: flatbuffers.Offset): void;
    static addWarheadProfile(builder: flatbuffers.Builder, WARHEAD_PROFILEOffset: flatbuffers.Offset): void;
    static addDirectedEnergyParams(builder: flatbuffers.Builder, DIRECTED_ENERGY_PARAMSOffset: flatbuffers.Offset): void;
    static addRecoilImpulseNs(builder: flatbuffers.Builder, RECOIL_IMPULSE_NS: number): void;
    static endWPN(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishWPNBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedWPNBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): WPNT;
    unpackTo(_o: WPNT): void;
}
export declare class WPNT implements flatbuffers.IGeneratedObject {
    CALIBER: number;
    MUZZLE_VELOCITY: number;
    RATE_OF_FIRE: number;
    DISPERSION: number;
    AMMO_CAPACITY: number;
    BURST_LENGTH: number;
    RELOAD_TIME: number;
    OVERHEAT_ROUNDS: number;
    COOLDOWN_RATE: number;
    ELEVATION_MIN: number;
    ELEVATION_MAX: number;
    TRAVERSE_MIN: number;
    TRAVERSE_MAX: number;
    SLEW_RATE: number;
    WEAPON_TYPE: number;
    FUZE_TYPE: number;
    RESERVED: (number)[];
    ENTITY_ID: string | Uint8Array | null;
    EPOCH: string | Uint8Array | null;
    REFERENCE_FRAME: string | Uint8Array | null;
    FACTION_ID: string | Uint8Array | null;
    NAME: string | Uint8Array | null;
    ENGAGEMENT_ENVELOPE: WPNEngagementEnvelopeT | null;
    WARHEAD_PROFILE: WPNWarheadProfileT | null;
    DIRECTED_ENERGY_PARAMS: WPNDirectedEnergyParamsT | null;
    RECOIL_IMPULSE_NS: number;
    constructor(CALIBER?: number, MUZZLE_VELOCITY?: number, RATE_OF_FIRE?: number, DISPERSION?: number, AMMO_CAPACITY?: number, BURST_LENGTH?: number, RELOAD_TIME?: number, OVERHEAT_ROUNDS?: number, COOLDOWN_RATE?: number, ELEVATION_MIN?: number, ELEVATION_MAX?: number, TRAVERSE_MIN?: number, TRAVERSE_MAX?: number, SLEW_RATE?: number, WEAPON_TYPE?: number, FUZE_TYPE?: number, RESERVED?: (number)[], ENTITY_ID?: string | Uint8Array | null, EPOCH?: string | Uint8Array | null, REFERENCE_FRAME?: string | Uint8Array | null, FACTION_ID?: string | Uint8Array | null, NAME?: string | Uint8Array | null, ENGAGEMENT_ENVELOPE?: WPNEngagementEnvelopeT | null, WARHEAD_PROFILE?: WPNWarheadProfileT | null, DIRECTED_ENERGY_PARAMS?: WPNDirectedEnergyParamsT | null, RECOIL_IMPULSE_NS?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=WPN.d.ts.map