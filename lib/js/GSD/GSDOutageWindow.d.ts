import * as flatbuffers from 'flatbuffers';
/**
 * Scheduled station service outage interval [START_S, END_S).
 */
export declare class GSDOutageWindow implements flatbuffers.IUnpackableObject<GSDOutageWindowT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): GSDOutageWindow;
    static getRootAsGSDOutageWindow(bb: flatbuffers.ByteBuffer, obj?: GSDOutageWindow): GSDOutageWindow;
    static getSizePrefixedRootAsGSDOutageWindow(bb: flatbuffers.ByteBuffer, obj?: GSDOutageWindow): GSDOutageWindow;
    STATION_ID(): string | null;
    STATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    START_S(): number;
    END_S(): number;
    DISABLE_TRACKING(): boolean;
    DISABLE_DOWNLINK(): boolean;
    DISABLE_UPLINK(): boolean;
    static startGSDOutageWindow(builder: flatbuffers.Builder): void;
    static addStationId(builder: flatbuffers.Builder, STATION_IDOffset: flatbuffers.Offset): void;
    static addStartS(builder: flatbuffers.Builder, START_S: number): void;
    static addEndS(builder: flatbuffers.Builder, END_S: number): void;
    static addDisableTracking(builder: flatbuffers.Builder, DISABLE_TRACKING: boolean): void;
    static addDisableDownlink(builder: flatbuffers.Builder, DISABLE_DOWNLINK: boolean): void;
    static addDisableUplink(builder: flatbuffers.Builder, DISABLE_UPLINK: boolean): void;
    static endGSDOutageWindow(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createGSDOutageWindow(builder: flatbuffers.Builder, STATION_IDOffset: flatbuffers.Offset, START_S: number, END_S: number, DISABLE_TRACKING: boolean, DISABLE_DOWNLINK: boolean, DISABLE_UPLINK: boolean): flatbuffers.Offset;
    unpack(): GSDOutageWindowT;
    unpackTo(_o: GSDOutageWindowT): void;
}
export declare class GSDOutageWindowT implements flatbuffers.IGeneratedObject {
    STATION_ID: string | Uint8Array | null;
    START_S: number;
    END_S: number;
    DISABLE_TRACKING: boolean;
    DISABLE_DOWNLINK: boolean;
    DISABLE_UPLINK: boolean;
    constructor(STATION_ID?: string | Uint8Array | null, START_S?: number, END_S?: number, DISABLE_TRACKING?: boolean, DISABLE_DOWNLINK?: boolean, DISABLE_UPLINK?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=GSDOutageWindow.d.ts.map