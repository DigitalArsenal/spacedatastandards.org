import * as flatbuffers from 'flatbuffers';
/**
 * How the unchanged orbit did over an earlier arc of the same object, under
 * the same stated errors: a test of those errors on the object itself.
 */
export declare class OXCEarlierArc implements flatbuffers.IUnpackableObject<OXCEarlierArcT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OXCEarlierArc;
    static getRootAsOXCEarlierArc(bb: flatbuffers.ByteBuffer, obj?: OXCEarlierArc): OXCEarlierArc;
    static getSizePrefixedRootAsOXCEarlierArc(bb: flatbuffers.ByteBuffer, obj?: OXCEarlierArc): OXCEarlierArc;
    /**
     * First and last observation of the earlier arc, UTC.
     */
    START(): string | null;
    START(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    STOP(): string | null;
    STOP(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Upper tails of the earlier arc: its start set's own fit (NaN when unknown),
     * and the unchanged orbit's fit and holdout.
     */
    START_FIT_TAIL(): number;
    FIT_TAIL(): number;
    HOLDOUT_TAIL(): number;
    /**
     * None of the three is below MINIMUM_FIT_TAIL.
     */
    PASSED(): boolean;
    /**
     * The finding in plain words, to show with the outcome.
     */
    STATEMENT(): string | null;
    STATEMENT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startOXCEarlierArc(builder: flatbuffers.Builder): void;
    static addStart(builder: flatbuffers.Builder, STARTOffset: flatbuffers.Offset): void;
    static addStop(builder: flatbuffers.Builder, STOPOffset: flatbuffers.Offset): void;
    static addStartFitTail(builder: flatbuffers.Builder, START_FIT_TAIL: number): void;
    static addFitTail(builder: flatbuffers.Builder, FIT_TAIL: number): void;
    static addHoldoutTail(builder: flatbuffers.Builder, HOLDOUT_TAIL: number): void;
    static addPassed(builder: flatbuffers.Builder, PASSED: boolean): void;
    static addStatement(builder: flatbuffers.Builder, STATEMENTOffset: flatbuffers.Offset): void;
    static endOXCEarlierArc(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createOXCEarlierArc(builder: flatbuffers.Builder, STARTOffset: flatbuffers.Offset, STOPOffset: flatbuffers.Offset, START_FIT_TAIL: number, FIT_TAIL: number, HOLDOUT_TAIL: number, PASSED: boolean, STATEMENTOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): OXCEarlierArcT;
    unpackTo(_o: OXCEarlierArcT): void;
}
export declare class OXCEarlierArcT implements flatbuffers.IGeneratedObject {
    START: string | Uint8Array | null;
    STOP: string | Uint8Array | null;
    START_FIT_TAIL: number;
    FIT_TAIL: number;
    HOLDOUT_TAIL: number;
    PASSED: boolean;
    STATEMENT: string | Uint8Array | null;
    constructor(START?: string | Uint8Array | null, STOP?: string | Uint8Array | null, START_FIT_TAIL?: number, FIT_TAIL?: number, HOLDOUT_TAIL?: number, PASSED?: boolean, STATEMENT?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OXCEarlierArc.d.ts.map