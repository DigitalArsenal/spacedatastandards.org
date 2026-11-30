import * as flatbuffers from 'flatbuffers';
/**
 * One confidence ellipse of a footprint on the ground: centered on the
 * landed flights' mean point, shaped by their covariance (east and north of
 * the chosen point, in its local axes), and sized to hold the stated share
 * of the landed flights.
 */
export declare class mplFootprintEllipse implements flatbuffers.IUnpackableObject<mplFootprintEllipseT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): mplFootprintEllipse;
    static getRootAsmplFootprintEllipse(bb: flatbuffers.ByteBuffer, obj?: mplFootprintEllipse): mplFootprintEllipse;
    static getSizePrefixedRootAsmplFootprintEllipse(bb: flatbuffers.ByteBuffer, obj?: mplFootprintEllipse): mplFootprintEllipse;
    /**
     * The share of the landed flights inside it, percent.
     */
    CONFIDENCE_PERCENT(): number;
    /**
     * Its center, geodetic (WGS 84), deg.
     */
    CENTER_LATITUDE_DEG(): number;
    CENTER_LONGITUDE_DEG(): number;
    /**
     * Its semi-axes on the ground, km.
     */
    SEMI_MAJOR_KM(): number;
    SEMI_MINOR_KM(): number;
    /**
     * The major axis's direction, deg clockwise from north (0 to 180).
     */
    MAJOR_AXIS_AZIMUTH_DEG(): number;
    /**
     * Landed flights inside it or on its edge.
     */
    INSIDE(): number;
    static startmplFootprintEllipse(builder: flatbuffers.Builder): void;
    static addConfidencePercent(builder: flatbuffers.Builder, CONFIDENCE_PERCENT: number): void;
    static addCenterLatitudeDeg(builder: flatbuffers.Builder, CENTER_LATITUDE_DEG: number): void;
    static addCenterLongitudeDeg(builder: flatbuffers.Builder, CENTER_LONGITUDE_DEG: number): void;
    static addSemiMajorKm(builder: flatbuffers.Builder, SEMI_MAJOR_KM: number): void;
    static addSemiMinorKm(builder: flatbuffers.Builder, SEMI_MINOR_KM: number): void;
    static addMajorAxisAzimuthDeg(builder: flatbuffers.Builder, MAJOR_AXIS_AZIMUTH_DEG: number): void;
    static addInside(builder: flatbuffers.Builder, INSIDE: number): void;
    static endmplFootprintEllipse(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createmplFootprintEllipse(builder: flatbuffers.Builder, CONFIDENCE_PERCENT: number, CENTER_LATITUDE_DEG: number, CENTER_LONGITUDE_DEG: number, SEMI_MAJOR_KM: number, SEMI_MINOR_KM: number, MAJOR_AXIS_AZIMUTH_DEG: number, INSIDE: number): flatbuffers.Offset;
    unpack(): mplFootprintEllipseT;
    unpackTo(_o: mplFootprintEllipseT): void;
}
export declare class mplFootprintEllipseT implements flatbuffers.IGeneratedObject {
    CONFIDENCE_PERCENT: number;
    CENTER_LATITUDE_DEG: number;
    CENTER_LONGITUDE_DEG: number;
    SEMI_MAJOR_KM: number;
    SEMI_MINOR_KM: number;
    MAJOR_AXIS_AZIMUTH_DEG: number;
    INSIDE: number;
    constructor(CONFIDENCE_PERCENT?: number, CENTER_LATITUDE_DEG?: number, CENTER_LONGITUDE_DEG?: number, SEMI_MAJOR_KM?: number, SEMI_MINOR_KM?: number, MAJOR_AXIS_AZIMUTH_DEG?: number, INSIDE?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=mplFootprintEllipse.d.ts.map