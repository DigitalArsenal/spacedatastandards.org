import * as flatbuffers from 'flatbuffers';
import { ordTacticalStance } from './ordTacticalStance.js';
/**
 * Plaintext or decrypted operational order payload.
 */
export declare class ORDPayload implements flatbuffers.IUnpackableObject<ORDPayloadT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ORDPayload;
    static getRootAsORDPayload(bb: flatbuffers.ByteBuffer, obj?: ORDPayload): ORDPayload;
    static getSizePrefixedRootAsORDPayload(bb: flatbuffers.ByteBuffer, obj?: ORDPayload): ORDPayload;
    /**
     * Target entity or catalog object identifier (empty for session-wide commands).
     */
    TARGET_ENTITY_ID(): string | null;
    TARGET_ENTITY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional secondary target entity identifier (e.g. intercept or jam target).
     */
    SECONDARY_TARGET_ID(): string | null;
    SECONDARY_TARGET_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Canonical SDS 3-letter standard code of PAYLOAD_BYTES (e.g. "MNV", "MPL", "SIT", "RFE", "WPN", "GSD").
     */
    PAYLOAD_STANDARD(): string | null;
    PAYLOAD_STANDARD(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional CID of an out-of-band SDS record when payload exceeds inline threshold.
     */
    PAYLOAD_CID(): string | null;
    PAYLOAD_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional inline canonical SDS FlatBuffer record bytes (with file identifier).
     */
    PAYLOAD_BYTES(index: number): number | null;
    payloadBytesLength(): number;
    payloadBytesArray(): Uint8Array | null;
    /**
     * Optional 32-byte random blinding nonce revealed during TURN_REVEAL.
     */
    REVEAL_NONCE(index: number): number | null;
    revealNonceLength(): number;
    revealNonceArray(): Uint8Array | null;
    /**
     * Optional 32-byte deterministic RNG seed contribution revealed during TURN_REVEAL.
     */
    RNG_SEED_SHARE(index: number): number | null;
    rngSeedShareLength(): number;
    rngSeedShareArray(): Uint8Array | null;
    /**
     * Optional human-readable rationale or instructor note.
     */
    NOTE(): string | null;
    NOTE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Requested firing/engagement posture for the commanded unit.
     */
    STANCE(): ordTacticalStance;
    /**
     * Explicit operator authorization required for nuclear fire missions (must also pass $OPS ROE).
     */
    NUCLEAR_AUTHORIZED(): boolean;
    /**
     * Target waypoint latitude in degrees north (NaN when not stated).
     */
    WAYPOINT_LAT_DEG(): number;
    /**
     * Target waypoint longitude in degrees east (NaN when not stated).
     */
    WAYPOINT_LON_DEG(): number;
    /**
     * Target waypoint altitude above body ellipsoid in meters (NaN when not stated).
     */
    WAYPOINT_ALT_M(): number;
    /**
     * Patrol orbit or surface loop radius in meters (NaN when not stated).
     */
    PATROL_RADIUS_M(): number;
    /**
     * Selected weapon station index on the acting unit (-1 = automatic / primary).
     */
    WEAPON_SLOT(): number;
    /**
     * Orthogonal rules-of-engagement firing posture (HOLD_FIRE vs DEFENSIVE vs AGGRESSIVE) independent of movement stance.
     */
    ROE_POSTURE(): ordTacticalStance;
    /**
     * Requested physical repair tier (0 = auto/unspecified, 1 = R1 self jury-rig, 2 = R2 field service/sapper, 3 = R3 depot overhaul).
     */
    REPAIR_TIER(): number;
    static startORDPayload(builder: flatbuffers.Builder): void;
    static addTargetEntityId(builder: flatbuffers.Builder, TARGET_ENTITY_IDOffset: flatbuffers.Offset): void;
    static addSecondaryTargetId(builder: flatbuffers.Builder, SECONDARY_TARGET_IDOffset: flatbuffers.Offset): void;
    static addPayloadStandard(builder: flatbuffers.Builder, PAYLOAD_STANDARDOffset: flatbuffers.Offset): void;
    static addPayloadCid(builder: flatbuffers.Builder, PAYLOAD_CIDOffset: flatbuffers.Offset): void;
    static addPayloadBytes(builder: flatbuffers.Builder, PAYLOAD_BYTESOffset: flatbuffers.Offset): void;
    static createPayloadBytesVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startPayloadBytesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRevealNonce(builder: flatbuffers.Builder, REVEAL_NONCEOffset: flatbuffers.Offset): void;
    static createRevealNonceVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startRevealNonceVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRngSeedShare(builder: flatbuffers.Builder, RNG_SEED_SHAREOffset: flatbuffers.Offset): void;
    static createRngSeedShareVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startRngSeedShareVector(builder: flatbuffers.Builder, numElems: number): void;
    static addNote(builder: flatbuffers.Builder, NOTEOffset: flatbuffers.Offset): void;
    static addStance(builder: flatbuffers.Builder, STANCE: ordTacticalStance): void;
    static addNuclearAuthorized(builder: flatbuffers.Builder, NUCLEAR_AUTHORIZED: boolean): void;
    static addWaypointLatDeg(builder: flatbuffers.Builder, WAYPOINT_LAT_DEG: number): void;
    static addWaypointLonDeg(builder: flatbuffers.Builder, WAYPOINT_LON_DEG: number): void;
    static addWaypointAltM(builder: flatbuffers.Builder, WAYPOINT_ALT_M: number): void;
    static addPatrolRadiusM(builder: flatbuffers.Builder, PATROL_RADIUS_M: number): void;
    static addWeaponSlot(builder: flatbuffers.Builder, WEAPON_SLOT: number): void;
    static addRoePosture(builder: flatbuffers.Builder, ROE_POSTURE: ordTacticalStance): void;
    static addRepairTier(builder: flatbuffers.Builder, REPAIR_TIER: number): void;
    static endORDPayload(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createORDPayload(builder: flatbuffers.Builder, TARGET_ENTITY_IDOffset: flatbuffers.Offset, SECONDARY_TARGET_IDOffset: flatbuffers.Offset, PAYLOAD_STANDARDOffset: flatbuffers.Offset, PAYLOAD_CIDOffset: flatbuffers.Offset, PAYLOAD_BYTESOffset: flatbuffers.Offset, REVEAL_NONCEOffset: flatbuffers.Offset, RNG_SEED_SHAREOffset: flatbuffers.Offset, NOTEOffset: flatbuffers.Offset, STANCE: ordTacticalStance, NUCLEAR_AUTHORIZED: boolean, WAYPOINT_LAT_DEG: number, WAYPOINT_LON_DEG: number, WAYPOINT_ALT_M: number, PATROL_RADIUS_M: number, WEAPON_SLOT: number, ROE_POSTURE: ordTacticalStance, REPAIR_TIER: number): flatbuffers.Offset;
    unpack(): ORDPayloadT;
    unpackTo(_o: ORDPayloadT): void;
}
export declare class ORDPayloadT implements flatbuffers.IGeneratedObject {
    TARGET_ENTITY_ID: string | Uint8Array | null;
    SECONDARY_TARGET_ID: string | Uint8Array | null;
    PAYLOAD_STANDARD: string | Uint8Array | null;
    PAYLOAD_CID: string | Uint8Array | null;
    PAYLOAD_BYTES: (number)[];
    REVEAL_NONCE: (number)[];
    RNG_SEED_SHARE: (number)[];
    NOTE: string | Uint8Array | null;
    STANCE: ordTacticalStance;
    NUCLEAR_AUTHORIZED: boolean;
    WAYPOINT_LAT_DEG: number;
    WAYPOINT_LON_DEG: number;
    WAYPOINT_ALT_M: number;
    PATROL_RADIUS_M: number;
    WEAPON_SLOT: number;
    ROE_POSTURE: ordTacticalStance;
    REPAIR_TIER: number;
    constructor(TARGET_ENTITY_ID?: string | Uint8Array | null, SECONDARY_TARGET_ID?: string | Uint8Array | null, PAYLOAD_STANDARD?: string | Uint8Array | null, PAYLOAD_CID?: string | Uint8Array | null, PAYLOAD_BYTES?: (number)[], REVEAL_NONCE?: (number)[], RNG_SEED_SHARE?: (number)[], NOTE?: string | Uint8Array | null, STANCE?: ordTacticalStance, NUCLEAR_AUTHORIZED?: boolean, WAYPOINT_LAT_DEG?: number, WAYPOINT_LON_DEG?: number, WAYPOINT_ALT_M?: number, PATROL_RADIUS_M?: number, WEAPON_SLOT?: number, ROE_POSTURE?: ordTacticalStance, REPAIR_TIER?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ORDPayload.d.ts.map