import * as flatbuffers from 'flatbuffers';
/**
 * One level of an upper-air profile. NaN means not stated.
 */
export declare class UpperAirProfileLevel implements flatbuffers.IUnpackableObject<UpperAirProfileLevelT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): UpperAirProfileLevel;
    static getRootAsUpperAirProfileLevel(bb: flatbuffers.ByteBuffer, obj?: UpperAirProfileLevel): UpperAirProfileLevel;
    static getSizePrefixedRootAsUpperAirProfileLevel(bb: flatbuffers.ByteBuffer, obj?: UpperAirProfileLevel): UpperAirProfileLevel;
    /**
     * Pressure (hPa)
     */
    PRESSURE_HPA(): number;
    /**
     * Geopotential height above mean sea level (geopotential metres)
     */
    GEOPOTENTIAL_HEIGHT_M(): number;
    /**
     * Temperature (K)
     */
    TEMPERATURE_K(): number;
    /**
     * Relative humidity (percent)
     */
    RELATIVE_HUMIDITY_PCT(): number;
    /**
     * Wind speed (m/s)
     */
    WIND_SPEED_MS(): number;
    /**
     * Direction the wind comes from, degrees clockwise from true north
     */
    WIND_DIR_DEG(): number;
    /**
     * Wind toward the east and toward the north (m/s)
     */
    WIND_U_MS(): number;
    WIND_V_MS(): number;
    /**
     * Size of the change of the wind vector from the level below, divided by the height between them (1/s).
     * NaN on the lowest level
     */
    WIND_SHEAR_S_INV(): number;
    /**
     * Where the sonde was at this level, WGS-84 degrees north and east: a position, not an offset
     */
    DRIFT_LAT_DEG(): number;
    DRIFT_LON_DEG(): number;
    static startUpperAirProfileLevel(builder: flatbuffers.Builder): void;
    static addPressureHpa(builder: flatbuffers.Builder, PRESSURE_HPA: number): void;
    static addGeopotentialHeightM(builder: flatbuffers.Builder, GEOPOTENTIAL_HEIGHT_M: number): void;
    static addTemperatureK(builder: flatbuffers.Builder, TEMPERATURE_K: number): void;
    static addRelativeHumidityPct(builder: flatbuffers.Builder, RELATIVE_HUMIDITY_PCT: number): void;
    static addWindSpeedMs(builder: flatbuffers.Builder, WIND_SPEED_MS: number): void;
    static addWindDirDeg(builder: flatbuffers.Builder, WIND_DIR_DEG: number): void;
    static addWindUMs(builder: flatbuffers.Builder, WIND_U_MS: number): void;
    static addWindVMs(builder: flatbuffers.Builder, WIND_V_MS: number): void;
    static addWindShearSInv(builder: flatbuffers.Builder, WIND_SHEAR_S_INV: number): void;
    static addDriftLatDeg(builder: flatbuffers.Builder, DRIFT_LAT_DEG: number): void;
    static addDriftLonDeg(builder: flatbuffers.Builder, DRIFT_LON_DEG: number): void;
    static endUpperAirProfileLevel(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createUpperAirProfileLevel(builder: flatbuffers.Builder, PRESSURE_HPA: number, GEOPOTENTIAL_HEIGHT_M: number, TEMPERATURE_K: number, RELATIVE_HUMIDITY_PCT: number, WIND_SPEED_MS: number, WIND_DIR_DEG: number, WIND_U_MS: number, WIND_V_MS: number, WIND_SHEAR_S_INV: number, DRIFT_LAT_DEG: number, DRIFT_LON_DEG: number): flatbuffers.Offset;
    unpack(): UpperAirProfileLevelT;
    unpackTo(_o: UpperAirProfileLevelT): void;
}
export declare class UpperAirProfileLevelT implements flatbuffers.IGeneratedObject {
    PRESSURE_HPA: number;
    GEOPOTENTIAL_HEIGHT_M: number;
    TEMPERATURE_K: number;
    RELATIVE_HUMIDITY_PCT: number;
    WIND_SPEED_MS: number;
    WIND_DIR_DEG: number;
    WIND_U_MS: number;
    WIND_V_MS: number;
    WIND_SHEAR_S_INV: number;
    DRIFT_LAT_DEG: number;
    DRIFT_LON_DEG: number;
    constructor(PRESSURE_HPA?: number, GEOPOTENTIAL_HEIGHT_M?: number, TEMPERATURE_K?: number, RELATIVE_HUMIDITY_PCT?: number, WIND_SPEED_MS?: number, WIND_DIR_DEG?: number, WIND_U_MS?: number, WIND_V_MS?: number, WIND_SHEAR_S_INV?: number, DRIFT_LAT_DEG?: number, DRIFT_LON_DEG?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=UpperAirProfileLevel.d.ts.map