import * as flatbuffers from 'flatbuffers';
/**
 * The side-looking radar a chaser's position is tested against: published
 * inputs and optional derived wavelength and -3 dB beamwidths.
 */
export declare class OCMRadarInputs implements flatbuffers.IUnpackableObject<OCMRadarInputsT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OCMRadarInputs;
    static getRootAsOCMRadarInputs(bb: flatbuffers.ByteBuffer, obj?: OCMRadarInputs): OCMRadarInputs;
    static getSizePrefixedRootAsOCMRadarInputs(bb: flatbuffers.ByteBuffer, obj?: OCMRadarInputs): OCMRadarInputs;
    /**
     * Citation of the radar's published characteristics.
     */
    SOURCE(): string | null;
    SOURCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Carrier frequency, GHz. NaN when not stated.
     */
    FREQUENCY_GHZ(): number;
    /**
     * Antenna aperture along track, m. NaN when not stated.
     */
    ANTENNA_LENGTH_M(): number;
    /**
     * Antenna aperture across track, m. NaN when not stated.
     */
    ANTENNA_HEIGHT_M(): number;
    /**
     * Incidence-angle band of the swath, deg. NaN when not stated.
     */
    INCIDENCE_MIN_DEG(): number;
    INCIDENCE_MAX_DEG(): number;
    /**
     * Carrier wavelength c / f, m. Derived from FREQUENCY_GHZ. NaN when not stated.
     */
    WAVELENGTH_M(): number;
    /**
     * -3 dB azimuth beamwidth 0.886 * WAVELENGTH_M / ANTENNA_LENGTH_M (uniform
     * aperture), deg. NaN when not stated.
     */
    AZIMUTH_BEAMWIDTH_DEG(): number;
    /**
     * -3 dB elevation beamwidth 0.886 * WAVELENGTH_M / ANTENNA_HEIGHT_M (uniform
     * aperture), deg. NaN when not stated.
     */
    ELEVATION_BEAMWIDTH_DEG(): number;
    static startOCMRadarInputs(builder: flatbuffers.Builder): void;
    static addSource(builder: flatbuffers.Builder, SOURCEOffset: flatbuffers.Offset): void;
    static addFrequencyGhz(builder: flatbuffers.Builder, FREQUENCY_GHZ: number): void;
    static addAntennaLengthM(builder: flatbuffers.Builder, ANTENNA_LENGTH_M: number): void;
    static addAntennaHeightM(builder: flatbuffers.Builder, ANTENNA_HEIGHT_M: number): void;
    static addIncidenceMinDeg(builder: flatbuffers.Builder, INCIDENCE_MIN_DEG: number): void;
    static addIncidenceMaxDeg(builder: flatbuffers.Builder, INCIDENCE_MAX_DEG: number): void;
    static addWavelengthM(builder: flatbuffers.Builder, WAVELENGTH_M: number): void;
    static addAzimuthBeamwidthDeg(builder: flatbuffers.Builder, AZIMUTH_BEAMWIDTH_DEG: number): void;
    static addElevationBeamwidthDeg(builder: flatbuffers.Builder, ELEVATION_BEAMWIDTH_DEG: number): void;
    static endOCMRadarInputs(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createOCMRadarInputs(builder: flatbuffers.Builder, SOURCEOffset: flatbuffers.Offset, FREQUENCY_GHZ: number, ANTENNA_LENGTH_M: number, ANTENNA_HEIGHT_M: number, INCIDENCE_MIN_DEG: number, INCIDENCE_MAX_DEG: number, WAVELENGTH_M: number, AZIMUTH_BEAMWIDTH_DEG: number, ELEVATION_BEAMWIDTH_DEG: number): flatbuffers.Offset;
    unpack(): OCMRadarInputsT;
    unpackTo(_o: OCMRadarInputsT): void;
}
export declare class OCMRadarInputsT implements flatbuffers.IGeneratedObject {
    SOURCE: string | Uint8Array | null;
    FREQUENCY_GHZ: number;
    ANTENNA_LENGTH_M: number;
    ANTENNA_HEIGHT_M: number;
    INCIDENCE_MIN_DEG: number;
    INCIDENCE_MAX_DEG: number;
    WAVELENGTH_M: number;
    AZIMUTH_BEAMWIDTH_DEG: number;
    ELEVATION_BEAMWIDTH_DEG: number;
    constructor(SOURCE?: string | Uint8Array | null, FREQUENCY_GHZ?: number, ANTENNA_LENGTH_M?: number, ANTENNA_HEIGHT_M?: number, INCIDENCE_MIN_DEG?: number, INCIDENCE_MAX_DEG?: number, WAVELENGTH_M?: number, AZIMUTH_BEAMWIDTH_DEG?: number, ELEVATION_BEAMWIDTH_DEG?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OCMRadarInputs.d.ts.map