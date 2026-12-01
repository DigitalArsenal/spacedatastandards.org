import * as flatbuffers from 'flatbuffers';
import { cdsRegionKind } from './cdsRegionKind.js';
/**
 * The coverage goal.
 */
export declare class CDSGoal implements flatbuffers.IUnpackableObject<CDSGoalT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CDSGoal;
    static getRootAsCDSGoal(bb: flatbuffers.ByteBuffer, obj?: CDSGoal): CDSGoal;
    static getSizePrefixedRootAsCDSGoal(bb: flatbuffers.ByteBuffer, obj?: CDSGoal): CDSGoal;
    /**
     * n: every point of the region sees at least n satellites at all times.
     */
    FOLD(): number;
    REGION_KIND(): cdsRegionKind;
    /**
     * LATITUDE_BAND: southern edge, degrees.
     */
    MIN_LATITUDE_DEG(): number;
    /**
     * LATITUDE_BAND: northern edge, degrees. ELLIPTICAL patterns read both
     * edges as geodetic latitudes.
     */
    MAX_LATITUDE_DEG(): number;
    /**
     * Required minimum look angle, degrees: every point of the region sees at
     * least FOLD satellites at or above this elevation above its geodetic
     * horizon at all times. ELLIPTICAL patterns are checked against it
     * (CDSDesign.MEETS_GOAL). It is a goal, not the sensor's footprint bound
     * (CDSSensor.MIN_ELEVATION_DEG).
     */
    MIN_ELEVATION_DEG(): number;
    HAS_MIN_ELEVATION(): boolean;
    static startCDSGoal(builder: flatbuffers.Builder): void;
    static addFold(builder: flatbuffers.Builder, FOLD: number): void;
    static addRegionKind(builder: flatbuffers.Builder, REGION_KIND: cdsRegionKind): void;
    static addMinLatitudeDeg(builder: flatbuffers.Builder, MIN_LATITUDE_DEG: number): void;
    static addMaxLatitudeDeg(builder: flatbuffers.Builder, MAX_LATITUDE_DEG: number): void;
    static addMinElevationDeg(builder: flatbuffers.Builder, MIN_ELEVATION_DEG: number): void;
    static addHasMinElevation(builder: flatbuffers.Builder, HAS_MIN_ELEVATION: boolean): void;
    static endCDSGoal(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createCDSGoal(builder: flatbuffers.Builder, FOLD: number, REGION_KIND: cdsRegionKind, MIN_LATITUDE_DEG: number, MAX_LATITUDE_DEG: number, MIN_ELEVATION_DEG: number, HAS_MIN_ELEVATION: boolean): flatbuffers.Offset;
    unpack(): CDSGoalT;
    unpackTo(_o: CDSGoalT): void;
}
export declare class CDSGoalT implements flatbuffers.IGeneratedObject {
    FOLD: number;
    REGION_KIND: cdsRegionKind;
    MIN_LATITUDE_DEG: number;
    MAX_LATITUDE_DEG: number;
    MIN_ELEVATION_DEG: number;
    HAS_MIN_ELEVATION: boolean;
    constructor(FOLD?: number, REGION_KIND?: cdsRegionKind, MIN_LATITUDE_DEG?: number, MAX_LATITUDE_DEG?: number, MIN_ELEVATION_DEG?: number, HAS_MIN_ELEVATION?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CDSGoal.d.ts.map