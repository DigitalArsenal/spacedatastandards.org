import * as flatbuffers from 'flatbuffers';
/**
 * One public node / wrapped epoch key entry in a TreeKEM group key epoch.
 */
export declare class OGRTreeNode implements flatbuffers.IUnpackableObject<OGRTreeNodeT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OGRTreeNode;
    static getRootAsOGRTreeNode(bb: flatbuffers.ByteBuffer, obj?: OGRTreeNode): OGRTreeNode;
    static getSizePrefixedRootAsOGRTreeNode(bb: flatbuffers.ByteBuffer, obj?: OGRTreeNode): OGRTreeNode;
    /**
     * TreeKEM node index in the group ratchet tree.
     */
    NODE_INDEX(): number;
    /**
     * Node KEM public key bytes (e.g., X25519+ML-KEM-768).
     */
    PUBLIC_KEY(index: number): number | null;
    publicKeyLength(): number;
    publicKeyArray(): Uint8Array | null;
    /**
     * Epoch secret wrapped to this node's public key.
     */
    WRAPPED_EPOCH_KEY(index: number): number | null;
    wrappedEpochKeyLength(): number;
    wrappedEpochKeyArray(): Uint8Array | null;
    /**
     * Identifier of the recipient key or member key slot this entry targets.
     */
    RECIPIENT_KEY_ID(): string | null;
    RECIPIENT_KEY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startOGRTreeNode(builder: flatbuffers.Builder): void;
    static addNodeIndex(builder: flatbuffers.Builder, NODE_INDEX: number): void;
    static addPublicKey(builder: flatbuffers.Builder, PUBLIC_KEYOffset: flatbuffers.Offset): void;
    static createPublicKeyVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startPublicKeyVector(builder: flatbuffers.Builder, numElems: number): void;
    static addWrappedEpochKey(builder: flatbuffers.Builder, WRAPPED_EPOCH_KEYOffset: flatbuffers.Offset): void;
    static createWrappedEpochKeyVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startWrappedEpochKeyVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRecipientKeyId(builder: flatbuffers.Builder, RECIPIENT_KEY_IDOffset: flatbuffers.Offset): void;
    static endOGRTreeNode(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createOGRTreeNode(builder: flatbuffers.Builder, NODE_INDEX: number, PUBLIC_KEYOffset: flatbuffers.Offset, WRAPPED_EPOCH_KEYOffset: flatbuffers.Offset, RECIPIENT_KEY_IDOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): OGRTreeNodeT;
    unpackTo(_o: OGRTreeNodeT): void;
}
export declare class OGRTreeNodeT implements flatbuffers.IGeneratedObject {
    NODE_INDEX: number;
    PUBLIC_KEY: (number)[];
    WRAPPED_EPOCH_KEY: (number)[];
    RECIPIENT_KEY_ID: string | Uint8Array | null;
    constructor(NODE_INDEX?: number, PUBLIC_KEY?: (number)[], WRAPPED_EPOCH_KEY?: (number)[], RECIPIENT_KEY_ID?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OGRTreeNode.d.ts.map