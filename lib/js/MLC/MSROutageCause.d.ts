import * as flatbuffers from 'flatbuffers';
import { rflConstraint } from './rflConstraint.js';
/**
 * One condition that bound a link or path in the steps of the block in which the measure's
 * condition did not hold.
 */
export declare class MSROutageCause implements flatbuffers.IUnpackableObject<MSROutageCauseT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): MSROutageCause;
    static getRootAsMSROutageCause(bb: flatbuffers.ByteBuffer, obj?: MSROutageCause): MSROutageCause;
    static getSizePrefixedRootAsMSROutageCause(bb: flatbuffers.ByteBuffer, obj?: MSROutageCause): MSROutageCause;
    /**
     * The condition, in $RFL's vocabulary: at each such step, the loss term with the largest loss in
     * dB (on the hop that broke a path), or the geometric or budget condition (ELEVATION_MASK,
     * RANGE_LIMIT, RECEIVER_SENSITIVITY) when the clear-sky budget alone fails the condition. Never
     * UNSPECIFIED.
     */
    LIMITING_CONSTRAINT(): rflConstraint;
    /**
     * Verbatim description of the condition; required when LIMITING_CONSTRAINT is OTHER.
     */
    LIMITING_CONSTRAINT_NOTE(): string | null;
    LIMITING_CONSTRAINT_NOTE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Seconds of the block in which it bound. NaN: not stated, never zero.
     */
    OUTAGE_S(): number;
    /**
     * The largest loss of this term, dB, at any step it bound. NaN: not a loss term, or not stated.
     */
    MAX_LOSS_DB(): number;
    static startMSROutageCause(builder: flatbuffers.Builder): void;
    static addLimitingConstraint(builder: flatbuffers.Builder, LIMITING_CONSTRAINT: rflConstraint): void;
    static addLimitingConstraintNote(builder: flatbuffers.Builder, LIMITING_CONSTRAINT_NOTEOffset: flatbuffers.Offset): void;
    static addOutageS(builder: flatbuffers.Builder, OUTAGE_S: number): void;
    static addMaxLossDb(builder: flatbuffers.Builder, MAX_LOSS_DB: number): void;
    static endMSROutageCause(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createMSROutageCause(builder: flatbuffers.Builder, LIMITING_CONSTRAINT: rflConstraint, LIMITING_CONSTRAINT_NOTEOffset: flatbuffers.Offset, OUTAGE_S: number, MAX_LOSS_DB: number): flatbuffers.Offset;
    unpack(): MSROutageCauseT;
    unpackTo(_o: MSROutageCauseT): void;
}
export declare class MSROutageCauseT implements flatbuffers.IGeneratedObject {
    LIMITING_CONSTRAINT: rflConstraint;
    LIMITING_CONSTRAINT_NOTE: string | Uint8Array | null;
    OUTAGE_S: number;
    MAX_LOSS_DB: number;
    constructor(LIMITING_CONSTRAINT?: rflConstraint, LIMITING_CONSTRAINT_NOTE?: string | Uint8Array | null, OUTAGE_S?: number, MAX_LOSS_DB?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=MSROutageCause.d.ts.map