import * as flatbuffers from 'flatbuffers';
import { TraceGasSpecies } from './TraceGasSpecies.js';
/**
 * Amount of one trace gas in one pixel of a satellite instrument. NaN means not stated.
 */
export declare class TraceGasRetrieval implements flatbuffers.IUnpackableObject<TraceGasRetrievalT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): TraceGasRetrieval;
    static getRootAsTraceGasRetrieval(bb: flatbuffers.ByteBuffer, obj?: TraceGasRetrieval): TraceGasRetrieval;
    static getSizePrefixedRootAsTraceGasRetrieval(bb: flatbuffers.ByteBuffer, obj?: TraceGasRetrieval): TraceGasRetrieval;
    SPECIES(): TraceGasSpecies;
    /**
     * Tropospheric vertical column density, molecules per cm^2. Noise can make it negative.
     */
    TROPOSPHERIC_VCD_MOLEC_CM2(): number;
    /**
     * One-sigma uncertainty of the column, molecules per cm^2.
     */
    VCD_UNCERTAINTY_MOLEC_CM2(): number;
    /**
     * Effective cloud fraction, from 0 to 1.
     */
    CLOUD_FRACTION(): number;
    /**
     * Quality flag as the product defines it; in many products 0 is the best. 255 means not stated.
     */
    QUALITY_FLAG(): number;
    /**
     * Angle of the Sun from the zenith at the pixel, degrees.
     */
    SOLAR_ZENITH_DEG(): number;
    /**
     * Angle of the satellite from the zenith at the pixel, degrees.
     */
    VIEWING_ZENITH_DEG(): number;
    /**
     * Center of the pixel, WGS-84 degrees north and east.
     */
    PIXEL_LAT_DEG(): number;
    PIXEL_LON_DEG(): number;
    /**
     * Area of the pixel on the ground, km^2.
     */
    PIXEL_FOOTPRINT_KM2(): number;
    /**
     * Instrument, e.g. "TEMPO".
     */
    INSTRUMENT_ID(): string | null;
    INSTRUMENT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * When the pixel was observed, ISO 8601 UTC.
     */
    RETRIEVAL_EPOCH(): string | null;
    RETRIEVAL_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Processing level of the product, e.g. "L2".
     */
    PRODUCT_LEVEL(): string | null;
    PRODUCT_LEVEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startTraceGasRetrieval(builder: flatbuffers.Builder): void;
    static addSpecies(builder: flatbuffers.Builder, SPECIES: TraceGasSpecies): void;
    static addTroposphericVcdMolecCm2(builder: flatbuffers.Builder, TROPOSPHERIC_VCD_MOLEC_CM2: number): void;
    static addVcdUncertaintyMolecCm2(builder: flatbuffers.Builder, VCD_UNCERTAINTY_MOLEC_CM2: number): void;
    static addCloudFraction(builder: flatbuffers.Builder, CLOUD_FRACTION: number): void;
    static addQualityFlag(builder: flatbuffers.Builder, QUALITY_FLAG: number): void;
    static addSolarZenithDeg(builder: flatbuffers.Builder, SOLAR_ZENITH_DEG: number): void;
    static addViewingZenithDeg(builder: flatbuffers.Builder, VIEWING_ZENITH_DEG: number): void;
    static addPixelLatDeg(builder: flatbuffers.Builder, PIXEL_LAT_DEG: number): void;
    static addPixelLonDeg(builder: flatbuffers.Builder, PIXEL_LON_DEG: number): void;
    static addPixelFootprintKm2(builder: flatbuffers.Builder, PIXEL_FOOTPRINT_KM2: number): void;
    static addInstrumentId(builder: flatbuffers.Builder, INSTRUMENT_IDOffset: flatbuffers.Offset): void;
    static addRetrievalEpoch(builder: flatbuffers.Builder, RETRIEVAL_EPOCHOffset: flatbuffers.Offset): void;
    static addProductLevel(builder: flatbuffers.Builder, PRODUCT_LEVELOffset: flatbuffers.Offset): void;
    static endTraceGasRetrieval(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createTraceGasRetrieval(builder: flatbuffers.Builder, SPECIES: TraceGasSpecies, TROPOSPHERIC_VCD_MOLEC_CM2: number, VCD_UNCERTAINTY_MOLEC_CM2: number, CLOUD_FRACTION: number, QUALITY_FLAG: number, SOLAR_ZENITH_DEG: number, VIEWING_ZENITH_DEG: number, PIXEL_LAT_DEG: number, PIXEL_LON_DEG: number, PIXEL_FOOTPRINT_KM2: number, INSTRUMENT_IDOffset: flatbuffers.Offset, RETRIEVAL_EPOCHOffset: flatbuffers.Offset, PRODUCT_LEVELOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): TraceGasRetrievalT;
    unpackTo(_o: TraceGasRetrievalT): void;
}
export declare class TraceGasRetrievalT implements flatbuffers.IGeneratedObject {
    SPECIES: TraceGasSpecies;
    TROPOSPHERIC_VCD_MOLEC_CM2: number;
    VCD_UNCERTAINTY_MOLEC_CM2: number;
    CLOUD_FRACTION: number;
    QUALITY_FLAG: number;
    SOLAR_ZENITH_DEG: number;
    VIEWING_ZENITH_DEG: number;
    PIXEL_LAT_DEG: number;
    PIXEL_LON_DEG: number;
    PIXEL_FOOTPRINT_KM2: number;
    INSTRUMENT_ID: string | Uint8Array | null;
    RETRIEVAL_EPOCH: string | Uint8Array | null;
    PRODUCT_LEVEL: string | Uint8Array | null;
    constructor(SPECIES?: TraceGasSpecies, TROPOSPHERIC_VCD_MOLEC_CM2?: number, VCD_UNCERTAINTY_MOLEC_CM2?: number, CLOUD_FRACTION?: number, QUALITY_FLAG?: number, SOLAR_ZENITH_DEG?: number, VIEWING_ZENITH_DEG?: number, PIXEL_LAT_DEG?: number, PIXEL_LON_DEG?: number, PIXEL_FOOTPRINT_KM2?: number, INSTRUMENT_ID?: string | Uint8Array | null, RETRIEVAL_EPOCH?: string | Uint8Array | null, PRODUCT_LEVEL?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=TraceGasRetrieval.d.ts.map