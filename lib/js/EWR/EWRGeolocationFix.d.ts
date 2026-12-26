import * as flatbuffers from 'flatbuffers';
import { ewrGeoFixMethod } from './ewrGeoFixMethod.js';
/**
 * Position of one emitter, found by one or more passive receivers. NaN means not stated.
 */
export declare class EWRGeolocationFix implements flatbuffers.IUnpackableObject<EWRGeolocationFixT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): EWRGeolocationFix;
    static getRootAsEWRGeolocationFix(bb: flatbuffers.ByteBuffer, obj?: EWRGeolocationFix): EWRGeolocationFix;
    static getSizePrefixedRootAsEWRGeolocationFix(bb: flatbuffers.ByteBuffer, obj?: EWRGeolocationFix): EWRGeolocationFix;
    /**
     * $SEN.ID of each receiver whose measurements made the fix.
     */
    BASELINE_NODE_IDS(index: number): string;
    BASELINE_NODE_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    baselineNodeIdsLength(): number;
    /**
     * How the position was found.
     */
    FIX_METHOD(): ewrGeoFixMethod;
    /**
     * Geodetic latitude of the emitter, WGS-84 degrees north.
     */
    LATITUDE_DEG(): number;
    /**
     * Geodetic longitude of the emitter, WGS-84 degrees east.
     */
    LONGITUDE_DEG(): number;
    /**
     * Semi-major axis of the 1-sigma error ellipse on the ground, m.
     */
    SEMI_MAJOR_M(): number;
    /**
     * Semi-minor axis of the 1-sigma error ellipse on the ground, m.
     */
    SEMI_MINOR_M(): number;
    /**
     * Direction of the semi-major axis, degrees clockwise from true north.
     */
    ORIENTATION_DEG(): number;
    /**
     * Pulse repetition interval of the emitter, microseconds.
     */
    PRI_US(): number;
    /**
     * Pulse width of the emitter, microseconds.
     */
    PW_US(): number;
    /**
     * Scan pattern of the emitter, such as "CIRCULAR" or "SECTOR".
     */
    SCAN_TYPE(): string | null;
    SCAN_TYPE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startEWRGeolocationFix(builder: flatbuffers.Builder): void;
    static addBaselineNodeIds(builder: flatbuffers.Builder, BASELINE_NODE_IDSOffset: flatbuffers.Offset): void;
    static createBaselineNodeIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startBaselineNodeIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addFixMethod(builder: flatbuffers.Builder, FIX_METHOD: ewrGeoFixMethod): void;
    static addLatitudeDeg(builder: flatbuffers.Builder, LATITUDE_DEG: number): void;
    static addLongitudeDeg(builder: flatbuffers.Builder, LONGITUDE_DEG: number): void;
    static addSemiMajorM(builder: flatbuffers.Builder, SEMI_MAJOR_M: number): void;
    static addSemiMinorM(builder: flatbuffers.Builder, SEMI_MINOR_M: number): void;
    static addOrientationDeg(builder: flatbuffers.Builder, ORIENTATION_DEG: number): void;
    static addPriUs(builder: flatbuffers.Builder, PRI_US: number): void;
    static addPwUs(builder: flatbuffers.Builder, PW_US: number): void;
    static addScanType(builder: flatbuffers.Builder, SCAN_TYPEOffset: flatbuffers.Offset): void;
    static endEWRGeolocationFix(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createEWRGeolocationFix(builder: flatbuffers.Builder, BASELINE_NODE_IDSOffset: flatbuffers.Offset, FIX_METHOD: ewrGeoFixMethod, LATITUDE_DEG: number, LONGITUDE_DEG: number, SEMI_MAJOR_M: number, SEMI_MINOR_M: number, ORIENTATION_DEG: number, PRI_US: number, PW_US: number, SCAN_TYPEOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): EWRGeolocationFixT;
    unpackTo(_o: EWRGeolocationFixT): void;
}
export declare class EWRGeolocationFixT implements flatbuffers.IGeneratedObject {
    BASELINE_NODE_IDS: (string)[];
    FIX_METHOD: ewrGeoFixMethod;
    LATITUDE_DEG: number;
    LONGITUDE_DEG: number;
    SEMI_MAJOR_M: number;
    SEMI_MINOR_M: number;
    ORIENTATION_DEG: number;
    PRI_US: number;
    PW_US: number;
    SCAN_TYPE: string | Uint8Array | null;
    constructor(BASELINE_NODE_IDS?: (string)[], FIX_METHOD?: ewrGeoFixMethod, LATITUDE_DEG?: number, LONGITUDE_DEG?: number, SEMI_MAJOR_M?: number, SEMI_MINOR_M?: number, ORIENTATION_DEG?: number, PRI_US?: number, PW_US?: number, SCAN_TYPE?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=EWRGeolocationFix.d.ts.map