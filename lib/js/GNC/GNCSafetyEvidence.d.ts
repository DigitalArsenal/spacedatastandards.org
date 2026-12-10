import * as flatbuffers from 'flatbuffers';
/**
 * One safety requirement verification entry recorded at an invocation.
 */
export declare class GNCSafetyEvidence implements flatbuffers.IUnpackableObject<GNCSafetyEvidenceT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): GNCSafetyEvidence;
    static getRootAsGNCSafetyEvidence(bb: flatbuffers.ByteBuffer, obj?: GNCSafetyEvidence): GNCSafetyEvidence;
    static getSizePrefixedRootAsGNCSafetyEvidence(bb: flatbuffers.ByteBuffer, obj?: GNCSafetyEvidence): GNCSafetyEvidence;
    REQUIREMENT_ID(): string | null;
    REQUIREMENT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SATISFIED(): boolean;
    MEASURED_VALUE(): number;
    LIMIT_VALUE(): number;
    DETAIL(): string | null;
    DETAIL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startGNCSafetyEvidence(builder: flatbuffers.Builder): void;
    static addRequirementId(builder: flatbuffers.Builder, REQUIREMENT_IDOffset: flatbuffers.Offset): void;
    static addSatisfied(builder: flatbuffers.Builder, SATISFIED: boolean): void;
    static addMeasuredValue(builder: flatbuffers.Builder, MEASURED_VALUE: number): void;
    static addLimitValue(builder: flatbuffers.Builder, LIMIT_VALUE: number): void;
    static addDetail(builder: flatbuffers.Builder, DETAILOffset: flatbuffers.Offset): void;
    static endGNCSafetyEvidence(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createGNCSafetyEvidence(builder: flatbuffers.Builder, REQUIREMENT_IDOffset: flatbuffers.Offset, SATISFIED: boolean, MEASURED_VALUE: number, LIMIT_VALUE: number, DETAILOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): GNCSafetyEvidenceT;
    unpackTo(_o: GNCSafetyEvidenceT): void;
}
export declare class GNCSafetyEvidenceT implements flatbuffers.IGeneratedObject {
    REQUIREMENT_ID: string | Uint8Array | null;
    SATISFIED: boolean;
    MEASURED_VALUE: number;
    LIMIT_VALUE: number;
    DETAIL: string | Uint8Array | null;
    constructor(REQUIREMENT_ID?: string | Uint8Array | null, SATISFIED?: boolean, MEASURED_VALUE?: number, LIMIT_VALUE?: number, DETAIL?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=GNCSafetyEvidence.d.ts.map