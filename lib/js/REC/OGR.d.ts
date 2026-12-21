import * as flatbuffers from 'flatbuffers';
import { OGRTreeNode, OGRTreeNodeT } from './OGRTreeNode.js';
import { ogrMemberRole } from './ogrMemberRole.js';
import { ogrRecordKind } from './ogrRecordKind.js';
/**
 * Signed Hierarchical Organization Group Record.
 */
export declare class OGR implements flatbuffers.IUnpackableObject<OGRT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OGR;
    static getRootAsOGR(bb: flatbuffers.ByteBuffer, obj?: OGR): OGR;
    static getSizePrefixedRootAsOGR(bb: flatbuffers.ByteBuffer, obj?: OGR): OGR;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Globally unique identifier for this specific group record / mutation.
     */
    RECORD_ID(): string;
    RECORD_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Record kind: group definition, hierarchy/membership edge, or key epoch.
     */
    KIND(): ogrRecordKind;
    /**
     * Stable identifier of the organization group (`Org / Division / Team / Sub-team`).
     */
    GROUP_ID(): string;
    GROUP_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Parent `GROUP_ID` in the hierarchy; empty for the root organization group.
     */
    PARENT_GROUP_ID(): string | null;
    PARENT_GROUP_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * IPFS CID of the owning organization's signed `$EPM` (`ENTITY_TYPE == Organization`).
     */
    ORG_EPM_CID(): string | null;
    ORG_EPM_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * IPFS CID of the target member's signed `$EPM` (populated for `GROUP_EDGE`).
     */
    MEMBER_EPM_CID(): string | null;
    MEMBER_EPM_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Role granted to `MEMBER_EPM_CID` within `GROUP_ID`.
     */
    MEMBER_ROLE(): ogrMemberRole;
    /**
     * Human-readable display name of the group (e.g., "Flight Dynamics Team").
     */
    DISPLAY_NAME(): string | null;
    DISPLAY_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Monotonically increasing revision sequence number per `(GROUP_ID, KIND)` (anti-rollback).
     */
    REVISION_SEQ(): bigint;
    /**
     * True when this record explicitly revokes the group, edge, or epoch (tombstone).
     */
    REVOKED(): boolean;
    /**
     * Unix timestamp in milliseconds when revocation took effect; 0 = not revoked.
     */
    REVOKED_AT_MS(): bigint;
    /**
     * Maximum concurrent seat/member cap for this group; 0 = inherited/unspecified.
     */
    SEAT_LIMIT(): number;
    /**
     * Monotonically increasing TreeKEM key epoch number (0 when not an epoch record).
     */
    KEY_EPOCH(): bigint;
    /**
     * TreeKEM / KEK node public keys and wrapped epoch keys for `KEY_EPOCH`.
     */
    TREEKEM_NODES(index: number, obj?: OGRTreeNode): OGRTreeNode | null;
    treekemNodesLength(): number;
    /**
     * Unix timestamp in milliseconds when this record was created.
     */
    CREATED_AT_MS(): bigint;
    /**
     * Unix timestamp in milliseconds when this record expires; 0 = no expiry stated.
     */
    EXPIRES_AT_MS(): bigint;
    /**
     * IPFS CID of the signing admin's `$EPM` (`ORG_ADMIN` or `GROUP_ADMIN`).
     */
    SIGNER_EPM_CID(): string | null;
    SIGNER_EPM_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Signature algorithm that produced `SIGNATURE` (e.g., "ml-dsa-65", "ed25519").
     */
    SIGNATURE_ALGORITHM(): string | null;
    SIGNATURE_ALGORITHM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Cryptographic signature over the canonical `$OGR` signing preimage.
     */
    SIGNATURE(index: number): number | null;
    signatureLength(): number;
    signatureArray(): Uint8Array | null;
    static startOGR(builder: flatbuffers.Builder): void;
    static addRecordId(builder: flatbuffers.Builder, RECORD_IDOffset: flatbuffers.Offset): void;
    static addKind(builder: flatbuffers.Builder, KIND: ogrRecordKind): void;
    static addGroupId(builder: flatbuffers.Builder, GROUP_IDOffset: flatbuffers.Offset): void;
    static addParentGroupId(builder: flatbuffers.Builder, PARENT_GROUP_IDOffset: flatbuffers.Offset): void;
    static addOrgEpmCid(builder: flatbuffers.Builder, ORG_EPM_CIDOffset: flatbuffers.Offset): void;
    static addMemberEpmCid(builder: flatbuffers.Builder, MEMBER_EPM_CIDOffset: flatbuffers.Offset): void;
    static addMemberRole(builder: flatbuffers.Builder, MEMBER_ROLE: ogrMemberRole): void;
    static addDisplayName(builder: flatbuffers.Builder, DISPLAY_NAMEOffset: flatbuffers.Offset): void;
    static addRevisionSeq(builder: flatbuffers.Builder, REVISION_SEQ: bigint): void;
    static addRevoked(builder: flatbuffers.Builder, REVOKED: boolean): void;
    static addRevokedAtMs(builder: flatbuffers.Builder, REVOKED_AT_MS: bigint): void;
    static addSeatLimit(builder: flatbuffers.Builder, SEAT_LIMIT: number): void;
    static addKeyEpoch(builder: flatbuffers.Builder, KEY_EPOCH: bigint): void;
    static addTreekemNodes(builder: flatbuffers.Builder, TREEKEM_NODESOffset: flatbuffers.Offset): void;
    static createTreekemNodesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startTreekemNodesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addCreatedAtMs(builder: flatbuffers.Builder, CREATED_AT_MS: bigint): void;
    static addExpiresAtMs(builder: flatbuffers.Builder, EXPIRES_AT_MS: bigint): void;
    static addSignerEpmCid(builder: flatbuffers.Builder, SIGNER_EPM_CIDOffset: flatbuffers.Offset): void;
    static addSignatureAlgorithm(builder: flatbuffers.Builder, SIGNATURE_ALGORITHMOffset: flatbuffers.Offset): void;
    static addSignature(builder: flatbuffers.Builder, SIGNATUREOffset: flatbuffers.Offset): void;
    static createSignatureVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startSignatureVector(builder: flatbuffers.Builder, numElems: number): void;
    static endOGR(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishOGRBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedOGRBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createOGR(builder: flatbuffers.Builder, RECORD_IDOffset: flatbuffers.Offset, KIND: ogrRecordKind, GROUP_IDOffset: flatbuffers.Offset, PARENT_GROUP_IDOffset: flatbuffers.Offset, ORG_EPM_CIDOffset: flatbuffers.Offset, MEMBER_EPM_CIDOffset: flatbuffers.Offset, MEMBER_ROLE: ogrMemberRole, DISPLAY_NAMEOffset: flatbuffers.Offset, REVISION_SEQ: bigint, REVOKED: boolean, REVOKED_AT_MS: bigint, SEAT_LIMIT: number, KEY_EPOCH: bigint, TREEKEM_NODESOffset: flatbuffers.Offset, CREATED_AT_MS: bigint, EXPIRES_AT_MS: bigint, SIGNER_EPM_CIDOffset: flatbuffers.Offset, SIGNATURE_ALGORITHMOffset: flatbuffers.Offset, SIGNATUREOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): OGRT;
    unpackTo(_o: OGRT): void;
}
export declare class OGRT implements flatbuffers.IGeneratedObject {
    RECORD_ID: string | Uint8Array | null;
    KIND: ogrRecordKind;
    GROUP_ID: string | Uint8Array | null;
    PARENT_GROUP_ID: string | Uint8Array | null;
    ORG_EPM_CID: string | Uint8Array | null;
    MEMBER_EPM_CID: string | Uint8Array | null;
    MEMBER_ROLE: ogrMemberRole;
    DISPLAY_NAME: string | Uint8Array | null;
    REVISION_SEQ: bigint;
    REVOKED: boolean;
    REVOKED_AT_MS: bigint;
    SEAT_LIMIT: number;
    KEY_EPOCH: bigint;
    TREEKEM_NODES: (OGRTreeNodeT)[];
    CREATED_AT_MS: bigint;
    EXPIRES_AT_MS: bigint;
    SIGNER_EPM_CID: string | Uint8Array | null;
    SIGNATURE_ALGORITHM: string | Uint8Array | null;
    SIGNATURE: (number)[];
    constructor(RECORD_ID?: string | Uint8Array | null, KIND?: ogrRecordKind, GROUP_ID?: string | Uint8Array | null, PARENT_GROUP_ID?: string | Uint8Array | null, ORG_EPM_CID?: string | Uint8Array | null, MEMBER_EPM_CID?: string | Uint8Array | null, MEMBER_ROLE?: ogrMemberRole, DISPLAY_NAME?: string | Uint8Array | null, REVISION_SEQ?: bigint, REVOKED?: boolean, REVOKED_AT_MS?: bigint, SEAT_LIMIT?: number, KEY_EPOCH?: bigint, TREEKEM_NODES?: (OGRTreeNodeT)[], CREATED_AT_MS?: bigint, EXPIRES_AT_MS?: bigint, SIGNER_EPM_CID?: string | Uint8Array | null, SIGNATURE_ALGORITHM?: string | Uint8Array | null, SIGNATURE?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OGR.d.ts.map