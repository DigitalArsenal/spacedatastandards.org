import * as flatbuffers from 'flatbuffers';
import { PLNDecisionPoint, PLNDecisionPointT } from './PLNDecisionPoint.js';
/**
 * A course of action: a branch of the plan's scenario.
 */
export declare class PLNVariant implements flatbuffers.IUnpackableObject<PLNVariantT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PLNVariant;
    static getRootAsPLNVariant(bb: flatbuffers.ByteBuffer, obj?: PLNVariant): PLNVariant;
    static getSizePrefixedRootAsPLNVariant(bb: flatbuffers.ByteBuffer, obj?: PLNVariant): PLNVariant;
    /**
     * Unique within the plan; $MSR.VARIANT_ID refers to it.
     */
    ID(): string;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Name as the plan gives it, such as "COA A".
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The branch $SCN (its PARENT_CID leads back to the plan's scenario): ID and exact revision.
     */
    SCENARIO_ID(): string | null;
    SCENARIO_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SCENARIO_CID(): string | null;
    SCENARIO_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    DECISION_POINTS(index: number, obj?: PLNDecisionPoint): PLNDecisionPoint | null;
    decisionPointsLength(): number;
    static startPLNVariant(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addScenarioId(builder: flatbuffers.Builder, SCENARIO_IDOffset: flatbuffers.Offset): void;
    static addScenarioCid(builder: flatbuffers.Builder, SCENARIO_CIDOffset: flatbuffers.Offset): void;
    static addDecisionPoints(builder: flatbuffers.Builder, DECISION_POINTSOffset: flatbuffers.Offset): void;
    static createDecisionPointsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startDecisionPointsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endPLNVariant(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPLNVariant(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset, NAMEOffset: flatbuffers.Offset, SCENARIO_IDOffset: flatbuffers.Offset, SCENARIO_CIDOffset: flatbuffers.Offset, DECISION_POINTSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): PLNVariantT;
    unpackTo(_o: PLNVariantT): void;
}
export declare class PLNVariantT implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    NAME: string | Uint8Array | null;
    SCENARIO_ID: string | Uint8Array | null;
    SCENARIO_CID: string | Uint8Array | null;
    DECISION_POINTS: (PLNDecisionPointT)[];
    constructor(ID?: string | Uint8Array | null, NAME?: string | Uint8Array | null, SCENARIO_ID?: string | Uint8Array | null, SCENARIO_CID?: string | Uint8Array | null, DECISION_POINTS?: (PLNDecisionPointT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PLNVariant.d.ts.map