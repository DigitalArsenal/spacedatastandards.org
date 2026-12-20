import * as flatbuffers from 'flatbuffers';
import { dvaAttestationFormat } from './dvaAttestationFormat.js';
import { dvaPlatform } from './dvaPlatform.js';
import { dvaScope } from './dvaScope.js';
/**
 * Device Hardware Attestation & Delegated Subkey Certificate ($DVA)
 */
export declare class DVA implements flatbuffers.IUnpackableObject<DVAT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): DVA;
    static getRootAsDVA(bb: flatbuffers.ByteBuffer, obj?: DVA): DVA;
    static getSizePrefixedRootAsDVA(bb: flatbuffers.ByteBuffer, obj?: DVA): DVA;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Globally unique delegation certificate identifier (UUIDv4).
     */
    DELEGATION_ID(): string;
    DELEGATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Root SDN identity signing public key hex (from user's $EPM).
     */
    ROOT_PUBKEY(): string;
    ROOT_PUBKEY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * CID of the root user's $EPM profile at delegation time.
     */
    ROOT_EPM_CID(): string | null;
    ROOT_EPM_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Stable device identifier (opaque UUIDv4 generated on device).
     */
    DEVICE_ID(): string;
    DEVICE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Human-readable device label (e.g. "iPhone 17 Pro - Field").
     */
    DEVICE_LABEL(): string | null;
    DEVICE_LABEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Hardware security platform.
     */
    PLATFORM(): dvaPlatform;
    /**
     * Format of ATTESTATION_BLOB.
     */
    ATTESTATION_FORMAT(): dvaAttestationFormat;
    /**
     * Delegated signing algorithm ("ml-dsa-65", "ml-dsa-87", "ed25519").
     */
    SIGNING_ALGORITHM(): string;
    SIGNING_ALGORITHM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Delegated encryption algorithm ("x25519-ml-kem-768", "x25519").
     */
    ENCRYPTION_ALGORITHM(): string;
    ENCRYPTION_ALGORITHM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Root signature algorithm ("ml-dsa-65", "ml-dsa-87", "ed25519").
     */
    ROOT_SIGNATURE_ALGORITHM(): string | null;
    ROOT_SIGNATURE_ALGORITHM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Maximum SDN/wgmesh trust tier granted to this device (5 requires verified hardware attestation; <= 4 software).
     */
    MAX_TRUST_TIER(): number;
    /**
     * Certificate validity start in milliseconds since Unix epoch (UTC).
     */
    NOT_BEFORE_MS(): bigint;
    /**
     * Certificate validity expiry in milliseconds since Unix epoch (UTC).
     */
    NOT_AFTER_MS(): bigint;
    /**
     * Monotonic certificate revision counter for this DELEGATION_ID (increments on renewal or revocation).
     */
    REVISION_SEQ(): number;
    /**
     * True immediately revokes this device's delegated subkeys without rotating ROOT_PUBKEY.
     */
    REVOKED(): boolean;
    /**
     * Wall-clock timestamp in milliseconds when REVOKED was set (0 if active).
     */
    REVOKED_AT_MS(): bigint;
    /**
     * Optional short reason for revocation (e.g. "DEVICE_LOST", "ROTATED").
     */
    REVOCATION_REASON(): string | null;
    REVOCATION_REASON(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Delegated device signing public key bytes (e.g. 1952B ML-DSA-65 or 32B Ed25519).
     */
    DELEGATED_SIGNING_PUBKEY(index: number): number | null;
    delegatedSigningPubkeyLength(): number;
    delegatedSigningPubkeyArray(): Uint8Array;
    /**
     * Delegated device encryption public key bytes (e.g. 1216B X25519||ML-KEM-768 or 32B X25519).
     */
    DELEGATED_ENCRYPTION_PUBKEY(index: number): number | null;
    delegatedEncryptionPubkeyLength(): number;
    delegatedEncryptionPubkeyArray(): Uint8Array;
    /**
     * Non-exportable hardware enclave P-256 public key bytes (uncompressed 65B or SPKI DER).
     */
    HARDWARE_P256_PUBKEY(index: number): number | null;
    hardwareP256PubkeyLength(): number;
    hardwareP256PubkeyArray(): Uint8Array | null;
    /**
     * Platform attestation proof bytes (CBOR / X.509 chain / TPM2 quote) binding HARDWARE_P256_PUBKEY and pairing nonce.
     */
    ATTESTATION_BLOB(index: number): number | null;
    attestationBlobLength(): number;
    attestationBlobArray(): Uint8Array | null;
    /**
     * 32-byte challenge nonce mixed into the hardware attestation and SAS pairing ceremony.
     */
    ATTESTATION_NONCE(index: number): number | null;
    attestationNonceLength(): number;
    attestationNonceArray(): Uint8Array | null;
    /**
     * Capabilities permitted for this delegated device.
     */
    ALLOWED_SCOPES(index: number): dvaScope | null;
    allowedScopesLength(): number;
    allowedScopesArray(): Int8Array | null;
    /**
     * Signature by the root SDN identity key over "$DVA\0" followed by canonical FlatBuffer bytes with ROOT_SIGNATURE and DEVICE_COUNTERSIGNATURE zeroed.
     */
    ROOT_SIGNATURE(index: number): number | null;
    rootSignatureLength(): number;
    rootSignatureArray(): Uint8Array | null;
    /**
     * Counter-signature by DELEGATED_SIGNING_PUBKEY proving possession of the delegated private key.
     */
    DEVICE_COUNTERSIGNATURE(index: number): number | null;
    deviceCountersignatureLength(): number;
    deviceCountersignatureArray(): Uint8Array | null;
    static startDVA(builder: flatbuffers.Builder): void;
    static addDelegationId(builder: flatbuffers.Builder, DELEGATION_IDOffset: flatbuffers.Offset): void;
    static addRootPubkey(builder: flatbuffers.Builder, ROOT_PUBKEYOffset: flatbuffers.Offset): void;
    static addRootEpmCid(builder: flatbuffers.Builder, ROOT_EPM_CIDOffset: flatbuffers.Offset): void;
    static addDeviceId(builder: flatbuffers.Builder, DEVICE_IDOffset: flatbuffers.Offset): void;
    static addDeviceLabel(builder: flatbuffers.Builder, DEVICE_LABELOffset: flatbuffers.Offset): void;
    static addPlatform(builder: flatbuffers.Builder, PLATFORM: dvaPlatform): void;
    static addAttestationFormat(builder: flatbuffers.Builder, ATTESTATION_FORMAT: dvaAttestationFormat): void;
    static addSigningAlgorithm(builder: flatbuffers.Builder, SIGNING_ALGORITHMOffset: flatbuffers.Offset): void;
    static addEncryptionAlgorithm(builder: flatbuffers.Builder, ENCRYPTION_ALGORITHMOffset: flatbuffers.Offset): void;
    static addRootSignatureAlgorithm(builder: flatbuffers.Builder, ROOT_SIGNATURE_ALGORITHMOffset: flatbuffers.Offset): void;
    static addMaxTrustTier(builder: flatbuffers.Builder, MAX_TRUST_TIER: number): void;
    static addNotBeforeMs(builder: flatbuffers.Builder, NOT_BEFORE_MS: bigint): void;
    static addNotAfterMs(builder: flatbuffers.Builder, NOT_AFTER_MS: bigint): void;
    static addRevisionSeq(builder: flatbuffers.Builder, REVISION_SEQ: number): void;
    static addRevoked(builder: flatbuffers.Builder, REVOKED: boolean): void;
    static addRevokedAtMs(builder: flatbuffers.Builder, REVOKED_AT_MS: bigint): void;
    static addRevocationReason(builder: flatbuffers.Builder, REVOCATION_REASONOffset: flatbuffers.Offset): void;
    static addDelegatedSigningPubkey(builder: flatbuffers.Builder, DELEGATED_SIGNING_PUBKEYOffset: flatbuffers.Offset): void;
    static createDelegatedSigningPubkeyVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startDelegatedSigningPubkeyVector(builder: flatbuffers.Builder, numElems: number): void;
    static addDelegatedEncryptionPubkey(builder: flatbuffers.Builder, DELEGATED_ENCRYPTION_PUBKEYOffset: flatbuffers.Offset): void;
    static createDelegatedEncryptionPubkeyVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startDelegatedEncryptionPubkeyVector(builder: flatbuffers.Builder, numElems: number): void;
    static addHardwareP256Pubkey(builder: flatbuffers.Builder, HARDWARE_P256_PUBKEYOffset: flatbuffers.Offset): void;
    static createHardwareP256PubkeyVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startHardwareP256PubkeyVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAttestationBlob(builder: flatbuffers.Builder, ATTESTATION_BLOBOffset: flatbuffers.Offset): void;
    static createAttestationBlobVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startAttestationBlobVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAttestationNonce(builder: flatbuffers.Builder, ATTESTATION_NONCEOffset: flatbuffers.Offset): void;
    static createAttestationNonceVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startAttestationNonceVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAllowedScopes(builder: flatbuffers.Builder, ALLOWED_SCOPESOffset: flatbuffers.Offset): void;
    static createAllowedScopesVector(builder: flatbuffers.Builder, data: dvaScope[]): flatbuffers.Offset;
    static startAllowedScopesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRootSignature(builder: flatbuffers.Builder, ROOT_SIGNATUREOffset: flatbuffers.Offset): void;
    static createRootSignatureVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startRootSignatureVector(builder: flatbuffers.Builder, numElems: number): void;
    static addDeviceCountersignature(builder: flatbuffers.Builder, DEVICE_COUNTERSIGNATUREOffset: flatbuffers.Offset): void;
    static createDeviceCountersignatureVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startDeviceCountersignatureVector(builder: flatbuffers.Builder, numElems: number): void;
    static endDVA(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishDVABuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedDVABuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createDVA(builder: flatbuffers.Builder, DELEGATION_IDOffset: flatbuffers.Offset, ROOT_PUBKEYOffset: flatbuffers.Offset, ROOT_EPM_CIDOffset: flatbuffers.Offset, DEVICE_IDOffset: flatbuffers.Offset, DEVICE_LABELOffset: flatbuffers.Offset, PLATFORM: dvaPlatform, ATTESTATION_FORMAT: dvaAttestationFormat, SIGNING_ALGORITHMOffset: flatbuffers.Offset, ENCRYPTION_ALGORITHMOffset: flatbuffers.Offset, ROOT_SIGNATURE_ALGORITHMOffset: flatbuffers.Offset, MAX_TRUST_TIER: number, NOT_BEFORE_MS: bigint, NOT_AFTER_MS: bigint, REVISION_SEQ: number, REVOKED: boolean, REVOKED_AT_MS: bigint, REVOCATION_REASONOffset: flatbuffers.Offset, DELEGATED_SIGNING_PUBKEYOffset: flatbuffers.Offset, DELEGATED_ENCRYPTION_PUBKEYOffset: flatbuffers.Offset, HARDWARE_P256_PUBKEYOffset: flatbuffers.Offset, ATTESTATION_BLOBOffset: flatbuffers.Offset, ATTESTATION_NONCEOffset: flatbuffers.Offset, ALLOWED_SCOPESOffset: flatbuffers.Offset, ROOT_SIGNATUREOffset: flatbuffers.Offset, DEVICE_COUNTERSIGNATUREOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): DVAT;
    unpackTo(_o: DVAT): void;
}
export declare class DVAT implements flatbuffers.IGeneratedObject {
    DELEGATION_ID: string | Uint8Array | null;
    ROOT_PUBKEY: string | Uint8Array | null;
    ROOT_EPM_CID: string | Uint8Array | null;
    DEVICE_ID: string | Uint8Array | null;
    DEVICE_LABEL: string | Uint8Array | null;
    PLATFORM: dvaPlatform;
    ATTESTATION_FORMAT: dvaAttestationFormat;
    SIGNING_ALGORITHM: string | Uint8Array | null;
    ENCRYPTION_ALGORITHM: string | Uint8Array | null;
    ROOT_SIGNATURE_ALGORITHM: string | Uint8Array | null;
    MAX_TRUST_TIER: number;
    NOT_BEFORE_MS: bigint;
    NOT_AFTER_MS: bigint;
    REVISION_SEQ: number;
    REVOKED: boolean;
    REVOKED_AT_MS: bigint;
    REVOCATION_REASON: string | Uint8Array | null;
    DELEGATED_SIGNING_PUBKEY: (number)[];
    DELEGATED_ENCRYPTION_PUBKEY: (number)[];
    HARDWARE_P256_PUBKEY: (number)[];
    ATTESTATION_BLOB: (number)[];
    ATTESTATION_NONCE: (number)[];
    ALLOWED_SCOPES: (dvaScope)[];
    ROOT_SIGNATURE: (number)[];
    DEVICE_COUNTERSIGNATURE: (number)[];
    constructor(DELEGATION_ID?: string | Uint8Array | null, ROOT_PUBKEY?: string | Uint8Array | null, ROOT_EPM_CID?: string | Uint8Array | null, DEVICE_ID?: string | Uint8Array | null, DEVICE_LABEL?: string | Uint8Array | null, PLATFORM?: dvaPlatform, ATTESTATION_FORMAT?: dvaAttestationFormat, SIGNING_ALGORITHM?: string | Uint8Array | null, ENCRYPTION_ALGORITHM?: string | Uint8Array | null, ROOT_SIGNATURE_ALGORITHM?: string | Uint8Array | null, MAX_TRUST_TIER?: number, NOT_BEFORE_MS?: bigint, NOT_AFTER_MS?: bigint, REVISION_SEQ?: number, REVOKED?: boolean, REVOKED_AT_MS?: bigint, REVOCATION_REASON?: string | Uint8Array | null, DELEGATED_SIGNING_PUBKEY?: (number)[], DELEGATED_ENCRYPTION_PUBKEY?: (number)[], HARDWARE_P256_PUBKEY?: (number)[], ATTESTATION_BLOB?: (number)[], ATTESTATION_NONCE?: (number)[], ALLOWED_SCOPES?: (dvaScope)[], ROOT_SIGNATURE?: (number)[], DEVICE_COUNTERSIGNATURE?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=DVA.d.ts.map