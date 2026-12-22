import * as flatbuffers from 'flatbuffers';
import { oxcErrorModelKind } from './oxcErrorModelKind.js';
/**
 * The stated error of the predictions. The sigmas below are those of consider
 * parameters: 1-sigma errors of the orbit record at the first observation,
 * independent of each other.
 */
export declare class OXCErrorModel implements flatbuffers.IUnpackableObject<OXCErrorModelT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OXCErrorModel;
    static getRootAsOXCErrorModel(bb: flatbuffers.ByteBuffer, obj?: OXCErrorModel): OXCErrorModel;
    static getSizePrefixedRootAsOXCErrorModel(bb: flatbuffers.ByteBuffer, obj?: OXCErrorModel): OXCErrorModel;
    KIND(): oxcErrorModelKind;
    /**
     * rev/day.
     */
    SIGMA_MEAN_MOTION(): number;
    /**
     * Mean argument of latitude (argument of perigee plus mean anomaly), deg.
     */
    SIGMA_ARGUMENT_OF_LATITUDE(): number;
    /**
     * Each of the two components of the eccentricity vector, dimensionless.
     */
    SIGMA_ECCENTRICITY_VECTOR(): number;
    /**
     * Tilt of the orbit plane about each of two axes in it, deg.
     */
    SIGMA_ORBIT_PLANE(): number;
    /**
     * Drag term, as a fraction of it.
     */
    SIGMA_DRAG(): number;
    /**
     * Covariance of what these leave of the predictions' error, independent
     * from epoch to epoch: the lower triangle, row by row, over radial,
     * in-track and cross-track position (km) and velocity (km/s) along the same
     * axes. 21 values.
     */
    REST_COVARIANCE_LTM(index: number): number | null;
    restCovarianceLtmLength(): number;
    restCovarianceLtmArray(): Float64Array | null;
    static startOXCErrorModel(builder: flatbuffers.Builder): void;
    static addKind(builder: flatbuffers.Builder, KIND: oxcErrorModelKind): void;
    static addSigmaMeanMotion(builder: flatbuffers.Builder, SIGMA_MEAN_MOTION: number): void;
    static addSigmaArgumentOfLatitude(builder: flatbuffers.Builder, SIGMA_ARGUMENT_OF_LATITUDE: number): void;
    static addSigmaEccentricityVector(builder: flatbuffers.Builder, SIGMA_ECCENTRICITY_VECTOR: number): void;
    static addSigmaOrbitPlane(builder: flatbuffers.Builder, SIGMA_ORBIT_PLANE: number): void;
    static addSigmaDrag(builder: flatbuffers.Builder, SIGMA_DRAG: number): void;
    static addRestCovarianceLtm(builder: flatbuffers.Builder, REST_COVARIANCE_LTMOffset: flatbuffers.Offset): void;
    static createRestCovarianceLtmVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createRestCovarianceLtmVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startRestCovarianceLtmVector(builder: flatbuffers.Builder, numElems: number): void;
    static endOXCErrorModel(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createOXCErrorModel(builder: flatbuffers.Builder, KIND: oxcErrorModelKind, SIGMA_MEAN_MOTION: number, SIGMA_ARGUMENT_OF_LATITUDE: number, SIGMA_ECCENTRICITY_VECTOR: number, SIGMA_ORBIT_PLANE: number, SIGMA_DRAG: number, REST_COVARIANCE_LTMOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): OXCErrorModelT;
    unpackTo(_o: OXCErrorModelT): void;
}
export declare class OXCErrorModelT implements flatbuffers.IGeneratedObject {
    KIND: oxcErrorModelKind;
    SIGMA_MEAN_MOTION: number;
    SIGMA_ARGUMENT_OF_LATITUDE: number;
    SIGMA_ECCENTRICITY_VECTOR: number;
    SIGMA_ORBIT_PLANE: number;
    SIGMA_DRAG: number;
    REST_COVARIANCE_LTM: (number)[];
    constructor(KIND?: oxcErrorModelKind, SIGMA_MEAN_MOTION?: number, SIGMA_ARGUMENT_OF_LATITUDE?: number, SIGMA_ECCENTRICITY_VECTOR?: number, SIGMA_ORBIT_PLANE?: number, SIGMA_DRAG?: number, REST_COVARIANCE_LTM?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OXCErrorModel.d.ts.map