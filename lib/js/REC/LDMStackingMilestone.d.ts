import * as flatbuffers from 'flatbuffers';
/**
 * One step in stacking the launch vehicle.
 */
export declare class LDMStackingMilestone implements flatbuffers.IUnpackableObject<LDMStackingMilestoneT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): LDMStackingMilestone;
    static getRootAsLDMStackingMilestone(bb: flatbuffers.ByteBuffer, obj?: LDMStackingMilestone): LDMStackingMilestone;
    static getSizePrefixedRootAsLDMStackingMilestone(bb: flatbuffers.ByteBuffer, obj?: LDMStackingMilestone): LDMStackingMilestone;
    /**
     * What is stacked or done, as the source names it.
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * When it was done or, while COMPLETED is false, when it is planned, RFC
     * 3339 UTC. Empty when the source states no time.
     */
    EPOCH_UTC(): string | null;
    EPOCH_UTC(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * True once it is done.
     */
    COMPLETED(): boolean;
    static startLDMStackingMilestone(builder: flatbuffers.Builder): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addEpochUtc(builder: flatbuffers.Builder, EPOCH_UTCOffset: flatbuffers.Offset): void;
    static addCompleted(builder: flatbuffers.Builder, COMPLETED: boolean): void;
    static endLDMStackingMilestone(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createLDMStackingMilestone(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset, EPOCH_UTCOffset: flatbuffers.Offset, COMPLETED: boolean): flatbuffers.Offset;
    unpack(): LDMStackingMilestoneT;
    unpackTo(_o: LDMStackingMilestoneT): void;
}
export declare class LDMStackingMilestoneT implements flatbuffers.IGeneratedObject {
    NAME: string | Uint8Array | null;
    EPOCH_UTC: string | Uint8Array | null;
    COMPLETED: boolean;
    constructor(NAME?: string | Uint8Array | null, EPOCH_UTC?: string | Uint8Array | null, COMPLETED?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=LDMStackingMilestone.d.ts.map