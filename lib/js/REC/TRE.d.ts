import * as flatbuffers from 'flatbuffers';
/**
 * Trust Edge Record - Durable directed trust assertion for an SDN trust graph.
 *
 * A TRE records one directed truster -> trustee assertion. The current trust
 * graph is a projection over the latest TRE records by EDGE_ID, with deleted
 * records acting as tombstones. Implementations must still validate the
 * projected graph for acyclicity before accepting it.
 *
 * CANONICAL SIGNING PREIMAGE (normative, `PROVIDER_SIGNATURE` under
 * `SIGNATURE_ALGORITHM`; absent algorithm means ed25519 for legacy records):
 *   Every producer and verifier (Go, JS/TS, WASM modules, wallet) MUST sign
 *   and verify the exact UTF-8 bytes:
 *     `"SDN-TRE-V1\n" || JCS(object)`
 *   where `JCS(object)` is the RFC 8785 canonical JSON serialization using
 *   exact IDL `UPPER_SNAKE_CASE` keys (excluding `PROVIDER_SIGNATURE`):
 *     - `EDGE_ID`, `TRUSTER_ID`, `TRUSTEE_ID`, `PROVIDER_PEER_ID`,
 *       `SIGNATURE_ALGORITHM`, `SCOPE`: Unicode-trimmed strings, omitted when empty.
 *     - `WEIGHT`: always included as an RFC 8785 finite JSON number in `[0, 1]`
 *       (NaN/Infinity MUST be rejected).
 *     - `UPDATED_AT`, `EXPIRES_AT_MS`, `REVISION_SEQ`: JSON integers when
 *       nonzero, omitted when `0`.
 *     - `DELETED`: JSON boolean `true` when `true`, omitted when `false`.
 *   Verifiers MUST reject expired records (`EXPIRES_AT_MS > 0 && now > EXPIRES_AT_MS`),
 *   replayed lower `REVISION_SEQ` values for the same `(EDGE_ID, SCOPE)`, and
 *   unknown `SIGNATURE_ALGORITHM` identifiers (fail-closed).
 */
export declare class TRE implements flatbuffers.IUnpackableObject<TRET> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): TRE;
    static getRootAsTRE(bb: flatbuffers.ByteBuffer, obj?: TRE): TRE;
    static getSizePrefixedRootAsTRE(bb: flatbuffers.ByteBuffer, obj?: TRE): TRE;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Stable edge identifier, normally "truster->trustee".
     */
    EDGE_ID(): string | null;
    EDGE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Trusting node identifier.
     */
    TRUSTER_ID(): string;
    TRUSTER_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Trusted node identifier.
     */
    TRUSTEE_ID(): string;
    TRUSTEE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Truster-assigned edge weight in the range [0, 1].
     */
    WEIGHT(): number;
    /**
     * Unix timestamp in milliseconds when this edge was last updated.
     */
    UPDATED_AT(): bigint;
    /**
     * True when this record tombstones the edge from the current graph.
     */
    DELETED(): boolean;
    /**
     * Peer ID of the node/provider that issued this trust edge record.
     */
    PROVIDER_PEER_ID(): string | null;
    PROVIDER_PEER_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Provider signature over the trust edge record.
     */
    PROVIDER_SIGNATURE(index: number): number | null;
    providerSignatureLength(): number;
    providerSignatureArray(): Uint8Array | null;
    /**
     * Signature algorithm that produced `PROVIDER_SIGNATURE` (e.g., "ed25519",
     * "ml-dsa-65"). Absent means ed25519 for legacy records.
     */
    SIGNATURE_ALGORITHM(): string | null;
    SIGNATURE_ALGORITHM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Unix timestamp in milliseconds after which this trust edge assertion
     * expires; 0 = no expiry stated.
     */
    EXPIRES_AT_MS(): bigint;
    /**
     * Monotonically increasing revision sequence number for anti-rollback enforcement.
     */
    REVISION_SEQ(): bigint;
    /**
     * Trust domain / scope identifier this directed trust edge applies to;
     * empty = default global scope.
     */
    SCOPE(): string | null;
    SCOPE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startTRE(builder: flatbuffers.Builder): void;
    static addEdgeId(builder: flatbuffers.Builder, EDGE_IDOffset: flatbuffers.Offset): void;
    static addTrusterId(builder: flatbuffers.Builder, TRUSTER_IDOffset: flatbuffers.Offset): void;
    static addTrusteeId(builder: flatbuffers.Builder, TRUSTEE_IDOffset: flatbuffers.Offset): void;
    static addWeight(builder: flatbuffers.Builder, WEIGHT: number): void;
    static addUpdatedAt(builder: flatbuffers.Builder, UPDATED_AT: bigint): void;
    static addDeleted(builder: flatbuffers.Builder, DELETED: boolean): void;
    static addProviderPeerId(builder: flatbuffers.Builder, PROVIDER_PEER_IDOffset: flatbuffers.Offset): void;
    static addProviderSignature(builder: flatbuffers.Builder, PROVIDER_SIGNATUREOffset: flatbuffers.Offset): void;
    static createProviderSignatureVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startProviderSignatureVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSignatureAlgorithm(builder: flatbuffers.Builder, SIGNATURE_ALGORITHMOffset: flatbuffers.Offset): void;
    static addExpiresAtMs(builder: flatbuffers.Builder, EXPIRES_AT_MS: bigint): void;
    static addRevisionSeq(builder: flatbuffers.Builder, REVISION_SEQ: bigint): void;
    static addScope(builder: flatbuffers.Builder, SCOPEOffset: flatbuffers.Offset): void;
    static endTRE(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishTREBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedTREBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createTRE(builder: flatbuffers.Builder, EDGE_IDOffset: flatbuffers.Offset, TRUSTER_IDOffset: flatbuffers.Offset, TRUSTEE_IDOffset: flatbuffers.Offset, WEIGHT: number, UPDATED_AT: bigint, DELETED: boolean, PROVIDER_PEER_IDOffset: flatbuffers.Offset, PROVIDER_SIGNATUREOffset: flatbuffers.Offset, SIGNATURE_ALGORITHMOffset: flatbuffers.Offset, EXPIRES_AT_MS: bigint, REVISION_SEQ: bigint, SCOPEOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): TRET;
    unpackTo(_o: TRET): void;
}
export declare class TRET implements flatbuffers.IGeneratedObject {
    EDGE_ID: string | Uint8Array | null;
    TRUSTER_ID: string | Uint8Array | null;
    TRUSTEE_ID: string | Uint8Array | null;
    WEIGHT: number;
    UPDATED_AT: bigint;
    DELETED: boolean;
    PROVIDER_PEER_ID: string | Uint8Array | null;
    PROVIDER_SIGNATURE: (number)[];
    SIGNATURE_ALGORITHM: string | Uint8Array | null;
    EXPIRES_AT_MS: bigint;
    REVISION_SEQ: bigint;
    SCOPE: string | Uint8Array | null;
    constructor(EDGE_ID?: string | Uint8Array | null, TRUSTER_ID?: string | Uint8Array | null, TRUSTEE_ID?: string | Uint8Array | null, WEIGHT?: number, UPDATED_AT?: bigint, DELETED?: boolean, PROVIDER_PEER_ID?: string | Uint8Array | null, PROVIDER_SIGNATURE?: (number)[], SIGNATURE_ALGORITHM?: string | Uint8Array | null, EXPIRES_AT_MS?: bigint, REVISION_SEQ?: bigint, SCOPE?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=TRE.d.ts.map