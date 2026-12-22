import * as flatbuffers from 'flatbuffers';
/**
 * A day with a geomagnetic storm.
 */
export declare class OXCStorm implements flatbuffers.IUnpackableObject<OXCStormT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OXCStorm;
    static getRootAsOXCStorm(bb: flatbuffers.ByteBuffer, obj?: OXCStorm): OXCStorm;
    static getSizePrefixedRootAsOXCStorm(bb: flatbuffers.ByteBuffer, obj?: OXCStorm): OXCStorm;
    /**
     * UTC day, ISO 8601.
     */
    DATE(): string | null;
    DATE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Highest 3-hour Kp of the day inside the window, in thirds: 5- is 4.67.
     * NaN when only the daily Ap is given.
     */
    KP(): number;
    /**
     * Start of the first 3-hour interval that reached it, UTC.
     */
    INTERVAL_START(): string | null;
    INTERVAL_START(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The row's daily Ap.
     */
    DAILY_AP(): number;
    /**
     * Step of the NOAA geomagnetic storm scale, 1 (G1) to 5 (G5); 0 when only
     * the daily Ap is given.
     */
    G_SCALE(): number;
    static startOXCStorm(builder: flatbuffers.Builder): void;
    static addDate(builder: flatbuffers.Builder, DATEOffset: flatbuffers.Offset): void;
    static addKp(builder: flatbuffers.Builder, KP: number): void;
    static addIntervalStart(builder: flatbuffers.Builder, INTERVAL_STARTOffset: flatbuffers.Offset): void;
    static addDailyAp(builder: flatbuffers.Builder, DAILY_AP: number): void;
    static addGScale(builder: flatbuffers.Builder, G_SCALE: number): void;
    static endOXCStorm(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createOXCStorm(builder: flatbuffers.Builder, DATEOffset: flatbuffers.Offset, KP: number, INTERVAL_STARTOffset: flatbuffers.Offset, DAILY_AP: number, G_SCALE: number): flatbuffers.Offset;
    unpack(): OXCStormT;
    unpackTo(_o: OXCStormT): void;
}
export declare class OXCStormT implements flatbuffers.IGeneratedObject {
    DATE: string | Uint8Array | null;
    KP: number;
    INTERVAL_START: string | Uint8Array | null;
    DAILY_AP: number;
    G_SCALE: number;
    constructor(DATE?: string | Uint8Array | null, KP?: number, INTERVAL_START?: string | Uint8Array | null, DAILY_AP?: number, G_SCALE?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OXCStorm.d.ts.map