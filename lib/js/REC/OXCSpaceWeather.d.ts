import * as flatbuffers from 'flatbuffers';
import { OXCStorm, OXCStormT } from './OXCStorm.js';
import { oxcStormState } from './oxcStormState.js';
/**
 * The arc's published space weather, which decides whether a burn can be
 * resolved.
 */
export declare class OXCSpaceWeather implements flatbuffers.IUnpackableObject<OXCSpaceWeatherT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OXCSpaceWeather;
    static getRootAsOXCSpaceWeather(bb: flatbuffers.ByteBuffer, obj?: OXCSpaceWeather): OXCSpaceWeather;
    static getSizePrefixedRootAsOXCSpaceWeather(bb: flatbuffers.ByteBuffer, obj?: OXCSpaceWeather): OXCSpaceWeather;
    STATE(): oxcStormState;
    /**
     * The window looked at, UTC: from LEAD_H before the first observation to the
     * last one, held-out ones included.
     */
    WINDOW_START(): string | null;
    WINDOW_START(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    WINDOW_STOP(): string | null;
    WINDOW_STOP(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * How long the density stays raised after a storm sets in, hours.
     */
    LEAD_H(): number;
    /**
     * The 3-hour Kp from which an interval is a storm.
     */
    STORM_KP(): number;
    /**
     * One entry per day, in time order.
     */
    STORMS(index: number, obj?: OXCStorm): OXCStorm | null;
    stormsLength(): number;
    /**
     * UTC days of the window that leave the state open.
     */
    UNKNOWN_DAYS(index: number): string;
    UNKNOWN_DAYS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    unknownDaysLength(): number;
    /**
     * The finding in plain words, to show with the outcome.
     */
    STATEMENT(): string | null;
    STATEMENT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startOXCSpaceWeather(builder: flatbuffers.Builder): void;
    static addState(builder: flatbuffers.Builder, STATE: oxcStormState): void;
    static addWindowStart(builder: flatbuffers.Builder, WINDOW_STARTOffset: flatbuffers.Offset): void;
    static addWindowStop(builder: flatbuffers.Builder, WINDOW_STOPOffset: flatbuffers.Offset): void;
    static addLeadH(builder: flatbuffers.Builder, LEAD_H: number): void;
    static addStormKp(builder: flatbuffers.Builder, STORM_KP: number): void;
    static addStorms(builder: flatbuffers.Builder, STORMSOffset: flatbuffers.Offset): void;
    static createStormsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startStormsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addUnknownDays(builder: flatbuffers.Builder, UNKNOWN_DAYSOffset: flatbuffers.Offset): void;
    static createUnknownDaysVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startUnknownDaysVector(builder: flatbuffers.Builder, numElems: number): void;
    static addStatement(builder: flatbuffers.Builder, STATEMENTOffset: flatbuffers.Offset): void;
    static endOXCSpaceWeather(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createOXCSpaceWeather(builder: flatbuffers.Builder, STATE: oxcStormState, WINDOW_STARTOffset: flatbuffers.Offset, WINDOW_STOPOffset: flatbuffers.Offset, LEAD_H: number, STORM_KP: number, STORMSOffset: flatbuffers.Offset, UNKNOWN_DAYSOffset: flatbuffers.Offset, STATEMENTOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): OXCSpaceWeatherT;
    unpackTo(_o: OXCSpaceWeatherT): void;
}
export declare class OXCSpaceWeatherT implements flatbuffers.IGeneratedObject {
    STATE: oxcStormState;
    WINDOW_START: string | Uint8Array | null;
    WINDOW_STOP: string | Uint8Array | null;
    LEAD_H: number;
    STORM_KP: number;
    STORMS: (OXCStormT)[];
    UNKNOWN_DAYS: (string)[];
    STATEMENT: string | Uint8Array | null;
    constructor(STATE?: oxcStormState, WINDOW_START?: string | Uint8Array | null, WINDOW_STOP?: string | Uint8Array | null, LEAD_H?: number, STORM_KP?: number, STORMS?: (OXCStormT)[], UNKNOWN_DAYS?: (string)[], STATEMENT?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OXCSpaceWeather.d.ts.map