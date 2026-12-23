import * as flatbuffers from 'flatbuffers';
import { lamReferenceMatch } from './lamReferenceMatch.js';
import { lamReferenceOrigin } from './lamReferenceOrigin.js';
import { lamTrajectorySource } from './lamTrajectorySource.js';
/**
 * The flight whose heights and speeds over time an ascent follows, where it
 * was not measured on, nor simulated for, the launch itself.
 */
export declare class lamReferenceAscent implements flatbuffers.IUnpackableObject<lamReferenceAscentT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): lamReferenceAscent;
    static getRootAslamReferenceAscent(bb: flatbuffers.ByteBuffer, obj?: lamReferenceAscent): lamReferenceAscent;
    static getSizePrefixedRootAslamReferenceAscent(bb: flatbuffers.ByteBuffer, obj?: lamReferenceAscent): lamReferenceAscent;
    /**
     * Whether the reference flew on the launch's own vehicle. The producer
     * decides it; names alone do not, since one vehicle has several.
     */
    MATCH(): lamReferenceMatch;
    /**
     * Who chose the reference: the producer, or the request.
     */
    ORIGIN(): lamReferenceOrigin;
    /**
     * Vehicle that flew the reference, e.g. "Falcon 9".
     */
    VEHICLE_NAME(): string | null;
    VEHICLE_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Mission of the reference, e.g. "CRS-16", or a name for a calculated one.
     */
    MISSION_NAME(): string | null;
    MISSION_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * How the reference itself is known: TELEMETRY, TRACKING or SIMULATED.
     */
    SOURCE(): lamTrajectorySource;
    /**
     * Time from launch of the reference's own engine cutoff into orbit, in
     * seconds, before any scaling. NaN when unstated.
     */
    CUTOFF_TIME_FROM_LAUNCH_S(): number;
    /**
     * Time from launch, in seconds, after which the reference's time was
     * stretched or shortened evenly so that its cutoff falls at insertion. 0
     * when all of it was. NaN when unstated.
     */
    SCALED_AFTER_S(): number;
    static startlamReferenceAscent(builder: flatbuffers.Builder): void;
    static addMatch(builder: flatbuffers.Builder, MATCH: lamReferenceMatch): void;
    static addOrigin(builder: flatbuffers.Builder, ORIGIN: lamReferenceOrigin): void;
    static addVehicleName(builder: flatbuffers.Builder, VEHICLE_NAMEOffset: flatbuffers.Offset): void;
    static addMissionName(builder: flatbuffers.Builder, MISSION_NAMEOffset: flatbuffers.Offset): void;
    static addSource(builder: flatbuffers.Builder, SOURCE: lamTrajectorySource): void;
    static addCutoffTimeFromLaunchS(builder: flatbuffers.Builder, CUTOFF_TIME_FROM_LAUNCH_S: number): void;
    static addScaledAfterS(builder: flatbuffers.Builder, SCALED_AFTER_S: number): void;
    static endlamReferenceAscent(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createlamReferenceAscent(builder: flatbuffers.Builder, MATCH: lamReferenceMatch, ORIGIN: lamReferenceOrigin, VEHICLE_NAMEOffset: flatbuffers.Offset, MISSION_NAMEOffset: flatbuffers.Offset, SOURCE: lamTrajectorySource, CUTOFF_TIME_FROM_LAUNCH_S: number, SCALED_AFTER_S: number): flatbuffers.Offset;
    unpack(): lamReferenceAscentT;
    unpackTo(_o: lamReferenceAscentT): void;
}
export declare class lamReferenceAscentT implements flatbuffers.IGeneratedObject {
    MATCH: lamReferenceMatch;
    ORIGIN: lamReferenceOrigin;
    VEHICLE_NAME: string | Uint8Array | null;
    MISSION_NAME: string | Uint8Array | null;
    SOURCE: lamTrajectorySource;
    CUTOFF_TIME_FROM_LAUNCH_S: number;
    SCALED_AFTER_S: number;
    constructor(MATCH?: lamReferenceMatch, ORIGIN?: lamReferenceOrigin, VEHICLE_NAME?: string | Uint8Array | null, MISSION_NAME?: string | Uint8Array | null, SOURCE?: lamTrajectorySource, CUTOFF_TIME_FROM_LAUNCH_S?: number, SCALED_AFTER_S?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=lamReferenceAscent.d.ts.map