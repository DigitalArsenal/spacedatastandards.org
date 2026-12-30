import * as flatbuffers from 'flatbuffers';
import { PCFSolarIndices, PCFSolarIndicesT } from './PCFSolarIndices.js';
import { TIMInstant, TIMInstantT } from './TIMInstant.js';
/**
 * Instantaneous space weather, held for an arc when WEATHER_SOURCE selects it.
 * The TIM epoch is UTC; flux is in SFU (1e-22 W/m2/Hz).
 */
export declare class PCFSpaceWeather implements flatbuffers.IUnpackableObject<PCFSpaceWeatherT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PCFSpaceWeather;
    static getRootAsPCFSpaceWeather(bb: flatbuffers.ByteBuffer, obj?: PCFSpaceWeather): PCFSpaceWeather;
    static getSizePrefixedRootAsPCFSpaceWeather(bb: flatbuffers.ByteBuffer, obj?: PCFSpaceWeather): PCFSpaceWeather;
    /**
     * Epoch the values apply to. Required; no default.
     */
    EPOCH(obj?: TIMInstant): TIMInstant | null;
    /**
     * Daily F10.7 solar radio flux, SFU. NaN means not given; there is no
     * default value.
     */
    F107(): number;
    /**
     * Centered 81-day average of F10.7, SFU. NaN means not given.
     */
    F107_AVERAGE(): number;
    /**
     * Conventional daily Ap index value, dimensionless (not an acceleration).
     * NaN means not given.
     */
    AP_INDEX(): number;
    /**
     * Conventional three-hour Kp index value, dimensionless (not an
     * acceleration). NaN means not given.
     */
    KP_INDEX(): number;
    /**
     * Additional solar and storm indices held constant for a design study.
     * F107 and F107_AVERAGE above supply the F10 pair. No time lags apply
     * to constant inputs. Absent for weather supplied as daily records.
     */
    SOLAR_INDICES(obj?: PCFSolarIndices): PCFSolarIndices | null;
    static startPCFSpaceWeather(builder: flatbuffers.Builder): void;
    static addEpoch(builder: flatbuffers.Builder, EPOCHOffset: flatbuffers.Offset): void;
    static addF107(builder: flatbuffers.Builder, F107: number): void;
    static addF107Average(builder: flatbuffers.Builder, F107_AVERAGE: number): void;
    static addApIndex(builder: flatbuffers.Builder, AP_INDEX: number): void;
    static addKpIndex(builder: flatbuffers.Builder, KP_INDEX: number): void;
    static addSolarIndices(builder: flatbuffers.Builder, SOLAR_INDICESOffset: flatbuffers.Offset): void;
    static endPCFSpaceWeather(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): PCFSpaceWeatherT;
    unpackTo(_o: PCFSpaceWeatherT): void;
}
export declare class PCFSpaceWeatherT implements flatbuffers.IGeneratedObject {
    EPOCH: TIMInstantT | null;
    F107: number;
    F107_AVERAGE: number;
    AP_INDEX: number;
    KP_INDEX: number;
    SOLAR_INDICES: PCFSolarIndicesT | null;
    constructor(EPOCH?: TIMInstantT | null, F107?: number, F107_AVERAGE?: number, AP_INDEX?: number, KP_INDEX?: number, SOLAR_INDICES?: PCFSolarIndicesT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PCFSpaceWeather.d.ts.map