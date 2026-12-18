import * as flatbuffers from 'flatbuffers';
import { OEM, OEMT } from './OEM.js';
import { lamBranchKind } from './lamBranchKind.js';
/**
 * A path of the flight other than the ascent in the LAM's top-level samples,
 * such as a booster's return or an upper stage's disposal. Sample arrays are
 * parallel, one entry per sample, with the conventions of the top-level
 * arrays of the same names.
 */
export declare class lamTrajectoryBranch implements flatbuffers.IUnpackableObject<lamTrajectoryBranchT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): lamTrajectoryBranch;
    static getRootAslamTrajectoryBranch(bb: flatbuffers.ByteBuffer, obj?: lamTrajectoryBranch): lamTrajectoryBranch;
    static getSizePrefixedRootAslamTrajectoryBranch(bb: flatbuffers.ByteBuffer, obj?: lamTrajectoryBranch): lamTrajectoryBranch;
    /**
     * Identifier of the branch, unique within this LAM.
     */
    BRANCH_ID(): string;
    BRANCH_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * What the branch is.
     */
    KIND(): lamBranchKind;
    /**
     * Name of the branch as shown, e.g. "Booster landing, droneship". Present
     * when KIND is OTHER.
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Time from launch samples in seconds.
     */
    TIME_FROM_LAUNCH_S(index: number): number | null;
    timeFromLaunchSLength(): number;
    timeFromLaunchSArray(): Float64Array | null;
    /**
     * Geodetic latitude samples in degrees.
     */
    LATITUDE_DEG(index: number): number | null;
    latitudeDegLength(): number;
    latitudeDegArray(): Float64Array | null;
    /**
     * Geodetic longitude samples in degrees.
     */
    LONGITUDE_DEG(index: number): number | null;
    longitudeDegLength(): number;
    longitudeDegArray(): Float64Array | null;
    /**
     * Altitude samples in meters.
     */
    ALTITUDE_M(index: number): number | null;
    altitudeMLength(): number;
    altitudeMArray(): Float64Array | null;
    /**
     * Ephemeris of the branch.
     */
    TRAJECTORY_OEM(obj?: OEM): OEM | null;
    static startlamTrajectoryBranch(builder: flatbuffers.Builder): void;
    static addBranchId(builder: flatbuffers.Builder, BRANCH_IDOffset: flatbuffers.Offset): void;
    static addKind(builder: flatbuffers.Builder, KIND: lamBranchKind): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addTimeFromLaunchS(builder: flatbuffers.Builder, TIME_FROM_LAUNCH_SOffset: flatbuffers.Offset): void;
    static createTimeFromLaunchSVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createTimeFromLaunchSVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startTimeFromLaunchSVector(builder: flatbuffers.Builder, numElems: number): void;
    static addLatitudeDeg(builder: flatbuffers.Builder, LATITUDE_DEGOffset: flatbuffers.Offset): void;
    static createLatitudeDegVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createLatitudeDegVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startLatitudeDegVector(builder: flatbuffers.Builder, numElems: number): void;
    static addLongitudeDeg(builder: flatbuffers.Builder, LONGITUDE_DEGOffset: flatbuffers.Offset): void;
    static createLongitudeDegVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createLongitudeDegVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startLongitudeDegVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAltitudeM(builder: flatbuffers.Builder, ALTITUDE_MOffset: flatbuffers.Offset): void;
    static createAltitudeMVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createAltitudeMVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startAltitudeMVector(builder: flatbuffers.Builder, numElems: number): void;
    static addTrajectoryOem(builder: flatbuffers.Builder, TRAJECTORY_OEMOffset: flatbuffers.Offset): void;
    static endlamTrajectoryBranch(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): lamTrajectoryBranchT;
    unpackTo(_o: lamTrajectoryBranchT): void;
}
export declare class lamTrajectoryBranchT implements flatbuffers.IGeneratedObject {
    BRANCH_ID: string | Uint8Array | null;
    KIND: lamBranchKind;
    NAME: string | Uint8Array | null;
    TIME_FROM_LAUNCH_S: (number)[];
    LATITUDE_DEG: (number)[];
    LONGITUDE_DEG: (number)[];
    ALTITUDE_M: (number)[];
    TRAJECTORY_OEM: OEMT | null;
    constructor(BRANCH_ID?: string | Uint8Array | null, KIND?: lamBranchKind, NAME?: string | Uint8Array | null, TIME_FROM_LAUNCH_S?: (number)[], LATITUDE_DEG?: (number)[], LONGITUDE_DEG?: (number)[], ALTITUDE_M?: (number)[], TRAJECTORY_OEM?: OEMT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=lamTrajectoryBranch.d.ts.map