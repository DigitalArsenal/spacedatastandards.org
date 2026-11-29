import * as flatbuffers from 'flatbuffers';
/**
 * GroundPass: a circular orbit of a stated altitude and inclination whose
 * ground track passes over a ground point PASS_OFFSET_S after the plan's
 * start.
 */
export declare class mplGroundPassRequest implements flatbuffers.IUnpackableObject<mplGroundPassRequestT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): mplGroundPassRequest;
    static getRootAsmplGroundPassRequest(bb: flatbuffers.ByteBuffer, obj?: mplGroundPassRequest): mplGroundPassRequest;
    static getSizePrefixedRootAsmplGroundPassRequest(bb: flatbuffers.ByteBuffer, obj?: mplGroundPassRequest): mplGroundPassRequest;
    /**
     * Altitude above the WGS 84 equatorial radius, km.
     */
    ALTITUDE_KM(): number;
    INCLINATION_DEG(): number;
    /**
     * The point, geodetic (WGS 84), deg.
     */
    LATITUDE_DEG(): number;
    LONGITUDE_DEG(): number;
    /**
     * The pass, s after the plan's start.
     */
    PASS_OFFSET_S(): number;
    /**
     * Over the point northbound (false) or southbound (true).
     */
    DESCENDING(): boolean;
    static startmplGroundPassRequest(builder: flatbuffers.Builder): void;
    static addAltitudeKm(builder: flatbuffers.Builder, ALTITUDE_KM: number): void;
    static addInclinationDeg(builder: flatbuffers.Builder, INCLINATION_DEG: number): void;
    static addLatitudeDeg(builder: flatbuffers.Builder, LATITUDE_DEG: number): void;
    static addLongitudeDeg(builder: flatbuffers.Builder, LONGITUDE_DEG: number): void;
    static addPassOffsetS(builder: flatbuffers.Builder, PASS_OFFSET_S: number): void;
    static addDescending(builder: flatbuffers.Builder, DESCENDING: boolean): void;
    static endmplGroundPassRequest(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createmplGroundPassRequest(builder: flatbuffers.Builder, ALTITUDE_KM: number, INCLINATION_DEG: number, LATITUDE_DEG: number, LONGITUDE_DEG: number, PASS_OFFSET_S: number, DESCENDING: boolean): flatbuffers.Offset;
    unpack(): mplGroundPassRequestT;
    unpackTo(_o: mplGroundPassRequestT): void;
}
export declare class mplGroundPassRequestT implements flatbuffers.IGeneratedObject {
    ALTITUDE_KM: number;
    INCLINATION_DEG: number;
    LATITUDE_DEG: number;
    LONGITUDE_DEG: number;
    PASS_OFFSET_S: number;
    DESCENDING: boolean;
    constructor(ALTITUDE_KM?: number, INCLINATION_DEG?: number, LATITUDE_DEG?: number, LONGITUDE_DEG?: number, PASS_OFFSET_S?: number, DESCENDING?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=mplGroundPassRequest.d.ts.map