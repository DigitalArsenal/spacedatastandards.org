import * as flatbuffers from 'flatbuffers';
/**
 * Geodetic bounding box, WGS-84 degrees. A box that is present states all
 * four edges; when the extent is unknown, the whole table is absent.
 */
export declare class GDIBoundingBox implements flatbuffers.IUnpackableObject<GDIBoundingBoxT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): GDIBoundingBox;
    static getRootAsGDIBoundingBox(bb: flatbuffers.ByteBuffer, obj?: GDIBoundingBox): GDIBoundingBox;
    static getSizePrefixedRootAsGDIBoundingBox(bb: flatbuffers.ByteBuffer, obj?: GDIBoundingBox): GDIBoundingBox;
    /**
     * West edge longitude, WGS-84 degrees east, -180 to 180. WEST_DEG greater
     * than EAST_DEG means the box crosses the antimeridian.
     */
    WEST_DEG(): number;
    /**
     * South edge geodetic latitude, WGS-84 degrees north, -90 to 90.
     */
    SOUTH_DEG(): number;
    /**
     * East edge longitude, WGS-84 degrees east, -180 to 180. Less than WEST_DEG
     * when the box crosses the antimeridian.
     */
    EAST_DEG(): number;
    /**
     * North edge geodetic latitude, WGS-84 degrees north, -90 to 90.
     */
    NORTH_DEG(): number;
    /**
     * True when the imagery is stated to cover the whole globe. Never set
     * because the extent is unknown.
     */
    GLOBAL(): boolean;
    static startGDIBoundingBox(builder: flatbuffers.Builder): void;
    static addWestDeg(builder: flatbuffers.Builder, WEST_DEG: number): void;
    static addSouthDeg(builder: flatbuffers.Builder, SOUTH_DEG: number): void;
    static addEastDeg(builder: flatbuffers.Builder, EAST_DEG: number): void;
    static addNorthDeg(builder: flatbuffers.Builder, NORTH_DEG: number): void;
    static addGlobal(builder: flatbuffers.Builder, GLOBAL: boolean): void;
    static endGDIBoundingBox(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createGDIBoundingBox(builder: flatbuffers.Builder, WEST_DEG: number, SOUTH_DEG: number, EAST_DEG: number, NORTH_DEG: number, GLOBAL: boolean): flatbuffers.Offset;
    unpack(): GDIBoundingBoxT;
    unpackTo(_o: GDIBoundingBoxT): void;
}
export declare class GDIBoundingBoxT implements flatbuffers.IGeneratedObject {
    WEST_DEG: number;
    SOUTH_DEG: number;
    EAST_DEG: number;
    NORTH_DEG: number;
    GLOBAL: boolean;
    constructor(WEST_DEG?: number, SOUTH_DEG?: number, EAST_DEG?: number, NORTH_DEG?: number, GLOBAL?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=GDIBoundingBox.d.ts.map