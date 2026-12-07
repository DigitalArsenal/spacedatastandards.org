import * as flatbuffers from 'flatbuffers';
import { srmMemberRole } from './srmMemberRole.js';
/**
 * One room member and their wrapped copy of the current epoch content key.
 */
export declare class SRMMember implements flatbuffers.IUnpackableObject<SRMMemberT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SRMMember;
    static getRootAsSRMMember(bb: flatbuffers.ByteBuffer, obj?: SRMMember): SRMMember;
    static getSizePrefixedRootAsSRMMember(bb: flatbuffers.ByteBuffer, obj?: SRMMember): SRMMember;
    /**
     * Stable member identifier (canonical signing public key hex or libp2p PeerID).
     */
    MEMBER_ID(): string;
    MEMBER_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Optional IPFS CID of the member's $EPM profile snapshot.
     */
    EPM_CID(): string | null;
    EPM_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Assigned room role.
     */
    ROLE(): srmMemberRole;
    /**
     * Member encryption public key bytes (X25519 32B, secp256k1 33B, or hybrid X25519||ML-KEM-768 1216B).
     */
    ENCRYPTION_PUBKEY(index: number): number | null;
    encryptionPubkeyLength(): number;
    encryptionPubkeyArray(): Uint8Array | null;
    /**
     * Key exchange algorithm matching ENCRYPTION_PUBKEY ("x25519", "secp256k1", "x25519-ml-kem-768").
     */
    ENCRYPTION_ALGORITHM(): string | null;
    ENCRYPTION_ALGORITHM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Verbatim serialized standalone $ENC FlatBuffer header bytes for KEY_EPOCH
     * (direct input to ecies.Unwrap / ChannelKeys.unwrapForMember; empty for PUBLIC/INVITE_LINK_E2EE).
     */
    KEY_WRAP_ENC(index: number): number | null;
    keyWrapEncLength(): number;
    keyWrapEncArray(): Uint8Array | null;
    /**
     * Verbatim serialized standalone $KMF FlatBuffer payload bytes (KEY_BYTES encrypted in place)
     * for KEY_EPOCH (direct input to ecies.Unwrap / ChannelKeys.unwrapForMember; empty for PUBLIC/INVITE_LINK_E2EE).
     */
    KEY_WRAP_KMF(index: number): number | null;
    keyWrapKmfLength(): number;
    keyWrapKmfArray(): Uint8Array | null;
    /**
     * Unix timestamp in milliseconds when the member joined or was updated.
     */
    JOINED_AT(): bigint;
    /**
     * True when the member has been removed or banned (triggers KEY_EPOCH rotation on E2EE rooms).
     */
    REMOVED(): boolean;
    static startSRMMember(builder: flatbuffers.Builder): void;
    static addMemberId(builder: flatbuffers.Builder, MEMBER_IDOffset: flatbuffers.Offset): void;
    static addEpmCid(builder: flatbuffers.Builder, EPM_CIDOffset: flatbuffers.Offset): void;
    static addRole(builder: flatbuffers.Builder, ROLE: srmMemberRole): void;
    static addEncryptionPubkey(builder: flatbuffers.Builder, ENCRYPTION_PUBKEYOffset: flatbuffers.Offset): void;
    static createEncryptionPubkeyVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startEncryptionPubkeyVector(builder: flatbuffers.Builder, numElems: number): void;
    static addEncryptionAlgorithm(builder: flatbuffers.Builder, ENCRYPTION_ALGORITHMOffset: flatbuffers.Offset): void;
    static addKeyWrapEnc(builder: flatbuffers.Builder, KEY_WRAP_ENCOffset: flatbuffers.Offset): void;
    static createKeyWrapEncVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startKeyWrapEncVector(builder: flatbuffers.Builder, numElems: number): void;
    static addKeyWrapKmf(builder: flatbuffers.Builder, KEY_WRAP_KMFOffset: flatbuffers.Offset): void;
    static createKeyWrapKmfVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startKeyWrapKmfVector(builder: flatbuffers.Builder, numElems: number): void;
    static addJoinedAt(builder: flatbuffers.Builder, JOINED_AT: bigint): void;
    static addRemoved(builder: flatbuffers.Builder, REMOVED: boolean): void;
    static endSRMMember(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSRMMember(builder: flatbuffers.Builder, MEMBER_IDOffset: flatbuffers.Offset, EPM_CIDOffset: flatbuffers.Offset, ROLE: srmMemberRole, ENCRYPTION_PUBKEYOffset: flatbuffers.Offset, ENCRYPTION_ALGORITHMOffset: flatbuffers.Offset, KEY_WRAP_ENCOffset: flatbuffers.Offset, KEY_WRAP_KMFOffset: flatbuffers.Offset, JOINED_AT: bigint, REMOVED: boolean): flatbuffers.Offset;
    unpack(): SRMMemberT;
    unpackTo(_o: SRMMemberT): void;
}
export declare class SRMMemberT implements flatbuffers.IGeneratedObject {
    MEMBER_ID: string | Uint8Array | null;
    EPM_CID: string | Uint8Array | null;
    ROLE: srmMemberRole;
    ENCRYPTION_PUBKEY: (number)[];
    ENCRYPTION_ALGORITHM: string | Uint8Array | null;
    KEY_WRAP_ENC: (number)[];
    KEY_WRAP_KMF: (number)[];
    JOINED_AT: bigint;
    REMOVED: boolean;
    constructor(MEMBER_ID?: string | Uint8Array | null, EPM_CID?: string | Uint8Array | null, ROLE?: srmMemberRole, ENCRYPTION_PUBKEY?: (number)[], ENCRYPTION_ALGORITHM?: string | Uint8Array | null, KEY_WRAP_ENC?: (number)[], KEY_WRAP_KMF?: (number)[], JOINED_AT?: bigint, REMOVED?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SRMMember.d.ts.map