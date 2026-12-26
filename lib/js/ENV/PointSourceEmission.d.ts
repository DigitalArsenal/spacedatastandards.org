import * as flatbuffers from 'flatbuffers';
import { TraceGasSpecies } from './TraceGasSpecies.js';
/**
 * Emission rate of one facility, worked out from trace-gas columns and wind. NaN means not stated.
 */
export declare class PointSourceEmission implements flatbuffers.IUnpackableObject<PointSourceEmissionT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PointSourceEmission;
    static getRootAsPointSourceEmission(bb: flatbuffers.ByteBuffer, obj?: PointSourceEmission): PointSourceEmission;
    static getSizePrefixedRootAsPointSourceEmission(bb: flatbuffers.ByteBuffer, obj?: PointSourceEmission): PointSourceEmission;
    /**
     * $SIT.ID of the facility.
     */
    SITE_ID(): string | null;
    SITE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SPECIES(): TraceGasSpecies;
    /**
     * Mean emission rate over the window, kg per hour of SPECIES.
     */
    EMISSION_RATE_KG_HR(): number;
    /**
     * One-sigma uncertainty of the rate, kg per hour.
     */
    EMISSION_UNCERTAINTY_KG_HR(): number;
    /**
     * Rate of the same place before the facility ran, kg per hour.
     */
    BASELINE_RATE_KG_HR(): number;
    /**
     * First and last observation used, ISO 8601 UTC.
     */
    WINDOW_START_EPOCH(): string | null;
    WINDOW_START_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    WINDOW_END_EPOCH(): string | null;
    WINDOW_END_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Mean wind speed, m/s.
     */
    WIND_SPEED_MS(): number;
    /**
     * Direction the wind comes from, degrees clockwise from true north.
     */
    WIND_DIR_DEG(): number;
    /**
     * Where the wind was read, e.g. "ERA5".
     */
    WIND_SOURCE(): string | null;
    WIND_SOURCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Instrument the columns came from, e.g. "TEMPO".
     */
    INSTRUMENT_ID(): string | null;
    INSTRUMENT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * How the rate was worked out, e.g. "wind-rotated plume, exponentially modified Gaussian".
     */
    INVERSION_METHOD(): string | null;
    INVERSION_METHOD(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startPointSourceEmission(builder: flatbuffers.Builder): void;
    static addSiteId(builder: flatbuffers.Builder, SITE_IDOffset: flatbuffers.Offset): void;
    static addSpecies(builder: flatbuffers.Builder, SPECIES: TraceGasSpecies): void;
    static addEmissionRateKgHr(builder: flatbuffers.Builder, EMISSION_RATE_KG_HR: number): void;
    static addEmissionUncertaintyKgHr(builder: flatbuffers.Builder, EMISSION_UNCERTAINTY_KG_HR: number): void;
    static addBaselineRateKgHr(builder: flatbuffers.Builder, BASELINE_RATE_KG_HR: number): void;
    static addWindowStartEpoch(builder: flatbuffers.Builder, WINDOW_START_EPOCHOffset: flatbuffers.Offset): void;
    static addWindowEndEpoch(builder: flatbuffers.Builder, WINDOW_END_EPOCHOffset: flatbuffers.Offset): void;
    static addWindSpeedMs(builder: flatbuffers.Builder, WIND_SPEED_MS: number): void;
    static addWindDirDeg(builder: flatbuffers.Builder, WIND_DIR_DEG: number): void;
    static addWindSource(builder: flatbuffers.Builder, WIND_SOURCEOffset: flatbuffers.Offset): void;
    static addInstrumentId(builder: flatbuffers.Builder, INSTRUMENT_IDOffset: flatbuffers.Offset): void;
    static addInversionMethod(builder: flatbuffers.Builder, INVERSION_METHODOffset: flatbuffers.Offset): void;
    static endPointSourceEmission(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPointSourceEmission(builder: flatbuffers.Builder, SITE_IDOffset: flatbuffers.Offset, SPECIES: TraceGasSpecies, EMISSION_RATE_KG_HR: number, EMISSION_UNCERTAINTY_KG_HR: number, BASELINE_RATE_KG_HR: number, WINDOW_START_EPOCHOffset: flatbuffers.Offset, WINDOW_END_EPOCHOffset: flatbuffers.Offset, WIND_SPEED_MS: number, WIND_DIR_DEG: number, WIND_SOURCEOffset: flatbuffers.Offset, INSTRUMENT_IDOffset: flatbuffers.Offset, INVERSION_METHODOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): PointSourceEmissionT;
    unpackTo(_o: PointSourceEmissionT): void;
}
export declare class PointSourceEmissionT implements flatbuffers.IGeneratedObject {
    SITE_ID: string | Uint8Array | null;
    SPECIES: TraceGasSpecies;
    EMISSION_RATE_KG_HR: number;
    EMISSION_UNCERTAINTY_KG_HR: number;
    BASELINE_RATE_KG_HR: number;
    WINDOW_START_EPOCH: string | Uint8Array | null;
    WINDOW_END_EPOCH: string | Uint8Array | null;
    WIND_SPEED_MS: number;
    WIND_DIR_DEG: number;
    WIND_SOURCE: string | Uint8Array | null;
    INSTRUMENT_ID: string | Uint8Array | null;
    INVERSION_METHOD: string | Uint8Array | null;
    constructor(SITE_ID?: string | Uint8Array | null, SPECIES?: TraceGasSpecies, EMISSION_RATE_KG_HR?: number, EMISSION_UNCERTAINTY_KG_HR?: number, BASELINE_RATE_KG_HR?: number, WINDOW_START_EPOCH?: string | Uint8Array | null, WINDOW_END_EPOCH?: string | Uint8Array | null, WIND_SPEED_MS?: number, WIND_DIR_DEG?: number, WIND_SOURCE?: string | Uint8Array | null, INSTRUMENT_ID?: string | Uint8Array | null, INVERSION_METHOD?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PointSourceEmission.d.ts.map