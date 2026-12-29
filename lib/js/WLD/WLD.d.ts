import * as flatbuffers from 'flatbuffers';
import { PVN, PVNT } from './PVN.js';
import { WLDEntity, WLDEntityT } from './WLDEntity.js';
/**
 * Persistent World State ($WLD)
 */
export declare class WLD implements flatbuffers.IUnpackableObject<WLDT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): WLD;
    static getRootAsWLD(bb: flatbuffers.ByteBuffer, obj?: WLD): WLD;
    static getSizePrefixedRootAsWLD(bb: flatbuffers.ByteBuffer, obj?: WLD): WLD;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Unique world identifier.
     */
    ID(): string;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Linked scenario identifier ($SCN.ID).
     */
    SCENARIO_ID(): string | null;
    SCENARIO_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * World epoch in TAI seconds after J2000 (JD 2451545.0 TAI).
     */
    EPOCH_TAI_S(): number;
    /**
     * ISO 8601 UTC timestamp matching EPOCH_TAI_S.
     */
    EPOCH_UTC(): string | null;
    EPOCH_UTC(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * True for a complete world checkpoint; false for a delta containing only mutated entities.
     */
    IS_CHECKPOINT(): boolean;
    /**
     * CIDv1 of the prior $WLD checkpoint this record builds on.
     */
    PARENT_WLD_CID(): string | null;
    PARENT_WLD_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Highest $ORD sequence number folded into this state.
     */
    LAST_ORDER_SEQUENCE(): bigint;
    /**
     * CIDv1 of the last folded $ORD record.
     */
    LAST_ORDER_CID(): string | null;
    LAST_ORDER_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Deterministic SHA-256 hex digest of canonical folded state.
     */
    STATE_HASH_SHA256(): string | null;
    STATE_HASH_SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * World entities (complete list for checkpoints, changed entities for deltas).
     */
    ENTITIES(index: number, obj?: WLDEntity): WLDEntity | null;
    entitiesLength(): number;
    /**
     * Entity IDs removed in a delta record.
     */
    REMOVED_ENTITY_IDS(index: number): string;
    REMOVED_ENTITY_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    removedEntityIdsLength(): number;
    PROVENANCE(obj?: PVN): PVN | null;
    NOTES(): string | null;
    NOTES(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startWLD(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addScenarioId(builder: flatbuffers.Builder, SCENARIO_IDOffset: flatbuffers.Offset): void;
    static addEpochTaiS(builder: flatbuffers.Builder, EPOCH_TAI_S: number): void;
    static addEpochUtc(builder: flatbuffers.Builder, EPOCH_UTCOffset: flatbuffers.Offset): void;
    static addIsCheckpoint(builder: flatbuffers.Builder, IS_CHECKPOINT: boolean): void;
    static addParentWldCid(builder: flatbuffers.Builder, PARENT_WLD_CIDOffset: flatbuffers.Offset): void;
    static addLastOrderSequence(builder: flatbuffers.Builder, LAST_ORDER_SEQUENCE: bigint): void;
    static addLastOrderCid(builder: flatbuffers.Builder, LAST_ORDER_CIDOffset: flatbuffers.Offset): void;
    static addStateHashSha256(builder: flatbuffers.Builder, STATE_HASH_SHA256Offset: flatbuffers.Offset): void;
    static addEntities(builder: flatbuffers.Builder, ENTITIESOffset: flatbuffers.Offset): void;
    static createEntitiesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startEntitiesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRemovedEntityIds(builder: flatbuffers.Builder, REMOVED_ENTITY_IDSOffset: flatbuffers.Offset): void;
    static createRemovedEntityIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startRemovedEntityIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addProvenance(builder: flatbuffers.Builder, PROVENANCEOffset: flatbuffers.Offset): void;
    static addNotes(builder: flatbuffers.Builder, NOTESOffset: flatbuffers.Offset): void;
    static endWLD(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishWLDBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedWLDBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): WLDT;
    unpackTo(_o: WLDT): void;
}
export declare class WLDT implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    SCENARIO_ID: string | Uint8Array | null;
    EPOCH_TAI_S: number;
    EPOCH_UTC: string | Uint8Array | null;
    IS_CHECKPOINT: boolean;
    PARENT_WLD_CID: string | Uint8Array | null;
    LAST_ORDER_SEQUENCE: bigint;
    LAST_ORDER_CID: string | Uint8Array | null;
    STATE_HASH_SHA256: string | Uint8Array | null;
    ENTITIES: (WLDEntityT)[];
    REMOVED_ENTITY_IDS: (string)[];
    PROVENANCE: PVNT | null;
    NOTES: string | Uint8Array | null;
    constructor(ID?: string | Uint8Array | null, SCENARIO_ID?: string | Uint8Array | null, EPOCH_TAI_S?: number, EPOCH_UTC?: string | Uint8Array | null, IS_CHECKPOINT?: boolean, PARENT_WLD_CID?: string | Uint8Array | null, LAST_ORDER_SEQUENCE?: bigint, LAST_ORDER_CID?: string | Uint8Array | null, STATE_HASH_SHA256?: string | Uint8Array | null, ENTITIES?: (WLDEntityT)[], REMOVED_ENTITY_IDS?: (string)[], PROVENANCE?: PVNT | null, NOTES?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=WLD.d.ts.map