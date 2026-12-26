import * as flatbuffers from 'flatbuffers';
/**
 * One link of a mesh network, as the node that reports it sees it.
 */
export declare class MeshPeerLink implements flatbuffers.IUnpackableObject<MeshPeerLinkT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): MeshPeerLink;
    static getRootAsMeshPeerLink(bb: flatbuffers.ByteBuffer, obj?: MeshPeerLink): MeshPeerLink;
    static getSizePrefixedRootAsMeshPeerLink(bb: flatbuffers.ByteBuffer, obj?: MeshPeerLink): MeshPeerLink;
    /**
     * Entity at the other end.
     */
    PEER_ENTITY_ID(): string | null;
    PEER_ENTITY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Radio hops to the peer: 1 is a direct link. 0 means not stated.
     */
    HOP_COUNT(): number;
    /**
     * Signal-to-noise ratio of the link, dB. NaN means not stated.
     */
    LINK_QUALITY_DB(): number;
    /**
     * Data rate of the link, bits per second. NaN means not stated.
     */
    DATA_RATE_BPS(): number;
    /**
     * Cost of the route in the protocol's own units; the lower one is taken. NaN means
     * not stated.
     */
    ROUTE_METRIC(): number;
    /**
     * Frequency of the link, Hz. NaN means not stated.
     */
    FREQUENCY_HZ(): number;
    /**
     * True while the link stands in for one that failed.
     */
    FAILOVER_ACTIVE(): boolean;
    /**
     * Name of the mesh protocol, e.g. "InstaMesh".
     */
    PROTOCOL_NAME(): string | null;
    PROTOCOL_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startMeshPeerLink(builder: flatbuffers.Builder): void;
    static addPeerEntityId(builder: flatbuffers.Builder, PEER_ENTITY_IDOffset: flatbuffers.Offset): void;
    static addHopCount(builder: flatbuffers.Builder, HOP_COUNT: number): void;
    static addLinkQualityDb(builder: flatbuffers.Builder, LINK_QUALITY_DB: number): void;
    static addDataRateBps(builder: flatbuffers.Builder, DATA_RATE_BPS: number): void;
    static addRouteMetric(builder: flatbuffers.Builder, ROUTE_METRIC: number): void;
    static addFrequencyHz(builder: flatbuffers.Builder, FREQUENCY_HZ: number): void;
    static addFailoverActive(builder: flatbuffers.Builder, FAILOVER_ACTIVE: boolean): void;
    static addProtocolName(builder: flatbuffers.Builder, PROTOCOL_NAMEOffset: flatbuffers.Offset): void;
    static endMeshPeerLink(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createMeshPeerLink(builder: flatbuffers.Builder, PEER_ENTITY_IDOffset: flatbuffers.Offset, HOP_COUNT: number, LINK_QUALITY_DB: number, DATA_RATE_BPS: number, ROUTE_METRIC: number, FREQUENCY_HZ: number, FAILOVER_ACTIVE: boolean, PROTOCOL_NAMEOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): MeshPeerLinkT;
    unpackTo(_o: MeshPeerLinkT): void;
}
export declare class MeshPeerLinkT implements flatbuffers.IGeneratedObject {
    PEER_ENTITY_ID: string | Uint8Array | null;
    HOP_COUNT: number;
    LINK_QUALITY_DB: number;
    DATA_RATE_BPS: number;
    ROUTE_METRIC: number;
    FREQUENCY_HZ: number;
    FAILOVER_ACTIVE: boolean;
    PROTOCOL_NAME: string | Uint8Array | null;
    constructor(PEER_ENTITY_ID?: string | Uint8Array | null, HOP_COUNT?: number, LINK_QUALITY_DB?: number, DATA_RATE_BPS?: number, ROUTE_METRIC?: number, FREQUENCY_HZ?: number, FAILOVER_ACTIVE?: boolean, PROTOCOL_NAME?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=MeshPeerLink.d.ts.map