import * as flatbuffers from 'flatbuffers';
/**
 * A decision the commander expects to make on this course of action.
 */
export declare class PLNDecisionPoint implements flatbuffers.IUnpackableObject<PLNDecisionPointT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PLNDecisionPoint;
    static getRootAsPLNDecisionPoint(bb: flatbuffers.ByteBuffer, obj?: PLNDecisionPoint): PLNDecisionPoint;
    static getSizePrefixedRootAsPLNDecisionPoint(bb: flatbuffers.ByteBuffer, obj?: PLNDecisionPoint): PLNDecisionPoint;
    /**
     * When the decision is expected.
     */
    EPOCH(): string | null;
    EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The decision to be made.
     */
    DECISION(): string | null;
    DECISION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The condition that calls for it.
     */
    TRIGGER(): string | null;
    TRIGGER(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startPLNDecisionPoint(builder: flatbuffers.Builder): void;
    static addEpoch(builder: flatbuffers.Builder, EPOCHOffset: flatbuffers.Offset): void;
    static addDecision(builder: flatbuffers.Builder, DECISIONOffset: flatbuffers.Offset): void;
    static addTrigger(builder: flatbuffers.Builder, TRIGGEROffset: flatbuffers.Offset): void;
    static endPLNDecisionPoint(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPLNDecisionPoint(builder: flatbuffers.Builder, EPOCHOffset: flatbuffers.Offset, DECISIONOffset: flatbuffers.Offset, TRIGGEROffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): PLNDecisionPointT;
    unpackTo(_o: PLNDecisionPointT): void;
}
export declare class PLNDecisionPointT implements flatbuffers.IGeneratedObject {
    EPOCH: string | Uint8Array | null;
    DECISION: string | Uint8Array | null;
    TRIGGER: string | Uint8Array | null;
    constructor(EPOCH?: string | Uint8Array | null, DECISION?: string | Uint8Array | null, TRIGGER?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PLNDecisionPoint.d.ts.map