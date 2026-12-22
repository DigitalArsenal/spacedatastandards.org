import * as flatbuffers from 'flatbuffers';
import { SCVAzElMaskPoint, SCVAzElMaskPointT } from './SCVAzElMaskPoint.js';
import { SCVEllipsoid, SCVEllipsoidT } from './SCVEllipsoid.js';
import { SCVVec3, SCVVec3T } from './SCVVec3.js';
import { scvCoordinateFrame } from './scvCoordinateFrame.js';
import { scvSarLookSide } from './scvSarLookSide.js';
import { scvSensorAxisConvention } from './scvSensorAxisConvention.js';
import { scvSensorRangeBoundaryKind } from './scvSensorRangeBoundaryKind.js';
import { scvSensorShapeKind } from './scvSensorShapeKind.js';
/**
 * The field-of-view shape of one sensor. $SCV carries it in SCVSensor; $SNR
 * carries the same table as the sensor definition's FIELD_OF_VIEW, so a
 * definition and an analysis request never describe a shape in two types.
 */
export declare class SCVSensorShapeContract implements flatbuffers.IUnpackableObject<SCVSensorShapeContractT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SCVSensorShapeContract;
    static getRootAsSCVSensorShapeContract(bb: flatbuffers.ByteBuffer, obj?: SCVSensorShapeContract): SCVSensorShapeContract;
    static getSizePrefixedRootAsSCVSensorShapeContract(bb: flatbuffers.ByteBuffer, obj?: SCVSensorShapeContract): SCVSensorShapeContract;
    SHAPE_KIND(): scvSensorShapeKind;
    AXIS_CONVENTION(): scvSensorAxisConvention;
    RANGE_BOUNDARY(): scvSensorRangeBoundaryKind;
    OUTER_HALF_ANGLE_DEG(): number;
    INNER_HALF_ANGLE_DEG(): number;
    /**
     * Start of the clock sector of a CONIC or SAR_ANNULAR_SECTOR shape, degrees about the boresight. The sector runs from
     * here up to MAX_CLOCK_ANGLE_DEG; MIN greater than MAX passes through 0. The defaults (0 and 360), or two equal
     * values, state no clock limit. For a boresight at nadir, as for every SAR_ANNULAR_SECTOR, the angle is measured from
     * the direction of travel along the ground track: 0 forward, 90 right, 180 aft, 270 left. The axis names of
     * AXIS_CONVENTION do not change that. For SAR_ANNULAR_SECTOR, SAR_LOOK_SIDE says how the sector is used.
     */
    MIN_CLOCK_ANGLE_DEG(): number;
    /**
     * End of the clock sector, degrees, measured as MIN_CLOCK_ANGLE_DEG is.
     */
    MAX_CLOCK_ANGLE_DEG(): number;
    /**
     * Half-angle of a RECTANGULAR shape across the track (cross-track), degrees in (0, 90). For a boresight at nadir,
     * measured perpendicular to the direction of travel along the ground track (toward clock 90 right and 270 left);
     * for a ground or fixed-boresight sensor, measured horizontally (side-to-side, perpendicular to local vertical).
     * The axis names of AXIS_CONVENTION do not change that.
     */
    X_HALF_ANGLE_DEG(): number;
    /**
     * Half-angle of a RECTANGULAR shape along the track (along-track), degrees in (0, 90). For a boresight at nadir,
     * measured along the direction of travel (toward clock 0 forward and 180 aft); for a ground or fixed-boresight
     * sensor, measured vertically (up-and-down in the boresight-vertical plane).
     */
    Y_HALF_ANGLE_DEG(): number;
    INNER_LOOK_ANGLE_DEG(): number;
    OUTER_LOOK_ANGLE_DEG(): number;
    SAR_SAMPLING_DENSITY(): number;
    MIN_RANGE_M(): number;
    MAX_RANGE_M(): number;
    POLYGON_VERTICES(index: number, obj?: SCVVec3): SCVVec3 | null;
    polygonVerticesLength(): number;
    POLYGON_FRAME(): scvCoordinateFrame;
    /**
     * Azimuth/elevation mask of a ground sensor, empty when the sensor has none.
     * Clips the shape: a direction below the mask is outside the field of view.
     */
    AZ_EL_MASK(index: number, obj?: SCVAzElMaskPoint): SCVAzElMaskPoint | null;
    azElMaskLength(): number;
    /**
     * For RANGE_BOUNDARY ALTITUDE_SHELL: the altitude ceiling, meters above ALTITUDE_REFERENCE. The ceiling surface is
     * the reference ellipsoid with every semi-axis made MAX_ALTITUDE_M longer, centered on the body and in its fixed
     * frame: on a sphere exactly MAX_ALTITUDE_M above it; on WGS84 within 3 m of the geodetic height up to 2,000 km.
     */
    MAX_ALTITUDE_M(): number;
    /**
     * The surface MAX_ALTITUDE_M is measured from. Absent: the standard ellipsoid of the body the sensor is on (WGS84
     * on the Earth). SEMI_INTERMEDIATE_M 0 is SEMI_MAJOR_M (an ellipsoid of revolution); a sphere has equal semi-axes.
     */
    ALTITUDE_REFERENCE(obj?: SCVEllipsoid): SCVEllipsoid | null;
    /**
     * For SAR_ANNULAR_SECTOR: which side(s) of the ground track the sensor can
     * image (LEFT, RIGHT, or BILATERAL when roll/steering supports both sides).
     * The side and the clock sector (MIN_CLOCK_ANGLE_DEG to MAX_CLOCK_ANGLE_DEG) combine as follows, always inside the
     * look angles.
     * BILATERAL: the sector and its mirror image across the ground track (clock c to 360 - c), so stating either side is
     * enough: 45 to 100 also covers 260 to 315. With no clock limit, the whole annulus. A sensor whose two sides are not
     * mirror images is two shapes, one LEFT and one RIGHT.
     * RIGHT: the part of the sector in 0 to 180. LEFT: the part in 180 to 360. With no clock limit, all of that side.
     * UNSPECIFIED: the writer states no side. The sector as written. With no clock limit, the whole annulus, which is the
     * widest reading and not a claim that the sensor looks both ways.
     * LEFT or RIGHT with a sector that covers none of that side is a contradiction. A writer must not publish it. A reader
     * refuses the shape and names both fields; it does not mirror the sector or ignore the side.
     * A reader never adds a side, a sector width or a sector center that the record does not state.
     */
    SAR_LOOK_SIDE(): scvSarLookSide;
    static startSCVSensorShapeContract(builder: flatbuffers.Builder): void;
    static addShapeKind(builder: flatbuffers.Builder, SHAPE_KIND: scvSensorShapeKind): void;
    static addAxisConvention(builder: flatbuffers.Builder, AXIS_CONVENTION: scvSensorAxisConvention): void;
    static addRangeBoundary(builder: flatbuffers.Builder, RANGE_BOUNDARY: scvSensorRangeBoundaryKind): void;
    static addOuterHalfAngleDeg(builder: flatbuffers.Builder, OUTER_HALF_ANGLE_DEG: number): void;
    static addInnerHalfAngleDeg(builder: flatbuffers.Builder, INNER_HALF_ANGLE_DEG: number): void;
    static addMinClockAngleDeg(builder: flatbuffers.Builder, MIN_CLOCK_ANGLE_DEG: number): void;
    static addMaxClockAngleDeg(builder: flatbuffers.Builder, MAX_CLOCK_ANGLE_DEG: number): void;
    static addXHalfAngleDeg(builder: flatbuffers.Builder, X_HALF_ANGLE_DEG: number): void;
    static addYHalfAngleDeg(builder: flatbuffers.Builder, Y_HALF_ANGLE_DEG: number): void;
    static addInnerLookAngleDeg(builder: flatbuffers.Builder, INNER_LOOK_ANGLE_DEG: number): void;
    static addOuterLookAngleDeg(builder: flatbuffers.Builder, OUTER_LOOK_ANGLE_DEG: number): void;
    static addSarSamplingDensity(builder: flatbuffers.Builder, SAR_SAMPLING_DENSITY: number): void;
    static addMinRangeM(builder: flatbuffers.Builder, MIN_RANGE_M: number): void;
    static addMaxRangeM(builder: flatbuffers.Builder, MAX_RANGE_M: number): void;
    static addPolygonVertices(builder: flatbuffers.Builder, POLYGON_VERTICESOffset: flatbuffers.Offset): void;
    static createPolygonVerticesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startPolygonVerticesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addPolygonFrame(builder: flatbuffers.Builder, POLYGON_FRAME: scvCoordinateFrame): void;
    static addAzElMask(builder: flatbuffers.Builder, AZ_EL_MASKOffset: flatbuffers.Offset): void;
    static createAzElMaskVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startAzElMaskVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMaxAltitudeM(builder: flatbuffers.Builder, MAX_ALTITUDE_M: number): void;
    static addAltitudeReference(builder: flatbuffers.Builder, ALTITUDE_REFERENCEOffset: flatbuffers.Offset): void;
    static addSarLookSide(builder: flatbuffers.Builder, SAR_LOOK_SIDE: scvSarLookSide): void;
    static endSCVSensorShapeContract(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): SCVSensorShapeContractT;
    unpackTo(_o: SCVSensorShapeContractT): void;
}
export declare class SCVSensorShapeContractT implements flatbuffers.IGeneratedObject {
    SHAPE_KIND: scvSensorShapeKind;
    AXIS_CONVENTION: scvSensorAxisConvention;
    RANGE_BOUNDARY: scvSensorRangeBoundaryKind;
    OUTER_HALF_ANGLE_DEG: number;
    INNER_HALF_ANGLE_DEG: number;
    MIN_CLOCK_ANGLE_DEG: number;
    MAX_CLOCK_ANGLE_DEG: number;
    X_HALF_ANGLE_DEG: number;
    Y_HALF_ANGLE_DEG: number;
    INNER_LOOK_ANGLE_DEG: number;
    OUTER_LOOK_ANGLE_DEG: number;
    SAR_SAMPLING_DENSITY: number;
    MIN_RANGE_M: number;
    MAX_RANGE_M: number;
    POLYGON_VERTICES: (SCVVec3T)[];
    POLYGON_FRAME: scvCoordinateFrame;
    AZ_EL_MASK: (SCVAzElMaskPointT)[];
    MAX_ALTITUDE_M: number;
    ALTITUDE_REFERENCE: SCVEllipsoidT | null;
    SAR_LOOK_SIDE: scvSarLookSide;
    constructor(SHAPE_KIND?: scvSensorShapeKind, AXIS_CONVENTION?: scvSensorAxisConvention, RANGE_BOUNDARY?: scvSensorRangeBoundaryKind, OUTER_HALF_ANGLE_DEG?: number, INNER_HALF_ANGLE_DEG?: number, MIN_CLOCK_ANGLE_DEG?: number, MAX_CLOCK_ANGLE_DEG?: number, X_HALF_ANGLE_DEG?: number, Y_HALF_ANGLE_DEG?: number, INNER_LOOK_ANGLE_DEG?: number, OUTER_LOOK_ANGLE_DEG?: number, SAR_SAMPLING_DENSITY?: number, MIN_RANGE_M?: number, MAX_RANGE_M?: number, POLYGON_VERTICES?: (SCVVec3T)[], POLYGON_FRAME?: scvCoordinateFrame, AZ_EL_MASK?: (SCVAzElMaskPointT)[], MAX_ALTITUDE_M?: number, ALTITUDE_REFERENCE?: SCVEllipsoidT | null, SAR_LOOK_SIDE?: scvSarLookSide);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SCVSensorShapeContract.d.ts.map