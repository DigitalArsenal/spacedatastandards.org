import * as flatbuffers from 'flatbuffers';
import { pldDataVisibility } from './pldDataVisibility.js';
import { pldMissionRole } from './pldMissionRole.js';
import { pldRoleBasis } from './pldRoleBasis.js';
/**
 * One role of the payload, and what says so. A payload can have several.
 */
export declare class MissionRoleAssignment implements flatbuffers.IUnpackableObject<MissionRoleAssignmentT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): MissionRoleAssignment;
    static getRootAsMissionRoleAssignment(bb: flatbuffers.ByteBuffer, obj?: MissionRoleAssignment): MissionRoleAssignment;
    static getSizePrefixedRootAsMissionRoleAssignment(bb: flatbuffers.ByteBuffer, obj?: MissionRoleAssignment): MissionRoleAssignment;
    /**
     * The role
     */
    ROLE(): pldMissionRole;
    /**
     * False for a role beside the main one
     */
    IS_PRIMARY(): boolean;
    /**
     * What the statement rests on
     */
    BASIS(): pldRoleBasis;
    /**
     * Where it was read: a citation or an address
     */
    PROVENANCE(): string | null;
    PROVENANCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Confidence in the role, 0 to 1. NaN means not stated
     */
    CONFIDENCE(): number;
    /**
     * How much of it is public
     */
    DATA_VISIBILITY(): pldDataVisibility;
    NOTES(): string | null;
    NOTES(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startMissionRoleAssignment(builder: flatbuffers.Builder): void;
    static addRole(builder: flatbuffers.Builder, ROLE: pldMissionRole): void;
    static addIsPrimary(builder: flatbuffers.Builder, IS_PRIMARY: boolean): void;
    static addBasis(builder: flatbuffers.Builder, BASIS: pldRoleBasis): void;
    static addProvenance(builder: flatbuffers.Builder, PROVENANCEOffset: flatbuffers.Offset): void;
    static addConfidence(builder: flatbuffers.Builder, CONFIDENCE: number): void;
    static addDataVisibility(builder: flatbuffers.Builder, DATA_VISIBILITY: pldDataVisibility): void;
    static addNotes(builder: flatbuffers.Builder, NOTESOffset: flatbuffers.Offset): void;
    static endMissionRoleAssignment(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createMissionRoleAssignment(builder: flatbuffers.Builder, ROLE: pldMissionRole, IS_PRIMARY: boolean, BASIS: pldRoleBasis, PROVENANCEOffset: flatbuffers.Offset, CONFIDENCE: number, DATA_VISIBILITY: pldDataVisibility, NOTESOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): MissionRoleAssignmentT;
    unpackTo(_o: MissionRoleAssignmentT): void;
}
export declare class MissionRoleAssignmentT implements flatbuffers.IGeneratedObject {
    ROLE: pldMissionRole;
    IS_PRIMARY: boolean;
    BASIS: pldRoleBasis;
    PROVENANCE: string | Uint8Array | null;
    CONFIDENCE: number;
    DATA_VISIBILITY: pldDataVisibility;
    NOTES: string | Uint8Array | null;
    constructor(ROLE?: pldMissionRole, IS_PRIMARY?: boolean, BASIS?: pldRoleBasis, PROVENANCE?: string | Uint8Array | null, CONFIDENCE?: number, DATA_VISIBILITY?: pldDataVisibility, NOTES?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=MissionRoleAssignment.d.ts.map