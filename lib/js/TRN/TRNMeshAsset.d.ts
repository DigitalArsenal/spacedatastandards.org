import * as flatbuffers from 'flatbuffers';
import { TerrainProductKind } from './TerrainProductKind.js';
/**
 * One surface model or tileset, how accurate it is and when it was collected. NaN means not stated.
 */
export declare class TRNMeshAsset implements flatbuffers.IUnpackableObject<TRNMeshAssetT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): TRNMeshAsset;
    static getRootAsTRNMeshAsset(bb: flatbuffers.ByteBuffer, obj?: TRNMeshAsset): TRNMeshAsset;
    static getSizePrefixedRootAsTRNMeshAsset(bb: flatbuffers.ByteBuffer, obj?: TRNMeshAsset): TRNMeshAsset;
    PRODUCT_KIND(): TerrainProductKind;
    /**
     * Ground sample distance, m
     */
    GSD_M(): number;
    /**
     * Horizontal error that 90 % of points stay within, m
     */
    CE90_M(): number;
    /**
     * Vertical error that 90 % of points stay within, m
     */
    LE90_M(): number;
    /**
     * Error in three dimensions that 90 % of points stay within, m
     */
    SE90_M(): number;
    /**
     * True when ground control points were used
     */
    GCP_CONSTRAINED(): boolean;
    /**
     * Satellites the images came from, as the source names them
     */
    SOURCE_CONSTELLATION(): string | null;
    SOURCE_CONSTELLATION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * $SEN.ID or $SNR.SENSOR_ID of the imager
     */
    SENSOR_ID(): string | null;
    SENSOR_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * First and last image used, ISO 8601 UTC. Equal for a product of one date
     */
    COLLECTION_START_EPOCH(): string | null;
    COLLECTION_START_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    COLLECTION_END_EPOCH(): string | null;
    COLLECTION_END_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Address of the root tileset.json, or of the mesh
     */
    TILESET_URI(): string | null;
    TILESET_URI(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Texture format, e.g. "KTX2", "WEBP", "JPEG"
     */
    TEXTURE_FORMAT(): string | null;
    TEXTURE_FORMAT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * License class, as the source names it. Empty means terms unknown, not a grant
     */
    LICENSE_CLASS(): string | null;
    LICENSE_CLASS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Credit the license asks for
     */
    ATTRIBUTION(): string | null;
    ATTRIBUTION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startTRNMeshAsset(builder: flatbuffers.Builder): void;
    static addProductKind(builder: flatbuffers.Builder, PRODUCT_KIND: TerrainProductKind): void;
    static addGsdM(builder: flatbuffers.Builder, GSD_M: number): void;
    static addCe90M(builder: flatbuffers.Builder, CE90_M: number): void;
    static addLe90M(builder: flatbuffers.Builder, LE90_M: number): void;
    static addSe90M(builder: flatbuffers.Builder, SE90_M: number): void;
    static addGcpConstrained(builder: flatbuffers.Builder, GCP_CONSTRAINED: boolean): void;
    static addSourceConstellation(builder: flatbuffers.Builder, SOURCE_CONSTELLATIONOffset: flatbuffers.Offset): void;
    static addSensorId(builder: flatbuffers.Builder, SENSOR_IDOffset: flatbuffers.Offset): void;
    static addCollectionStartEpoch(builder: flatbuffers.Builder, COLLECTION_START_EPOCHOffset: flatbuffers.Offset): void;
    static addCollectionEndEpoch(builder: flatbuffers.Builder, COLLECTION_END_EPOCHOffset: flatbuffers.Offset): void;
    static addTilesetUri(builder: flatbuffers.Builder, TILESET_URIOffset: flatbuffers.Offset): void;
    static addTextureFormat(builder: flatbuffers.Builder, TEXTURE_FORMATOffset: flatbuffers.Offset): void;
    static addLicenseClass(builder: flatbuffers.Builder, LICENSE_CLASSOffset: flatbuffers.Offset): void;
    static addAttribution(builder: flatbuffers.Builder, ATTRIBUTIONOffset: flatbuffers.Offset): void;
    static endTRNMeshAsset(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createTRNMeshAsset(builder: flatbuffers.Builder, PRODUCT_KIND: TerrainProductKind, GSD_M: number, CE90_M: number, LE90_M: number, SE90_M: number, GCP_CONSTRAINED: boolean, SOURCE_CONSTELLATIONOffset: flatbuffers.Offset, SENSOR_IDOffset: flatbuffers.Offset, COLLECTION_START_EPOCHOffset: flatbuffers.Offset, COLLECTION_END_EPOCHOffset: flatbuffers.Offset, TILESET_URIOffset: flatbuffers.Offset, TEXTURE_FORMATOffset: flatbuffers.Offset, LICENSE_CLASSOffset: flatbuffers.Offset, ATTRIBUTIONOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): TRNMeshAssetT;
    unpackTo(_o: TRNMeshAssetT): void;
}
export declare class TRNMeshAssetT implements flatbuffers.IGeneratedObject {
    PRODUCT_KIND: TerrainProductKind;
    GSD_M: number;
    CE90_M: number;
    LE90_M: number;
    SE90_M: number;
    GCP_CONSTRAINED: boolean;
    SOURCE_CONSTELLATION: string | Uint8Array | null;
    SENSOR_ID: string | Uint8Array | null;
    COLLECTION_START_EPOCH: string | Uint8Array | null;
    COLLECTION_END_EPOCH: string | Uint8Array | null;
    TILESET_URI: string | Uint8Array | null;
    TEXTURE_FORMAT: string | Uint8Array | null;
    LICENSE_CLASS: string | Uint8Array | null;
    ATTRIBUTION: string | Uint8Array | null;
    constructor(PRODUCT_KIND?: TerrainProductKind, GSD_M?: number, CE90_M?: number, LE90_M?: number, SE90_M?: number, GCP_CONSTRAINED?: boolean, SOURCE_CONSTELLATION?: string | Uint8Array | null, SENSOR_ID?: string | Uint8Array | null, COLLECTION_START_EPOCH?: string | Uint8Array | null, COLLECTION_END_EPOCH?: string | Uint8Array | null, TILESET_URI?: string | Uint8Array | null, TEXTURE_FORMAT?: string | Uint8Array | null, LICENSE_CLASS?: string | Uint8Array | null, ATTRIBUTION?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=TRNMeshAsset.d.ts.map