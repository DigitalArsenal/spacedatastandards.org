import * as flatbuffers from 'flatbuffers';
/**
 * Orbital / directed-energy / EW engagement envelope parameters.
 */
export declare class WPNEngagementEnvelope implements flatbuffers.IUnpackableObject<WPNEngagementEnvelopeT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): WPNEngagementEnvelope;
    static getRootAsWPNEngagementEnvelope(bb: flatbuffers.ByteBuffer, obj?: WPNEngagementEnvelope): WPNEngagementEnvelope;
    static getSizePrefixedRootAsWPNEngagementEnvelope(bb: flatbuffers.ByteBuffer, obj?: WPNEngagementEnvelope): WPNEngagementEnvelope;
    /**
     * Maximum available delta-V budget in m/s for kinetic or co-orbital interceptors.
     */
    MAX_DELTA_V_MPS(): number;
    /**
     * Directed-energy optical or HPM beam power in watts.
     */
    BEAM_POWER_W(): number;
    /**
     * Optical transmitter aperture diameter in meters.
     */
    APERTURE_M(): number;
    /**
     * Laser wavelength in nanometers (or RF wavelength for HPM).
     */
    WAVELENGTH_NM(): number;
    /**
     * Maximum effective slant range in meters.
     */
    MAX_RANGE_M(): number;
    /**
     * Minimum engagement elevation angle in degrees (ground-based assets).
     */
    MIN_ELEVATION_DEG(): number;
    /**
     * Remaining magazine, interceptors, or charge pulses.
     */
    MAGAZINE_REMAINING(): number;
    /**
     * Rate of fire in rounds or salvos per minute. NaN when not stated.
     */
    RATE_OF_FIRE_RPM(): number;
    /**
     * Turret or beam director slew rate, degrees per second. NaN when not stated.
     */
    SLEW_RATE_DEG_S(): number;
    /**
     * Per-projectile or per-salvo kinetic energy, joules. NaN when not stated.
     */
    PROJECTILE_ENERGY_J(): number;
    static startWPNEngagementEnvelope(builder: flatbuffers.Builder): void;
    static addMaxDeltaVMps(builder: flatbuffers.Builder, MAX_DELTA_V_MPS: number): void;
    static addBeamPowerW(builder: flatbuffers.Builder, BEAM_POWER_W: number): void;
    static addApertureM(builder: flatbuffers.Builder, APERTURE_M: number): void;
    static addWavelengthNm(builder: flatbuffers.Builder, WAVELENGTH_NM: number): void;
    static addMaxRangeM(builder: flatbuffers.Builder, MAX_RANGE_M: number): void;
    static addMinElevationDeg(builder: flatbuffers.Builder, MIN_ELEVATION_DEG: number): void;
    static addMagazineRemaining(builder: flatbuffers.Builder, MAGAZINE_REMAINING: number): void;
    static addRateOfFireRpm(builder: flatbuffers.Builder, RATE_OF_FIRE_RPM: number): void;
    static addSlewRateDegS(builder: flatbuffers.Builder, SLEW_RATE_DEG_S: number): void;
    static addProjectileEnergyJ(builder: flatbuffers.Builder, PROJECTILE_ENERGY_J: number): void;
    static endWPNEngagementEnvelope(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createWPNEngagementEnvelope(builder: flatbuffers.Builder, MAX_DELTA_V_MPS: number, BEAM_POWER_W: number, APERTURE_M: number, WAVELENGTH_NM: number, MAX_RANGE_M: number, MIN_ELEVATION_DEG: number, MAGAZINE_REMAINING: number, RATE_OF_FIRE_RPM: number, SLEW_RATE_DEG_S: number, PROJECTILE_ENERGY_J: number): flatbuffers.Offset;
    unpack(): WPNEngagementEnvelopeT;
    unpackTo(_o: WPNEngagementEnvelopeT): void;
}
export declare class WPNEngagementEnvelopeT implements flatbuffers.IGeneratedObject {
    MAX_DELTA_V_MPS: number;
    BEAM_POWER_W: number;
    APERTURE_M: number;
    WAVELENGTH_NM: number;
    MAX_RANGE_M: number;
    MIN_ELEVATION_DEG: number;
    MAGAZINE_REMAINING: number;
    RATE_OF_FIRE_RPM: number;
    SLEW_RATE_DEG_S: number;
    PROJECTILE_ENERGY_J: number;
    constructor(MAX_DELTA_V_MPS?: number, BEAM_POWER_W?: number, APERTURE_M?: number, WAVELENGTH_NM?: number, MAX_RANGE_M?: number, MIN_ELEVATION_DEG?: number, MAGAZINE_REMAINING?: number, RATE_OF_FIRE_RPM?: number, SLEW_RATE_DEG_S?: number, PROJECTILE_ENERGY_J?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=WPNEngagementEnvelope.d.ts.map