import * as flatbuffers from 'flatbuffers';
/**
 * Attitude, navigation and imaging performance. It depends on axis, statistic, mode and altitude.
 */
export declare class SPCSensing implements flatbuffers.IUnpackableObject<SPCSensingT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SPCSensing;
    static getRootAsSPCSensing(bb: flatbuffers.ByteBuffer, obj?: SPCSensing): SPCSensing;
    static getSizePrefixedRootAsSPCSensing(bb: flatbuffers.ByteBuffer, obj?: SPCSensing): SPCSensing;
    /**
     * sun_sensor, star_tracker, gnss, earth_horizon, magnetometer, InGaAs ...
     */
    SENSOR_TYPE(): string | null;
    SENSOR_TYPE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    UPDATE_HZ(): number;
    FIELD_OF_VIEW_DEG(): number;
    POSITION_ACCURACY_M(): number;
    ACCURACY_ARCSEC(): number;
    /**
     * Ground sample distance at GSD_ALTITUDE_KM.
     */
    GSD_M(): number;
    GSD_ALTITUDE_KM(): number;
    SWATH_KM(): number;
    static startSPCSensing(builder: flatbuffers.Builder): void;
    static addSensorType(builder: flatbuffers.Builder, SENSOR_TYPEOffset: flatbuffers.Offset): void;
    static addUpdateHz(builder: flatbuffers.Builder, UPDATE_HZ: number): void;
    static addFieldOfViewDeg(builder: flatbuffers.Builder, FIELD_OF_VIEW_DEG: number): void;
    static addPositionAccuracyM(builder: flatbuffers.Builder, POSITION_ACCURACY_M: number): void;
    static addAccuracyArcsec(builder: flatbuffers.Builder, ACCURACY_ARCSEC: number): void;
    static addGsdM(builder: flatbuffers.Builder, GSD_M: number): void;
    static addGsdAltitudeKm(builder: flatbuffers.Builder, GSD_ALTITUDE_KM: number): void;
    static addSwathKm(builder: flatbuffers.Builder, SWATH_KM: number): void;
    static endSPCSensing(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSPCSensing(builder: flatbuffers.Builder, SENSOR_TYPEOffset: flatbuffers.Offset, UPDATE_HZ: number, FIELD_OF_VIEW_DEG: number, POSITION_ACCURACY_M: number, ACCURACY_ARCSEC: number, GSD_M: number, GSD_ALTITUDE_KM: number, SWATH_KM: number): flatbuffers.Offset;
    unpack(): SPCSensingT;
    unpackTo(_o: SPCSensingT): void;
}
export declare class SPCSensingT implements flatbuffers.IGeneratedObject {
    SENSOR_TYPE: string | Uint8Array | null;
    UPDATE_HZ: number;
    FIELD_OF_VIEW_DEG: number;
    POSITION_ACCURACY_M: number;
    ACCURACY_ARCSEC: number;
    GSD_M: number;
    GSD_ALTITUDE_KM: number;
    SWATH_KM: number;
    constructor(SENSOR_TYPE?: string | Uint8Array | null, UPDATE_HZ?: number, FIELD_OF_VIEW_DEG?: number, POSITION_ACCURACY_M?: number, ACCURACY_ARCSEC?: number, GSD_M?: number, GSD_ALTITUDE_KM?: number, SWATH_KM?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SPCSensing.d.ts.map