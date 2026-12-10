import * as flatbuffers from 'flatbuffers';
/**
 * One lumped thermal mass node in the network (1..128 nodes).
 */
export declare class THMNodeSpec implements flatbuffers.IUnpackableObject<THMNodeSpecT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): THMNodeSpec;
    static getRootAsTHMNodeSpec(bb: flatbuffers.ByteBuffer, obj?: THMNodeSpec): THMNodeSpec;
    static getSizePrefixedRootAsTHMNodeSpec(bb: flatbuffers.ByteBuffer, obj?: THMNodeSpec): THMNodeSpec;
    NODE_ID(): string | null;
    NODE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    HEAT_CAPACITY_J_K(): number;
    INITIAL_TEMPERATURE_K(): number;
    INTERNAL_HEAT_W(): number;
    LOWER_LIMIT_K(): number;
    UPPER_LIMIT_K(): number;
    static startTHMNodeSpec(builder: flatbuffers.Builder): void;
    static addNodeId(builder: flatbuffers.Builder, NODE_IDOffset: flatbuffers.Offset): void;
    static addHeatCapacityJK(builder: flatbuffers.Builder, HEAT_CAPACITY_J_K: number): void;
    static addInitialTemperatureK(builder: flatbuffers.Builder, INITIAL_TEMPERATURE_K: number): void;
    static addInternalHeatW(builder: flatbuffers.Builder, INTERNAL_HEAT_W: number): void;
    static addLowerLimitK(builder: flatbuffers.Builder, LOWER_LIMIT_K: number): void;
    static addUpperLimitK(builder: flatbuffers.Builder, UPPER_LIMIT_K: number): void;
    static endTHMNodeSpec(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createTHMNodeSpec(builder: flatbuffers.Builder, NODE_IDOffset: flatbuffers.Offset, HEAT_CAPACITY_J_K: number, INITIAL_TEMPERATURE_K: number, INTERNAL_HEAT_W: number, LOWER_LIMIT_K: number, UPPER_LIMIT_K: number): flatbuffers.Offset;
    unpack(): THMNodeSpecT;
    unpackTo(_o: THMNodeSpecT): void;
}
export declare class THMNodeSpecT implements flatbuffers.IGeneratedObject {
    NODE_ID: string | Uint8Array | null;
    HEAT_CAPACITY_J_K: number;
    INITIAL_TEMPERATURE_K: number;
    INTERNAL_HEAT_W: number;
    LOWER_LIMIT_K: number;
    UPPER_LIMIT_K: number;
    constructor(NODE_ID?: string | Uint8Array | null, HEAT_CAPACITY_J_K?: number, INITIAL_TEMPERATURE_K?: number, INTERNAL_HEAT_W?: number, LOWER_LIMIT_K?: number, UPPER_LIMIT_K?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=THMNodeSpec.d.ts.map