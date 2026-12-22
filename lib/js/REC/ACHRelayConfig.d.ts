import * as flatbuffers from 'flatbuffers';
/**
 * Typed configuration governing a multi-body optical or RF relay access chain
 * evaluation so the result is self-describing and replayable without JSON.
 */
export declare class ACHRelayConfig implements flatbuffers.IUnpackableObject<ACHRelayConfigT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ACHRelayConfig;
    static getRootAsACHRelayConfig(bb: flatbuffers.ByteBuffer, obj?: ACHRelayConfig): ACHRelayConfig;
    static getSizePrefixedRootAsACHRelayConfig(bb: flatbuffers.ByteBuffer, obj?: ACHRelayConfig): ACHRelayConfig;
    /**
     * ISO-8601 UTC epoch anchor for STUDY_START_S, STUDY_END_S, and interval times.
     */
    EPOCH_UTC(): string | null;
    EPOCH_UTC(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Sampling step size used for coarse search before root refinement, seconds.
     */
    STEP_SECONDS(): number;
    /**
     * Optical carrier wavelength in nanometers (e.g., 1550.0); 0 when non-optical or unset.
     */
    WAVELENGTH_NM(): number;
    /**
     * Minimum surface horizon elevation mask in degrees.
     */
    MIN_ELEVATION_DEG(): number;
    /**
     * Maximum permitted single-hop slant range in km; 0 when unconstrained.
     */
    MAX_SLANT_RANGE_KM(): number;
    /**
     * Minimum required link margin in dB for an interval to qualify as usable.
     */
    MIN_MARGIN_DB(): number;
    /**
     * Minimum required 3D pairwise inter-satellite separation in km; 0 when unchecked.
     */
    MIN_SEPARATION_KM(): number;
    /**
     * Minimum required angular pairwise separation in degrees; 0 when unchecked.
     */
    MIN_SEPARATION_DEG(): number;
    /**
     * NAIF integer body codes checked for line-of-sight occultation (e.g., [301, 399]).
     */
    OCCULTING_BODY_NAIF_IDS(index: number): number | null;
    occultingBodyNaifIdsLength(): number;
    occultingBodyNaifIdsArray(): Int32Array | null;
    /**
     * True when every hop in the chain is evaluated as an optical laser link.
     */
    OPTICAL_ONLY(): boolean;
    /**
     * True when handover scheduling requires make-before-break overlap.
     */
    MAKE_BEFORE_BREAK(): boolean;
    static startACHRelayConfig(builder: flatbuffers.Builder): void;
    static addEpochUtc(builder: flatbuffers.Builder, EPOCH_UTCOffset: flatbuffers.Offset): void;
    static addStepSeconds(builder: flatbuffers.Builder, STEP_SECONDS: number): void;
    static addWavelengthNm(builder: flatbuffers.Builder, WAVELENGTH_NM: number): void;
    static addMinElevationDeg(builder: flatbuffers.Builder, MIN_ELEVATION_DEG: number): void;
    static addMaxSlantRangeKm(builder: flatbuffers.Builder, MAX_SLANT_RANGE_KM: number): void;
    static addMinMarginDb(builder: flatbuffers.Builder, MIN_MARGIN_DB: number): void;
    static addMinSeparationKm(builder: flatbuffers.Builder, MIN_SEPARATION_KM: number): void;
    static addMinSeparationDeg(builder: flatbuffers.Builder, MIN_SEPARATION_DEG: number): void;
    static addOccultingBodyNaifIds(builder: flatbuffers.Builder, OCCULTING_BODY_NAIF_IDSOffset: flatbuffers.Offset): void;
    static createOccultingBodyNaifIdsVector(builder: flatbuffers.Builder, data: number[] | Int32Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createOccultingBodyNaifIdsVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startOccultingBodyNaifIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addOpticalOnly(builder: flatbuffers.Builder, OPTICAL_ONLY: boolean): void;
    static addMakeBeforeBreak(builder: flatbuffers.Builder, MAKE_BEFORE_BREAK: boolean): void;
    static endACHRelayConfig(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createACHRelayConfig(builder: flatbuffers.Builder, EPOCH_UTCOffset: flatbuffers.Offset, STEP_SECONDS: number, WAVELENGTH_NM: number, MIN_ELEVATION_DEG: number, MAX_SLANT_RANGE_KM: number, MIN_MARGIN_DB: number, MIN_SEPARATION_KM: number, MIN_SEPARATION_DEG: number, OCCULTING_BODY_NAIF_IDSOffset: flatbuffers.Offset, OPTICAL_ONLY: boolean, MAKE_BEFORE_BREAK: boolean): flatbuffers.Offset;
    unpack(): ACHRelayConfigT;
    unpackTo(_o: ACHRelayConfigT): void;
}
export declare class ACHRelayConfigT implements flatbuffers.IGeneratedObject {
    EPOCH_UTC: string | Uint8Array | null;
    STEP_SECONDS: number;
    WAVELENGTH_NM: number;
    MIN_ELEVATION_DEG: number;
    MAX_SLANT_RANGE_KM: number;
    MIN_MARGIN_DB: number;
    MIN_SEPARATION_KM: number;
    MIN_SEPARATION_DEG: number;
    OCCULTING_BODY_NAIF_IDS: (number)[];
    OPTICAL_ONLY: boolean;
    MAKE_BEFORE_BREAK: boolean;
    constructor(EPOCH_UTC?: string | Uint8Array | null, STEP_SECONDS?: number, WAVELENGTH_NM?: number, MIN_ELEVATION_DEG?: number, MAX_SLANT_RANGE_KM?: number, MIN_MARGIN_DB?: number, MIN_SEPARATION_KM?: number, MIN_SEPARATION_DEG?: number, OCCULTING_BODY_NAIF_IDS?: (number)[], OPTICAL_ONLY?: boolean, MAKE_BEFORE_BREAK?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ACHRelayConfig.d.ts.map