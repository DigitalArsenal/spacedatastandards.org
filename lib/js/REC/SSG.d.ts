import * as flatbuffers from 'flatbuffers';
/**
 * Stream Signature: the final frame of an answer stream, signing every byte
 * before it.
 */
export declare class SSG implements flatbuffers.IUnpackableObject<SSGT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SSG;
    static getRootAsSSG(bb: flatbuffers.ByteBuffer, obj?: SSG): SSG;
    static getSizePrefixedRootAsSSG(bb: flatbuffers.ByteBuffer, obj?: SSG): SSG;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Origin-form request-target exactly as served: the absolute path, then
     * "?" and the query when present. Octets 0x21-0x7E only, never decoded or
     * normalized.
     */
    REQUEST_TARGET(): string;
    REQUEST_TARGET(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Signing time, Unix milliseconds UTC.
     */
    SIGNED_AT_MS(): bigint;
    /**
     * Number of covered bytes: the offset of this frame's size prefix in the
     * stream.
     */
    STREAM_LENGTH(): bigint;
    /**
     * SHA-256 (32 bytes) of stream bytes [0, STREAM_LENGTH), every frame and
     * size prefix included.
     */
    STREAM_SHA256(index: number): number | null;
    streamSha256Length(): number;
    streamSha256Array(): Uint8Array;
    /**
     * Signature algorithm identifier of schema/EPM/CANONICAL_SERIALIZATION.md
     * section 6, lowercase: "ml-dsa-65".
     */
    SIGNATURE_ALGORITHM(): string;
    SIGNATURE_ALGORITHM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * SHA-256 (32 bytes) of the signer's raw public key (1952 bytes for
     * ml-dsa-65).
     */
    SIGNER_KEY_SHA256(index: number): number | null;
    signerKeySha256Length(): number;
    signerKeySha256Array(): Uint8Array;
    /**
     * Signature over the canonical SDN-STREAM-SIGNATURE-V1 statement (3309
     * bytes for ml-dsa-65: pure FIPS 204, empty context).
     */
    SIGNATURE(index: number): number | null;
    signatureLength(): number;
    signatureArray(): Uint8Array;
    static startSSG(builder: flatbuffers.Builder): void;
    static addRequestTarget(builder: flatbuffers.Builder, REQUEST_TARGETOffset: flatbuffers.Offset): void;
    static addSignedAtMs(builder: flatbuffers.Builder, SIGNED_AT_MS: bigint): void;
    static addStreamLength(builder: flatbuffers.Builder, STREAM_LENGTH: bigint): void;
    static addStreamSha256(builder: flatbuffers.Builder, STREAM_SHA256Offset: flatbuffers.Offset): void;
    static createStreamSha256Vector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startStreamSha256Vector(builder: flatbuffers.Builder, numElems: number): void;
    static addSignatureAlgorithm(builder: flatbuffers.Builder, SIGNATURE_ALGORITHMOffset: flatbuffers.Offset): void;
    static addSignerKeySha256(builder: flatbuffers.Builder, SIGNER_KEY_SHA256Offset: flatbuffers.Offset): void;
    static createSignerKeySha256Vector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startSignerKeySha256Vector(builder: flatbuffers.Builder, numElems: number): void;
    static addSignature(builder: flatbuffers.Builder, SIGNATUREOffset: flatbuffers.Offset): void;
    static createSignatureVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startSignatureVector(builder: flatbuffers.Builder, numElems: number): void;
    static endSSG(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishSSGBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedSSGBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createSSG(builder: flatbuffers.Builder, REQUEST_TARGETOffset: flatbuffers.Offset, SIGNED_AT_MS: bigint, STREAM_LENGTH: bigint, STREAM_SHA256Offset: flatbuffers.Offset, SIGNATURE_ALGORITHMOffset: flatbuffers.Offset, SIGNER_KEY_SHA256Offset: flatbuffers.Offset, SIGNATUREOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): SSGT;
    unpackTo(_o: SSGT): void;
}
export declare class SSGT implements flatbuffers.IGeneratedObject {
    REQUEST_TARGET: string | Uint8Array | null;
    SIGNED_AT_MS: bigint;
    STREAM_LENGTH: bigint;
    STREAM_SHA256: (number)[];
    SIGNATURE_ALGORITHM: string | Uint8Array | null;
    SIGNER_KEY_SHA256: (number)[];
    SIGNATURE: (number)[];
    constructor(REQUEST_TARGET?: string | Uint8Array | null, SIGNED_AT_MS?: bigint, STREAM_LENGTH?: bigint, STREAM_SHA256?: (number)[], SIGNATURE_ALGORITHM?: string | Uint8Array | null, SIGNER_KEY_SHA256?: (number)[], SIGNATURE?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SSG.d.ts.map