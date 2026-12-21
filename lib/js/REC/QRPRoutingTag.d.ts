import * as flatbuffers from 'flatbuffers';
/**
 * Authenticated binary routing entry for account/home-node discovery.
 * Binds a binary lookup tag to a user-signed routing lease and home-node hints
 * so backbone routers reject unauthenticated or hijacked shards and clients
 * verify routing replies cryptographically.
 */
export declare class QRPRoutingTag implements flatbuffers.IUnpackableObject<QRPRoutingTagT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): QRPRoutingTag;
    static getRootAsQRPRoutingTag(bb: flatbuffers.ByteBuffer, obj?: QRPRoutingTag): QRPRoutingTag;
    static getSizePrefixedRootAsQRPRoutingTag(bb: flatbuffers.ByteBuffer, obj?: QRPRoutingTag): QRPRoutingTag;
    /**
     * Binary routing tag or prefix (e.g., keyed/salted lookup tag bytes).
     */
    TAG(index: number): number | null;
    tagLength(): number;
    tagArray(): Uint8Array | null;
    /**
     * User-signed routing lease bytes (`UserSignedRoutingLease`), verifiable
     * against the account's root `$EPM`.
     */
    LEASE_BYTES(index: number): number | null;
    leaseBytesLength(): number;
    leaseBytesArray(): Uint8Array | null;
    /**
     * IPFS CID of the home node's signed `$EPM`.
     */
    HOME_NODE_EPM_CID(): string | null;
    HOME_NODE_EPM_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Known libp2p multiaddresses for reaching the home node.
     */
    MULTIADDRS(index: number): string;
    MULTIADDRS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    multiaddrsLength(): number;
    static startQRPRoutingTag(builder: flatbuffers.Builder): void;
    static addTag(builder: flatbuffers.Builder, TAGOffset: flatbuffers.Offset): void;
    static createTagVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startTagVector(builder: flatbuffers.Builder, numElems: number): void;
    static addLeaseBytes(builder: flatbuffers.Builder, LEASE_BYTESOffset: flatbuffers.Offset): void;
    static createLeaseBytesVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startLeaseBytesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addHomeNodeEpmCid(builder: flatbuffers.Builder, HOME_NODE_EPM_CIDOffset: flatbuffers.Offset): void;
    static addMultiaddrs(builder: flatbuffers.Builder, MULTIADDRSOffset: flatbuffers.Offset): void;
    static createMultiaddrsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startMultiaddrsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endQRPRoutingTag(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createQRPRoutingTag(builder: flatbuffers.Builder, TAGOffset: flatbuffers.Offset, LEASE_BYTESOffset: flatbuffers.Offset, HOME_NODE_EPM_CIDOffset: flatbuffers.Offset, MULTIADDRSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): QRPRoutingTagT;
    unpackTo(_o: QRPRoutingTagT): void;
}
export declare class QRPRoutingTagT implements flatbuffers.IGeneratedObject {
    TAG: (number)[];
    LEASE_BYTES: (number)[];
    HOME_NODE_EPM_CID: string | Uint8Array | null;
    MULTIADDRS: (string)[];
    constructor(TAG?: (number)[], LEASE_BYTES?: (number)[], HOME_NODE_EPM_CID?: string | Uint8Array | null, MULTIADDRS?: (string)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=QRPRoutingTag.d.ts.map