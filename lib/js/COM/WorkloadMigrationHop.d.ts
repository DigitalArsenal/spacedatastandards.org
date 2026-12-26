import * as flatbuffers from 'flatbuffers';
/**
 * One move of a computing workload from one spacecraft to another.
 */
export declare class WorkloadMigrationHop implements flatbuffers.IUnpackableObject<WorkloadMigrationHopT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): WorkloadMigrationHop;
    static getRootAsWorkloadMigrationHop(bb: flatbuffers.ByteBuffer, obj?: WorkloadMigrationHop): WorkloadMigrationHop;
    static getSizePrefixedRootAsWorkloadMigrationHop(bb: flatbuffers.ByteBuffer, obj?: WorkloadMigrationHop): WorkloadMigrationHop;
    /**
     * Entity the workload left.
     */
    SOURCE_ENTITY_ID(): string | null;
    SOURCE_ENTITY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Entity the workload went to.
     */
    TARGET_ENTITY_ID(): string | null;
    TARGET_ENTITY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * When the move was complete, ISO 8601 UTC.
     */
    EPOCH(): string | null;
    EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Identifier of the workload; the same on every hop.
     */
    WORKLOAD_ID(): string | null;
    WORKLOAD_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Bytes moved. 0 means not stated.
     */
    BYTES_TRANSFERRED(): bigint;
    /**
     * True when the data went by inter-satellite links alone, false when it passed a
     * ground station.
     */
    GROUND_FREE_ISL(): boolean;
    static startWorkloadMigrationHop(builder: flatbuffers.Builder): void;
    static addSourceEntityId(builder: flatbuffers.Builder, SOURCE_ENTITY_IDOffset: flatbuffers.Offset): void;
    static addTargetEntityId(builder: flatbuffers.Builder, TARGET_ENTITY_IDOffset: flatbuffers.Offset): void;
    static addEpoch(builder: flatbuffers.Builder, EPOCHOffset: flatbuffers.Offset): void;
    static addWorkloadId(builder: flatbuffers.Builder, WORKLOAD_IDOffset: flatbuffers.Offset): void;
    static addBytesTransferred(builder: flatbuffers.Builder, BYTES_TRANSFERRED: bigint): void;
    static addGroundFreeIsl(builder: flatbuffers.Builder, GROUND_FREE_ISL: boolean): void;
    static endWorkloadMigrationHop(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createWorkloadMigrationHop(builder: flatbuffers.Builder, SOURCE_ENTITY_IDOffset: flatbuffers.Offset, TARGET_ENTITY_IDOffset: flatbuffers.Offset, EPOCHOffset: flatbuffers.Offset, WORKLOAD_IDOffset: flatbuffers.Offset, BYTES_TRANSFERRED: bigint, GROUND_FREE_ISL: boolean): flatbuffers.Offset;
    unpack(): WorkloadMigrationHopT;
    unpackTo(_o: WorkloadMigrationHopT): void;
}
export declare class WorkloadMigrationHopT implements flatbuffers.IGeneratedObject {
    SOURCE_ENTITY_ID: string | Uint8Array | null;
    TARGET_ENTITY_ID: string | Uint8Array | null;
    EPOCH: string | Uint8Array | null;
    WORKLOAD_ID: string | Uint8Array | null;
    BYTES_TRANSFERRED: bigint;
    GROUND_FREE_ISL: boolean;
    constructor(SOURCE_ENTITY_ID?: string | Uint8Array | null, TARGET_ENTITY_ID?: string | Uint8Array | null, EPOCH?: string | Uint8Array | null, WORKLOAD_ID?: string | Uint8Array | null, BYTES_TRANSFERRED?: bigint, GROUND_FREE_ISL?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=WorkloadMigrationHop.d.ts.map