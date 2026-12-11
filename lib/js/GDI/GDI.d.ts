import * as flatbuffers from 'flatbuffers';
import { DTTProvenance, DTTProvenanceT } from './DTTProvenance.js';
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
     * Nominal ground sampling interval in metres. Zero means unreported.
     */
    GROUND_SAMPLE_DISTANCE_M(): number;
    /**
     * Ordered spectral band names, for example red, green, blue, near-infrared.
     */
    BAND_NAMES(index: number): string;
    BAND_NAMES(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    bandNamesLength(): number;
    /**
     * Coordinate reference system of the raster, such as EPSG:4326.
     */
    CRS(): string | null;
    CRS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Image source, acquisition epoch, retrieval, licence and attribution.
     */
    PROVENANCE(obj?: DTTProvenance): DTTProvenance | null;
    /**
     * Address in TILESET_ID, with columns east and rows south.
     */
    TILE_LEVEL(): number;
    TILE_X(): number;
    TILE_Y(): number;
    /**
     * CID of the bare FIL record containing the bytes of this image.
     * CHECKSUM_VALUE, when present, describes the content inside FIL.
     */
    PAYLOAD_CID(): string | null;
    PAYLOAD_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    TILESET_ID(): string | null;
    TILESET_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * For a tiled RAW image, pixels are unsigned eight-bit samples interleaved
     * in BAND_NAMES order, in rows from north-west. Pixel dimensions describe
     * the whole FIL content. Bands are physical measurements, never alpha.
     */
    GRID_WIDTH(): number;
    GRID_HEIGHT(): number;
    /**
     * Outer pixel edges in WGS 84 degrees. Zero extents mean unstated.
     */
    WEST_DEG(): number;
    SOUTH_DEG(): number;
    EAST_DEG(): number;
    NORTH_DEG(): number;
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
    static addGroundSampleDistanceM(builder: flatbuffers.Builder, GROUND_SAMPLE_DISTANCE_M: number): void;
    static addBandNames(builder: flatbuffers.Builder, BAND_NAMESOffset: flatbuffers.Offset): void;
    static createBandNamesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startBandNamesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addCrs(builder: flatbuffers.Builder, CRSOffset: flatbuffers.Offset): void;
    static addProvenance(builder: flatbuffers.Builder, PROVENANCEOffset: flatbuffers.Offset): void;
    static addTileLevel(builder: flatbuffers.Builder, TILE_LEVEL: number): void;
    static addTileX(builder: flatbuffers.Builder, TILE_X: number): void;
    static addTileY(builder: flatbuffers.Builder, TILE_Y: number): void;
    static addPayloadCid(builder: flatbuffers.Builder, PAYLOAD_CIDOffset: flatbuffers.Offset): void;
    static addTilesetId(builder: flatbuffers.Builder, TILESET_IDOffset: flatbuffers.Offset): void;
    static addGridWidth(builder: flatbuffers.Builder, GRID_WIDTH: number): void;
    static addGridHeight(builder: flatbuffers.Builder, GRID_HEIGHT: number): void;
    static addWestDeg(builder: flatbuffers.Builder, WEST_DEG: number): void;
    static addSouthDeg(builder: flatbuffers.Builder, SOUTH_DEG: number): void;
    static addEastDeg(builder: flatbuffers.Builder, EAST_DEG: number): void;
    static addNorthDeg(builder: flatbuffers.Builder, NORTH_DEG: number): void;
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
    GROUND_SAMPLE_DISTANCE_M: number;
    BAND_NAMES: (string)[];
    CRS: string | Uint8Array | null;
    PROVENANCE: DTTProvenanceT | null;
    TILE_LEVEL: number;
    TILE_X: number;
    TILE_Y: number;
    PAYLOAD_CID: string | Uint8Array | null;
    TILESET_ID: string | Uint8Array | null;
    GRID_WIDTH: number;
    GRID_HEIGHT: number;
    WEST_DEG: number;
    SOUTH_DEG: number;
    EAST_DEG: number;
    NORTH_DEG: number;
    constructor(ID?: string | Uint8Array | null, ID_SENSOR?: string | Uint8Array | null, ORIG_SENSOR_ID?: string | Uint8Array | null, IMAGE_TIME?: string | Uint8Array | null, FILENAME?: string | Uint8Array | null, FORMAT?: imageFormat, FILESIZE?: bigint, CHECKSUM_VALUE?: string | Uint8Array | null, REGION_GEO_JSON?: string | Uint8Array | null, REGION_TEXT?: string | Uint8Array | null, REGION?: string | Uint8Array | null, REGION_TYPE?: string | Uint8Array | null, REGION_NDIMS?: number, REGION_SRID?: number, SUBJECT_ID?: string | Uint8Array | null, NAME?: string | Uint8Array | null, TRANSACTION_ID?: string | Uint8Array | null, TAGS?: (string)[], KEYWORDS?: (string)[], NOTES?: string | Uint8Array | null, GROUND_SAMPLE_DISTANCE_M?: number, BAND_NAMES?: (string)[], CRS?: string | Uint8Array | null, PROVENANCE?: DTTProvenanceT | null, TILE_LEVEL?: number, TILE_X?: number, TILE_Y?: number, PAYLOAD_CID?: string | Uint8Array | null, TILESET_ID?: string | Uint8Array | null, GRID_WIDTH?: number, GRID_HEIGHT?: number, WEST_DEG?: number, SOUTH_DEG?: number, EAST_DEG?: number, NORTH_DEG?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=GDI.d.ts.map