import * as flatbuffers from 'flatbuffers';
import { PVN, PVNT } from './PVN.js';
import { ssfCoordinateFrame } from './ssfCoordinateFrame.js';
import { ssfFeatureType } from './ssfFeatureType.js';
import { ssfGeometryType } from './ssfGeometryType.js';
import { ssfImportanceTier } from './ssfImportanceTier.js';
import { ssfPolarity } from './ssfPolarity.js';
/**
 * Solar Synoptic Feature
 */
export declare class SSF implements flatbuffers.IUnpackableObject<SSFT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SSF;
    static getRootAsSSF(bb: flatbuffers.ByteBuffer, obj?: SSF): SSF;
    static getSizePrefixedRootAsSSF(bb: flatbuffers.ByteBuffer, obj?: SSF): SSF;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Stable synoptic identifier (e.g., "CH09-", "Polar CH+", "HCS-CR2318", "FIL-20261209-01").
     */
    FEATURE_ID(): string;
    FEATURE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Human-readable display label shown on the map and in the Entities tree.
     */
    DISPLAY_NAME(): string | null;
    DISPLAY_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Display category grouping under Major Features (e.g., "CORONAL HOLES", "ACTIVE FILAMENTS").
     */
    CATEGORY_LABEL(): string | null;
    CATEGORY_LABEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Kind of solar synoptic feature.
     */
    FEATURE_KIND(): ssfFeatureType;
    /**
     * Magnetic polarity classification (+ / - / mixed).
     */
    POLARITY_KIND(): ssfPolarity;
    /**
     * Heliographic coordinate frame for longitudes and latitudes.
     */
    COORDINATE_SYSTEM(): ssfCoordinateFrame;
    /**
     * Geometric representation of LONGITUDES_DEG and LATITUDES_DEG.
     */
    GEOMETRY_KIND(): ssfGeometryType;
    /**
     * Display importance tier for Interactive Atlas Layer LOD hydration.
     */
    TIER(): ssfImportanceTier;
    /**
     * Observation epoch of the underlying solar data, RFC 3339 UTC.
     */
    OBSERVED_AT(): string;
    OBSERVED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Start of the synoptic validity window, RFC 3339 UTC.
     */
    VALID_FROM(): string | null;
    VALID_FROM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * End of the synoptic validity window, RFC 3339 UTC.
     */
    VALID_UNTIL(): string | null;
    VALID_UNTIL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Carrington rotation number (e.g., 2318); meaningful when HAS_CARRINGTON_ROTATION.
     */
    CARRINGTON_ROTATION(): number;
    /**
     * True when CARRINGTON_ROTATION is populated.
     */
    HAS_CARRINGTON_ROTATION(): boolean;
    /**
     * Associated NOAA active region number when explicitly stated; meaningful when HAS_REGION_NUMBER.
     */
    REGION_NUMBER(): number;
    /**
     * True when REGION_NUMBER is explicitly stated by the source.
     */
    HAS_REGION_NUMBER(): boolean;
    /**
     * True when the feature is a polar coronal hole (e.g., |latitude| >= 60 deg).
     */
    IS_POLAR(): boolean;
    /**
     * Centroid longitude in COORDINATE_SYSTEM, degrees.
     */
    CENTROID_LON_DEG(): number;
    /**
     * Centroid latitude in COORDINATE_SYSTEM, degrees.
     */
    CENTROID_LAT_DEG(): number;
    /**
     * True when CENTROID_LON_DEG and CENTROID_LAT_DEG are populated.
     */
    HAS_CENTROID(): boolean;
    /**
     * Angular bounding radius from centroid for camera framing, degrees.
     */
    BOUNDING_RADIUS_DEG(): number;
    /**
     * Surface area in millionths of the solar hemisphere (MSH); meaningful when HAS_AREA_MSH.
     */
    AREA_MSH(): number;
    /**
     * True when AREA_MSH is populated.
     */
    HAS_AREA_MSH(): boolean;
    /**
     * Area-weighted mean photospheric radial magnetic field Br, Gauss.
     */
    MEAN_BR_GAUSS(): number;
    /**
     * Peak radial magnetic field magnitude |Br| inside the feature, Gauss.
     */
    MAX_BR_GAUSS(): number;
    /**
     * True when MEAN_BR_GAUSS and MAX_BR_GAUSS are populated.
     */
    HAS_MAGNETIC_STATS(): boolean;
    /**
     * PFSS source-surface radius in solar radii (e.g., 2.5 for HCS); meaningful when HAS_SOURCE_SURFACE_RSUN.
     */
    SOURCE_SURFACE_RSUN(): number;
    /**
     * True when SOURCE_SURFACE_RSUN is populated.
     */
    HAS_SOURCE_SURFACE_RSUN(): boolean;
    /**
     * Filament chirality token when stated (e.g., "dextral", "sinistral").
     */
    CHIRALITY(): string | null;
    CHIRALITY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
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
     * Flattened vertex longitudes in COORDINATE_SYSTEM, degrees.
     */
    LONGITUDES_DEG(index: number): number | null;
    longitudesDegLength(): number;
    longitudesDegArray(): Float64Array | null;
    /**
     * Flattened vertex latitudes in COORDINATE_SYSTEM, degrees (index-aligned to LONGITUDES_DEG).
     */
    LATITUDES_DEG(index: number): number | null;
    latitudesDegLength(): number;
    latitudesDegArray(): Float64Array | null;
    /**
     * Optional per-vertex radial altitude in solar radii (1.0 surface, >1.0 prominences/HCS); empty means 1.0.
     */
    ALTITUDE_RSUN(index: number): number | null;
    altitudeRsunLength(): number;
    altitudeRsunArray(): Float64Array | null;
    /**
     * Starting vertex index of each ring or polyline segment; empty means a single ring/segment from 0.
     */
    RING_OFFSETS(index: number): number | null;
    ringOffsetsLength(): number;
    ringOffsetsArray(): Uint32Array | null;
    /**
     * Per-record source, provider, software, license terms, and lineage.
     */
    PROVENANCE(obj?: PVN): PVN | null;
    static startSSF(builder: flatbuffers.Builder): void;
    static addFeatureId(builder: flatbuffers.Builder, FEATURE_IDOffset: flatbuffers.Offset): void;
    static addDisplayName(builder: flatbuffers.Builder, DISPLAY_NAMEOffset: flatbuffers.Offset): void;
    static addCategoryLabel(builder: flatbuffers.Builder, CATEGORY_LABELOffset: flatbuffers.Offset): void;
    static addFeatureKind(builder: flatbuffers.Builder, FEATURE_KIND: ssfFeatureType): void;
    static addPolarityKind(builder: flatbuffers.Builder, POLARITY_KIND: ssfPolarity): void;
    static addCoordinateSystem(builder: flatbuffers.Builder, COORDINATE_SYSTEM: ssfCoordinateFrame): void;
    static addGeometryKind(builder: flatbuffers.Builder, GEOMETRY_KIND: ssfGeometryType): void;
    static addTier(builder: flatbuffers.Builder, TIER: ssfImportanceTier): void;
    static addObservedAt(builder: flatbuffers.Builder, OBSERVED_ATOffset: flatbuffers.Offset): void;
    static addValidFrom(builder: flatbuffers.Builder, VALID_FROMOffset: flatbuffers.Offset): void;
    static addValidUntil(builder: flatbuffers.Builder, VALID_UNTILOffset: flatbuffers.Offset): void;
    static addCarringtonRotation(builder: flatbuffers.Builder, CARRINGTON_ROTATION: number): void;
    static addHasCarringtonRotation(builder: flatbuffers.Builder, HAS_CARRINGTON_ROTATION: boolean): void;
    static addRegionNumber(builder: flatbuffers.Builder, REGION_NUMBER: number): void;
    static addHasRegionNumber(builder: flatbuffers.Builder, HAS_REGION_NUMBER: boolean): void;
    static addIsPolar(builder: flatbuffers.Builder, IS_POLAR: boolean): void;
    static addCentroidLonDeg(builder: flatbuffers.Builder, CENTROID_LON_DEG: number): void;
    static addCentroidLatDeg(builder: flatbuffers.Builder, CENTROID_LAT_DEG: number): void;
    static addHasCentroid(builder: flatbuffers.Builder, HAS_CENTROID: boolean): void;
    static addBoundingRadiusDeg(builder: flatbuffers.Builder, BOUNDING_RADIUS_DEG: number): void;
    static addAreaMsh(builder: flatbuffers.Builder, AREA_MSH: number): void;
    static addHasAreaMsh(builder: flatbuffers.Builder, HAS_AREA_MSH: boolean): void;
    static addMeanBrGauss(builder: flatbuffers.Builder, MEAN_BR_GAUSS: number): void;
    static addMaxBrGauss(builder: flatbuffers.Builder, MAX_BR_GAUSS: number): void;
    static addHasMagneticStats(builder: flatbuffers.Builder, HAS_MAGNETIC_STATS: boolean): void;
    static addSourceSurfaceRsun(builder: flatbuffers.Builder, SOURCE_SURFACE_RSUN: number): void;
    static addHasSourceSurfaceRsun(builder: flatbuffers.Builder, HAS_SOURCE_SURFACE_RSUN: boolean): void;
    static addChirality(builder: flatbuffers.Builder, CHIRALITYOffset: flatbuffers.Offset): void;
    static addDescription(builder: flatbuffers.Builder, DESCRIPTIONOffset: flatbuffers.Offset): void;
    static addSourceCid(builder: flatbuffers.Builder, SOURCE_CIDOffset: flatbuffers.Offset): void;
    static addSourceDigest(builder: flatbuffers.Builder, SOURCE_DIGESTOffset: flatbuffers.Offset): void;
    static addRetrievedAt(builder: flatbuffers.Builder, RETRIEVED_ATOffset: flatbuffers.Offset): void;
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
    static addAltitudeRsun(builder: flatbuffers.Builder, ALTITUDE_RSUNOffset: flatbuffers.Offset): void;
    static createAltitudeRsunVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createAltitudeRsunVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startAltitudeRsunVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRingOffsets(builder: flatbuffers.Builder, RING_OFFSETSOffset: flatbuffers.Offset): void;
    static createRingOffsetsVector(builder: flatbuffers.Builder, data: number[] | Uint32Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createRingOffsetsVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startRingOffsetsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addProvenance(builder: flatbuffers.Builder, PROVENANCEOffset: flatbuffers.Offset): void;
    static endSSF(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishSSFBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedSSFBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): SSFT;
    unpackTo(_o: SSFT): void;
}
export declare class SSFT implements flatbuffers.IGeneratedObject {
    FEATURE_ID: string | Uint8Array | null;
    DISPLAY_NAME: string | Uint8Array | null;
    CATEGORY_LABEL: string | Uint8Array | null;
    FEATURE_KIND: ssfFeatureType;
    POLARITY_KIND: ssfPolarity;
    COORDINATE_SYSTEM: ssfCoordinateFrame;
    GEOMETRY_KIND: ssfGeometryType;
    TIER: ssfImportanceTier;
    OBSERVED_AT: string | Uint8Array | null;
    VALID_FROM: string | Uint8Array | null;
    VALID_UNTIL: string | Uint8Array | null;
    CARRINGTON_ROTATION: number;
    HAS_CARRINGTON_ROTATION: boolean;
    REGION_NUMBER: number;
    HAS_REGION_NUMBER: boolean;
    IS_POLAR: boolean;
    CENTROID_LON_DEG: number;
    CENTROID_LAT_DEG: number;
    HAS_CENTROID: boolean;
    BOUNDING_RADIUS_DEG: number;
    AREA_MSH: number;
    HAS_AREA_MSH: boolean;
    MEAN_BR_GAUSS: number;
    MAX_BR_GAUSS: number;
    HAS_MAGNETIC_STATS: boolean;
    SOURCE_SURFACE_RSUN: number;
    HAS_SOURCE_SURFACE_RSUN: boolean;
    CHIRALITY: string | Uint8Array | null;
    DESCRIPTION: string | Uint8Array | null;
    SOURCE_CID: string | Uint8Array | null;
    SOURCE_DIGEST: string | Uint8Array | null;
    RETRIEVED_AT: string | Uint8Array | null;
    LONGITUDES_DEG: (number)[];
    LATITUDES_DEG: (number)[];
    ALTITUDE_RSUN: (number)[];
    RING_OFFSETS: (number)[];
    PROVENANCE: PVNT | null;
    constructor(FEATURE_ID?: string | Uint8Array | null, DISPLAY_NAME?: string | Uint8Array | null, CATEGORY_LABEL?: string | Uint8Array | null, FEATURE_KIND?: ssfFeatureType, POLARITY_KIND?: ssfPolarity, COORDINATE_SYSTEM?: ssfCoordinateFrame, GEOMETRY_KIND?: ssfGeometryType, TIER?: ssfImportanceTier, OBSERVED_AT?: string | Uint8Array | null, VALID_FROM?: string | Uint8Array | null, VALID_UNTIL?: string | Uint8Array | null, CARRINGTON_ROTATION?: number, HAS_CARRINGTON_ROTATION?: boolean, REGION_NUMBER?: number, HAS_REGION_NUMBER?: boolean, IS_POLAR?: boolean, CENTROID_LON_DEG?: number, CENTROID_LAT_DEG?: number, HAS_CENTROID?: boolean, BOUNDING_RADIUS_DEG?: number, AREA_MSH?: number, HAS_AREA_MSH?: boolean, MEAN_BR_GAUSS?: number, MAX_BR_GAUSS?: number, HAS_MAGNETIC_STATS?: boolean, SOURCE_SURFACE_RSUN?: number, HAS_SOURCE_SURFACE_RSUN?: boolean, CHIRALITY?: string | Uint8Array | null, DESCRIPTION?: string | Uint8Array | null, SOURCE_CID?: string | Uint8Array | null, SOURCE_DIGEST?: string | Uint8Array | null, RETRIEVED_AT?: string | Uint8Array | null, LONGITUDES_DEG?: (number)[], LATITUDES_DEG?: (number)[], ALTITUDE_RSUN?: (number)[], RING_OFFSETS?: (number)[], PROVENANCE?: PVNT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SSF.d.ts.map