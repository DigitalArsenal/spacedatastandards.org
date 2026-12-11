import * as flatbuffers from 'flatbuffers';
/**
 * Product named by the frozen rule for a nonempty, half-open lead span.
 * catalog-serve/6 covers 0..120 hours, with daily boundaries.
 */
export declare class XMTCausalRuleLead implements flatbuffers.IUnpackableObject<XMTCausalRuleLeadT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): XMTCausalRuleLead;
    static getRootAsXMTCausalRuleLead(bb: flatbuffers.ByteBuffer, obj?: XMTCausalRuleLead): XMTCausalRuleLead;
    static getSizePrefixedRootAsXMTCausalRuleLead(bb: flatbuffers.ByteBuffer, obj?: XMTCausalRuleLead): XMTCausalRuleLead;
    LEAD_START_HOURS(): number;
    LEAD_END_HOURS(): number;
    PRODUCT(): string | null;
    PRODUCT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startXMTCausalRuleLead(builder: flatbuffers.Builder): void;
    static addLeadStartHours(builder: flatbuffers.Builder, LEAD_START_HOURS: number): void;
    static addLeadEndHours(builder: flatbuffers.Builder, LEAD_END_HOURS: number): void;
    static addProduct(builder: flatbuffers.Builder, PRODUCTOffset: flatbuffers.Offset): void;
    static endXMTCausalRuleLead(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createXMTCausalRuleLead(builder: flatbuffers.Builder, LEAD_START_HOURS: number, LEAD_END_HOURS: number, PRODUCTOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): XMTCausalRuleLeadT;
    unpackTo(_o: XMTCausalRuleLeadT): void;
}
export declare class XMTCausalRuleLeadT implements flatbuffers.IGeneratedObject {
    LEAD_START_HOURS: number;
    LEAD_END_HOURS: number;
    PRODUCT: string | Uint8Array | null;
    constructor(LEAD_START_HOURS?: number, LEAD_END_HOURS?: number, PRODUCT?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=XMTCausalRuleLead.d.ts.map