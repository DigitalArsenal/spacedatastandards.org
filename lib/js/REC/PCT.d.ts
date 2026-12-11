import * as flatbuffers from 'flatbuffers';
import { DTTProvenance, DTTProvenanceT } from './DTTProvenance.js';
import { dttSourceClass } from './dttSourceClass.js';
import { dttTilingScheme } from './dttTilingScheme.js';
import { dttVerticalDatum } from './dttVerticalDatum.js';
/**
 * Measured point-cloud tile. A matching DTT with the same tile key is
 * the bare-earth surface derived from these returns. The containing DPM
 * supplies the dataset address. The instrument samples remain distinguishable
 * from reconstructed surfaces and rendered Gaussian splats.
 */
export declare class PCT implements flatbuffers.IUnpackableObject<PCTT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PCT;
    static getRootAsPCT(bb: flatbuffers.ByteBuffer, obj?: PCT): PCT;
    static getSizePrefixedRootAsPCT(bb: flatbuffers.ByteBuffer, obj?: PCT): PCT;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Publisher's tile pyramid identifier, shared by every level.
     */
    TILESET_ID(): string;
    TILESET_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Horizontal tile scheme and quadtree address, as in DTT.
     */
    TILING_SCHEME(): dttTilingScheme;
    LEVEL(): number;
    X(): number;
    Y(): number;
    ROW_ORIGIN_NORTH(): boolean;
    /**
     * WGS 84 geodetic footprint in decimal degrees.
     */
    WEST_DEG(): number;
    SOUTH_DEG(): number;
    EAST_DEG(): number;
    NORTH_DEG(): number;
    /**
     * Reference of decoded heights, in metres.
     */
    VERTICAL_DATUM(): dttVerticalDatum;
    VERTICAL_DATUM_NAME(): string | null;
    VERTICAL_DATUM_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Horizontal reference system and units, for example EPSG:4326
     * (longitude, latitude in degrees) or EPSG:3857 (easting, northing in metres).
     */
    HORIZONTAL_DATUM_NAME(): string;
    HORIZONTAL_DATUM_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    SOURCE_CLASS(): dttSourceClass;
    /**
     * Survey, epoch, source, acquisition time, licence and attribution.
     */
    PROVENANCE(obj?: DTTProvenance): DTTProvenance | null;
    /**
     * Number N of real samples. Every scalar column contains N entries.
     */
    POINT_COUNT(): number;
    /**
     * Exactly three finite positive multipliers and three finite offsets.
     * Coordinate j = OFFSET[j] + SCALE[j] * POSITION_j[i].
     */
    SCALE(index: number): number | null;
    scaleLength(): number;
    scaleArray(): Float64Array;
    OFFSET(index: number): number | null;
    offsetLength(): number;
    offsetArray(): Float64Array;
    /**
     * Signed quantized coordinates. X and Y alone are tile indices.
     */
    POSITION_X(index: number): number | null;
    positionXLength(): number;
    positionXArray(): Int32Array;
    POSITION_Y(index: number): number | null;
    positionYLength(): number;
    positionYArray(): Int32Array;
    POSITION_Z(index: number): number | null;
    positionZLength(): number;
    positionZArray(): Int32Array;
    /**
     * ASPRS LAS class codes without the LAS classification flag bits.
     */
    CLASSIFICATION(index: number): number | null;
    classificationLength(): number;
    classificationArray(): Uint8Array;
    /**
     * One-based return index within the pulse and number of returns.
     * Zero in both columns means that return information is unavailable.
     */
    RETURN_NUMBER(index: number): number | null;
    returnNumberLength(): number;
    returnNumberArray(): Uint8Array;
    NUMBER_OF_RETURNS(index: number): number | null;
    numberOfReturnsLength(): number;
    numberOfReturnsArray(): Uint8Array;
    /**
     * Unsigned instrument intensity as supplied by the survey.
     */
    INTENSITY(index: number): number | null;
    intensityLength(): number;
    intensityArray(): Uint16Array;
    /**
     * Optional absolute GPS seconds since 1980-01-06. N entries if present.
     */
    GPS_TIME(index: number): number | null;
    gpsTimeLength(): number;
    gpsTimeArray(): Float64Array | null;
    /**
     * Optional interleaved eight-bit red, green, blue. 3*N entries if present.
     */
    RGB(index: number): number | null;
    rgbLength(): number;
    rgbArray(): Uint8Array | null;
    static startPCT(builder: flatbuffers.Builder): void;
    static addTilesetId(builder: flatbuffers.Builder, TILESET_IDOffset: flatbuffers.Offset): void;
    static addTilingScheme(builder: flatbuffers.Builder, TILING_SCHEME: dttTilingScheme): void;
    static addLevel(builder: flatbuffers.Builder, LEVEL: number): void;
    static addX(builder: flatbuffers.Builder, X: number): void;
    static addY(builder: flatbuffers.Builder, Y: number): void;
    static addRowOriginNorth(builder: flatbuffers.Builder, ROW_ORIGIN_NORTH: boolean): void;
    static addWestDeg(builder: flatbuffers.Builder, WEST_DEG: number): void;
    static addSouthDeg(builder: flatbuffers.Builder, SOUTH_DEG: number): void;
    static addEastDeg(builder: flatbuffers.Builder, EAST_DEG: number): void;
    static addNorthDeg(builder: flatbuffers.Builder, NORTH_DEG: number): void;
    static addVerticalDatum(builder: flatbuffers.Builder, VERTICAL_DATUM: dttVerticalDatum): void;
    static addVerticalDatumName(builder: flatbuffers.Builder, VERTICAL_DATUM_NAMEOffset: flatbuffers.Offset): void;
    static addHorizontalDatumName(builder: flatbuffers.Builder, HORIZONTAL_DATUM_NAMEOffset: flatbuffers.Offset): void;
    static addSourceClass(builder: flatbuffers.Builder, SOURCE_CLASS: dttSourceClass): void;
    static addProvenance(builder: flatbuffers.Builder, PROVENANCEOffset: flatbuffers.Offset): void;
    static addPointCount(builder: flatbuffers.Builder, POINT_COUNT: number): void;
    static addScale(builder: flatbuffers.Builder, SCALEOffset: flatbuffers.Offset): void;
    static createScaleVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createScaleVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startScaleVector(builder: flatbuffers.Builder, numElems: number): void;
    static addOffset(builder: flatbuffers.Builder, OFFSETOffset: flatbuffers.Offset): void;
    static createOffsetVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createOffsetVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startOffsetVector(builder: flatbuffers.Builder, numElems: number): void;
    static addPositionX(builder: flatbuffers.Builder, POSITION_XOffset: flatbuffers.Offset): void;
    static createPositionXVector(builder: flatbuffers.Builder, data: number[] | Int32Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createPositionXVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startPositionXVector(builder: flatbuffers.Builder, numElems: number): void;
    static addPositionY(builder: flatbuffers.Builder, POSITION_YOffset: flatbuffers.Offset): void;
    static createPositionYVector(builder: flatbuffers.Builder, data: number[] | Int32Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createPositionYVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startPositionYVector(builder: flatbuffers.Builder, numElems: number): void;
    static addPositionZ(builder: flatbuffers.Builder, POSITION_ZOffset: flatbuffers.Offset): void;
    static createPositionZVector(builder: flatbuffers.Builder, data: number[] | Int32Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createPositionZVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startPositionZVector(builder: flatbuffers.Builder, numElems: number): void;
    static addClassification(builder: flatbuffers.Builder, CLASSIFICATIONOffset: flatbuffers.Offset): void;
    static createClassificationVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startClassificationVector(builder: flatbuffers.Builder, numElems: number): void;
    static addReturnNumber(builder: flatbuffers.Builder, RETURN_NUMBEROffset: flatbuffers.Offset): void;
    static createReturnNumberVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startReturnNumberVector(builder: flatbuffers.Builder, numElems: number): void;
    static addNumberOfReturns(builder: flatbuffers.Builder, NUMBER_OF_RETURNSOffset: flatbuffers.Offset): void;
    static createNumberOfReturnsVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startNumberOfReturnsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addIntensity(builder: flatbuffers.Builder, INTENSITYOffset: flatbuffers.Offset): void;
    static createIntensityVector(builder: flatbuffers.Builder, data: number[] | Uint16Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createIntensityVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startIntensityVector(builder: flatbuffers.Builder, numElems: number): void;
    static addGpsTime(builder: flatbuffers.Builder, GPS_TIMEOffset: flatbuffers.Offset): void;
    static createGpsTimeVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createGpsTimeVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startGpsTimeVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRgb(builder: flatbuffers.Builder, RGBOffset: flatbuffers.Offset): void;
    static createRgbVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startRgbVector(builder: flatbuffers.Builder, numElems: number): void;
    static endPCT(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishPCTBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedPCTBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): PCTT;
    unpackTo(_o: PCTT): void;
}
export declare class PCTT implements flatbuffers.IGeneratedObject {
    TILESET_ID: string | Uint8Array | null;
    TILING_SCHEME: dttTilingScheme;
    LEVEL: number;
    X: number;
    Y: number;
    ROW_ORIGIN_NORTH: boolean;
    WEST_DEG: number;
    SOUTH_DEG: number;
    EAST_DEG: number;
    NORTH_DEG: number;
    VERTICAL_DATUM: dttVerticalDatum;
    VERTICAL_DATUM_NAME: string | Uint8Array | null;
    HORIZONTAL_DATUM_NAME: string | Uint8Array | null;
    SOURCE_CLASS: dttSourceClass;
    PROVENANCE: DTTProvenanceT | null;
    POINT_COUNT: number;
    SCALE: (number)[];
    OFFSET: (number)[];
    POSITION_X: (number)[];
    POSITION_Y: (number)[];
    POSITION_Z: (number)[];
    CLASSIFICATION: (number)[];
    RETURN_NUMBER: (number)[];
    NUMBER_OF_RETURNS: (number)[];
    INTENSITY: (number)[];
    GPS_TIME: (number)[];
    RGB: (number)[];
    constructor(TILESET_ID?: string | Uint8Array | null, TILING_SCHEME?: dttTilingScheme, LEVEL?: number, X?: number, Y?: number, ROW_ORIGIN_NORTH?: boolean, WEST_DEG?: number, SOUTH_DEG?: number, EAST_DEG?: number, NORTH_DEG?: number, VERTICAL_DATUM?: dttVerticalDatum, VERTICAL_DATUM_NAME?: string | Uint8Array | null, HORIZONTAL_DATUM_NAME?: string | Uint8Array | null, SOURCE_CLASS?: dttSourceClass, PROVENANCE?: DTTProvenanceT | null, POINT_COUNT?: number, SCALE?: (number)[], OFFSET?: (number)[], POSITION_X?: (number)[], POSITION_Y?: (number)[], POSITION_Z?: (number)[], CLASSIFICATION?: (number)[], RETURN_NUMBER?: (number)[], NUMBER_OF_RETURNS?: (number)[], INTENSITY?: (number)[], GPS_TIME?: (number)[], RGB?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PCT.d.ts.map