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
     * Name of the space object whose trajectory PPE_CID carries (for cold
     * mission/archive discovery without fetching raw $PPE bytes).
     */
    OBJECT_NAME(): string | null;
    OBJECT_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Catalog or international designator object ID of the trajectory target
     * (e.g. "2026-069A"), matching $CAT.OBJECT_ID / $SCNReference.OBJECT_ID.
     */
    OBJECT_ID(): string | null;
    OBJECT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * NAIF integer body code of the trajectory target (e.g. -1024), matching
     * $PPE.OBJECT_NAIF_ID; 0 when unset.
     */
    OBJECT_NAIF_ID(): number;
    /**
     * NAIF integer body code of the trajectory center body (e.g. 399 Earth,
     * 301 Moon), matching $PPE.CENTER_NAIF_ID; 0 when unset.
     */
    CENTER_NAIF_ID(): number;
    /**
     * Inclusive UTC ISO-8601 start bound of the trajectory named by PPE_CID,
     * for cold mission discovery and time-span indexing.
     */
    TRAJECTORY_START_EPOCH(): string | null;
    TRAJECTORY_START_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Inclusive UTC ISO-8601 stop bound of the trajectory named by PPE_CID,
     * for cold mission discovery and time-span indexing.
     */
    TRAJECTORY_STOP_EPOCH(): string | null;
    TRAJECTORY_STOP_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Publisher-assigned revision identifier distinguishing coexisting archived
     * revisions of the same MISSION_ID; empty when unversioned.
     */
    REVISION_ID(): string | null;
    REVISION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional CIDv1 of the prior $MLS revision superseded by this record,
     * forming an immutable revision chain across archived publications.
     */
    SUPERSEDES_MLS_CID(): string | null;
    SUPERSEDES_MLS_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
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
    static addObjectName(builder: flatbuffers.Builder, OBJECT_NAMEOffset: flatbuffers.Offset): void;
    static addObjectId(builder: flatbuffers.Builder, OBJECT_IDOffset: flatbuffers.Offset): void;
    static addObjectNaifId(builder: flatbuffers.Builder, OBJECT_NAIF_ID: number): void;
    static addCenterNaifId(builder: flatbuffers.Builder, CENTER_NAIF_ID: number): void;
    static addTrajectoryStartEpoch(builder: flatbuffers.Builder, TRAJECTORY_START_EPOCHOffset: flatbuffers.Offset): void;
    static addTrajectoryStopEpoch(builder: flatbuffers.Builder, TRAJECTORY_STOP_EPOCHOffset: flatbuffers.Offset): void;
    static addRevisionId(builder: flatbuffers.Builder, REVISION_IDOffset: flatbuffers.Offset): void;
    static addSupersedesMlsCid(builder: flatbuffers.Builder, SUPERSEDES_MLS_CIDOffset: flatbuffers.Offset): void;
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
    OBJECT_NAME: string | Uint8Array | null;
    OBJECT_ID: string | Uint8Array | null;
    OBJECT_NAIF_ID: number;
    CENTER_NAIF_ID: number;
    TRAJECTORY_START_EPOCH: string | Uint8Array | null;
    TRAJECTORY_STOP_EPOCH: string | Uint8Array | null;
    REVISION_ID: string | Uint8Array | null;
    SUPERSEDES_MLS_CID: string | Uint8Array | null;
    constructor(ID?: string | Uint8Array | null, NAME?: string | Uint8Array | null, MISSION_ID?: string | Uint8Array | null, T0_EPOCH?: string | Uint8Array | null, REFERENCE_ID?: string | Uint8Array | null, PPE_CID?: string | Uint8Array | null, PROVENANCE?: PVNT | null, MILESTONES?: (MLSMilestoneT)[], OBJECT_NAME?: string | Uint8Array | null, OBJECT_ID?: string | Uint8Array | null, OBJECT_NAIF_ID?: number, CENTER_NAIF_ID?: number, TRAJECTORY_START_EPOCH?: string | Uint8Array | null, TRAJECTORY_STOP_EPOCH?: string | Uint8Array | null, REVISION_ID?: string | Uint8Array | null, SUPERSEDES_MLS_CID?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=MLS.d.ts.map