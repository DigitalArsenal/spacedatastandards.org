import * as flatbuffers from 'flatbuffers';
/**
 * One bidirectional conductive link between two distinct nodes.
 */
export declare class THMConductiveLink implements flatbuffers.IUnpackableObject<THMConductiveLinkT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): THMConductiveLink;
    static getRootAsTHMConductiveLink(bb: flatbuffers.ByteBuffer, obj?: THMConductiveLink): THMConductiveLink;
    static getSizePrefixedRootAsTHMConductiveLink(bb: flatbuffers.ByteBuffer, obj?: THMConductiveLink): THMConductiveLink;
    FROM_NODE_ID(): string | null;
    FROM_NODE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    TO_NODE_ID(): string | null;
    TO_NODE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    CONDUCTANCE_W_K(): number;
    static startTHMConductiveLink(builder: flatbuffers.Builder): void;
    static addFromNodeId(builder: flatbuffers.Builder, FROM_NODE_IDOffset: flatbuffers.Offset): void;
    static addToNodeId(builder: flatbuffers.Builder, TO_NODE_IDOffset: flatbuffers.Offset): void;
    static addConductanceWK(builder: flatbuffers.Builder, CONDUCTANCE_W_K: number): void;
    static endTHMConductiveLink(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createTHMConductiveLink(builder: flatbuffers.Builder, FROM_NODE_IDOffset: flatbuffers.Offset, TO_NODE_IDOffset: flatbuffers.Offset, CONDUCTANCE_W_K: number): flatbuffers.Offset;
    unpack(): THMConductiveLinkT;
    unpackTo(_o: THMConductiveLinkT): void;
}
export declare class THMConductiveLinkT implements flatbuffers.IGeneratedObject {
    FROM_NODE_ID: string | Uint8Array | null;
    TO_NODE_ID: string | Uint8Array | null;
    CONDUCTANCE_W_K: number;
    constructor(FROM_NODE_ID?: string | Uint8Array | null, TO_NODE_ID?: string | Uint8Array | null, CONDUCTANCE_W_K?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=THMConductiveLink.d.ts.map