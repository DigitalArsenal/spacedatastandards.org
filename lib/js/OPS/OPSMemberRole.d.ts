import * as flatbuffers from 'flatbuffers';
import { opsRole } from './opsRole.js';
/**
 * Role assignment for one member within a faction.
 */
export declare class OPSMemberRole implements flatbuffers.IUnpackableObject<OPSMemberRoleT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OPSMemberRole;
    static getRootAsOPSMemberRole(bb: flatbuffers.ByteBuffer, obj?: OPSMemberRole): OPSMemberRole;
    static getSizePrefixedRootAsOPSMemberRole(bb: flatbuffers.ByteBuffer, obj?: OPSMemberRole): OPSMemberRole;
    /**
     * Member signing public key hex (matches $SRM / $EPM).
     */
    MEMBER_PUBKEY(): string;
    MEMBER_PUBKEY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Optional IPFS CID of the member's $EPM profile.
     */
    EPM_CID(): string | null;
    EPM_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Assigned operational role.
     */
    ROLE(): opsRole;
    /**
     * Minimum $DVA hardware-attestation trust tier required (0 = any, 5 = hardware enclave).
     */
    MIN_TRUST_TIER(): number;
    static startOPSMemberRole(builder: flatbuffers.Builder): void;
    static addMemberPubkey(builder: flatbuffers.Builder, MEMBER_PUBKEYOffset: flatbuffers.Offset): void;
    static addEpmCid(builder: flatbuffers.Builder, EPM_CIDOffset: flatbuffers.Offset): void;
    static addRole(builder: flatbuffers.Builder, ROLE: opsRole): void;
    static addMinTrustTier(builder: flatbuffers.Builder, MIN_TRUST_TIER: number): void;
    static endOPSMemberRole(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createOPSMemberRole(builder: flatbuffers.Builder, MEMBER_PUBKEYOffset: flatbuffers.Offset, EPM_CIDOffset: flatbuffers.Offset, ROLE: opsRole, MIN_TRUST_TIER: number): flatbuffers.Offset;
    unpack(): OPSMemberRoleT;
    unpackTo(_o: OPSMemberRoleT): void;
}
export declare class OPSMemberRoleT implements flatbuffers.IGeneratedObject {
    MEMBER_PUBKEY: string | Uint8Array | null;
    EPM_CID: string | Uint8Array | null;
    ROLE: opsRole;
    MIN_TRUST_TIER: number;
    constructor(MEMBER_PUBKEY?: string | Uint8Array | null, EPM_CID?: string | Uint8Array | null, ROLE?: opsRole, MIN_TRUST_TIER?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OPSMemberRole.d.ts.map