import * as flatbuffers from 'flatbuffers';
import { MLSMilestone, MLSMilestoneT } from './MLSMilestone.js';
import { PVN, PVNT } from './PVN.js';
/**
 * Milestones - a flight's timed milestones, for its timeline.
 */
export declare class MLS implements flatbuffers.IUnpackableObject<MLST> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): MLS;
    static getRootAsMLS(bb: flatbuffers.ByteBuffer, obj?: MLS): MLS;
    static getSizePrefixedRootAsMLS(bb: flatbuffers.ByteBuffer, obj?: MLS): MLS;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Stable identifier of this record.
     */
    ID(): string;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Name of the flight, such as "Artemis II".
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Stable identifier of the mission the flight belongs to. Every record of
     * one mission carries the same value; a mission can fly more than one
     * flight.
     */
    MISSION_ID(): string | null;
    MISSION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * T-zero of the flight as an ISO-8601 UTC timestamp: the instant every
     * ELAPSED_S counts from, liftoff for a launch.
     */
    T0_EPOCH(): string | null;
    T0_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * REFERENCE_ID of the $SCN reference whose flight these milestones time,
     * when the record was written for a scenario. Empty otherwise.
     */
    REFERENCE_ID(): string | null;
    REFERENCE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * CIDv1 of the exact $PPE bytes of the trajectory the milestones are
     * placed on.
     */
    PPE_CID(): string | null;
    PPE_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Where the milestones come from and the terms they travel under.
     */
    PROVENANCE(obj?: PVN): PVN | null;
    /**
     * The milestones, in EPOCH order.
     */
    MILESTONES(index: number, obj?: MLSMilestone): MLSMilestone | null;
    milestonesLength(): number;
    /**
     * Search keys for the exact revision named by PPE_CID. A consumer
     * must verify the identity and coverage against that $PPE on opening.
     * NAIF body ID of the moving object, including negative spacecraft IDs.
     */
    OBJECT_NAIF_ID(): number;
    /**
     * NAIF body ID of the trajectory origin (0 is the solar system barycenter).
     */
    CENTER_NAIF_ID(): number;
    /**
     * International designator or other object ID from PPE.OBJECT.OBJECT_ID.
     */
    OBJECT_ID(): string | null;
    OBJECT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * First instant of PPE_CID in UTC (RFC 3339). This need not be launch.
     */
    TRAJECTORY_START_EPOCH(): string | null;
    TRAJECTORY_START_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Last instant of PPE_CID in UTC (RFC 3339). Extensions of the primary
     * trajectory are separate $PPE records with PARENT_PPE_CID.
     */
    TRAJECTORY_STOP_EPOCH(): string | null;
    TRAJECTORY_STOP_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startMLS(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addMissionId(builder: flatbuffers.Builder, MISSION_IDOffset: flatbuffers.Offset): void;
    static addT0Epoch(builder: flatbuffers.Builder, T0_EPOCHOffset: flatbuffers.Offset): void;
    static addReferenceId(builder: flatbuffers.Builder, REFERENCE_IDOffset: flatbuffers.Offset): void;
    static addPpeCid(builder: flatbuffers.Builder, PPE_CIDOffset: flatbuffers.Offset): void;
    static addProvenance(builder: flatbuffers.Builder, PROVENANCEOffset: flatbuffers.Offset): void;
    static addMilestones(builder: flatbuffers.Builder, MILESTONESOffset: flatbuffers.Offset): void;
    static createMilestonesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startMilestonesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addObjectNaifId(builder: flatbuffers.Builder, OBJECT_NAIF_ID: number): void;
    static addCenterNaifId(builder: flatbuffers.Builder, CENTER_NAIF_ID: number): void;
    static addObjectId(builder: flatbuffers.Builder, OBJECT_IDOffset: flatbuffers.Offset): void;
    static addTrajectoryStartEpoch(builder: flatbuffers.Builder, TRAJECTORY_START_EPOCHOffset: flatbuffers.Offset): void;
    static addTrajectoryStopEpoch(builder: flatbuffers.Builder, TRAJECTORY_STOP_EPOCHOffset: flatbuffers.Offset): void;
    static endMLS(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishMLSBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedMLSBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): MLST;
    unpackTo(_o: MLST): void;
}
export declare class MLST implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    NAME: string | Uint8Array | null;
    MISSION_ID: string | Uint8Array | null;
    T0_EPOCH: string | Uint8Array | null;
    REFERENCE_ID: string | Uint8Array | null;
    PPE_CID: string | Uint8Array | null;
    PROVENANCE: PVNT | null;
    MILESTONES: (MLSMilestoneT)[];
    OBJECT_NAIF_ID: number;
    CENTER_NAIF_ID: number;
    OBJECT_ID: string | Uint8Array | null;
    TRAJECTORY_START_EPOCH: string | Uint8Array | null;
    TRAJECTORY_STOP_EPOCH: string | Uint8Array | null;
    constructor(ID?: string | Uint8Array | null, NAME?: string | Uint8Array | null, MISSION_ID?: string | Uint8Array | null, T0_EPOCH?: string | Uint8Array | null, REFERENCE_ID?: string | Uint8Array | null, PPE_CID?: string | Uint8Array | null, PROVENANCE?: PVNT | null, MILESTONES?: (MLSMilestoneT)[], OBJECT_NAIF_ID?: number, CENTER_NAIF_ID?: number, OBJECT_ID?: string | Uint8Array | null, TRAJECTORY_START_EPOCH?: string | Uint8Array | null, TRAJECTORY_STOP_EPOCH?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=MLS.d.ts.map