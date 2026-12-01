import * as flatbuffers from 'flatbuffers';
import { CDSBody, CDSBodyT } from './CDSBody.js';
import { CDSGoal, CDSGoalT } from './CDSGoal.js';
import { CDSPattern, CDSPatternT } from './CDSPattern.js';
import { CDSSearch, CDSSearchT } from './CDSSearch.js';
import { CDSSensor, CDSSensorT } from './CDSSensor.js';
import { cdsEntryPoint } from './cdsEntryPoint.js';
import { cdsPropagation } from './cdsPropagation.js';
export declare class CDSRequest implements flatbuffers.IUnpackableObject<CDSRequestT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CDSRequest;
    static getRootAsCDSRequest(bb: flatbuffers.ByteBuffer, obj?: CDSRequest): CDSRequest;
    static getSizePrefixedRootAsCDSRequest(bb: flatbuffers.ByteBuffer, obj?: CDSRequest): CDSRequest;
    METHOD(): cdsEntryPoint;
    BODY(obj?: CDSBody): CDSBody | null;
    GOAL(obj?: CDSGoal): CDSGoal | null;
    SENSOR(obj?: CDSSensor): CDSSensor | null;
    /**
     * EVALUATE: the pattern.
     */
    PATTERN(obj?: CDSPattern): CDSPattern | null;
    /**
     * DESIGN: the space searched.
     */
    SEARCH(obj?: CDSSearch): CDSSearch | null;
    /**
     * Satellites closer than this at any time collide, degrees of
     * Earth-central angle. The default excludes exact collisions only.
     */
    MIN_SEPARATION_DEG(): number;
    /**
     * Certification tolerance on RMAX_DEG over time and on the design search
     * over inclination, degrees; ELLIPTICAL: on the minimum look angle over the
     * region and over time, and on the family search.
     */
    TOLERANCE_DEG(): number;
    /**
     * ELLIPTICAL: how the orbits move.
     */
    PROPAGATION(): cdsPropagation;
    /**
     * ELLIPTICAL: the span measured from time zero, seconds. Zero: one period,
     * when every satellite has one semi-major axis under TWO_BODY.
     */
    DURATION_SEC(): number;
    static startCDSRequest(builder: flatbuffers.Builder): void;
    static addMethod(builder: flatbuffers.Builder, METHOD: cdsEntryPoint): void;
    static addBody(builder: flatbuffers.Builder, BODYOffset: flatbuffers.Offset): void;
    static addGoal(builder: flatbuffers.Builder, GOALOffset: flatbuffers.Offset): void;
    static addSensor(builder: flatbuffers.Builder, SENSOROffset: flatbuffers.Offset): void;
    static addPattern(builder: flatbuffers.Builder, PATTERNOffset: flatbuffers.Offset): void;
    static addSearch(builder: flatbuffers.Builder, SEARCHOffset: flatbuffers.Offset): void;
    static addMinSeparationDeg(builder: flatbuffers.Builder, MIN_SEPARATION_DEG: number): void;
    static addToleranceDeg(builder: flatbuffers.Builder, TOLERANCE_DEG: number): void;
    static addPropagation(builder: flatbuffers.Builder, PROPAGATION: cdsPropagation): void;
    static addDurationSec(builder: flatbuffers.Builder, DURATION_SEC: number): void;
    static endCDSRequest(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): CDSRequestT;
    unpackTo(_o: CDSRequestT): void;
}
export declare class CDSRequestT implements flatbuffers.IGeneratedObject {
    METHOD: cdsEntryPoint;
    BODY: CDSBodyT | null;
    GOAL: CDSGoalT | null;
    SENSOR: CDSSensorT | null;
    PATTERN: CDSPatternT | null;
    SEARCH: CDSSearchT | null;
    MIN_SEPARATION_DEG: number;
    TOLERANCE_DEG: number;
    PROPAGATION: cdsPropagation;
    DURATION_SEC: number;
    constructor(METHOD?: cdsEntryPoint, BODY?: CDSBodyT | null, GOAL?: CDSGoalT | null, SENSOR?: CDSSensorT | null, PATTERN?: CDSPatternT | null, SEARCH?: CDSSearchT | null, MIN_SEPARATION_DEG?: number, TOLERANCE_DEG?: number, PROPAGATION?: cdsPropagation, DURATION_SEC?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CDSRequest.d.ts.map