import * as flatbuffers from 'flatbuffers';
import { GDIBoundingBox, GDIBoundingBoxT } from './GDIBoundingBox.js';
import { GDIColorMap, GDIColorMapT } from './GDIColorMap.js';
import { GDIRing, GDIRingT } from './GDIRing.js';
import { GDIStream, GDIStreamT } from './GDIStream.js';
import { PVN, PVNT } from './PVN.js';
import { gdiEpochMethod } from './gdiEpochMethod.js';
import { gdiModality } from './gdiModality.js';
import { imageFormat } from './imageFormat.js';
/**
 * Ground Imagery
 */
export declare class GDI implements flatbuffers.IUnpackableObject<GDIT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): GDI;
    static getRootAsGDI(bb: flatbuffers.ByteBuffer, obj?: GDI): GDI;
    static getSizePrefixedRootAsGDI(bb: flatbuffers.ByteBuffer, obj?: GDI): GDI;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Unique identifier
     */
    ID(): string | null;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Sensor identifier
     */
    ID_SENSOR(): string | null;
    ID_SENSOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Original sensor identifier
     */
    ORIG_SENSOR_ID(): string | null;
    ORIG_SENSOR_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Image capture time (ISO 8601)
     */
    IMAGE_TIME(): string | null;
    IMAGE_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Image filename
     */
    FILENAME(): string | null;
    FILENAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Image format
     */
    FORMAT(): imageFormat;
    /**
     * File size (bytes)
     */
    FILESIZE(): bigint;
    /**
     * File checksum value
     */
    CHECKSUM_VALUE(): string | null;
    CHECKSUM_VALUE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Region GeoJSON boundary
     */
    REGION_GEO_JSON(): string | null;
    REGION_GEO_JSON(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Region text description
     */
    REGION_TEXT(): string | null;
    REGION_TEXT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Region name
     */
    REGION(): string | null;
    REGION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Region type
     */
    REGION_TYPE(): string | null;
    REGION_TYPE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Region geometry dimensions
     */
    REGION_NDIMS(): number;
    /**
     * Region spatial reference ID
     */
    REGION_SRID(): number;
    /**
     * Subject object identifier
     */
    SUBJECT_ID(): string | null;
    SUBJECT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Image name or title
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Transaction identifier
     */
    TRANSACTION_ID(): string | null;
    TRANSACTION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Associated tags
     */
    TAGS(index: number): string;
    TAGS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    tagsLength(): number;
    /**
     * Keywords for search/classification
     */
    KEYWORDS(index: number): string;
    KEYWORDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    keywordsLength(): number;
    /**
     * Notes
     */
    NOTES(): string | null;
    NOTES(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Addresses that serve this imagery. Absent means no stream is stated.
     */
    STREAMS(index: number, obj?: GDIStream): GDIStream | null;
    streamsLength(): number;
    /**
     * URL of a small preview or thumbnail image.
     */
    PREVIEW_URL(): string | null;
    PREVIEW_URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Geodetic bounding box of the imagery. Absent means not stated, never
     * global and never 0, 0.
     */
    BOUNDS(obj?: GDIBoundingBox): GDIBoundingBox | null;
    /**
     * Outline of the imaged area, one entry per ring. Absent means not stated.
     */
    FOOTPRINT(index: number, obj?: GDIRing): GDIRing | null;
    footprintLength(): number;
    /**
     * Start of the validity interval stated by the upstream provider (ISO 8601
     * UTC). Absent means not stated; never derived from IMAGE_TIME.
     */
    VALID_FROM(): string | null;
    VALID_FROM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * End of the validity interval stated by the upstream provider (ISO 8601
     * UTC). Absent means not stated; never derived from IMAGE_TIME.
     */
    VALID_UNTIL(): string | null;
    VALID_UNTIL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Stable identifier of the imagery provider.
     */
    PROVIDER_ID(): string | null;
    PROVIDER_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Display name of the imagery provider.
     */
    PROVIDER_NAME(): string | null;
    PROVIDER_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Sensing modality.
     */
    MODALITY(): gdiModality;
    /**
     * Attribution text the provider requires, verbatim.
     */
    ATTRIBUTION(): string | null;
    ATTRIBUTION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Licence name or SPDX identifier as the provider states it. Absent means
     * unknown terms, never public domain.
     */
    LICENSE(): string | null;
    LICENSE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * URL of the licence text or terms of use.
     */
    LICENSE_URL(): string | null;
    LICENSE_URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Cloud cover, percent, 0 to 100. 0 means cloud-free; NaN means not stated.
     */
    CLOUD_COVER_PCT(): number;
    /**
     * Ground sample distance, metres. NaN means not stated.
     */
    GROUND_SAMPLE_DISTANCE_M(): number;
    /**
     * Uncertainty of IMAGE_TIME, 1-sigma, seconds. NaN means not stated.
     */
    IMAGE_TIME_UNCERTAINTY_S(): number;
    /**
     * How IMAGE_TIME was determined.
     */
    EPOCH_SOURCE(): gdiEpochMethod;
    /**
     * Root-mean-square residual of the camera pose fit, pixels of the image as
     * fitted. 0 is a perfect fit; NaN means not stated or no fit was made.
     */
    POSE_FIT_RMS_PX(): number;
    /**
     * Spacecraft ephemeris or state vector used for the camera position: the CID
     * of its record, or its publisher's identifier or URL. Absent means not stated.
     */
    EPHEMERIS_REF(): string | null;
    EPHEMERIS_REF(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Full structured provenance and license metadata for this imagery product.
     */
    PROVENANCE(obj?: PVN): PVN | null;
    /**
     * NORAD catalog number of the imaging satellite (0 when aerial/composite/not stated).
     */
    IMAGER_NORAD_CAT_ID(): number;
    /**
     * COSPAR international designator or platform identifier of the imaging satellite.
     */
    IMAGER_OBJECT_ID(): string | null;
    IMAGER_OBJECT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Sensor off-nadir look angle at capture time, degrees. NaN when not stated.
     */
    OFF_NADIR_DEG(): number;
    /**
     * Solar elevation angle above local horizon at capture time, degrees. NaN when not stated.
     */
    SUN_ELEVATION_DEG(): number;
    /**
     * Solar azimuth angle clockwise from true north at capture time, degrees. NaN when not stated.
     */
    SUN_AZIMUTH_DEG(): number;
    /**
     * End of image acquisition, ISO 8601 UTC; IMAGE_TIME is then the start. Absent means not stated.
     */
    IMAGE_END_TIME(): string | null;
    IMAGE_END_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The source catalog's identifier for the collection this product belongs to, verbatim
     * (e.g. a NASA CMR collection concept id). Absent means not stated.
     */
    COLLECTION_ID(): string | null;
    COLLECTION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The publisher's color tables for the pixels of this product. Empty means not stated.
     */
    COLOR_MAPS(index: number, obj?: GDIColorMap): GDIColorMap | null;
    colorMapsLength(): number;
    /**
     * When the producer made this data file, ISO 8601 UTC, as the source states it.
     * Not the time of acquisition, publication or catalog revision. Absent means not stated.
     */
    PRODUCTION_TIME(): string | null;
    PRODUCTION_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startGDI(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addIdSensor(builder: flatbuffers.Builder, ID_SENSOROffset: flatbuffers.Offset): void;
    static addOrigSensorId(builder: flatbuffers.Builder, ORIG_SENSOR_IDOffset: flatbuffers.Offset): void;
    static addImageTime(builder: flatbuffers.Builder, IMAGE_TIMEOffset: flatbuffers.Offset): void;
    static addFilename(builder: flatbuffers.Builder, FILENAMEOffset: flatbuffers.Offset): void;
    static addFormat(builder: flatbuffers.Builder, FORMAT: imageFormat): void;
    static addFilesize(builder: flatbuffers.Builder, FILESIZE: bigint): void;
    static addChecksumValue(builder: flatbuffers.Builder, CHECKSUM_VALUEOffset: flatbuffers.Offset): void;
    static addRegionGeoJson(builder: flatbuffers.Builder, REGION_GEO_JSONOffset: flatbuffers.Offset): void;
    static addRegionText(builder: flatbuffers.Builder, REGION_TEXTOffset: flatbuffers.Offset): void;
    static addRegion(builder: flatbuffers.Builder, REGIONOffset: flatbuffers.Offset): void;
    static addRegionType(builder: flatbuffers.Builder, REGION_TYPEOffset: flatbuffers.Offset): void;
    static addRegionNdims(builder: flatbuffers.Builder, REGION_NDIMS: number): void;
    static addRegionSrid(builder: flatbuffers.Builder, REGION_SRID: number): void;
    static addSubjectId(builder: flatbuffers.Builder, SUBJECT_IDOffset: flatbuffers.Offset): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addTransactionId(builder: flatbuffers.Builder, TRANSACTION_IDOffset: flatbuffers.Offset): void;
    static addTags(builder: flatbuffers.Builder, TAGSOffset: flatbuffers.Offset): void;
    static createTagsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startTagsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addKeywords(builder: flatbuffers.Builder, KEYWORDSOffset: flatbuffers.Offset): void;
    static createKeywordsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startKeywordsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addNotes(builder: flatbuffers.Builder, NOTESOffset: flatbuffers.Offset): void;
    static addStreams(builder: flatbuffers.Builder, STREAMSOffset: flatbuffers.Offset): void;
    static createStreamsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startStreamsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addPreviewUrl(builder: flatbuffers.Builder, PREVIEW_URLOffset: flatbuffers.Offset): void;
    static addBounds(builder: flatbuffers.Builder, BOUNDSOffset: flatbuffers.Offset): void;
    static addFootprint(builder: flatbuffers.Builder, FOOTPRINTOffset: flatbuffers.Offset): void;
    static createFootprintVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startFootprintVector(builder: flatbuffers.Builder, numElems: number): void;
    static addValidFrom(builder: flatbuffers.Builder, VALID_FROMOffset: flatbuffers.Offset): void;
    static addValidUntil(builder: flatbuffers.Builder, VALID_UNTILOffset: flatbuffers.Offset): void;
    static addProviderId(builder: flatbuffers.Builder, PROVIDER_IDOffset: flatbuffers.Offset): void;
    static addProviderName(builder: flatbuffers.Builder, PROVIDER_NAMEOffset: flatbuffers.Offset): void;
    static addModality(builder: flatbuffers.Builder, MODALITY: gdiModality): void;
    static addAttribution(builder: flatbuffers.Builder, ATTRIBUTIONOffset: flatbuffers.Offset): void;
    static addLicense(builder: flatbuffers.Builder, LICENSEOffset: flatbuffers.Offset): void;
    static addLicenseUrl(builder: flatbuffers.Builder, LICENSE_URLOffset: flatbuffers.Offset): void;
    static addCloudCoverPct(builder: flatbuffers.Builder, CLOUD_COVER_PCT: number): void;
    static addGroundSampleDistanceM(builder: flatbuffers.Builder, GROUND_SAMPLE_DISTANCE_M: number): void;
    static addImageTimeUncertaintyS(builder: flatbuffers.Builder, IMAGE_TIME_UNCERTAINTY_S: number): void;
    static addEpochSource(builder: flatbuffers.Builder, EPOCH_SOURCE: gdiEpochMethod): void;
    static addPoseFitRmsPx(builder: flatbuffers.Builder, POSE_FIT_RMS_PX: number): void;
    static addEphemerisRef(builder: flatbuffers.Builder, EPHEMERIS_REFOffset: flatbuffers.Offset): void;
    static addProvenance(builder: flatbuffers.Builder, PROVENANCEOffset: flatbuffers.Offset): void;
    static addImagerNoradCatId(builder: flatbuffers.Builder, IMAGER_NORAD_CAT_ID: number): void;
    static addImagerObjectId(builder: flatbuffers.Builder, IMAGER_OBJECT_IDOffset: flatbuffers.Offset): void;
    static addOffNadirDeg(builder: flatbuffers.Builder, OFF_NADIR_DEG: number): void;
    static addSunElevationDeg(builder: flatbuffers.Builder, SUN_ELEVATION_DEG: number): void;
    static addSunAzimuthDeg(builder: flatbuffers.Builder, SUN_AZIMUTH_DEG: number): void;
    static addImageEndTime(builder: flatbuffers.Builder, IMAGE_END_TIMEOffset: flatbuffers.Offset): void;
    static addCollectionId(builder: flatbuffers.Builder, COLLECTION_IDOffset: flatbuffers.Offset): void;
    static addColorMaps(builder: flatbuffers.Builder, COLOR_MAPSOffset: flatbuffers.Offset): void;
    static createColorMapsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startColorMapsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addProductionTime(builder: flatbuffers.Builder, PRODUCTION_TIMEOffset: flatbuffers.Offset): void;
    static endGDI(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishGDIBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedGDIBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): GDIT;
    unpackTo(_o: GDIT): void;
}
export declare class GDIT implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    ID_SENSOR: string | Uint8Array | null;
    ORIG_SENSOR_ID: string | Uint8Array | null;
    IMAGE_TIME: string | Uint8Array | null;
    FILENAME: string | Uint8Array | null;
    FORMAT: imageFormat;
    FILESIZE: bigint;
    CHECKSUM_VALUE: string | Uint8Array | null;
    REGION_GEO_JSON: string | Uint8Array | null;
    REGION_TEXT: string | Uint8Array | null;
    REGION: string | Uint8Array | null;
    REGION_TYPE: string | Uint8Array | null;
    REGION_NDIMS: number;
    REGION_SRID: number;
    SUBJECT_ID: string | Uint8Array | null;
    NAME: string | Uint8Array | null;
    TRANSACTION_ID: string | Uint8Array | null;
    TAGS: (string)[];
    KEYWORDS: (string)[];
    NOTES: string | Uint8Array | null;
    STREAMS: (GDIStreamT)[];
    PREVIEW_URL: string | Uint8Array | null;
    BOUNDS: GDIBoundingBoxT | null;
    FOOTPRINT: (GDIRingT)[];
    VALID_FROM: string | Uint8Array | null;
    VALID_UNTIL: string | Uint8Array | null;
    PROVIDER_ID: string | Uint8Array | null;
    PROVIDER_NAME: string | Uint8Array | null;
    MODALITY: gdiModality;
    ATTRIBUTION: string | Uint8Array | null;
    LICENSE: string | Uint8Array | null;
    LICENSE_URL: string | Uint8Array | null;
    CLOUD_COVER_PCT: number;
    GROUND_SAMPLE_DISTANCE_M: number;
    IMAGE_TIME_UNCERTAINTY_S: number;
    EPOCH_SOURCE: gdiEpochMethod;
    POSE_FIT_RMS_PX: number;
    EPHEMERIS_REF: string | Uint8Array | null;
    PROVENANCE: PVNT | null;
    IMAGER_NORAD_CAT_ID: number;
    IMAGER_OBJECT_ID: string | Uint8Array | null;
    OFF_NADIR_DEG: number;
    SUN_ELEVATION_DEG: number;
    SUN_AZIMUTH_DEG: number;
    IMAGE_END_TIME: string | Uint8Array | null;
    COLLECTION_ID: string | Uint8Array | null;
    COLOR_MAPS: (GDIColorMapT)[];
    PRODUCTION_TIME: string | Uint8Array | null;
    constructor(ID?: string | Uint8Array | null, ID_SENSOR?: string | Uint8Array | null, ORIG_SENSOR_ID?: string | Uint8Array | null, IMAGE_TIME?: string | Uint8Array | null, FILENAME?: string | Uint8Array | null, FORMAT?: imageFormat, FILESIZE?: bigint, CHECKSUM_VALUE?: string | Uint8Array | null, REGION_GEO_JSON?: string | Uint8Array | null, REGION_TEXT?: string | Uint8Array | null, REGION?: string | Uint8Array | null, REGION_TYPE?: string | Uint8Array | null, REGION_NDIMS?: number, REGION_SRID?: number, SUBJECT_ID?: string | Uint8Array | null, NAME?: string | Uint8Array | null, TRANSACTION_ID?: string | Uint8Array | null, TAGS?: (string)[], KEYWORDS?: (string)[], NOTES?: string | Uint8Array | null, STREAMS?: (GDIStreamT)[], PREVIEW_URL?: string | Uint8Array | null, BOUNDS?: GDIBoundingBoxT | null, FOOTPRINT?: (GDIRingT)[], VALID_FROM?: string | Uint8Array | null, VALID_UNTIL?: string | Uint8Array | null, PROVIDER_ID?: string | Uint8Array | null, PROVIDER_NAME?: string | Uint8Array | null, MODALITY?: gdiModality, ATTRIBUTION?: string | Uint8Array | null, LICENSE?: string | Uint8Array | null, LICENSE_URL?: string | Uint8Array | null, CLOUD_COVER_PCT?: number, GROUND_SAMPLE_DISTANCE_M?: number, IMAGE_TIME_UNCERTAINTY_S?: number, EPOCH_SOURCE?: gdiEpochMethod, POSE_FIT_RMS_PX?: number, EPHEMERIS_REF?: string | Uint8Array | null, PROVENANCE?: PVNT | null, IMAGER_NORAD_CAT_ID?: number, IMAGER_OBJECT_ID?: string | Uint8Array | null, OFF_NADIR_DEG?: number, SUN_ELEVATION_DEG?: number, SUN_AZIMUTH_DEG?: number, IMAGE_END_TIME?: string | Uint8Array | null, COLLECTION_ID?: string | Uint8Array | null, COLOR_MAPS?: (GDIColorMapT)[], PRODUCTION_TIME?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=GDI.d.ts.map