import * as flatbuffers from 'flatbuffers';
import { XMTAvailableContent, XMTAvailableContentT } from './XMTAvailableContent.js';
import { XMTCausalProduct, XMTCausalProductT } from './XMTCausalProduct.js';
import { XMTCausalScore, XMTCausalScoreT } from './XMTCausalScore.js';
/**
 * Inputs to the registered per-object causal selector. RULE and FREEZE
 * reference exact size-prefixed $XMT CAUSAL_RULE/CAUSAL_FREEZE records
 * supplied beside the request; a CID alone does not supply their content.
 * The module verifies the referenced bytes, never host-translated JSON.
 * catalog-serve-causal/1 retains all five lead days, reference precedence,
 * paired support, median/p95/tie ordering and explicit group/defaults.
 */
export declare class XMTCausalPolicy implements flatbuffers.IUnpackableObject<XMTCausalPolicyT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): XMTCausalPolicy;
    static getRootAsXMTCausalPolicy(bb: flatbuffers.ByteBuffer, obj?: XMTCausalPolicy): XMTCausalPolicy;
    static getSizePrefixedRootAsXMTCausalPolicy(bb: flatbuffers.ByteBuffer, obj?: XMTCausalPolicy): XMTCausalPolicy;
    RULE(obj?: XMTAvailableContent): XMTAvailableContent | null;
    /**
     * Absent means object scoring disabled, as v6's unfrozen min_count:null.
     * Group/default choices still execute in the same canonical selector.
     */
    FREEZE(obj?: XMTAvailableContent): XMTAvailableContent | null;
    CURRENT_PRODUCTS(index: number, obj?: XMTCausalProduct): XMTCausalProduct | null;
    currentProductsLength(): number;
    SCORES(index: number, obj?: XMTCausalScore): XMTCausalScore | null;
    scoresLength(): number;
    /**
     * Total raw score rows when a report omits SCORES; inputs carry all rows.
     */
    SCORE_ROWS(): number;
    /**
     * All additional selection inputs, including membership/group records,
     * policy registration/freeze and selector artifact receipts.
     */
    INPUTS(index: number, obj?: XMTAvailableContent): XMTAvailableContent | null;
    inputsLength(): number;
    static startXMTCausalPolicy(builder: flatbuffers.Builder): void;
    static addRule(builder: flatbuffers.Builder, RULEOffset: flatbuffers.Offset): void;
    static addFreeze(builder: flatbuffers.Builder, FREEZEOffset: flatbuffers.Offset): void;
    static addCurrentProducts(builder: flatbuffers.Builder, CURRENT_PRODUCTSOffset: flatbuffers.Offset): void;
    static createCurrentProductsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startCurrentProductsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addScores(builder: flatbuffers.Builder, SCORESOffset: flatbuffers.Offset): void;
    static createScoresVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startScoresVector(builder: flatbuffers.Builder, numElems: number): void;
    static addScoreRows(builder: flatbuffers.Builder, SCORE_ROWS: number): void;
    static addInputs(builder: flatbuffers.Builder, INPUTSOffset: flatbuffers.Offset): void;
    static createInputsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startInputsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endXMTCausalPolicy(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): XMTCausalPolicyT;
    unpackTo(_o: XMTCausalPolicyT): void;
}
export declare class XMTCausalPolicyT implements flatbuffers.IGeneratedObject {
    RULE: XMTAvailableContentT | null;
    FREEZE: XMTAvailableContentT | null;
    CURRENT_PRODUCTS: (XMTCausalProductT)[];
    SCORES: (XMTCausalScoreT)[];
    SCORE_ROWS: number;
    INPUTS: (XMTAvailableContentT)[];
    constructor(RULE?: XMTAvailableContentT | null, FREEZE?: XMTAvailableContentT | null, CURRENT_PRODUCTS?: (XMTCausalProductT)[], SCORES?: (XMTCausalScoreT)[], SCORE_ROWS?: number, INPUTS?: (XMTAvailableContentT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=XMTCausalPolicy.d.ts.map