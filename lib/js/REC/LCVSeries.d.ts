import * as flatbuffers from 'flatbuffers';
import { lcvFluxKind } from './lcvFluxKind.js';
/**
 * One curve: rows sharing band, field, aperture and reduction. Every column
 * is either empty (not supplied) or as long as TIME_JD; CAMERAS is the list
 * CAMERA_INDEX points into. NaN: not stated.
 */
export declare class LCVSeries implements flatbuffers.IUnpackableObject<LCVSeriesT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): LCVSeries;
    static getRootAsLCVSeries(bb: flatbuffers.ByteBuffer, obj?: LCVSeries): LCVSeries;
    static getSizePrefixedRootAsLCVSeries(bb: flatbuffers.ByteBuffer, obj?: LCVSeries): LCVSeries;
    /**
     * Band identifier; resolves to a `$PHB` BAND_ID.
     */
    BAND_ID(): string | null;
    BAND_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * What the brightness measures.
     */
    FLUX_KIND(): lcvFluxKind;
    /**
     * Reduction or product as the source names it, e.g. "reduced", "sub", "PDCSAP".
     */
    PRODUCT(): string | null;
    PRODUCT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Survey field or observing sector, as the source names it.
     */
    FIELD(): string | null;
    FIELD(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Photometric aperture, as the source names it.
     */
    APERTURE(): string | null;
    APERTURE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Mid-exposure time, Julian Date (days), in the record's TIME_SYSTEM at its TIME_REFERENCE.
     */
    TIME_JD(index: number): number | null;
    timeJdLength(): number;
    timeJdArray(): Float64Array | null;
    /**
     * The same instants as the observer's Julian Date (days), UTC, when TIME_JD is stated otherwise.
     */
    TIME_UTC_JD(index: number): number | null;
    timeUtcJdLength(): number;
    timeUtcJdArray(): Float64Array | null;
    /**
     * Magnitude in the band's system; NaN when not detected.
     */
    MAG(index: number): number | null;
    magLength(): number;
    magArray(): Float64Array | null;
    /**
     * One-sigma uncertainty of MAG (magnitudes).
     */
    MAG_UNC(index: number): number | null;
    magUncLength(): number;
    magUncArray(): Float64Array | null;
    /**
     * Limiting magnitude of the exposure at LIMIT_SIGMA, whether or not detected.
     */
    LIMIT_MAG(index: number): number | null;
    limitMagLength(): number;
    limitMagArray(): Float64Array | null;
    /**
     * Flux density, janskys.
     */
    FLUX_DENSITY_JY(index: number): number | null;
    fluxDensityJyLength(): number;
    fluxDensityJyArray(): Float64Array | null;
    /**
     * One-sigma uncertainty of FLUX_DENSITY_JY, janskys.
     */
    FLUX_DENSITY_UNC_JY(index: number): number | null;
    fluxDensityUncJyLength(): number;
    fluxDensityUncJyArray(): Float64Array | null;
    /**
     * Detected count rate, counts s-1.
     */
    COUNT_RATE_PER_S(index: number): number | null;
    countRatePerSLength(): number;
    countRatePerSArray(): Float64Array | null;
    /**
     * One-sigma uncertainty of COUNT_RATE_PER_S, counts s-1.
     */
    COUNT_RATE_UNC_PER_S(index: number): number | null;
    countRateUncPerSLength(): number;
    countRateUncPerSArray(): Float64Array | null;
    /**
     * True when the source reports a detection.
     */
    DETECTED(index: number): boolean | null;
    detectedLength(): number;
    detectedArray(): Int8Array | null;
    /**
     * Source quality mask; a set bit is a raised warning.
     */
    QUALITY(index: number): number | null;
    qualityLength(): number;
    qualityArray(): Uint32Array | null;
    /**
     * Bits of QUALITY whose checks were run.
     */
    QUALITY_KNOWN_MASK(index: number): number | null;
    qualityKnownMaskLength(): number;
    qualityKnownMaskArray(): Uint32Array | null;
    /**
     * Second source mask for moving-target extraction.
     */
    MOVING_QUALITY(index: number): number | null;
    movingQualityLength(): number;
    movingQualityArray(): Uint32Array | null;
    /**
     * Index of each row's camera in CAMERAS.
     */
    CAMERA_INDEX(index: number): number | null;
    cameraIndexLength(): number;
    cameraIndexArray(): Uint16Array | null;
    /**
     * Camera names as the source states them.
     */
    CAMERAS(index: number): string;
    CAMERAS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    camerasLength(): number;
    /**
     * Source image number, unique within its camera.
     */
    IMAGE_NUMBER(index: number): number | null;
    imageNumberLength(): number;
    imageNumberArray(): Uint32Array | null;
    /**
     * Right ascension of a moving target at which the row was measured, degrees, ICRS.
     */
    RA(index: number): number | null;
    raLength(): number;
    raArray(): Float64Array | null;
    /**
     * Declination of a moving target at which the row was measured, degrees, ICRS.
     */
    DEC(index: number): number | null;
    decLength(): number;
    decArray(): Float64Array | null;
    /**
     * Distance from the Sun to the target, AU.
     */
    HELIOCENTRIC_DISTANCE_AU(index: number): number | null;
    heliocentricDistanceAuLength(): number;
    heliocentricDistanceAuArray(): Float64Array | null;
    /**
     * Distance from the observer to the target, AU.
     */
    OBSERVER_DISTANCE_AU(index: number): number | null;
    observerDistanceAuLength(): number;
    observerDistanceAuArray(): Float64Array | null;
    /**
     * Sun-target-observer angle, degrees.
     */
    SOLAR_PHASE_ANGLE(index: number): number | null;
    solarPhaseAngleLength(): number;
    solarPhaseAngleArray(): Float64Array | null;
    /**
     * Time the measured light left the target, Julian Date (days), TDB,
     * whatever the record's TIME_SYSTEM.
     */
    EMISSION_TIME_JD(index: number): number | null;
    emissionTimeJdLength(): number;
    emissionTimeJdArray(): Float64Array | null;
    /**
     * True when the row passes the source's own rule for recommended rows.
     */
    RECOMMENDED(index: number): boolean | null;
    recommendedLength(): number;
    recommendedArray(): Int8Array | null;
    /**
     * Brightness divided by the curve's own normal level, near 1.0 outside events (QLP
     * KSPSAP, or SPOC PDCSAP divided by its median). It implies no zero point: a
     * calibrated brightness is MAG or FLUX_DENSITY_JY.
     */
    RELATIVE_FLUX(index: number): number | null;
    relativeFluxLength(): number;
    relativeFluxArray(): Float64Array | null;
    /**
     * One-sigma uncertainty of RELATIVE_FLUX.
     */
    RELATIVE_FLUX_UNC(index: number): number | null;
    relativeFluxUncLength(): number;
    relativeFluxUncArray(): Float64Array | null;
    static startLCVSeries(builder: flatbuffers.Builder): void;
    static addBandId(builder: flatbuffers.Builder, BAND_IDOffset: flatbuffers.Offset): void;
    static addFluxKind(builder: flatbuffers.Builder, FLUX_KIND: lcvFluxKind): void;
    static addProduct(builder: flatbuffers.Builder, PRODUCTOffset: flatbuffers.Offset): void;
    static addField(builder: flatbuffers.Builder, FIELDOffset: flatbuffers.Offset): void;
    static addAperture(builder: flatbuffers.Builder, APERTUREOffset: flatbuffers.Offset): void;
    static addTimeJd(builder: flatbuffers.Builder, TIME_JDOffset: flatbuffers.Offset): void;
    static createTimeJdVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createTimeJdVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startTimeJdVector(builder: flatbuffers.Builder, numElems: number): void;
    static addTimeUtcJd(builder: flatbuffers.Builder, TIME_UTC_JDOffset: flatbuffers.Offset): void;
    static createTimeUtcJdVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createTimeUtcJdVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startTimeUtcJdVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMag(builder: flatbuffers.Builder, MAGOffset: flatbuffers.Offset): void;
    static createMagVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createMagVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startMagVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMagUnc(builder: flatbuffers.Builder, MAG_UNCOffset: flatbuffers.Offset): void;
    static createMagUncVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createMagUncVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startMagUncVector(builder: flatbuffers.Builder, numElems: number): void;
    static addLimitMag(builder: flatbuffers.Builder, LIMIT_MAGOffset: flatbuffers.Offset): void;
    static createLimitMagVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createLimitMagVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startLimitMagVector(builder: flatbuffers.Builder, numElems: number): void;
    static addFluxDensityJy(builder: flatbuffers.Builder, FLUX_DENSITY_JYOffset: flatbuffers.Offset): void;
    static createFluxDensityJyVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createFluxDensityJyVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startFluxDensityJyVector(builder: flatbuffers.Builder, numElems: number): void;
    static addFluxDensityUncJy(builder: flatbuffers.Builder, FLUX_DENSITY_UNC_JYOffset: flatbuffers.Offset): void;
    static createFluxDensityUncJyVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createFluxDensityUncJyVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startFluxDensityUncJyVector(builder: flatbuffers.Builder, numElems: number): void;
    static addCountRatePerS(builder: flatbuffers.Builder, COUNT_RATE_PER_SOffset: flatbuffers.Offset): void;
    static createCountRatePerSVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createCountRatePerSVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startCountRatePerSVector(builder: flatbuffers.Builder, numElems: number): void;
    static addCountRateUncPerS(builder: flatbuffers.Builder, COUNT_RATE_UNC_PER_SOffset: flatbuffers.Offset): void;
    static createCountRateUncPerSVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createCountRateUncPerSVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startCountRateUncPerSVector(builder: flatbuffers.Builder, numElems: number): void;
    static addDetected(builder: flatbuffers.Builder, DETECTEDOffset: flatbuffers.Offset): void;
    static createDetectedVector(builder: flatbuffers.Builder, data: boolean[]): flatbuffers.Offset;
    static startDetectedVector(builder: flatbuffers.Builder, numElems: number): void;
    static addQuality(builder: flatbuffers.Builder, QUALITYOffset: flatbuffers.Offset): void;
    static createQualityVector(builder: flatbuffers.Builder, data: number[] | Uint32Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createQualityVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startQualityVector(builder: flatbuffers.Builder, numElems: number): void;
    static addQualityKnownMask(builder: flatbuffers.Builder, QUALITY_KNOWN_MASKOffset: flatbuffers.Offset): void;
    static createQualityKnownMaskVector(builder: flatbuffers.Builder, data: number[] | Uint32Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createQualityKnownMaskVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startQualityKnownMaskVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMovingQuality(builder: flatbuffers.Builder, MOVING_QUALITYOffset: flatbuffers.Offset): void;
    static createMovingQualityVector(builder: flatbuffers.Builder, data: number[] | Uint32Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createMovingQualityVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startMovingQualityVector(builder: flatbuffers.Builder, numElems: number): void;
    static addCameraIndex(builder: flatbuffers.Builder, CAMERA_INDEXOffset: flatbuffers.Offset): void;
    static createCameraIndexVector(builder: flatbuffers.Builder, data: number[] | Uint16Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createCameraIndexVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startCameraIndexVector(builder: flatbuffers.Builder, numElems: number): void;
    static addCameras(builder: flatbuffers.Builder, CAMERASOffset: flatbuffers.Offset): void;
    static createCamerasVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startCamerasVector(builder: flatbuffers.Builder, numElems: number): void;
    static addImageNumber(builder: flatbuffers.Builder, IMAGE_NUMBEROffset: flatbuffers.Offset): void;
    static createImageNumberVector(builder: flatbuffers.Builder, data: number[] | Uint32Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createImageNumberVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startImageNumberVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRa(builder: flatbuffers.Builder, RAOffset: flatbuffers.Offset): void;
    static createRaVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createRaVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startRaVector(builder: flatbuffers.Builder, numElems: number): void;
    static addDec(builder: flatbuffers.Builder, DECOffset: flatbuffers.Offset): void;
    static createDecVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createDecVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startDecVector(builder: flatbuffers.Builder, numElems: number): void;
    static addHeliocentricDistanceAu(builder: flatbuffers.Builder, HELIOCENTRIC_DISTANCE_AUOffset: flatbuffers.Offset): void;
    static createHeliocentricDistanceAuVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createHeliocentricDistanceAuVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startHeliocentricDistanceAuVector(builder: flatbuffers.Builder, numElems: number): void;
    static addObserverDistanceAu(builder: flatbuffers.Builder, OBSERVER_DISTANCE_AUOffset: flatbuffers.Offset): void;
    static createObserverDistanceAuVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createObserverDistanceAuVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startObserverDistanceAuVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSolarPhaseAngle(builder: flatbuffers.Builder, SOLAR_PHASE_ANGLEOffset: flatbuffers.Offset): void;
    static createSolarPhaseAngleVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createSolarPhaseAngleVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startSolarPhaseAngleVector(builder: flatbuffers.Builder, numElems: number): void;
    static addEmissionTimeJd(builder: flatbuffers.Builder, EMISSION_TIME_JDOffset: flatbuffers.Offset): void;
    static createEmissionTimeJdVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createEmissionTimeJdVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startEmissionTimeJdVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRecommended(builder: flatbuffers.Builder, RECOMMENDEDOffset: flatbuffers.Offset): void;
    static createRecommendedVector(builder: flatbuffers.Builder, data: boolean[]): flatbuffers.Offset;
    static startRecommendedVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRelativeFlux(builder: flatbuffers.Builder, RELATIVE_FLUXOffset: flatbuffers.Offset): void;
    static createRelativeFluxVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createRelativeFluxVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startRelativeFluxVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRelativeFluxUnc(builder: flatbuffers.Builder, RELATIVE_FLUX_UNCOffset: flatbuffers.Offset): void;
    static createRelativeFluxUncVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createRelativeFluxUncVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startRelativeFluxUncVector(builder: flatbuffers.Builder, numElems: number): void;
    static endLCVSeries(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createLCVSeries(builder: flatbuffers.Builder, BAND_IDOffset: flatbuffers.Offset, FLUX_KIND: lcvFluxKind, PRODUCTOffset: flatbuffers.Offset, FIELDOffset: flatbuffers.Offset, APERTUREOffset: flatbuffers.Offset, TIME_JDOffset: flatbuffers.Offset, TIME_UTC_JDOffset: flatbuffers.Offset, MAGOffset: flatbuffers.Offset, MAG_UNCOffset: flatbuffers.Offset, LIMIT_MAGOffset: flatbuffers.Offset, FLUX_DENSITY_JYOffset: flatbuffers.Offset, FLUX_DENSITY_UNC_JYOffset: flatbuffers.Offset, COUNT_RATE_PER_SOffset: flatbuffers.Offset, COUNT_RATE_UNC_PER_SOffset: flatbuffers.Offset, DETECTEDOffset: flatbuffers.Offset, QUALITYOffset: flatbuffers.Offset, QUALITY_KNOWN_MASKOffset: flatbuffers.Offset, MOVING_QUALITYOffset: flatbuffers.Offset, CAMERA_INDEXOffset: flatbuffers.Offset, CAMERASOffset: flatbuffers.Offset, IMAGE_NUMBEROffset: flatbuffers.Offset, RAOffset: flatbuffers.Offset, DECOffset: flatbuffers.Offset, HELIOCENTRIC_DISTANCE_AUOffset: flatbuffers.Offset, OBSERVER_DISTANCE_AUOffset: flatbuffers.Offset, SOLAR_PHASE_ANGLEOffset: flatbuffers.Offset, EMISSION_TIME_JDOffset: flatbuffers.Offset, RECOMMENDEDOffset: flatbuffers.Offset, RELATIVE_FLUXOffset: flatbuffers.Offset, RELATIVE_FLUX_UNCOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): LCVSeriesT;
    unpackTo(_o: LCVSeriesT): void;
}
export declare class LCVSeriesT implements flatbuffers.IGeneratedObject {
    BAND_ID: string | Uint8Array | null;
    FLUX_KIND: lcvFluxKind;
    PRODUCT: string | Uint8Array | null;
    FIELD: string | Uint8Array | null;
    APERTURE: string | Uint8Array | null;
    TIME_JD: (number)[];
    TIME_UTC_JD: (number)[];
    MAG: (number)[];
    MAG_UNC: (number)[];
    LIMIT_MAG: (number)[];
    FLUX_DENSITY_JY: (number)[];
    FLUX_DENSITY_UNC_JY: (number)[];
    COUNT_RATE_PER_S: (number)[];
    COUNT_RATE_UNC_PER_S: (number)[];
    DETECTED: (boolean)[];
    QUALITY: (number)[];
    QUALITY_KNOWN_MASK: (number)[];
    MOVING_QUALITY: (number)[];
    CAMERA_INDEX: (number)[];
    CAMERAS: (string)[];
    IMAGE_NUMBER: (number)[];
    RA: (number)[];
    DEC: (number)[];
    HELIOCENTRIC_DISTANCE_AU: (number)[];
    OBSERVER_DISTANCE_AU: (number)[];
    SOLAR_PHASE_ANGLE: (number)[];
    EMISSION_TIME_JD: (number)[];
    RECOMMENDED: (boolean)[];
    RELATIVE_FLUX: (number)[];
    RELATIVE_FLUX_UNC: (number)[];
    constructor(BAND_ID?: string | Uint8Array | null, FLUX_KIND?: lcvFluxKind, PRODUCT?: string | Uint8Array | null, FIELD?: string | Uint8Array | null, APERTURE?: string | Uint8Array | null, TIME_JD?: (number)[], TIME_UTC_JD?: (number)[], MAG?: (number)[], MAG_UNC?: (number)[], LIMIT_MAG?: (number)[], FLUX_DENSITY_JY?: (number)[], FLUX_DENSITY_UNC_JY?: (number)[], COUNT_RATE_PER_S?: (number)[], COUNT_RATE_UNC_PER_S?: (number)[], DETECTED?: (boolean)[], QUALITY?: (number)[], QUALITY_KNOWN_MASK?: (number)[], MOVING_QUALITY?: (number)[], CAMERA_INDEX?: (number)[], CAMERAS?: (string)[], IMAGE_NUMBER?: (number)[], RA?: (number)[], DEC?: (number)[], HELIOCENTRIC_DISTANCE_AU?: (number)[], OBSERVER_DISTANCE_AU?: (number)[], SOLAR_PHASE_ANGLE?: (number)[], EMISSION_TIME_JD?: (number)[], RECOMMENDED?: (boolean)[], RELATIVE_FLUX?: (number)[], RELATIVE_FLUX_UNC?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=LCVSeries.d.ts.map