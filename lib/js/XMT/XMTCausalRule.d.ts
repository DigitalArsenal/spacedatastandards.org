import * as flatbuffers from 'flatbuffers';
import { XMTCausalRegime, XMTCausalRegimeT } from './XMTCausalRegime.js';
import { XMTCausalRuleCell, XMTCausalRuleCellT } from './XMTCausalRuleCell.js';
import { XMTCausalRuleLead, XMTCausalRuleLeadT } from './XMTCausalRuleLead.js';
import { XMTCausalSourceClass, XMTCausalSourceClassT } from './XMTCausalSourceClass.js';
/**
 * Typed serving rule supplied as a separate $XMT CAUSAL_RULE record.
 * This carries the registered catalog-serve/6 data, not executable host
 * JSON. Object-score/reference-tier/tie/default/step-down semantics are
 * implemented by the module named in the tuning freeze. No earlier
 * selector or aggregate execution path is selected by VERSION.
 */
export declare class XMTCausalRule implements flatbuffers.IUnpackableObject<XMTCausalRuleT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): XMTCausalRule;
    static getRootAsXMTCausalRule(bb: flatbuffers.ByteBuffer, obj?: XMTCausalRule): XMTCausalRule;
    static getSizePrefixedRootAsXMTCausalRule(bb: flatbuffers.ByteBuffer, obj?: XMTCausalRule): XMTCausalRule;
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    VERSION(): number;
    SOURCE_CLASSES(index: number, obj?: XMTCausalSourceClass): XMTCausalSourceClass | null;
    sourceClassesLength(): number;
    REGIMES(index: number, obj?: XMTCausalRegime): XMTCausalRegime | null;
    regimesLength(): number;
    CELLS(index: number, obj?: XMTCausalRuleCell): XMTCausalRuleCell | null;
    cellsLength(): number;
    DEFAULT_LEADS(index: number, obj?: XMTCausalRuleLead): XMTCausalRuleLead | null;
    defaultLeadsLength(): number;
    static startXMTCausalRule(builder: flatbuffers.Builder): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addVersion(builder: flatbuffers.Builder, VERSION: number): void;
    static addSourceClasses(builder: flatbuffers.Builder, SOURCE_CLASSESOffset: flatbuffers.Offset): void;
    static createSourceClassesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSourceClassesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRegimes(builder: flatbuffers.Builder, REGIMESOffset: flatbuffers.Offset): void;
    static createRegimesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startRegimesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addCells(builder: flatbuffers.Builder, CELLSOffset: flatbuffers.Offset): void;
    static createCellsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startCellsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addDefaultLeads(builder: flatbuffers.Builder, DEFAULT_LEADSOffset: flatbuffers.Offset): void;
    static createDefaultLeadsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startDefaultLeadsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endXMTCausalRule(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createXMTCausalRule(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset, VERSION: number, SOURCE_CLASSESOffset: flatbuffers.Offset, REGIMESOffset: flatbuffers.Offset, CELLSOffset: flatbuffers.Offset, DEFAULT_LEADSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): XMTCausalRuleT;
    unpackTo(_o: XMTCausalRuleT): void;
}
export declare class XMTCausalRuleT implements flatbuffers.IGeneratedObject {
    NAME: string | Uint8Array | null;
    VERSION: number;
    SOURCE_CLASSES: (XMTCausalSourceClassT)[];
    REGIMES: (XMTCausalRegimeT)[];
    CELLS: (XMTCausalRuleCellT)[];
    DEFAULT_LEADS: (XMTCausalRuleLeadT)[];
    constructor(NAME?: string | Uint8Array | null, VERSION?: number, SOURCE_CLASSES?: (XMTCausalSourceClassT)[], REGIMES?: (XMTCausalRegimeT)[], CELLS?: (XMTCausalRuleCellT)[], DEFAULT_LEADS?: (XMTCausalRuleLeadT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=XMTCausalRule.d.ts.map