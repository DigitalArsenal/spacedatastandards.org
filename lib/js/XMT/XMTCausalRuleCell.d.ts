import * as flatbuffers from 'flatbuffers';
import { XMTCausalRuleLead, XMTCausalRuleLeadT } from './XMTCausalRuleLead.js';
/**
 * Frozen group choice. A source-specific cell precedes a general cell;
 * within each class an exact regime precedes "*", then vector order wins.
 * Historical measurement annotations do not validate the causal rule.
 */
export declare class XMTCausalRuleCell implements flatbuffers.IUnpackableObject<XMTCausalRuleCellT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): XMTCausalRuleCell;
    static getRootAsXMTCausalRuleCell(bb: flatbuffers.ByteBuffer, obj?: XMTCausalRuleCell): XMTCausalRuleCell;
    static getSizePrefixedRootAsXMTCausalRuleCell(bb: flatbuffers.ByteBuffer, obj?: XMTCausalRuleCell): XMTCausalRuleCell;
    SOURCE_CLASS(): string | null;
    SOURCE_CLASS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    REGIME(): string | null;
    REGIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SOURCE_IDS(index: number): string;
    SOURCE_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    sourceIdsLength(): number;
    LEADS(index: number, obj?: XMTCausalRuleLead): XMTCausalRuleLead | null;
    leadsLength(): number;
    static startXMTCausalRuleCell(builder: flatbuffers.Builder): void;
    static addSourceClass(builder: flatbuffers.Builder, SOURCE_CLASSOffset: flatbuffers.Offset): void;
    static addRegime(builder: flatbuffers.Builder, REGIMEOffset: flatbuffers.Offset): void;
    static addSourceIds(builder: flatbuffers.Builder, SOURCE_IDSOffset: flatbuffers.Offset): void;
    static createSourceIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSourceIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addLeads(builder: flatbuffers.Builder, LEADSOffset: flatbuffers.Offset): void;
    static createLeadsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startLeadsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endXMTCausalRuleCell(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createXMTCausalRuleCell(builder: flatbuffers.Builder, SOURCE_CLASSOffset: flatbuffers.Offset, REGIMEOffset: flatbuffers.Offset, SOURCE_IDSOffset: flatbuffers.Offset, LEADSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): XMTCausalRuleCellT;
    unpackTo(_o: XMTCausalRuleCellT): void;
}
export declare class XMTCausalRuleCellT implements flatbuffers.IGeneratedObject {
    SOURCE_CLASS: string | Uint8Array | null;
    REGIME: string | Uint8Array | null;
    SOURCE_IDS: (string)[];
    LEADS: (XMTCausalRuleLeadT)[];
    constructor(SOURCE_CLASS?: string | Uint8Array | null, REGIME?: string | Uint8Array | null, SOURCE_IDS?: (string)[], LEADS?: (XMTCausalRuleLeadT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=XMTCausalRuleCell.d.ts.map