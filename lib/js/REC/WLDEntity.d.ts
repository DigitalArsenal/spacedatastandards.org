import * as flatbuffers from 'flatbuffers';
import { WLDMechanismState, WLDMechanismStateT } from './WLDMechanismState.js';
import { WLDQuaternion, WLDQuaternionT } from './WLDQuaternion.js';
import { WLDResourceStore, WLDResourceStoreT } from './WLDResourceStore.js';
import { WLDRoomState, WLDRoomStateT } from './WLDRoomState.js';
import { WLDVector3, WLDVector3T } from './WLDVector3.js';
import { wldDeliveryMode } from './wldDeliveryMode.js';
import { wldEntityStatus } from './wldEntityStatus.js';
import { wldPlaceRule } from './wldPlaceRule.js';
/**
 * One persistent entity in the world state.
 */
export declare class WLDEntity implements flatbuffers.IUnpackableObject<WLDEntityT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): WLDEntity;
    static getRootAsWLDEntity(bb: flatbuffers.ByteBuffer, obj?: WLDEntity): WLDEntity;
    static getSizePrefixedRootAsWLDEntity(bb: flatbuffers.ByteBuffer, obj?: WLDEntity): WLDEntity;
    /**
     * Stable unique identifier within the world.
     */
    ENTITY_ID(): string;
    ENTITY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Human-readable display name.
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Canonical domain kind (e.g. "LAUNCH_VEHICLE", "STATION", "OUTPOST_HAB", "SOLAR_ARRAY", "ROVER", "PERSON", "REFLECTOR").
     */
    ENTITY_KIND(): string | null;
    ENTITY_KIND(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    STATUS(): wldEntityStatus;
    PLACE_RULE(): wldPlaceRule;
    DELIVERY_MODE(): wldDeliveryMode;
    /**
     * NAIF ID of the central body (399 Earth, 301 Moon, 499 Mars). 0 if unset.
     */
    BODY_NAIF_ID(): number;
    /**
     * Body-fixed frame name (e.g. "WGS84", "MOON_ME", "IAU_MARS").
     */
    FRAME_NAME(): string | null;
    FRAME_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Parent entity ID for PARENT_RELATIVE or STATION_BOUND placement.
     */
    PARENT_ENTITY_ID(): string | null;
    PARENT_ENTITY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Named VAMStation on PARENT_ENTITY_ID when STATION_BOUND.
     */
    STATION_ID(): string | null;
    STATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Position in body-fixed or parent-local frame, m.
     */
    POSITION_M(obj?: WLDVector3): WLDVector3 | null;
    /**
     * Velocity in body-fixed or parent-local frame, m/s.
     */
    VELOCITY_M_S(obj?: WLDVector3): WLDVector3 | null;
    /**
     * Orientation quaternion (entity-to-parent or entity-to-body-fixed).
     */
    ORIENTATION(obj?: WLDQuaternion): WLDQuaternion | null;
    /**
     * Content addresses of linked canonical definitions.
     */
    VAS_CID(): string | null;
    VAS_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    ROC_CID(): string | null;
    ROC_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    VAM_CID(): string | null;
    VAM_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    PVD_VEHICLE_ID(): string | null;
    PVD_VEHICLE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SIT_ID(): string | null;
    SIT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    DMG_CID(): string | null;
    DMG_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Active physics host peer ID (co-op authority).
     */
    PHYSICS_HOST_PEER_ID(): string | null;
    PHYSICS_HOST_PEER_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Current seated operator peer ID (empty when unattended).
     */
    SEAT_HOLDER_PEER_ID(): string | null;
    SEAT_HOLDER_PEER_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Linked outpost power/propellant/comms grid entity IDs.
     */
    CONNECTED_ENTITY_IDS(index: number): string;
    CONNECTED_ENTITY_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    connectedEntityIdsLength(): number;
    MECHANISMS(index: number, obj?: WLDMechanismState): WLDMechanismState | null;
    mechanismsLength(): number;
    ROOMS(index: number, obj?: WLDRoomState): WLDRoomState | null;
    roomsLength(): number;
    STORES(index: number, obj?: WLDResourceStore): WLDResourceStore | null;
    storesLength(): number;
    /**
     * Last order sequence number that mutated this entity.
     */
    LAST_ORDER_SEQUENCE(): bigint;
    static startWLDEntity(builder: flatbuffers.Builder): void;
    static addEntityId(builder: flatbuffers.Builder, ENTITY_IDOffset: flatbuffers.Offset): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addEntityKind(builder: flatbuffers.Builder, ENTITY_KINDOffset: flatbuffers.Offset): void;
    static addStatus(builder: flatbuffers.Builder, STATUS: wldEntityStatus): void;
    static addPlaceRule(builder: flatbuffers.Builder, PLACE_RULE: wldPlaceRule): void;
    static addDeliveryMode(builder: flatbuffers.Builder, DELIVERY_MODE: wldDeliveryMode): void;
    static addBodyNaifId(builder: flatbuffers.Builder, BODY_NAIF_ID: number): void;
    static addFrameName(builder: flatbuffers.Builder, FRAME_NAMEOffset: flatbuffers.Offset): void;
    static addParentEntityId(builder: flatbuffers.Builder, PARENT_ENTITY_IDOffset: flatbuffers.Offset): void;
    static addStationId(builder: flatbuffers.Builder, STATION_IDOffset: flatbuffers.Offset): void;
    static addPositionM(builder: flatbuffers.Builder, POSITION_MOffset: flatbuffers.Offset): void;
    static addVelocityMS(builder: flatbuffers.Builder, VELOCITY_M_SOffset: flatbuffers.Offset): void;
    static addOrientation(builder: flatbuffers.Builder, ORIENTATIONOffset: flatbuffers.Offset): void;
    static addVasCid(builder: flatbuffers.Builder, VAS_CIDOffset: flatbuffers.Offset): void;
    static addRocCid(builder: flatbuffers.Builder, ROC_CIDOffset: flatbuffers.Offset): void;
    static addVamCid(builder: flatbuffers.Builder, VAM_CIDOffset: flatbuffers.Offset): void;
    static addPvdVehicleId(builder: flatbuffers.Builder, PVD_VEHICLE_IDOffset: flatbuffers.Offset): void;
    static addSitId(builder: flatbuffers.Builder, SIT_IDOffset: flatbuffers.Offset): void;
    static addDmgCid(builder: flatbuffers.Builder, DMG_CIDOffset: flatbuffers.Offset): void;
    static addPhysicsHostPeerId(builder: flatbuffers.Builder, PHYSICS_HOST_PEER_IDOffset: flatbuffers.Offset): void;
    static addSeatHolderPeerId(builder: flatbuffers.Builder, SEAT_HOLDER_PEER_IDOffset: flatbuffers.Offset): void;
    static addConnectedEntityIds(builder: flatbuffers.Builder, CONNECTED_ENTITY_IDSOffset: flatbuffers.Offset): void;
    static createConnectedEntityIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startConnectedEntityIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMechanisms(builder: flatbuffers.Builder, MECHANISMSOffset: flatbuffers.Offset): void;
    static createMechanismsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startMechanismsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRooms(builder: flatbuffers.Builder, ROOMSOffset: flatbuffers.Offset): void;
    static createRoomsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startRoomsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addStores(builder: flatbuffers.Builder, STORESOffset: flatbuffers.Offset): void;
    static createStoresVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startStoresVector(builder: flatbuffers.Builder, numElems: number): void;
    static addLastOrderSequence(builder: flatbuffers.Builder, LAST_ORDER_SEQUENCE: bigint): void;
    static endWLDEntity(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): WLDEntityT;
    unpackTo(_o: WLDEntityT): void;
}
export declare class WLDEntityT implements flatbuffers.IGeneratedObject {
    ENTITY_ID: string | Uint8Array | null;
    NAME: string | Uint8Array | null;
    ENTITY_KIND: string | Uint8Array | null;
    STATUS: wldEntityStatus;
    PLACE_RULE: wldPlaceRule;
    DELIVERY_MODE: wldDeliveryMode;
    BODY_NAIF_ID: number;
    FRAME_NAME: string | Uint8Array | null;
    PARENT_ENTITY_ID: string | Uint8Array | null;
    STATION_ID: string | Uint8Array | null;
    POSITION_M: WLDVector3T | null;
    VELOCITY_M_S: WLDVector3T | null;
    ORIENTATION: WLDQuaternionT | null;
    VAS_CID: string | Uint8Array | null;
    ROC_CID: string | Uint8Array | null;
    VAM_CID: string | Uint8Array | null;
    PVD_VEHICLE_ID: string | Uint8Array | null;
    SIT_ID: string | Uint8Array | null;
    DMG_CID: string | Uint8Array | null;
    PHYSICS_HOST_PEER_ID: string | Uint8Array | null;
    SEAT_HOLDER_PEER_ID: string | Uint8Array | null;
    CONNECTED_ENTITY_IDS: (string)[];
    MECHANISMS: (WLDMechanismStateT)[];
    ROOMS: (WLDRoomStateT)[];
    STORES: (WLDResourceStoreT)[];
    LAST_ORDER_SEQUENCE: bigint;
    constructor(ENTITY_ID?: string | Uint8Array | null, NAME?: string | Uint8Array | null, ENTITY_KIND?: string | Uint8Array | null, STATUS?: wldEntityStatus, PLACE_RULE?: wldPlaceRule, DELIVERY_MODE?: wldDeliveryMode, BODY_NAIF_ID?: number, FRAME_NAME?: string | Uint8Array | null, PARENT_ENTITY_ID?: string | Uint8Array | null, STATION_ID?: string | Uint8Array | null, POSITION_M?: WLDVector3T | null, VELOCITY_M_S?: WLDVector3T | null, ORIENTATION?: WLDQuaternionT | null, VAS_CID?: string | Uint8Array | null, ROC_CID?: string | Uint8Array | null, VAM_CID?: string | Uint8Array | null, PVD_VEHICLE_ID?: string | Uint8Array | null, SIT_ID?: string | Uint8Array | null, DMG_CID?: string | Uint8Array | null, PHYSICS_HOST_PEER_ID?: string | Uint8Array | null, SEAT_HOLDER_PEER_ID?: string | Uint8Array | null, CONNECTED_ENTITY_IDS?: (string)[], MECHANISMS?: (WLDMechanismStateT)[], ROOMS?: (WLDRoomStateT)[], STORES?: (WLDResourceStoreT)[], LAST_ORDER_SEQUENCE?: bigint);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=WLDEntity.d.ts.map