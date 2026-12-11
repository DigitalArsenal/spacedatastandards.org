import * as flatbuffers from 'flatbuffers';
import { DTTProvenance, DTTProvenanceT } from './DTTProvenance.js';
import { dttTilingScheme } from './dttTilingScheme.js';
import { sptPayloadFormat } from './sptPayloadFormat.js';
import { sptRefinement } from './sptRefinement.js';
/**
 * Surface splat tile. A measured bake or a licensed capture associated with
 * an entity through VAM and ESL, addressed under a DPM. Content is immutable.
 * The same key in DTT identifies supporting terrain and its water mask.
 */
export declare class SPT implements flatbuffers.IUnpackableObject<SPTT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SPT;
    static getRootAsSPT(bb: flatbuffers.ByteBuffer, obj?: SPT): SPT;
    static getSizePrefixedRootAsSPT(bb: flatbuffers.ByteBuffer, obj?: SPT): SPT;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    TILESET_ID(): string;
    TILESET_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Identity of the represented place, for example the SIT identifier.
     */
    ENTITY_ID(): string;
    ENTITY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Tile columns increase east, rows south. In a CUSTOM local quadtree,
     * (0,0,0) is the dataset footprint and each level splits it in halves.
     */
    TILING(): dttTilingScheme;
    LEVEL(): number;
    X(): number;
    Y(): number;
    /**
     * Child availability in bits 0..3, north-west, north-east, south-west,
     * south-east. The low bit of the child column is the low bit of that index.
     */
    CHILD_MASK(): number;
    REFINE(): sptRefinement;
    /**
     * Geometric simplification error used for screen-space refinement, metres.
     */
    GEOMETRIC_ERROR_M(): number;
    /**
     * Region bounding the tile and descendants. Longitude and latitude in
     * WGS 84 radians and heights in metres above its ellipsoid.
     */
    WEST_RAD(): number;
    SOUTH_RAD(): number;
    EAST_RAD(): number;
    NORTH_RAD(): number;
    MIN_HEIGHT_M(): number;
    MAX_HEIGHT_M(): number;
    /**
     * Geodetic origin of the local east, north, up axes, radians and metres.
     */
    ORIGIN_LON_RAD(): number;
    ORIGIN_LAT_RAD(): number;
    ORIGIN_HEIGHT_M(): number;
    /**
     * Column-major rigid 4x4 transform from local ENU metres to WGS 84
     * Earth-centred Earth-fixed metres, exactly 16 entries.
     */
    ENU_TO_ECEF(index: number): number | null;
    enuToEcefLength(): number;
    enuToEcefArray(): Float64Array;
    /**
     * Optional conservative ENU bounds for this tile's own splat support.
     * Both vectors are present together and each contains three entries.
     */
    LOCAL_MIN_M(index: number): number | null;
    localMinMLength(): number;
    localMinMArray(): Float64Array | null;
    LOCAL_MAX_M(index: number): number | null;
    localMaxMLength(): number;
    localMaxMArray(): Float64Array | null;
    /**
     * Number of Gaussians. Must match the encoded count.
     */
    COUNT(): number;
    PAYLOAD_FORMAT(): sptPayloadFormat;
    /**
     * Encoded Gaussians only. No file wrapper, index or rendering container.
     */
    PAYLOAD(index: number): number | null;
    payloadLength(): number;
    payloadArray(): Uint8Array;
    /**
     * True when the producer has excluded water from the rendered surface.
     * Otherwise consumers requiring dry-only data must reject the tile.
     */
    WATER_EXCLUDED(): boolean;
    /**
     * CIDs of the actual inputs, for example PCT, DTT, GDI and FIL records.
     * Record CIDs cover bare FlatBuffer bytes without a stream length prefix.
     */
    SOURCE_CIDS(index: number): string;
    SOURCE_CIDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    sourceCidsLength(): number;
    /**
     * Product epoch, sources, retrieval time, attribution and licence.
     */
    PROVENANCE(obj?: DTTProvenance): DTTProvenance | null;
    static startSPT(builder: flatbuffers.Builder): void;
    static addTilesetId(builder: flatbuffers.Builder, TILESET_IDOffset: flatbuffers.Offset): void;
    static addEntityId(builder: flatbuffers.Builder, ENTITY_IDOffset: flatbuffers.Offset): void;
    static addTiling(builder: flatbuffers.Builder, TILING: dttTilingScheme): void;
    static addLevel(builder: flatbuffers.Builder, LEVEL: number): void;
    static addX(builder: flatbuffers.Builder, X: number): void;
    static addY(builder: flatbuffers.Builder, Y: number): void;
    static addChildMask(builder: flatbuffers.Builder, CHILD_MASK: number): void;
    static addRefine(builder: flatbuffers.Builder, REFINE: sptRefinement): void;
    static addGeometricErrorM(builder: flatbuffers.Builder, GEOMETRIC_ERROR_M: number): void;
    static addWestRad(builder: flatbuffers.Builder, WEST_RAD: number): void;
    static addSouthRad(builder: flatbuffers.Builder, SOUTH_RAD: number): void;
    static addEastRad(builder: flatbuffers.Builder, EAST_RAD: number): void;
    static addNorthRad(builder: flatbuffers.Builder, NORTH_RAD: number): void;
    static addMinHeightM(builder: flatbuffers.Builder, MIN_HEIGHT_M: number): void;
    static addMaxHeightM(builder: flatbuffers.Builder, MAX_HEIGHT_M: number): void;
    static addOriginLonRad(builder: flatbuffers.Builder, ORIGIN_LON_RAD: number): void;
    static addOriginLatRad(builder: flatbuffers.Builder, ORIGIN_LAT_RAD: number): void;
    static addOriginHeightM(builder: flatbuffers.Builder, ORIGIN_HEIGHT_M: number): void;
    static addEnuToEcef(builder: flatbuffers.Builder, ENU_TO_ECEFOffset: flatbuffers.Offset): void;
    static createEnuToEcefVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createEnuToEcefVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startEnuToEcefVector(builder: flatbuffers.Builder, numElems: number): void;
    static addLocalMinM(builder: flatbuffers.Builder, LOCAL_MIN_MOffset: flatbuffers.Offset): void;
    static createLocalMinMVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createLocalMinMVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startLocalMinMVector(builder: flatbuffers.Builder, numElems: number): void;
    static addLocalMaxM(builder: flatbuffers.Builder, LOCAL_MAX_MOffset: flatbuffers.Offset): void;
    static createLocalMaxMVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createLocalMaxMVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startLocalMaxMVector(builder: flatbuffers.Builder, numElems: number): void;
    static addCount(builder: flatbuffers.Builder, COUNT: number): void;
    static addPayloadFormat(builder: flatbuffers.Builder, PAYLOAD_FORMAT: sptPayloadFormat): void;
    static addPayload(builder: flatbuffers.Builder, PAYLOADOffset: flatbuffers.Offset): void;
    static createPayloadVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startPayloadVector(builder: flatbuffers.Builder, numElems: number): void;
    static addWaterExcluded(builder: flatbuffers.Builder, WATER_EXCLUDED: boolean): void;
    static addSourceCids(builder: flatbuffers.Builder, SOURCE_CIDSOffset: flatbuffers.Offset): void;
    static createSourceCidsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSourceCidsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addProvenance(builder: flatbuffers.Builder, PROVENANCEOffset: flatbuffers.Offset): void;
    static endSPT(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishSPTBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedSPTBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): SPTT;
    unpackTo(_o: SPTT): void;
}
export declare class SPTT implements flatbuffers.IGeneratedObject {
    TILESET_ID: string | Uint8Array | null;
    ENTITY_ID: string | Uint8Array | null;
    TILING: dttTilingScheme;
    LEVEL: number;
    X: number;
    Y: number;
    CHILD_MASK: number;
    REFINE: sptRefinement;
    GEOMETRIC_ERROR_M: number;
    WEST_RAD: number;
    SOUTH_RAD: number;
    EAST_RAD: number;
    NORTH_RAD: number;
    MIN_HEIGHT_M: number;
    MAX_HEIGHT_M: number;
    ORIGIN_LON_RAD: number;
    ORIGIN_LAT_RAD: number;
    ORIGIN_HEIGHT_M: number;
    ENU_TO_ECEF: (number)[];
    LOCAL_MIN_M: (number)[];
    LOCAL_MAX_M: (number)[];
    COUNT: number;
    PAYLOAD_FORMAT: sptPayloadFormat;
    PAYLOAD: (number)[];
    WATER_EXCLUDED: boolean;
    SOURCE_CIDS: (string)[];
    PROVENANCE: DTTProvenanceT | null;
    constructor(TILESET_ID?: string | Uint8Array | null, ENTITY_ID?: string | Uint8Array | null, TILING?: dttTilingScheme, LEVEL?: number, X?: number, Y?: number, CHILD_MASK?: number, REFINE?: sptRefinement, GEOMETRIC_ERROR_M?: number, WEST_RAD?: number, SOUTH_RAD?: number, EAST_RAD?: number, NORTH_RAD?: number, MIN_HEIGHT_M?: number, MAX_HEIGHT_M?: number, ORIGIN_LON_RAD?: number, ORIGIN_LAT_RAD?: number, ORIGIN_HEIGHT_M?: number, ENU_TO_ECEF?: (number)[], LOCAL_MIN_M?: (number)[], LOCAL_MAX_M?: (number)[], COUNT?: number, PAYLOAD_FORMAT?: sptPayloadFormat, PAYLOAD?: (number)[], WATER_EXCLUDED?: boolean, SOURCE_CIDS?: (string)[], PROVENANCE?: DTTProvenanceT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SPT.d.ts.map