import * as flatbuffers from 'flatbuffers';
/**
 * One observation or action that a spacecraft ordered without the ground.
 */
export declare class AutonomousTaskingProvenance implements flatbuffers.IUnpackableObject<AutonomousTaskingProvenanceT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): AutonomousTaskingProvenance;
    static getRootAsAutonomousTaskingProvenance(bb: flatbuffers.ByteBuffer, obj?: AutonomousTaskingProvenance): AutonomousTaskingProvenance;
    static getSizePrefixedRootAsAutonomousTaskingProvenance(bb: flatbuffers.ByteBuffer, obj?: AutonomousTaskingProvenance): AutonomousTaskingProvenance;
    /**
     * Identifier of the detection that caused the order.
     */
    TRIGGER_EVENT_ID(): string | null;
    TRIGGER_EVENT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Entity that detected and ordered.
     */
    ORIGIN_ENTITY_ID(): string | null;
    ORIGIN_ENTITY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Entity that carries the order out; the same as ORIGIN_ENTITY_ID when it tasks itself.
     */
    TASKED_ENTITY_ID(): string | null;
    TASKED_ENTITY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Name and version of the algorithm that decided.
     */
    ALGORITHM_ID(): string | null;
    ALGORITHM_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * When it decided, ISO 8601 UTC.
     */
    EPOCH(): string | null;
    EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Confidence of the detection, from 0 to 1. NaN means not stated.
     */
    CONFIDENCE(): number;
    static startAutonomousTaskingProvenance(builder: flatbuffers.Builder): void;
    static addTriggerEventId(builder: flatbuffers.Builder, TRIGGER_EVENT_IDOffset: flatbuffers.Offset): void;
    static addOriginEntityId(builder: flatbuffers.Builder, ORIGIN_ENTITY_IDOffset: flatbuffers.Offset): void;
    static addTaskedEntityId(builder: flatbuffers.Builder, TASKED_ENTITY_IDOffset: flatbuffers.Offset): void;
    static addAlgorithmId(builder: flatbuffers.Builder, ALGORITHM_IDOffset: flatbuffers.Offset): void;
    static addEpoch(builder: flatbuffers.Builder, EPOCHOffset: flatbuffers.Offset): void;
    static addConfidence(builder: flatbuffers.Builder, CONFIDENCE: number): void;
    static endAutonomousTaskingProvenance(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createAutonomousTaskingProvenance(builder: flatbuffers.Builder, TRIGGER_EVENT_IDOffset: flatbuffers.Offset, ORIGIN_ENTITY_IDOffset: flatbuffers.Offset, TASKED_ENTITY_IDOffset: flatbuffers.Offset, ALGORITHM_IDOffset: flatbuffers.Offset, EPOCHOffset: flatbuffers.Offset, CONFIDENCE: number): flatbuffers.Offset;
    unpack(): AutonomousTaskingProvenanceT;
    unpackTo(_o: AutonomousTaskingProvenanceT): void;
}
export declare class AutonomousTaskingProvenanceT implements flatbuffers.IGeneratedObject {
    TRIGGER_EVENT_ID: string | Uint8Array | null;
    ORIGIN_ENTITY_ID: string | Uint8Array | null;
    TASKED_ENTITY_ID: string | Uint8Array | null;
    ALGORITHM_ID: string | Uint8Array | null;
    EPOCH: string | Uint8Array | null;
    CONFIDENCE: number;
    constructor(TRIGGER_EVENT_ID?: string | Uint8Array | null, ORIGIN_ENTITY_ID?: string | Uint8Array | null, TASKED_ENTITY_ID?: string | Uint8Array | null, ALGORITHM_ID?: string | Uint8Array | null, EPOCH?: string | Uint8Array | null, CONFIDENCE?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=AutonomousTaskingProvenance.d.ts.map