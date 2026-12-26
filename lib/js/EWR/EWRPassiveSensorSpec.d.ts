import * as flatbuffers from 'flatbuffers';
/**
 * What a passive ESM sensor can do. NaN means not stated.
 */
export declare class EWRPassiveSensorSpec implements flatbuffers.IUnpackableObject<EWRPassiveSensorSpecT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): EWRPassiveSensorSpec;
    static getRootAsEWRPassiveSensorSpec(bb: flatbuffers.ByteBuffer, obj?: EWRPassiveSensorSpec): EWRPassiveSensorSpec;
    static getSizePrefixedRootAsEWRPassiveSensorSpec(bb: flatbuffers.ByteBuffer, obj?: EWRPassiveSensorSpec): EWRPassiveSensorSpec;
    /**
     * Lowest frequency received, MHz.
     */
    FREQ_MIN_MHZ(): number;
    /**
     * Highest frequency received, MHz.
     */
    FREQ_MAX_MHZ(): number;
    /**
     * Width of the sector watched at one time, degrees; 360 is all round.
     */
    AZIMUTH_COVERAGE_DEG(): number;
    /**
     * Error of a measured bearing, 1-sigma, degrees.
     */
    BEARING_SIGMA_DEG(): number;
    /**
     * Error of a measured elevation, 1-sigma, degrees.
     */
    ELEVATION_SIGMA_DEG(): number;
    /**
     * True when the sensor never transmits. False only when it is stated to transmit.
     */
    PASSIVE_EMCON_ONLY(): boolean;
    /**
     * What carries the sensor, in the maker's words. $SEN.MOUNTING_CLASS is the typed form.
     */
    MOUNTING_CLASS(): string | null;
    MOUNTING_CLASS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Climate or environmental rating, verbatim, such as "MIL-STD-810H".
     */
    ENVIRONMENTAL_RATING(): string | null;
    ENVIRONMENTAL_RATING(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startEWRPassiveSensorSpec(builder: flatbuffers.Builder): void;
    static addFreqMinMhz(builder: flatbuffers.Builder, FREQ_MIN_MHZ: number): void;
    static addFreqMaxMhz(builder: flatbuffers.Builder, FREQ_MAX_MHZ: number): void;
    static addAzimuthCoverageDeg(builder: flatbuffers.Builder, AZIMUTH_COVERAGE_DEG: number): void;
    static addBearingSigmaDeg(builder: flatbuffers.Builder, BEARING_SIGMA_DEG: number): void;
    static addElevationSigmaDeg(builder: flatbuffers.Builder, ELEVATION_SIGMA_DEG: number): void;
    static addPassiveEmconOnly(builder: flatbuffers.Builder, PASSIVE_EMCON_ONLY: boolean): void;
    static addMountingClass(builder: flatbuffers.Builder, MOUNTING_CLASSOffset: flatbuffers.Offset): void;
    static addEnvironmentalRating(builder: flatbuffers.Builder, ENVIRONMENTAL_RATINGOffset: flatbuffers.Offset): void;
    static endEWRPassiveSensorSpec(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createEWRPassiveSensorSpec(builder: flatbuffers.Builder, FREQ_MIN_MHZ: number, FREQ_MAX_MHZ: number, AZIMUTH_COVERAGE_DEG: number, BEARING_SIGMA_DEG: number, ELEVATION_SIGMA_DEG: number, PASSIVE_EMCON_ONLY: boolean, MOUNTING_CLASSOffset: flatbuffers.Offset, ENVIRONMENTAL_RATINGOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): EWRPassiveSensorSpecT;
    unpackTo(_o: EWRPassiveSensorSpecT): void;
}
export declare class EWRPassiveSensorSpecT implements flatbuffers.IGeneratedObject {
    FREQ_MIN_MHZ: number;
    FREQ_MAX_MHZ: number;
    AZIMUTH_COVERAGE_DEG: number;
    BEARING_SIGMA_DEG: number;
    ELEVATION_SIGMA_DEG: number;
    PASSIVE_EMCON_ONLY: boolean;
    MOUNTING_CLASS: string | Uint8Array | null;
    ENVIRONMENTAL_RATING: string | Uint8Array | null;
    constructor(FREQ_MIN_MHZ?: number, FREQ_MAX_MHZ?: number, AZIMUTH_COVERAGE_DEG?: number, BEARING_SIGMA_DEG?: number, ELEVATION_SIGMA_DEG?: number, PASSIVE_EMCON_ONLY?: boolean, MOUNTING_CLASS?: string | Uint8Array | null, ENVIRONMENTAL_RATING?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=EWRPassiveSensorSpec.d.ts.map