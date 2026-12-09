import * as flatbuffers from 'flatbuffers';
import { PVN, PVNT } from './PVN.js';
import { bftCoordinateFrame } from './bftCoordinateFrame.js';
import { bftFeatureClass } from './bftFeatureClass.js';
import { bftGeometryType } from './bftGeometryType.js';
import { bftImportanceTier } from './bftImportanceTier.js';
import { bftTemporalMode } from './bftTemporalMode.js';
/**
 * Body Feature
 */
export declare class BFT implements flatbuffers.IUnpackableObject<BFTT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): BFT;
    static getRootAsBFT(bb: flatbuffers.ByteBuffer, obj?: BFT): BFT;
    static getSizePrefixedRootAsBFT(bb: flatbuffers.ByteBuffer, obj?: BFT): BFT;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Canonical unique identifier (e.g., "iau:301:tycho", "iau:499:olympus-mons", "juno:599:grs").
     */
    FEATURE_ID(): string;
    FEATURE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * NAIF integer code of the central body (e.g., 399 Earth, 301 Moon, 499 Mars, 599 Jupiter).
     */
    NAIF_ID(): number;
    /**
     * Human-readable body name (e.g., "Moon", "Mars", "Jupiter").
     */
    BODY_NAME(): string | null;
    BODY_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Canonical display name of the feature (e.g., "Tycho", "Olympus Mons", "Great Red Spot").
     */
    NAME(): string;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * UI category grouping under MAJOR FEATURES (e.g., "MARIA & BASINS", "MAJOR CRATERS", "LANDING SITES").
     */
    CATEGORY_LABEL(): string | null;
    CATEGORY_LABEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Semantic class of this feature.
     */
    FEATURE_CLASS(): bftFeatureClass;
    /**
     * Display importance tier for LOD hydration.
     */
    TIER(): bftImportanceTier;
    /**
     * Body-fixed coordinate frame for anchor and vertex coordinates.
     */
    COORDINATE_SYSTEM(): bftCoordinateFrame;
    /**
     * Geometric representation for surface rendering.
     */
    GEOMETRY_KIND(): bftGeometryType;
    /**
     * Static or time-evolving lifecycle.
     */
    TEMPORAL_MODE(): bftTemporalMode;
    /**
     * Center or anchor latitude in COORDINATE_SYSTEM, degrees north positive.
     */
    LATITUDE_DEG(): number;
    /**
     * Center or anchor longitude in COORDINATE_SYSTEM, degrees.
     */
    LONGITUDE_DEG(): number;
    /**
     * Center or anchor altitude above body reference ellipsoid, meters; meaningful when HAS_ALTITUDE_M.
     */
    ALTITUDE_M(): number;
    /**
     * True when ALTITUDE_M is populated.
     */
    HAS_ALTITUDE_M(): boolean;
    /**
     * Feature diameter or characteristic span, kilometers; meaningful when HAS_DIAMETER_KM.
     */
    DIAMETER_KM(): number;
    /**
     * True when DIAMETER_KM is populated.
     */
    HAS_DIAMETER_KM(): boolean;
    /**
     * Feature surface area, square kilometers; meaningful when HAS_AREA_KM2.
     */
    AREA_KM2(): number;
    /**
     * True when AREA_KM2 is populated.
     */
    HAS_AREA_KM2(): boolean;
    /**
     * Inner radius for ANNULUS ring features, kilometers.
     */
    INNER_RADIUS_KM(): number;
    /**
     * Outer radius for ANNULUS ring features, kilometers.
     */
    OUTER_RADIUS_KM(): number;
    /**
     * True when INNER_RADIUS_KM and OUTER_RADIUS_KM are populated.
     */
    HAS_ANNULUS_RADII_KM(): boolean;
    /**
     * Longitudinal drift rate for evolving atmospheric features, degrees per day.
     */
    DRIFT_RATE_DEG_DAY(): number;
    /**
     * True when DRIFT_RATE_DEG_DAY is populated.
     */
    HAS_DRIFT_RATE(): boolean;
    /**
     * Reference epoch for evolving or observed features, RFC 3339 UTC.
     */
    EPOCH(): string | null;
    EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Start of validity window for evolving features, RFC 3339 UTC.
     */
    VALID_FROM(): string | null;
    VALID_FROM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * End of validity window for evolving features, RFC 3339 UTC.
     */
    VALID_UNTIL(): string | null;
    VALID_UNTIL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional suggested display accent hex color (e.g., "#ff9a52").
     */
    DEFAULT_COLOR_HEX(): string | null;
    DEFAULT_COLOR_HEX(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional paired raster product or imagery lane identifier for COMPOSITE Atlas mode.
     */
    PAIRED_IMAGERY_ID(): string | null;
    PAIRED_IMAGERY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Verbatim IAU/USGS feature descriptor or mission class token (e.g., "Crater", "Crewed landing site").
     */
    IAU_DESCRIPTOR(): string | null;
    IAU_DESCRIPTOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Concise provenance-backed summary shown in the feature inspector.
     */
    DESCRIPTION(): string | null;
    DESCRIPTION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * CID of the original source bytes this record was derived from.
     */
    SOURCE_CID(): string | null;
    SOURCE_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * SHA-256 of the original source bytes, lowercase hex.
     */
    SOURCE_DIGEST(): string | null;
    SOURCE_DIGEST(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * When the source bytes were retrieved, RFC 3339 UTC.
     */
    RETRIEVED_AT(): string | null;
    RETRIEVED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Alternative names and mission aliases for search matching.
     */
    ALIASES(index: number): string;
    ALIASES(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    aliasesLength(): number;
    /**
     * Optional explicit polygon or polyline vertex longitudes in COORDINATE_SYSTEM, degrees.
     */
    LONGITUDES_DEG(index: number): number | null;
    longitudesDegLength(): number;
    longitudesDegArray(): Float64Array | null;
    /**
     * Optional explicit polygon or polyline vertex latitudes in COORDINATE_SYSTEM, degrees.
     */
    LATITUDES_DEG(index: number): number | null;
    latitudesDegLength(): number;
    latitudesDegArray(): Float64Array | null;
    /**
     * Optional per-vertex altitudes above reference ellipsoid, meters.
     */
    ALTITUDES_M(index: number): number | null;
    altitudesMLength(): number;
    altitudesMArray(): Float64Array | null;
    /**
     * Starting vertex index of each ring or segment; empty means a single ring/segment from 0.
     */
    RING_OFFSETS(index: number): number | null;
    ringOffsetsLength(): number;
    ringOffsetsArray(): Uint32Array | null;
    /**
     * Per-record source, provider, software, license terms, and lineage.
     */
    PROVENANCE(obj?: PVN): PVN | null;
    static startBFT(builder: flatbuffers.Builder): void;
    static addFeatureId(builder: flatbuffers.Builder, FEATURE_IDOffset: flatbuffers.Offset): void;
    static addNaifId(builder: flatbuffers.Builder, NAIF_ID: number): void;
    static addBodyName(builder: flatbuffers.Builder, BODY_NAMEOffset: flatbuffers.Offset): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addCategoryLabel(builder: flatbuffers.Builder, CATEGORY_LABELOffset: flatbuffers.Offset): void;
    static addFeatureClass(builder: flatbuffers.Builder, FEATURE_CLASS: bftFeatureClass): void;
    static addTier(builder: flatbuffers.Builder, TIER: bftImportanceTier): void;
    static addCoordinateSystem(builder: flatbuffers.Builder, COORDINATE_SYSTEM: bftCoordinateFrame): void;
    static addGeometryKind(builder: flatbuffers.Builder, GEOMETRY_KIND: bftGeometryType): void;
    static addTemporalMode(builder: flatbuffers.Builder, TEMPORAL_MODE: bftTemporalMode): void;
    static addLatitudeDeg(builder: flatbuffers.Builder, LATITUDE_DEG: number): void;
    static addLongitudeDeg(builder: flatbuffers.Builder, LONGITUDE_DEG: number): void;
    static addAltitudeM(builder: flatbuffers.Builder, ALTITUDE_M: number): void;
    static addHasAltitudeM(builder: flatbuffers.Builder, HAS_ALTITUDE_M: boolean): void;
    static addDiameterKm(builder: flatbuffers.Builder, DIAMETER_KM: number): void;
    static addHasDiameterKm(builder: flatbuffers.Builder, HAS_DIAMETER_KM: boolean): void;
    static addAreaKm2(builder: flatbuffers.Builder, AREA_KM2: number): void;
    static addHasAreaKm2(builder: flatbuffers.Builder, HAS_AREA_KM2: boolean): void;
    static addInnerRadiusKm(builder: flatbuffers.Builder, INNER_RADIUS_KM: number): void;
    static addOuterRadiusKm(builder: flatbuffers.Builder, OUTER_RADIUS_KM: number): void;
    static addHasAnnulusRadiiKm(builder: flatbuffers.Builder, HAS_ANNULUS_RADII_KM: boolean): void;
    static addDriftRateDegDay(builder: flatbuffers.Builder, DRIFT_RATE_DEG_DAY: number): void;
    static addHasDriftRate(builder: flatbuffers.Builder, HAS_DRIFT_RATE: boolean): void;
    static addEpoch(builder: flatbuffers.Builder, EPOCHOffset: flatbuffers.Offset): void;
    static addValidFrom(builder: flatbuffers.Builder, VALID_FROMOffset: flatbuffers.Offset): void;
    static addValidUntil(builder: flatbuffers.Builder, VALID_UNTILOffset: flatbuffers.Offset): void;
    static addDefaultColorHex(builder: flatbuffers.Builder, DEFAULT_COLOR_HEXOffset: flatbuffers.Offset): void;
    static addPairedImageryId(builder: flatbuffers.Builder, PAIRED_IMAGERY_IDOffset: flatbuffers.Offset): void;
    static addIauDescriptor(builder: flatbuffers.Builder, IAU_DESCRIPTOROffset: flatbuffers.Offset): void;
    static addDescription(builder: flatbuffers.Builder, DESCRIPTIONOffset: flatbuffers.Offset): void;
    static addSourceCid(builder: flatbuffers.Builder, SOURCE_CIDOffset: flatbuffers.Offset): void;
    static addSourceDigest(builder: flatbuffers.Builder, SOURCE_DIGESTOffset: flatbuffers.Offset): void;
    static addRetrievedAt(builder: flatbuffers.Builder, RETRIEVED_ATOffset: flatbuffers.Offset): void;
    static addAliases(builder: flatbuffers.Builder, ALIASESOffset: flatbuffers.Offset): void;
    static createAliasesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startAliasesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addLongitudesDeg(builder: flatbuffers.Builder, LONGITUDES_DEGOffset: flatbuffers.Offset): void;
    static createLongitudesDegVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createLongitudesDegVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startLongitudesDegVector(builder: flatbuffers.Builder, numElems: number): void;
    static addLatitudesDeg(builder: flatbuffers.Builder, LATITUDES_DEGOffset: flatbuffers.Offset): void;
    static createLatitudesDegVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createLatitudesDegVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startLatitudesDegVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAltitudesM(builder: flatbuffers.Builder, ALTITUDES_MOffset: flatbuffers.Offset): void;
    static createAltitudesMVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createAltitudesMVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startAltitudesMVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRingOffsets(builder: flatbuffers.Builder, RING_OFFSETSOffset: flatbuffers.Offset): void;
    static createRingOffsetsVector(builder: flatbuffers.Builder, data: number[] | Uint32Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createRingOffsetsVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startRingOffsetsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addProvenance(builder: flatbuffers.Builder, PROVENANCEOffset: flatbuffers.Offset): void;
    static endBFT(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishBFTBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedBFTBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): BFTT;
    unpackTo(_o: BFTT): void;
}
export declare class BFTT implements flatbuffers.IGeneratedObject {
    FEATURE_ID: string | Uint8Array | null;
    NAIF_ID: number;
    BODY_NAME: string | Uint8Array | null;
    NAME: string | Uint8Array | null;
    CATEGORY_LABEL: string | Uint8Array | null;
    FEATURE_CLASS: bftFeatureClass;
    TIER: bftImportanceTier;
    COORDINATE_SYSTEM: bftCoordinateFrame;
    GEOMETRY_KIND: bftGeometryType;
    TEMPORAL_MODE: bftTemporalMode;
    LATITUDE_DEG: number;
    LONGITUDE_DEG: number;
    ALTITUDE_M: number;
    HAS_ALTITUDE_M: boolean;
    DIAMETER_KM: number;
    HAS_DIAMETER_KM: boolean;
    AREA_KM2: number;
    HAS_AREA_KM2: boolean;
    INNER_RADIUS_KM: number;
    OUTER_RADIUS_KM: number;
    HAS_ANNULUS_RADII_KM: boolean;
    DRIFT_RATE_DEG_DAY: number;
    HAS_DRIFT_RATE: boolean;
    EPOCH: string | Uint8Array | null;
    VALID_FROM: string | Uint8Array | null;
    VALID_UNTIL: string | Uint8Array | null;
    DEFAULT_COLOR_HEX: string | Uint8Array | null;
    PAIRED_IMAGERY_ID: string | Uint8Array | null;
    IAU_DESCRIPTOR: string | Uint8Array | null;
    DESCRIPTION: string | Uint8Array | null;
    SOURCE_CID: string | Uint8Array | null;
    SOURCE_DIGEST: string | Uint8Array | null;
    RETRIEVED_AT: string | Uint8Array | null;
    ALIASES: (string)[];
    LONGITUDES_DEG: (number)[];
    LATITUDES_DEG: (number)[];
    ALTITUDES_M: (number)[];
    RING_OFFSETS: (number)[];
    PROVENANCE: PVNT | null;
    constructor(FEATURE_ID?: string | Uint8Array | null, NAIF_ID?: number, BODY_NAME?: string | Uint8Array | null, NAME?: string | Uint8Array | null, CATEGORY_LABEL?: string | Uint8Array | null, FEATURE_CLASS?: bftFeatureClass, TIER?: bftImportanceTier, COORDINATE_SYSTEM?: bftCoordinateFrame, GEOMETRY_KIND?: bftGeometryType, TEMPORAL_MODE?: bftTemporalMode, LATITUDE_DEG?: number, LONGITUDE_DEG?: number, ALTITUDE_M?: number, HAS_ALTITUDE_M?: boolean, DIAMETER_KM?: number, HAS_DIAMETER_KM?: boolean, AREA_KM2?: number, HAS_AREA_KM2?: boolean, INNER_RADIUS_KM?: number, OUTER_RADIUS_KM?: number, HAS_ANNULUS_RADII_KM?: boolean, DRIFT_RATE_DEG_DAY?: number, HAS_DRIFT_RATE?: boolean, EPOCH?: string | Uint8Array | null, VALID_FROM?: string | Uint8Array | null, VALID_UNTIL?: string | Uint8Array | null, DEFAULT_COLOR_HEX?: string | Uint8Array | null, PAIRED_IMAGERY_ID?: string | Uint8Array | null, IAU_DESCRIPTOR?: string | Uint8Array | null, DESCRIPTION?: string | Uint8Array | null, SOURCE_CID?: string | Uint8Array | null, SOURCE_DIGEST?: string | Uint8Array | null, RETRIEVED_AT?: string | Uint8Array | null, ALIASES?: (string)[], LONGITUDES_DEG?: (number)[], LATITUDES_DEG?: (number)[], ALTITUDES_M?: (number)[], RING_OFFSETS?: (number)[], PROVENANCE?: PVNT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=BFT.d.ts.map