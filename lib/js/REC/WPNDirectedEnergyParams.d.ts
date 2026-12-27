import * as flatbuffers from 'flatbuffers';
/**
 * Directed-energy weapon (HEL / HPM) engagement and emitter parameters.
 * NaN means not stated or classified.
 */
export declare class WPNDirectedEnergyParams implements flatbuffers.IUnpackableObject<WPNDirectedEnergyParamsT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): WPNDirectedEnergyParams;
    static getRootAsWPNDirectedEnergyParams(bb: flatbuffers.ByteBuffer, obj?: WPNDirectedEnergyParams): WPNDirectedEnergyParams;
    static getSizePrefixedRootAsWPNDirectedEnergyParams(bb: flatbuffers.ByteBuffer, obj?: WPNDirectedEnergyParams): WPNDirectedEnergyParams;
    /**
     * Emitter architecture (e.g. "PCSEL_ARRAY", "FIBER_LASER", "DIAMOND_PCSS_HPM", "SOLID_STATE_PHASED_ARRAY").
     */
    EMITTER_ARCHITECTURE(): string | null;
    EMITTER_ARCHITECTURE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optical wavelength in nm (NaN for RF/HPM emitters).
     */
    WAVELENGTH_NM(): number;
    /**
     * Center RF frequency in GHz for HPM emitters (NaN for optical lasers).
     */
    FREQUENCY_GHZ(): number;
    /**
     * Nominal output power in kW (NaN when not publicly stated).
     */
    NOMINAL_POWER_KW(): number;
    /**
     * Optical aperture or RF antenna effective diameter, m.
     */
    APERTURE_DIAMETER_M(): number;
    /**
     * Fractional firing duty cycle in [0, 1].
     */
    DUTY_CYCLE(): number;
    /**
     * Thermal- or power-limited burst / pulse count (0 when continuous or not stated).
     */
    MAGAZINE_PULSES(): number;
    /**
     * Minimum effective engagement range, m.
     */
    MIN_RANGE_M(): number;
    /**
     * Maximum effective engagement range, m.
     */
    MAX_RANGE_M(): number;
    /**
     * Nominal atmospheric or weather attenuation sensitivity, dB/km.
     */
    ATMOSPHERIC_EXTINCTION_DB_KM(): number;
    /**
     * Source citation or public-estimate provenance note.
     */
    PROVENANCE_NOTE(): string | null;
    PROVENANCE_NOTE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startWPNDirectedEnergyParams(builder: flatbuffers.Builder): void;
    static addEmitterArchitecture(builder: flatbuffers.Builder, EMITTER_ARCHITECTUREOffset: flatbuffers.Offset): void;
    static addWavelengthNm(builder: flatbuffers.Builder, WAVELENGTH_NM: number): void;
    static addFrequencyGhz(builder: flatbuffers.Builder, FREQUENCY_GHZ: number): void;
    static addNominalPowerKw(builder: flatbuffers.Builder, NOMINAL_POWER_KW: number): void;
    static addApertureDiameterM(builder: flatbuffers.Builder, APERTURE_DIAMETER_M: number): void;
    static addDutyCycle(builder: flatbuffers.Builder, DUTY_CYCLE: number): void;
    static addMagazinePulses(builder: flatbuffers.Builder, MAGAZINE_PULSES: number): void;
    static addMinRangeM(builder: flatbuffers.Builder, MIN_RANGE_M: number): void;
    static addMaxRangeM(builder: flatbuffers.Builder, MAX_RANGE_M: number): void;
    static addAtmosphericExtinctionDbKm(builder: flatbuffers.Builder, ATMOSPHERIC_EXTINCTION_DB_KM: number): void;
    static addProvenanceNote(builder: flatbuffers.Builder, PROVENANCE_NOTEOffset: flatbuffers.Offset): void;
    static endWPNDirectedEnergyParams(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createWPNDirectedEnergyParams(builder: flatbuffers.Builder, EMITTER_ARCHITECTUREOffset: flatbuffers.Offset, WAVELENGTH_NM: number, FREQUENCY_GHZ: number, NOMINAL_POWER_KW: number, APERTURE_DIAMETER_M: number, DUTY_CYCLE: number, MAGAZINE_PULSES: number, MIN_RANGE_M: number, MAX_RANGE_M: number, ATMOSPHERIC_EXTINCTION_DB_KM: number, PROVENANCE_NOTEOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): WPNDirectedEnergyParamsT;
    unpackTo(_o: WPNDirectedEnergyParamsT): void;
}
export declare class WPNDirectedEnergyParamsT implements flatbuffers.IGeneratedObject {
    EMITTER_ARCHITECTURE: string | Uint8Array | null;
    WAVELENGTH_NM: number;
    FREQUENCY_GHZ: number;
    NOMINAL_POWER_KW: number;
    APERTURE_DIAMETER_M: number;
    DUTY_CYCLE: number;
    MAGAZINE_PULSES: number;
    MIN_RANGE_M: number;
    MAX_RANGE_M: number;
    ATMOSPHERIC_EXTINCTION_DB_KM: number;
    PROVENANCE_NOTE: string | Uint8Array | null;
    constructor(EMITTER_ARCHITECTURE?: string | Uint8Array | null, WAVELENGTH_NM?: number, FREQUENCY_GHZ?: number, NOMINAL_POWER_KW?: number, APERTURE_DIAMETER_M?: number, DUTY_CYCLE?: number, MAGAZINE_PULSES?: number, MIN_RANGE_M?: number, MAX_RANGE_M?: number, ATMOSPHERIC_EXTINCTION_DB_KM?: number, PROVENANCE_NOTE?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=WPNDirectedEnergyParams.d.ts.map