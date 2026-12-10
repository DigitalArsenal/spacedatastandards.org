import * as flatbuffers from 'flatbuffers';
/**
 * One recorded mode transition.
 */
export declare class GNCModeTransition implements flatbuffers.IUnpackableObject<GNCModeTransitionT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): GNCModeTransition;
    static getRootAsGNCModeTransition(bb: flatbuffers.ByteBuffer, obj?: GNCModeTransition): GNCModeTransition;
    static getSizePrefixedRootAsGNCModeTransition(bb: flatbuffers.ByteBuffer, obj?: GNCModeTransition): GNCModeTransition;
    TIME_S(): number;
    FROM_MODE(): string | null;
    FROM_MODE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    TO_MODE(): string | null;
    TO_MODE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    RULE_ID(): string | null;
    RULE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    REASON(): string | null;
    REASON(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startGNCModeTransition(builder: flatbuffers.Builder): void;
    static addTimeS(builder: flatbuffers.Builder, TIME_S: number): void;
    static addFromMode(builder: flatbuffers.Builder, FROM_MODEOffset: flatbuffers.Offset): void;
    static addToMode(builder: flatbuffers.Builder, TO_MODEOffset: flatbuffers.Offset): void;
    static addRuleId(builder: flatbuffers.Builder, RULE_IDOffset: flatbuffers.Offset): void;
    static addReason(builder: flatbuffers.Builder, REASONOffset: flatbuffers.Offset): void;
    static endGNCModeTransition(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createGNCModeTransition(builder: flatbuffers.Builder, TIME_S: number, FROM_MODEOffset: flatbuffers.Offset, TO_MODEOffset: flatbuffers.Offset, RULE_IDOffset: flatbuffers.Offset, REASONOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): GNCModeTransitionT;
    unpackTo(_o: GNCModeTransitionT): void;
}
export declare class GNCModeTransitionT implements flatbuffers.IGeneratedObject {
    TIME_S: number;
    FROM_MODE: string | Uint8Array | null;
    TO_MODE: string | Uint8Array | null;
    RULE_ID: string | Uint8Array | null;
    REASON: string | Uint8Array | null;
    constructor(TIME_S?: number, FROM_MODE?: string | Uint8Array | null, TO_MODE?: string | Uint8Array | null, RULE_ID?: string | Uint8Array | null, REASON?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=GNCModeTransition.d.ts.map