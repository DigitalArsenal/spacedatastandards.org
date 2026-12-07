import * as flatbuffers from 'flatbuffers';
/**
 * Compact change summary attached to a SCENARIO_REVISION message.
 */
export declare class CHTRevisionSummary implements flatbuffers.IUnpackableObject<CHTRevisionSummaryT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CHTRevisionSummary;
    static getRootAsCHTRevisionSummary(bb: flatbuffers.ByteBuffer, obj?: CHTRevisionSummary): CHTRevisionSummary;
    static getSizePrefixedRootAsCHTRevisionSummary(bb: flatbuffers.ByteBuffer, obj?: CHTRevisionSummary): CHTRevisionSummary;
    /**
     * IPFS CID of the new signed $REC scenario bundle.
     */
    SCENARIO_CID(): string;
    SCENARIO_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * IPFS CID of the parent scenario revision (empty for initial revision).
     */
    PARENT_CID(): string | null;
    PARENT_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Canonical scenario identifier ($SCN.SCENARIO_ID).
     */
    SCENARIO_ID(): string | null;
    SCENARIO_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Monotonic revision sequence number within the scenario lineage.
     */
    REVISION_SEQ(): number;
    /**
     * True when the scenario $REC payload is encrypted under the room content key.
     */
    ENCRYPTED_WITH_ROOM_KEY(): boolean;
    /**
     * Count of catalog objects added compared to PARENT_CID.
     */
    OBJECTS_ADDED(): number;
    /**
     * Count of catalog objects removed compared to PARENT_CID.
     */
    OBJECTS_REMOVED(): number;
    /**
     * Count of entity groups added, removed, or modified.
     */
    GROUPS_CHANGED(): number;
    /**
     * Count of maneuver plans added, removed, or modified.
     */
    MANEUVERS_CHANGED(): number;
    /**
     * Count of sensors or ground sites added, removed, or modified.
     */
    SENSORS_CHANGED(): number;
    /**
     * True when camera view, central body, or simulation clock settings changed.
     */
    VIEW_OR_CLOCK_CHANGED(): boolean;
    static startCHTRevisionSummary(builder: flatbuffers.Builder): void;
    static addScenarioCid(builder: flatbuffers.Builder, SCENARIO_CIDOffset: flatbuffers.Offset): void;
    static addParentCid(builder: flatbuffers.Builder, PARENT_CIDOffset: flatbuffers.Offset): void;
    static addScenarioId(builder: flatbuffers.Builder, SCENARIO_IDOffset: flatbuffers.Offset): void;
    static addRevisionSeq(builder: flatbuffers.Builder, REVISION_SEQ: number): void;
    static addEncryptedWithRoomKey(builder: flatbuffers.Builder, ENCRYPTED_WITH_ROOM_KEY: boolean): void;
    static addObjectsAdded(builder: flatbuffers.Builder, OBJECTS_ADDED: number): void;
    static addObjectsRemoved(builder: flatbuffers.Builder, OBJECTS_REMOVED: number): void;
    static addGroupsChanged(builder: flatbuffers.Builder, GROUPS_CHANGED: number): void;
    static addManeuversChanged(builder: flatbuffers.Builder, MANEUVERS_CHANGED: number): void;
    static addSensorsChanged(builder: flatbuffers.Builder, SENSORS_CHANGED: number): void;
    static addViewOrClockChanged(builder: flatbuffers.Builder, VIEW_OR_CLOCK_CHANGED: boolean): void;
    static endCHTRevisionSummary(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createCHTRevisionSummary(builder: flatbuffers.Builder, SCENARIO_CIDOffset: flatbuffers.Offset, PARENT_CIDOffset: flatbuffers.Offset, SCENARIO_IDOffset: flatbuffers.Offset, REVISION_SEQ: number, ENCRYPTED_WITH_ROOM_KEY: boolean, OBJECTS_ADDED: number, OBJECTS_REMOVED: number, GROUPS_CHANGED: number, MANEUVERS_CHANGED: number, SENSORS_CHANGED: number, VIEW_OR_CLOCK_CHANGED: boolean): flatbuffers.Offset;
    unpack(): CHTRevisionSummaryT;
    unpackTo(_o: CHTRevisionSummaryT): void;
}
export declare class CHTRevisionSummaryT implements flatbuffers.IGeneratedObject {
    SCENARIO_CID: string | Uint8Array | null;
    PARENT_CID: string | Uint8Array | null;
    SCENARIO_ID: string | Uint8Array | null;
    REVISION_SEQ: number;
    ENCRYPTED_WITH_ROOM_KEY: boolean;
    OBJECTS_ADDED: number;
    OBJECTS_REMOVED: number;
    GROUPS_CHANGED: number;
    MANEUVERS_CHANGED: number;
    SENSORS_CHANGED: number;
    VIEW_OR_CLOCK_CHANGED: boolean;
    constructor(SCENARIO_CID?: string | Uint8Array | null, PARENT_CID?: string | Uint8Array | null, SCENARIO_ID?: string | Uint8Array | null, REVISION_SEQ?: number, ENCRYPTED_WITH_ROOM_KEY?: boolean, OBJECTS_ADDED?: number, OBJECTS_REMOVED?: number, GROUPS_CHANGED?: number, MANEUVERS_CHANGED?: number, SENSORS_CHANGED?: number, VIEW_OR_CLOCK_CHANGED?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CHTRevisionSummary.d.ts.map