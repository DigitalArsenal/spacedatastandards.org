import * as flatbuffers from 'flatbuffers';
import { flwRelation } from './flwRelation.js';
import { flwTargetKind } from './flwTargetKind.js';
/**
 * Social Follow & Relationship Attestation ($FLW)
 */
export declare class FLW implements flatbuffers.IUnpackableObject<FLWT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): FLW;
    static getRootAsFLW(bb: flatbuffers.ByteBuffer, obj?: FLW): FLW;
    static getSizePrefixedRootAsFLW(bb: flatbuffers.ByteBuffer, obj?: FLW): FLW;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Stable deterministic edge identifier: "<FOLLOWER_PUBKEY>:<TARGET_KIND>:<TARGET_ID>".
     */
    EDGE_ID(): string;
    EDGE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Author signing public key hex.
     */
    FOLLOWER_PUBKEY(): string;
    FOLLOWER_PUBKEY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Category of the referenced target.
     */
    TARGET_KIND(): flwTargetKind;
    /**
     * Target signing public key hex, provider PeerID, or room identifier.
     */
    TARGET_ID(): string;
    TARGET_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Relationship asserted toward TARGET_ID.
     */
    RELATION(): flwRelation;
    /**
     * Unix timestamp in milliseconds when the edge was first created.
     */
    CREATED_AT(): bigint;
    /**
     * Unix timestamp in milliseconds of this signed revision (strictly increasing per EDGE_ID).
     */
    UPDATED_AT(): bigint;
    /**
     * True revokes the relationship (unfollow, unmute, or unblock).
     */
    DELETED(): boolean;
    /**
     * Signature algorithm identifier ("ed25519", "ml-dsa-65"). Empty defaults to "ed25519".
     */
    SIGNATURE_ALGORITHM(): string | null;
    SIGNATURE_ALGORITHM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional short personal label or note for this relationship.
     */
    NOTE(): string | null;
    NOTE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Author signature over "$FLW\0" followed by canonical FlatBuffer bytes with SIGNATURE zeroed.
     */
    SIGNATURE(index: number): number | null;
    signatureLength(): number;
    signatureArray(): Uint8Array | null;
    static startFLW(builder: flatbuffers.Builder): void;
    static addEdgeId(builder: flatbuffers.Builder, EDGE_IDOffset: flatbuffers.Offset): void;
    static addFollowerPubkey(builder: flatbuffers.Builder, FOLLOWER_PUBKEYOffset: flatbuffers.Offset): void;
    static addTargetKind(builder: flatbuffers.Builder, TARGET_KIND: flwTargetKind): void;
    static addTargetId(builder: flatbuffers.Builder, TARGET_IDOffset: flatbuffers.Offset): void;
    static addRelation(builder: flatbuffers.Builder, RELATION: flwRelation): void;
    static addCreatedAt(builder: flatbuffers.Builder, CREATED_AT: bigint): void;
    static addUpdatedAt(builder: flatbuffers.Builder, UPDATED_AT: bigint): void;
    static addDeleted(builder: flatbuffers.Builder, DELETED: boolean): void;
    static addSignatureAlgorithm(builder: flatbuffers.Builder, SIGNATURE_ALGORITHMOffset: flatbuffers.Offset): void;
    static addNote(builder: flatbuffers.Builder, NOTEOffset: flatbuffers.Offset): void;
    static addSignature(builder: flatbuffers.Builder, SIGNATUREOffset: flatbuffers.Offset): void;
    static createSignatureVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startSignatureVector(builder: flatbuffers.Builder, numElems: number): void;
    static endFLW(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishFLWBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedFLWBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createFLW(builder: flatbuffers.Builder, EDGE_IDOffset: flatbuffers.Offset, FOLLOWER_PUBKEYOffset: flatbuffers.Offset, TARGET_KIND: flwTargetKind, TARGET_IDOffset: flatbuffers.Offset, RELATION: flwRelation, CREATED_AT: bigint, UPDATED_AT: bigint, DELETED: boolean, SIGNATURE_ALGORITHMOffset: flatbuffers.Offset, NOTEOffset: flatbuffers.Offset, SIGNATUREOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): FLWT;
    unpackTo(_o: FLWT): void;
}
export declare class FLWT implements flatbuffers.IGeneratedObject {
    EDGE_ID: string | Uint8Array | null;
    FOLLOWER_PUBKEY: string | Uint8Array | null;
    TARGET_KIND: flwTargetKind;
    TARGET_ID: string | Uint8Array | null;
    RELATION: flwRelation;
    CREATED_AT: bigint;
    UPDATED_AT: bigint;
    DELETED: boolean;
    SIGNATURE_ALGORITHM: string | Uint8Array | null;
    NOTE: string | Uint8Array | null;
    SIGNATURE: (number)[];
    constructor(EDGE_ID?: string | Uint8Array | null, FOLLOWER_PUBKEY?: string | Uint8Array | null, TARGET_KIND?: flwTargetKind, TARGET_ID?: string | Uint8Array | null, RELATION?: flwRelation, CREATED_AT?: bigint, UPDATED_AT?: bigint, DELETED?: boolean, SIGNATURE_ALGORITHM?: string | Uint8Array | null, NOTE?: string | Uint8Array | null, SIGNATURE?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=FLW.d.ts.map