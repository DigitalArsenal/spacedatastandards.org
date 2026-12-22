import * as flatbuffers from 'flatbuffers';
/**
 * One chronologically ordered, Brent-refined active routed interval with
 * explicit hop sequence and handover transition metadata.
 */
export declare class ACHRoutedInterval implements flatbuffers.IUnpackableObject<ACHRoutedIntervalT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ACHRoutedInterval;
    static getRootAsACHRoutedInterval(bb: flatbuffers.ByteBuffer, obj?: ACHRoutedInterval): ACHRoutedInterval;
    static getSizePrefixedRootAsACHRoutedInterval(bb: flatbuffers.ByteBuffer, obj?: ACHRoutedInterval): ACHRoutedInterval;
    /**
     * Zero-based sequential segment index in the routed handover schedule.
     */
    SEGMENT_INDEX(): number;
    /**
     * Interval start in elapsed seconds from RELAY_CONFIG.EPOCH_UTC.
     */
    START_S(): number;
    /**
     * Interval end in elapsed seconds from RELAY_CONFIG.EPOCH_UTC.
     */
    END_S(): number;
    /**
     * Interval duration in seconds (END_S - START_S).
     */
    DURATION_S(): number;
    /**
     * Interval start as an ISO-8601 UTC timestamp.
     */
    START_EPOCH_UTC(): string | null;
    START_EPOCH_UTC(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Interval end as an ISO-8601 UTC timestamp.
     */
    END_EPOCH_UTC(): string | null;
    END_EPOCH_UTC(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Active end-to-end route identifier (matching ACHPathResult.PATH_ID).
     */
    PATH_ID(): string | null;
    PATH_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Ordered endpoint and relay node IDs along this active route.
     */
    HOP_NODE_IDS(index: number): string;
    HOP_NODE_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    hopNodeIdsLength(): number;
    /**
     * Ordered directed-link analysis IDs along this active route.
     */
    HOP_LINK_IDS(index: number): string;
    HOP_LINK_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    hopLinkIdsLength(): number;
    /**
     * Bottleneck link margin across all hops during this routed interval, dB.
     */
    MIN_MARGIN_DB(): number;
    /**
     * Maximum end-to-end propagation/routing latency during this interval, seconds.
     */
    MAX_LATENCY_S(): number;
    /**
     * Number of simultaneously valid end-to-end paths during this interval.
     */
    AVAILABLE_PATH_COUNT(): number;
    /**
     * PATH_ID of the immediately preceding routed segment; empty on segment 0.
     */
    HANDOVER_FROM_PATH_ID(): string | null;
    HANDOVER_FROM_PATH_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * True when the transition from HANDOVER_FROM_PATH_ID was make-before-break.
     */
    MAKE_BEFORE_BREAK(): boolean;
    static startACHRoutedInterval(builder: flatbuffers.Builder): void;
    static addSegmentIndex(builder: flatbuffers.Builder, SEGMENT_INDEX: number): void;
    static addStartS(builder: flatbuffers.Builder, START_S: number): void;
    static addEndS(builder: flatbuffers.Builder, END_S: number): void;
    static addDurationS(builder: flatbuffers.Builder, DURATION_S: number): void;
    static addStartEpochUtc(builder: flatbuffers.Builder, START_EPOCH_UTCOffset: flatbuffers.Offset): void;
    static addEndEpochUtc(builder: flatbuffers.Builder, END_EPOCH_UTCOffset: flatbuffers.Offset): void;
    static addPathId(builder: flatbuffers.Builder, PATH_IDOffset: flatbuffers.Offset): void;
    static addHopNodeIds(builder: flatbuffers.Builder, HOP_NODE_IDSOffset: flatbuffers.Offset): void;
    static createHopNodeIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startHopNodeIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addHopLinkIds(builder: flatbuffers.Builder, HOP_LINK_IDSOffset: flatbuffers.Offset): void;
    static createHopLinkIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startHopLinkIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMinMarginDb(builder: flatbuffers.Builder, MIN_MARGIN_DB: number): void;
    static addMaxLatencyS(builder: flatbuffers.Builder, MAX_LATENCY_S: number): void;
    static addAvailablePathCount(builder: flatbuffers.Builder, AVAILABLE_PATH_COUNT: number): void;
    static addHandoverFromPathId(builder: flatbuffers.Builder, HANDOVER_FROM_PATH_IDOffset: flatbuffers.Offset): void;
    static addMakeBeforeBreak(builder: flatbuffers.Builder, MAKE_BEFORE_BREAK: boolean): void;
    static endACHRoutedInterval(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createACHRoutedInterval(builder: flatbuffers.Builder, SEGMENT_INDEX: number, START_S: number, END_S: number, DURATION_S: number, START_EPOCH_UTCOffset: flatbuffers.Offset, END_EPOCH_UTCOffset: flatbuffers.Offset, PATH_IDOffset: flatbuffers.Offset, HOP_NODE_IDSOffset: flatbuffers.Offset, HOP_LINK_IDSOffset: flatbuffers.Offset, MIN_MARGIN_DB: number, MAX_LATENCY_S: number, AVAILABLE_PATH_COUNT: number, HANDOVER_FROM_PATH_IDOffset: flatbuffers.Offset, MAKE_BEFORE_BREAK: boolean): flatbuffers.Offset;
    unpack(): ACHRoutedIntervalT;
    unpackTo(_o: ACHRoutedIntervalT): void;
}
export declare class ACHRoutedIntervalT implements flatbuffers.IGeneratedObject {
    SEGMENT_INDEX: number;
    START_S: number;
    END_S: number;
    DURATION_S: number;
    START_EPOCH_UTC: string | Uint8Array | null;
    END_EPOCH_UTC: string | Uint8Array | null;
    PATH_ID: string | Uint8Array | null;
    HOP_NODE_IDS: (string)[];
    HOP_LINK_IDS: (string)[];
    MIN_MARGIN_DB: number;
    MAX_LATENCY_S: number;
    AVAILABLE_PATH_COUNT: number;
    HANDOVER_FROM_PATH_ID: string | Uint8Array | null;
    MAKE_BEFORE_BREAK: boolean;
    constructor(SEGMENT_INDEX?: number, START_S?: number, END_S?: number, DURATION_S?: number, START_EPOCH_UTC?: string | Uint8Array | null, END_EPOCH_UTC?: string | Uint8Array | null, PATH_ID?: string | Uint8Array | null, HOP_NODE_IDS?: (string)[], HOP_LINK_IDS?: (string)[], MIN_MARGIN_DB?: number, MAX_LATENCY_S?: number, AVAILABLE_PATH_COUNT?: number, HANDOVER_FROM_PATH_ID?: string | Uint8Array | null, MAKE_BEFORE_BREAK?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ACHRoutedInterval.d.ts.map