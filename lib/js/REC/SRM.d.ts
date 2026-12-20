import * as flatbuffers from 'flatbuffers';
import { ENC, ENCT } from './ENC.js';
import { SRMMember, SRMMemberT } from './SRMMember.js';
import { srmOperationKind } from './srmOperationKind.js';
import { srmVisibility } from './srmVisibility.js';
/**
 * Social Room Manifest ($SRM)
 */
export declare class SRM implements flatbuffers.IUnpackableObject<SRMT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SRM;
    static getRootAsSRM(bb: flatbuffers.ByteBuffer, obj?: SRM): SRM;
    static getSizePrefixedRootAsSRM(bb: flatbuffers.ByteBuffer, obj?: SRM): SRM;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Globally unique room identifier (opaque UUIDv4 for public/private rooms,
     * or deterministic hash of sorted participants and nonce for DIRECT_MESSAGE).
     */
    ROOM_ID(): string;
    ROOM_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * CID of the immediately preceding $SRM manifest revision (empty for genesis).
     * Forms a verifiable hash-chained ACL; DIRECT_MESSAGE rooms are immutable.
     */
    PREV_MANIFEST_CID(): string | null;
    PREV_MANIFEST_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Human-readable room title (PUBLIC rooms only; empty for E2EE rooms where
     * title lives inside ENCRYPTED_METADATA).
     */
    TITLE(): string | null;
    TITLE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Room visibility and encryption posture.
     */
    VISIBILITY(): srmVisibility;
    /**
     * Linked canonical scenario identifier ($SCN.SCENARIO_ID), empty for general or DM rooms.
     */
    SCENARIO_ID(): string | null;
    SCENARIO_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Latest pinned scenario $REC CID promoted as the room's canonical head revision.
     */
    HEAD_SCENARIO_CID(): string | null;
    HEAD_SCENARIO_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Room creator signing public key hex.
     */
    CREATOR_PUBKEY(): string;
    CREATOR_PUBKEY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Optional libp2p PeerID of the issuing node.
     */
    ISSUER_PEER_ID(): string | null;
    ISSUER_PEER_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Monotonically increasing content-key rotation epoch (starts at 1; increments on rekey).
     */
    KEY_EPOCH(): bigint;
    /**
     * Unix timestamp in milliseconds when the room was first created.
     */
    CREATED_AT(): bigint;
    /**
     * Unix timestamp in milliseconds of this signed manifest revision (strictly increasing per ROOM_ID).
     */
    UPDATED_AT(): bigint;
    /**
     * True tombstones or archives the room (forbidden on DIRECT_MESSAGE).
     */
    DELETED(): boolean;
    /**
     * When true, key rotations emit PREV_KEY_CIPHERTEXT so newly added members can
     * decrypt prior epochs. Defaults to false (join-forward history only).
     */
    SHARE_HISTORY_ON_JOIN(): boolean;
    /**
     * Signature algorithm identifier ("ed25519", "ml-dsa-65"). Empty defaults to "ed25519".
     */
    SIGNATURE_ALGORITHM(): string | null;
    SIGNATURE_ALGORITHM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Public room description or mission brief (empty for E2EE rooms).
     */
    DESCRIPTION(): string | null;
    DESCRIPTION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Public discovery tags (empty for E2EE rooms).
     */
    TAGS(index: number): string;
    TAGS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    tagsLength(): number;
    /**
     * Public room cover or avatar IPFS CID (empty for E2EE rooms).
     */
    AVATAR_CID(): string | null;
    AVATAR_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Public recommended SDN data source keys (empty for E2EE rooms).
     */
    RECOMMENDED_SOURCES(index: number): string;
    RECOMMENDED_SOURCES(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    recommendedSourcesLength(): number;
    /**
     * 32-byte SHA-256 key commitment over ("SDN-SRM-KEY\0" || ROOM_ID || be64(KEY_EPOCH) || contentKey).
     * Bound into every member's KEY_WRAP_ENC.CONTEXT to prevent split-key attacks.
     */
    KEY_COMMITMENT(index: number): number | null;
    keyCommitmentLength(): number;
    keyCommitmentArray(): Uint8Array | null;
    /**
     * AES-256-GCM encryption header ($ENC) for ENCRYPTED_METADATA in E2EE rooms.
     */
    ENCRYPTED_METADATA_ENC(obj?: ENC): ENC | null;
    /**
     * AES-256-GCM ciphertext of serialized SRMMetadata in E2EE rooms.
     */
    ENCRYPTED_METADATA(index: number): number | null;
    encryptedMetadataLength(): number;
    encryptedMetadataArray(): Uint8Array | null;
    /**
     * Encryption header ($ENC) for PREV_KEY_CIPHERTEXT when SHARE_HISTORY_ON_JOIN is enabled.
     */
    PREV_KEY_ENC(obj?: ENC): ENC | null;
    /**
     * Previous-epoch 32-byte content key encrypted under the current KEY_EPOCH key.
     */
    PREV_KEY_CIPHERTEXT(index: number): number | null;
    prevKeyCiphertextLength(): number;
    prevKeyCiphertextArray(): Uint8Array | null;
    /**
     * Active and tombstoned room members with per-epoch wrapped content keys.
     */
    MEMBERS(index: number, obj?: SRMMember): SRMMember | null;
    membersLength(): number;
    /**
     * Signing public key hex of the owner or moderator who signed this manifest revision.
     */
    SIGNER_PUBKEY(): string;
    SIGNER_PUBKEY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Signature over "$SRM\0" followed by canonical FlatBuffer bytes with SIGNATURE zeroed.
     */
    SIGNATURE(index: number): number | null;
    signatureLength(): number;
    signatureArray(): Uint8Array | null;
    /**
     * Operational room purpose (social, collab, exercise, PvP compartment, live ops).
     */
    OPERATION_KIND(): srmOperationKind;
    /**
     * Optional parent room identifier grouping faction/team compartments under one operation.
     */
    PARENT_ROOM_ID(): string | null;
    PARENT_ROOM_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional CID of the governing $OPS session manifest.
     */
    SESSION_CID(): string | null;
    SESSION_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * True when ephemeral live $COT/$TRK tracks are archived into session replay bundles (default false).
     */
    EPHEMERAL_TRACKS_PERSIST(): boolean;
    /**
     * Threshold above which rooms transition from flat per-member wraps to subgroup TreeKEM/MLS rekeying.
     */
    MAX_KEY_EPOCH_MEMBERS(): number;
    static startSRM(builder: flatbuffers.Builder): void;
    static addRoomId(builder: flatbuffers.Builder, ROOM_IDOffset: flatbuffers.Offset): void;
    static addPrevManifestCid(builder: flatbuffers.Builder, PREV_MANIFEST_CIDOffset: flatbuffers.Offset): void;
    static addTitle(builder: flatbuffers.Builder, TITLEOffset: flatbuffers.Offset): void;
    static addVisibility(builder: flatbuffers.Builder, VISIBILITY: srmVisibility): void;
    static addScenarioId(builder: flatbuffers.Builder, SCENARIO_IDOffset: flatbuffers.Offset): void;
    static addHeadScenarioCid(builder: flatbuffers.Builder, HEAD_SCENARIO_CIDOffset: flatbuffers.Offset): void;
    static addCreatorPubkey(builder: flatbuffers.Builder, CREATOR_PUBKEYOffset: flatbuffers.Offset): void;
    static addIssuerPeerId(builder: flatbuffers.Builder, ISSUER_PEER_IDOffset: flatbuffers.Offset): void;
    static addKeyEpoch(builder: flatbuffers.Builder, KEY_EPOCH: bigint): void;
    static addCreatedAt(builder: flatbuffers.Builder, CREATED_AT: bigint): void;
    static addUpdatedAt(builder: flatbuffers.Builder, UPDATED_AT: bigint): void;
    static addDeleted(builder: flatbuffers.Builder, DELETED: boolean): void;
    static addShareHistoryOnJoin(builder: flatbuffers.Builder, SHARE_HISTORY_ON_JOIN: boolean): void;
    static addSignatureAlgorithm(builder: flatbuffers.Builder, SIGNATURE_ALGORITHMOffset: flatbuffers.Offset): void;
    static addDescription(builder: flatbuffers.Builder, DESCRIPTIONOffset: flatbuffers.Offset): void;
    static addTags(builder: flatbuffers.Builder, TAGSOffset: flatbuffers.Offset): void;
    static createTagsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startTagsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAvatarCid(builder: flatbuffers.Builder, AVATAR_CIDOffset: flatbuffers.Offset): void;
    static addRecommendedSources(builder: flatbuffers.Builder, RECOMMENDED_SOURCESOffset: flatbuffers.Offset): void;
    static createRecommendedSourcesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startRecommendedSourcesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addKeyCommitment(builder: flatbuffers.Builder, KEY_COMMITMENTOffset: flatbuffers.Offset): void;
    static createKeyCommitmentVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startKeyCommitmentVector(builder: flatbuffers.Builder, numElems: number): void;
    static addEncryptedMetadataEnc(builder: flatbuffers.Builder, ENCRYPTED_METADATA_ENCOffset: flatbuffers.Offset): void;
    static addEncryptedMetadata(builder: flatbuffers.Builder, ENCRYPTED_METADATAOffset: flatbuffers.Offset): void;
    static createEncryptedMetadataVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startEncryptedMetadataVector(builder: flatbuffers.Builder, numElems: number): void;
    static addPrevKeyEnc(builder: flatbuffers.Builder, PREV_KEY_ENCOffset: flatbuffers.Offset): void;
    static addPrevKeyCiphertext(builder: flatbuffers.Builder, PREV_KEY_CIPHERTEXTOffset: flatbuffers.Offset): void;
    static createPrevKeyCiphertextVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startPrevKeyCiphertextVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMembers(builder: flatbuffers.Builder, MEMBERSOffset: flatbuffers.Offset): void;
    static createMembersVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startMembersVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSignerPubkey(builder: flatbuffers.Builder, SIGNER_PUBKEYOffset: flatbuffers.Offset): void;
    static addSignature(builder: flatbuffers.Builder, SIGNATUREOffset: flatbuffers.Offset): void;
    static createSignatureVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startSignatureVector(builder: flatbuffers.Builder, numElems: number): void;
    static addOperationKind(builder: flatbuffers.Builder, OPERATION_KIND: srmOperationKind): void;
    static addParentRoomId(builder: flatbuffers.Builder, PARENT_ROOM_IDOffset: flatbuffers.Offset): void;
    static addSessionCid(builder: flatbuffers.Builder, SESSION_CIDOffset: flatbuffers.Offset): void;
    static addEphemeralTracksPersist(builder: flatbuffers.Builder, EPHEMERAL_TRACKS_PERSIST: boolean): void;
    static addMaxKeyEpochMembers(builder: flatbuffers.Builder, MAX_KEY_EPOCH_MEMBERS: number): void;
    static endSRM(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishSRMBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedSRMBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): SRMT;
    unpackTo(_o: SRMT): void;
}
export declare class SRMT implements flatbuffers.IGeneratedObject {
    ROOM_ID: string | Uint8Array | null;
    PREV_MANIFEST_CID: string | Uint8Array | null;
    TITLE: string | Uint8Array | null;
    VISIBILITY: srmVisibility;
    SCENARIO_ID: string | Uint8Array | null;
    HEAD_SCENARIO_CID: string | Uint8Array | null;
    CREATOR_PUBKEY: string | Uint8Array | null;
    ISSUER_PEER_ID: string | Uint8Array | null;
    KEY_EPOCH: bigint;
    CREATED_AT: bigint;
    UPDATED_AT: bigint;
    DELETED: boolean;
    SHARE_HISTORY_ON_JOIN: boolean;
    SIGNATURE_ALGORITHM: string | Uint8Array | null;
    DESCRIPTION: string | Uint8Array | null;
    TAGS: (string)[];
    AVATAR_CID: string | Uint8Array | null;
    RECOMMENDED_SOURCES: (string)[];
    KEY_COMMITMENT: (number)[];
    ENCRYPTED_METADATA_ENC: ENCT | null;
    ENCRYPTED_METADATA: (number)[];
    PREV_KEY_ENC: ENCT | null;
    PREV_KEY_CIPHERTEXT: (number)[];
    MEMBERS: (SRMMemberT)[];
    SIGNER_PUBKEY: string | Uint8Array | null;
    SIGNATURE: (number)[];
    OPERATION_KIND: srmOperationKind;
    PARENT_ROOM_ID: string | Uint8Array | null;
    SESSION_CID: string | Uint8Array | null;
    EPHEMERAL_TRACKS_PERSIST: boolean;
    MAX_KEY_EPOCH_MEMBERS: number;
    constructor(ROOM_ID?: string | Uint8Array | null, PREV_MANIFEST_CID?: string | Uint8Array | null, TITLE?: string | Uint8Array | null, VISIBILITY?: srmVisibility, SCENARIO_ID?: string | Uint8Array | null, HEAD_SCENARIO_CID?: string | Uint8Array | null, CREATOR_PUBKEY?: string | Uint8Array | null, ISSUER_PEER_ID?: string | Uint8Array | null, KEY_EPOCH?: bigint, CREATED_AT?: bigint, UPDATED_AT?: bigint, DELETED?: boolean, SHARE_HISTORY_ON_JOIN?: boolean, SIGNATURE_ALGORITHM?: string | Uint8Array | null, DESCRIPTION?: string | Uint8Array | null, TAGS?: (string)[], AVATAR_CID?: string | Uint8Array | null, RECOMMENDED_SOURCES?: (string)[], KEY_COMMITMENT?: (number)[], ENCRYPTED_METADATA_ENC?: ENCT | null, ENCRYPTED_METADATA?: (number)[], PREV_KEY_ENC?: ENCT | null, PREV_KEY_CIPHERTEXT?: (number)[], MEMBERS?: (SRMMemberT)[], SIGNER_PUBKEY?: string | Uint8Array | null, SIGNATURE?: (number)[], OPERATION_KIND?: srmOperationKind, PARENT_ROOM_ID?: string | Uint8Array | null, SESSION_CID?: string | Uint8Array | null, EPHEMERAL_TRACKS_PERSIST?: boolean, MAX_KEY_EPOCH_MEMBERS?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SRM.d.ts.map