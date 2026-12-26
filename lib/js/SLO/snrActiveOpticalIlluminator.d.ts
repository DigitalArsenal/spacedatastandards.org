import * as flatbuffers from 'flatbuffers';
/**
 * A lamp or laser that lights what an optical sensor looks at, such as a target in Earth's
 * shadow. NaN means not stated.
 */
export declare class snrActiveOpticalIlluminator implements flatbuffers.IUnpackableObject<snrActiveOpticalIlluminatorT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): snrActiveOpticalIlluminator;
    static getRootAssnrActiveOpticalIlluminator(bb: flatbuffers.ByteBuffer, obj?: snrActiveOpticalIlluminator): snrActiveOpticalIlluminator;
    static getSizePrefixedRootAssnrActiveOpticalIlluminator(bb: flatbuffers.ByteBuffer, obj?: snrActiveOpticalIlluminator): snrActiveOpticalIlluminator;
    /**
     * Band as the source names it, e.g. "NIR" or "visible, broadband"
     */
    WAVELENGTH_BAND(): string | null;
    WAVELENGTH_BAND(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Center wavelength, nm
     */
    CENTER_WAVELENGTH_NM(): number;
    /**
     * Radiant intensity on the beam's axis, W/sr
     */
    RADIANT_INTENSITY_W_SR(): number;
    /**
     * Luminous flux, lm
     */
    LUMINOUS_FLUX_LM(): number;
    /**
     * Half of the beam's full angle, degrees
     */
    BEAM_HALF_ANGLE_DEG(): number;
    /**
     * Direction of the beam from the sensor's boresight, degrees in azimuth and elevation
     */
    BORESIGHT_OFFSET_AZ_DEG(): number;
    BORESIGHT_OFFSET_EL_DEG(): number;
    /**
     * Highest optical power, W
     */
    PEAK_POWER_W(): number;
    /**
     * Mean optical power, W
     */
    AVG_POWER_W(): number;
    /**
     * Share of the time it is on, from 0 to 1
     */
    DUTY_CYCLE(): number;
    /**
     * True when the illuminator is inferred, not stated by its owner or seen
     */
    HYPOTHESIZED(): boolean;
    static startsnrActiveOpticalIlluminator(builder: flatbuffers.Builder): void;
    static addWavelengthBand(builder: flatbuffers.Builder, WAVELENGTH_BANDOffset: flatbuffers.Offset): void;
    static addCenterWavelengthNm(builder: flatbuffers.Builder, CENTER_WAVELENGTH_NM: number): void;
    static addRadiantIntensityWSr(builder: flatbuffers.Builder, RADIANT_INTENSITY_W_SR: number): void;
    static addLuminousFluxLm(builder: flatbuffers.Builder, LUMINOUS_FLUX_LM: number): void;
    static addBeamHalfAngleDeg(builder: flatbuffers.Builder, BEAM_HALF_ANGLE_DEG: number): void;
    static addBoresightOffsetAzDeg(builder: flatbuffers.Builder, BORESIGHT_OFFSET_AZ_DEG: number): void;
    static addBoresightOffsetElDeg(builder: flatbuffers.Builder, BORESIGHT_OFFSET_EL_DEG: number): void;
    static addPeakPowerW(builder: flatbuffers.Builder, PEAK_POWER_W: number): void;
    static addAvgPowerW(builder: flatbuffers.Builder, AVG_POWER_W: number): void;
    static addDutyCycle(builder: flatbuffers.Builder, DUTY_CYCLE: number): void;
    static addHypothesized(builder: flatbuffers.Builder, HYPOTHESIZED: boolean): void;
    static endsnrActiveOpticalIlluminator(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createsnrActiveOpticalIlluminator(builder: flatbuffers.Builder, WAVELENGTH_BANDOffset: flatbuffers.Offset, CENTER_WAVELENGTH_NM: number, RADIANT_INTENSITY_W_SR: number, LUMINOUS_FLUX_LM: number, BEAM_HALF_ANGLE_DEG: number, BORESIGHT_OFFSET_AZ_DEG: number, BORESIGHT_OFFSET_EL_DEG: number, PEAK_POWER_W: number, AVG_POWER_W: number, DUTY_CYCLE: number, HYPOTHESIZED: boolean): flatbuffers.Offset;
    unpack(): snrActiveOpticalIlluminatorT;
    unpackTo(_o: snrActiveOpticalIlluminatorT): void;
}
export declare class snrActiveOpticalIlluminatorT implements flatbuffers.IGeneratedObject {
    WAVELENGTH_BAND: string | Uint8Array | null;
    CENTER_WAVELENGTH_NM: number;
    RADIANT_INTENSITY_W_SR: number;
    LUMINOUS_FLUX_LM: number;
    BEAM_HALF_ANGLE_DEG: number;
    BORESIGHT_OFFSET_AZ_DEG: number;
    BORESIGHT_OFFSET_EL_DEG: number;
    PEAK_POWER_W: number;
    AVG_POWER_W: number;
    DUTY_CYCLE: number;
    HYPOTHESIZED: boolean;
    constructor(WAVELENGTH_BAND?: string | Uint8Array | null, CENTER_WAVELENGTH_NM?: number, RADIANT_INTENSITY_W_SR?: number, LUMINOUS_FLUX_LM?: number, BEAM_HALF_ANGLE_DEG?: number, BORESIGHT_OFFSET_AZ_DEG?: number, BORESIGHT_OFFSET_EL_DEG?: number, PEAK_POWER_W?: number, AVG_POWER_W?: number, DUTY_CYCLE?: number, HYPOTHESIZED?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=snrActiveOpticalIlluminator.d.ts.map