import * as flatbuffers from 'flatbuffers';
/**
 * One point of a sounding: where the platform was and what it measured there. NaN means not stated.
 */
export declare class SoundingProfileSample implements flatbuffers.IUnpackableObject<SoundingProfileSampleT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SoundingProfileSample;
    static getRootAsSoundingProfileSample(bb: flatbuffers.ByteBuffer, obj?: SoundingProfileSample): SoundingProfileSample;
    static getSizePrefixedRootAsSoundingProfileSample(bb: flatbuffers.ByteBuffer, obj?: SoundingProfileSample): SoundingProfileSample;
    /**
     * Time of the sample (ISO 8601 UTC)
     */
    EPOCH(): string | null;
    EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Position, WGS-84 degrees north and east
     */
    LAT_DEG(): number;
    LON_DEG(): number;
    /**
     * Altitude above mean sea level (km)
     */
    ALT_KM(): number;
    /**
     * Pressure (hPa)
     */
    PRESSURE_HPA(): number;
    /**
     * Temperature (K)
     */
    TEMPERATURE_K(): number;
    /**
     * Relative humidity (percent)
     */
    RELATIVE_HUMIDITY_PCT(): number;
    /**
     * Wind toward the east and toward the north (m/s)
     */
    WIND_U_MS(): number;
    WIND_V_MS(): number;
    static startSoundingProfileSample(builder: flatbuffers.Builder): void;
    static addEpoch(builder: flatbuffers.Builder, EPOCHOffset: flatbuffers.Offset): void;
    static addLatDeg(builder: flatbuffers.Builder, LAT_DEG: number): void;
    static addLonDeg(builder: flatbuffers.Builder, LON_DEG: number): void;
    static addAltKm(builder: flatbuffers.Builder, ALT_KM: number): void;
    static addPressureHpa(builder: flatbuffers.Builder, PRESSURE_HPA: number): void;
    static addTemperatureK(builder: flatbuffers.Builder, TEMPERATURE_K: number): void;
    static addRelativeHumidityPct(builder: flatbuffers.Builder, RELATIVE_HUMIDITY_PCT: number): void;
    static addWindUMs(builder: flatbuffers.Builder, WIND_U_MS: number): void;
    static addWindVMs(builder: flatbuffers.Builder, WIND_V_MS: number): void;
    static endSoundingProfileSample(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSoundingProfileSample(builder: flatbuffers.Builder, EPOCHOffset: flatbuffers.Offset, LAT_DEG: number, LON_DEG: number, ALT_KM: number, PRESSURE_HPA: number, TEMPERATURE_K: number, RELATIVE_HUMIDITY_PCT: number, WIND_U_MS: number, WIND_V_MS: number): flatbuffers.Offset;
    unpack(): SoundingProfileSampleT;
    unpackTo(_o: SoundingProfileSampleT): void;
}
export declare class SoundingProfileSampleT implements flatbuffers.IGeneratedObject {
    EPOCH: string | Uint8Array | null;
    LAT_DEG: number;
    LON_DEG: number;
    ALT_KM: number;
    PRESSURE_HPA: number;
    TEMPERATURE_K: number;
    RELATIVE_HUMIDITY_PCT: number;
    WIND_U_MS: number;
    WIND_V_MS: number;
    constructor(EPOCH?: string | Uint8Array | null, LAT_DEG?: number, LON_DEG?: number, ALT_KM?: number, PRESSURE_HPA?: number, TEMPERATURE_K?: number, RELATIVE_HUMIDITY_PCT?: number, WIND_U_MS?: number, WIND_V_MS?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SoundingProfileSample.d.ts.map