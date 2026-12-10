import * as flatbuffers from 'flatbuffers';
import { gncCompareOp } from './gncCompareOp.js';
import { gncTriggerKind } from './gncTriggerKind.js';
/**
 * One priority transition rule in the onboard mission executive.
 */
export declare class GNCModeRule implements flatbuffers.IUnpackableObject<GNCModeRuleT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): GNCModeRule;
    static getRootAsGNCModeRule(bb: flatbuffers.ByteBuffer, obj?: GNCModeRule): GNCModeRule;
    static getSizePrefixedRootAsGNCModeRule(bb: flatbuffers.ByteBuffer, obj?: GNCModeRule): GNCModeRule;
    RULE_ID(): string | null;
    RULE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    PRIORITY(): number;
    FROM_MODE(): string | null;
    FROM_MODE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    TO_MODE(): string | null;
    TO_MODE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    TRIGGER_KIND(): gncTriggerKind;
    COMPARE_OP(): gncCompareOp;
    THRESHOLD(): number;
    static startGNCModeRule(builder: flatbuffers.Builder): void;
    static addRuleId(builder: flatbuffers.Builder, RULE_IDOffset: flatbuffers.Offset): void;
    static addPriority(builder: flatbuffers.Builder, PRIORITY: number): void;
    static addFromMode(builder: flatbuffers.Builder, FROM_MODEOffset: flatbuffers.Offset): void;
    static addToMode(builder: flatbuffers.Builder, TO_MODEOffset: flatbuffers.Offset): void;
    static addTriggerKind(builder: flatbuffers.Builder, TRIGGER_KIND: gncTriggerKind): void;
    static addCompareOp(builder: flatbuffers.Builder, COMPARE_OP: gncCompareOp): void;
    static addThreshold(builder: flatbuffers.Builder, THRESHOLD: number): void;
    static endGNCModeRule(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createGNCModeRule(builder: flatbuffers.Builder, RULE_IDOffset: flatbuffers.Offset, PRIORITY: number, FROM_MODEOffset: flatbuffers.Offset, TO_MODEOffset: flatbuffers.Offset, TRIGGER_KIND: gncTriggerKind, COMPARE_OP: gncCompareOp, THRESHOLD: number): flatbuffers.Offset;
    unpack(): GNCModeRuleT;
    unpackTo(_o: GNCModeRuleT): void;
}
export declare class GNCModeRuleT implements flatbuffers.IGeneratedObject {
    RULE_ID: string | Uint8Array | null;
    PRIORITY: number;
    FROM_MODE: string | Uint8Array | null;
    TO_MODE: string | Uint8Array | null;
    TRIGGER_KIND: gncTriggerKind;
    COMPARE_OP: gncCompareOp;
    THRESHOLD: number;
    constructor(RULE_ID?: string | Uint8Array | null, PRIORITY?: number, FROM_MODE?: string | Uint8Array | null, TO_MODE?: string | Uint8Array | null, TRIGGER_KIND?: gncTriggerKind, COMPARE_OP?: gncCompareOp, THRESHOLD?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=GNCModeRule.d.ts.map