import * as flatbuffers from 'flatbuffers';
/**
 * The launch azimuth fitted to the hazard polygons whose ESTIMATE_ROLE is
 * FITTED, by least squares on their cross-track distances from the ground
 * track on the rotating Earth.
 */
export declare class lamAzimuthFit implements flatbuffers.IUnpackableObject<lamAzimuthFitT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): lamAzimuthFit;
    static getRootAslamAzimuthFit(bb: flatbuffers.ByteBuffer, obj?: lamAzimuthFit): lamAzimuthFit;
    static getSizePrefixedRootAslamAzimuthFit(bb: flatbuffers.ByteBuffer, obj?: lamAzimuthFit): lamAzimuthFit;
    /**
     * Earth-relative launch azimuth at the pad, in degrees clockwise from true
     * north, [0, 360). NaN when unstated.
     */
    AZIMUTH_DEG(): number;
    /**
     * One-sigma uncertainty of AZIMUTH_DEG in degrees. NaN when unstated.
     */
    AZIMUTH_UNCERTAINTY_DEG(): number;
    /**
     * Root mean square of the fitted polygons' cross-track residuals, with the
     * fit's weights, in meters. NaN when unstated.
     */
    RMS_CROSS_TRACK_RESIDUAL_M(): number;
    static startlamAzimuthFit(builder: flatbuffers.Builder): void;
    static addAzimuthDeg(builder: flatbuffers.Builder, AZIMUTH_DEG: number): void;
    static addAzimuthUncertaintyDeg(builder: flatbuffers.Builder, AZIMUTH_UNCERTAINTY_DEG: number): void;
    static addRmsCrossTrackResidualM(builder: flatbuffers.Builder, RMS_CROSS_TRACK_RESIDUAL_M: number): void;
    static endlamAzimuthFit(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createlamAzimuthFit(builder: flatbuffers.Builder, AZIMUTH_DEG: number, AZIMUTH_UNCERTAINTY_DEG: number, RMS_CROSS_TRACK_RESIDUAL_M: number): flatbuffers.Offset;
    unpack(): lamAzimuthFitT;
    unpackTo(_o: lamAzimuthFitT): void;
}
export declare class lamAzimuthFitT implements flatbuffers.IGeneratedObject {
    AZIMUTH_DEG: number;
    AZIMUTH_UNCERTAINTY_DEG: number;
    RMS_CROSS_TRACK_RESIDUAL_M: number;
    constructor(AZIMUTH_DEG?: number, AZIMUTH_UNCERTAINTY_DEG?: number, RMS_CROSS_TRACK_RESIDUAL_M?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=lamAzimuthFit.d.ts.map