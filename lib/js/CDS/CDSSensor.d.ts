import * as flatbuffers from 'flatbuffers';
/**
 * What a satellite's footprint is bound by. With both, the tighter one binds.
 * With neither, the footprint is bound by the horizon (elevation zero).
 */
export declare class CDSSensor implements flatbuffers.IUnpackableObject<CDSSensorT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CDSSensor;
    static getRootAsCDSSensor(bb: flatbuffers.ByteBuffer, obj?: CDSSensor): CDSSensor;
    static getSizePrefixedRootAsCDSSensor(bb: flatbuffers.ByteBuffer, obj?: CDSSensor): CDSSensor;
    /**
     * Minimum elevation of a satellite seen from the ground, degrees.
     */
    MIN_ELEVATION_DEG(): number;
    HAS_MIN_ELEVATION(): boolean;
    /**
     * Half-angle of the sensor's nadir-pointed cone, degrees.
     */
    NADIR_HALF_ANGLE_DEG(): number;
    HAS_NADIR_HALF_ANGLE(): boolean;
    static startCDSSensor(builder: flatbuffers.Builder): void;
    static addMinElevationDeg(builder: flatbuffers.Builder, MIN_ELEVATION_DEG: number): void;
    static addHasMinElevation(builder: flatbuffers.Builder, HAS_MIN_ELEVATION: boolean): void;
    static addNadirHalfAngleDeg(builder: flatbuffers.Builder, NADIR_HALF_ANGLE_DEG: number): void;
    static addHasNadirHalfAngle(builder: flatbuffers.Builder, HAS_NADIR_HALF_ANGLE: boolean): void;
    static endCDSSensor(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createCDSSensor(builder: flatbuffers.Builder, MIN_ELEVATION_DEG: number, HAS_MIN_ELEVATION: boolean, NADIR_HALF_ANGLE_DEG: number, HAS_NADIR_HALF_ANGLE: boolean): flatbuffers.Offset;
    unpack(): CDSSensorT;
    unpackTo(_o: CDSSensorT): void;
}
export declare class CDSSensorT implements flatbuffers.IGeneratedObject {
    MIN_ELEVATION_DEG: number;
    HAS_MIN_ELEVATION: boolean;
    NADIR_HALF_ANGLE_DEG: number;
    HAS_NADIR_HALF_ANGLE: boolean;
    constructor(MIN_ELEVATION_DEG?: number, HAS_MIN_ELEVATION?: boolean, NADIR_HALF_ANGLE_DEG?: number, HAS_NADIR_HALF_ANGLE?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CDSSensor.d.ts.map