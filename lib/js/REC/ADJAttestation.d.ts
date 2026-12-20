import * as flatbuffers from 'flatbuffers';
/**
 * One referee or peer counter-signature attesting agreement on STATE_HASH_SHA256.
 */
export declare class ADJAttestation implements flatbuffers.IUnpackableObject<ADJAttestationT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ADJAttestation;
    static getRootAsADJAttestation(bb: flatbuffers.ByteBuffer, obj?: ADJAttestation): ADJAttestation;
    static getSizePrefixedRootAsADJAttestation(bb: flatbuffers.ByteBuffer, obj?: ADJAttestation): ADJAttestation;
    /**
     * Signer public key hex.
     */
    SIGNER_PUBKEY(): string;
    SIGNER_PUBKEY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Signature algorithm identifier ("ml-dsa-65", "ml-dsa-87", "ed25519").
     */
    SIGNATURE_ALGORITHM(): string | null;
    SIGNATURE_ALGORITHM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional hardware TEE / confidential-VM attestation quote CID (Phase 4b).
     */
    TEE_QUOTE_CID(): string | null;
    TEE_QUOTE_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Signature over ("SDN-ADJ-STATE\0" || SESSION_ID || be64(TURN_SEQ) || STATE_HASH_SHA256).
     */
    SIGNATURE(index: number): number | null;
    signatureLength(): number;
    signatureArray(): Uint8Array;
    static startADJAttestation(builder: flatbuffers.Builder): void;
    static addSignerPubkey(builder: flatbuffers.Builder, SIGNER_PUBKEYOffset: flatbuffers.Offset): void;
    static addSignatureAlgorithm(builder: flatbuffers.Builder, SIGNATURE_ALGORITHMOffset: flatbuffers.Offset): void;
    static addTeeQuoteCid(builder: flatbuffers.Builder, TEE_QUOTE_CIDOffset: flatbuffers.Offset): void;
    static addSignature(builder: flatbuffers.Builder, SIGNATUREOffset: flatbuffers.Offset): void;
    static createSignatureVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startSignatureVector(builder: flatbuffers.Builder, numElems: number): void;
    static endADJAttestation(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createADJAttestation(builder: flatbuffers.Builder, SIGNER_PUBKEYOffset: flatbuffers.Offset, SIGNATURE_ALGORITHMOffset: flatbuffers.Offset, TEE_QUOTE_CIDOffset: flatbuffers.Offset, SIGNATUREOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ADJAttestationT;
    unpackTo(_o: ADJAttestationT): void;
}
export declare class ADJAttestationT implements flatbuffers.IGeneratedObject {
    SIGNER_PUBKEY: string | Uint8Array | null;
    SIGNATURE_ALGORITHM: string | Uint8Array | null;
    TEE_QUOTE_CID: string | Uint8Array | null;
    SIGNATURE: (number)[];
    constructor(SIGNER_PUBKEY?: string | Uint8Array | null, SIGNATURE_ALGORITHM?: string | Uint8Array | null, TEE_QUOTE_CID?: string | Uint8Array | null, SIGNATURE?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ADJAttestation.d.ts.map