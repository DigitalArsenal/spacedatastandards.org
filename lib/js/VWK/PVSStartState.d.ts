import * as flatbuffers from 'flatbuffers';
import { PVSQuaternion, PVSQuaternionT } from './PVSQuaternion.js';
import { PVSVector, PVSVectorT } from './PVSVector.js';
import { pvsPlacement } from './pvsPlacement.js';
/**
 * Starts a session, or starts it over.
 */
export declare class PVSStartState implements flatbuffers.IUnpackableObject<PVSStartStateT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVSStartState;
    static getRootAsPVSStartState(bb: flatbuffers.ByteBuffer, obj?: PVSStartState): PVSStartState;
    static getSizePrefixedRootAsPVSStartState(bb: flatbuffers.ByteBuffer, obj?: PVSStartState): PVSStartState;
    /**
     * PVD.VEHICLE_ID of the vehicle to simulate.
     */
    VEHICLE_ID(): string | null;
    VEHICLE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Epoch at SIM_TIME_S 0, TAI seconds after 2000-01-01T12:00:00 TAI.
     */
    EPOCH_TAI_S(): number;
    /**
     * NAIF ID of the center the state below is relative to; 0 is not stated.
     */
    CENTER_NAIF_ID(): number;
    PLACEMENT(): pvsPlacement;
    /**
     * Body origin in fixed axes, m.
     */
    POSITION_FIXED_M(obj?: PVSVector): PVSVector | null;
    /**
     * Velocity relative to the turning center, in fixed axes, m/s. Zero is at
     * rest on the ground.
     */
    VELOCITY_FIXED_M_S(obj?: PVSVector): PVSVector | null;
    BODY_TO_FIXED(obj?: PVSQuaternion): PVSQuaternion | null;
    /**
     * Turn rate of the body relative to the fixed axes, along body axes, rad/s.
     * Absent is no turning.
     */
    BODY_RATES_FIXED_RAD_S(obj?: PVSVector): PVSVector | null;
    /**
     * For CIRCULAR_ORBIT: height above the center's equatorial radius, m; NaN lets
     * the module pick a safe one.
     */
    ORBIT_HEIGHT_M(): number;
    /**
     * Direction of the orbit's angular momentum and of the side to start on, along
     * inertial axes, of any length. Absent: the module picks.
     */
    ORBIT_NORMAL_INERTIAL(obj?: PVSVector): PVSVector | null;
    ORBIT_SIDE_INERTIAL(obj?: PVSVector): PVSVector | null;
    /**
     * Fuel or battery on board, 0 to 1 of a full load; NaN is a full load.
     */
    FUEL_FRACTION(): number;
    /**
     * PVSOutput.CHECKPOINT of the same module version and vehicle. When it is
     * given the session goes on from there and only VEHICLE_ID is read beside it.
     */
    CHECKPOINT(index: number): number | null;
    checkpointLength(): number;
    checkpointArray(): Uint8Array | null;
    /**
     * CIDv1 of a compiled $VAS assembly for data-driven multi-part flight.
     */
    ASSEMBLY_CID(): string | null;
    ASSEMBLY_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Real launch complex $SIT.ID for ON_PAD placement.
     */
    PAD_SITE_ID(): string | null;
    PAD_SITE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional inline compiled $VAS bytes for offline/unsaved VAB test flights.
     */
    ASSEMBLY_BYTES(index: number): number | null;
    assemblyBytesLength(): number;
    assemblyBytesArray(): Uint8Array | null;
    static startPVSStartState(builder: flatbuffers.Builder): void;
    static addVehicleId(builder: flatbuffers.Builder, VEHICLE_IDOffset: flatbuffers.Offset): void;
    static addEpochTaiS(builder: flatbuffers.Builder, EPOCH_TAI_S: number): void;
    static addCenterNaifId(builder: flatbuffers.Builder, CENTER_NAIF_ID: number): void;
    static addPlacement(builder: flatbuffers.Builder, PLACEMENT: pvsPlacement): void;
    static addPositionFixedM(builder: flatbuffers.Builder, POSITION_FIXED_MOffset: flatbuffers.Offset): void;
    static addVelocityFixedMS(builder: flatbuffers.Builder, VELOCITY_FIXED_M_SOffset: flatbuffers.Offset): void;
    static addBodyToFixed(builder: flatbuffers.Builder, BODY_TO_FIXEDOffset: flatbuffers.Offset): void;
    static addBodyRatesFixedRadS(builder: flatbuffers.Builder, BODY_RATES_FIXED_RAD_SOffset: flatbuffers.Offset): void;
    static addOrbitHeightM(builder: flatbuffers.Builder, ORBIT_HEIGHT_M: number): void;
    static addOrbitNormalInertial(builder: flatbuffers.Builder, ORBIT_NORMAL_INERTIALOffset: flatbuffers.Offset): void;
    static addOrbitSideInertial(builder: flatbuffers.Builder, ORBIT_SIDE_INERTIALOffset: flatbuffers.Offset): void;
    static addFuelFraction(builder: flatbuffers.Builder, FUEL_FRACTION: number): void;
    static addCheckpoint(builder: flatbuffers.Builder, CHECKPOINTOffset: flatbuffers.Offset): void;
    static createCheckpointVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startCheckpointVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAssemblyCid(builder: flatbuffers.Builder, ASSEMBLY_CIDOffset: flatbuffers.Offset): void;
    static addPadSiteId(builder: flatbuffers.Builder, PAD_SITE_IDOffset: flatbuffers.Offset): void;
    static addAssemblyBytes(builder: flatbuffers.Builder, ASSEMBLY_BYTESOffset: flatbuffers.Offset): void;
    static createAssemblyBytesVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startAssemblyBytesVector(builder: flatbuffers.Builder, numElems: number): void;
    static endPVSStartState(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): PVSStartStateT;
    unpackTo(_o: PVSStartStateT): void;
}
export declare class PVSStartStateT implements flatbuffers.IGeneratedObject {
    VEHICLE_ID: string | Uint8Array | null;
    EPOCH_TAI_S: number;
    CENTER_NAIF_ID: number;
    PLACEMENT: pvsPlacement;
    POSITION_FIXED_M: PVSVectorT | null;
    VELOCITY_FIXED_M_S: PVSVectorT | null;
    BODY_TO_FIXED: PVSQuaternionT | null;
    BODY_RATES_FIXED_RAD_S: PVSVectorT | null;
    ORBIT_HEIGHT_M: number;
    ORBIT_NORMAL_INERTIAL: PVSVectorT | null;
    ORBIT_SIDE_INERTIAL: PVSVectorT | null;
    FUEL_FRACTION: number;
    CHECKPOINT: (number)[];
    ASSEMBLY_CID: string | Uint8Array | null;
    PAD_SITE_ID: string | Uint8Array | null;
    ASSEMBLY_BYTES: (number)[];
    constructor(VEHICLE_ID?: string | Uint8Array | null, EPOCH_TAI_S?: number, CENTER_NAIF_ID?: number, PLACEMENT?: pvsPlacement, POSITION_FIXED_M?: PVSVectorT | null, VELOCITY_FIXED_M_S?: PVSVectorT | null, BODY_TO_FIXED?: PVSQuaternionT | null, BODY_RATES_FIXED_RAD_S?: PVSVectorT | null, ORBIT_HEIGHT_M?: number, ORBIT_NORMAL_INERTIAL?: PVSVectorT | null, ORBIT_SIDE_INERTIAL?: PVSVectorT | null, FUEL_FRACTION?: number, CHECKPOINT?: (number)[], ASSEMBLY_CID?: string | Uint8Array | null, PAD_SITE_ID?: string | Uint8Array | null, ASSEMBLY_BYTES?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVSStartState.d.ts.map