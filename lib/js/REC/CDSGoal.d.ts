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
     * LATITUDE_BAND: northern edge, degrees.
     */
    MAX_LATITUDE_DEG(): number;
    static startCDSGoal(builder: flatbuffers.Builder): void;
    static addFold(builder: flatbuffers.Builder, FOLD: number): void;
    static addRegionKind(builder: flatbuffers.Builder, REGION_KIND: cdsRegionKind): void;
    static addMinLatitudeDeg(builder: flatbuffers.Builder, MIN_LATITUDE_DEG: number): void;
    static addMaxLatitudeDeg(builder: flatbuffers.Builder, MAX_LATITUDE_DEG: number): void;
    static endCDSGoal(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createCDSGoal(builder: flatbuffers.Builder, FOLD: number, REGION_KIND: cdsRegionKind, MIN_LATITUDE_DEG: number, MAX_LATITUDE_DEG: number): flatbuffers.Offset;
    unpack(): CDSGoalT;
    unpackTo(_o: CDSGoalT): void;
}
export declare class CDSGoalT implements flatbuffers.IGeneratedObject {
    FOLD: number;
    REGION_KIND: cdsRegionKind;
    MIN_LATITUDE_DEG: number;
    MAX_LATITUDE_DEG: number;
    constructor(FOLD?: number, REGION_KIND?: cdsRegionKind, MIN_LATITUDE_DEG?: number, MAX_LATITUDE_DEG?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CDSGoal.d.ts.map