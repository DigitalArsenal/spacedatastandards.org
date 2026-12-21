import * as flatbuffers from 'flatbuffers';
import { GrantFieldStreamPolicy, GrantFieldStreamPolicyT } from './GrantFieldStreamPolicy.js';
import { accessCategory } from './accessCategory.js';
import { grantLifecycleStatus } from './grantLifecycleStatus.js';
import { paymentMethod } from './paymentMethod.js';
/**
 * Access Control Grant - Permission to access purchased data
 */
export declare class ACL implements flatbuffers.IUnpackableObject<ACLT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ACL;
    static getRootAsACL(bb: flatbuffers.ByteBuffer, obj?: ACL): ACL;
    static getSizePrefixedRootAsACL(bb: flatbuffers.ByteBuffer, obj?: ACL): ACL;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Unique identifier for this grant
     */
    GRANT_ID(): string;
    GRANT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * ID of the listing this grant applies to
     */
    LISTING_ID(): string;
    LISTING_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Peer ID of the buyer/grantee
     */
    BUYER_PEER_ID(): string;
    BUYER_PEER_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Buyer's encryption public key for encrypted delivery
     */
    BUYER_ENCRYPTION_PUBKEY(index: number): number | null;
    buyerEncryptionPubkeyLength(): number;
    buyerEncryptionPubkeyArray(): Uint8Array | null;
    /**
     * Type of access granted
     */
    ACCESS_TYPE(): accessCategory;
    /**
     * Name of the pricing tier purchased
     */
    TIER_NAME(): string | null;
    TIER_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Unix timestamp when access was granted
     */
    GRANTED_AT(): bigint;
    /**
     * Unix timestamp when access expires (0 = never expires)
     */
    EXPIRES_AT(): bigint;
    /**
     * Transaction hash or reference proving payment
     */
    PAYMENT_TX_HASH(): string | null;
    PAYMENT_TX_HASH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Payment method used
     */
    PAYMENT_METHOD(): paymentMethod;
    /**
     * Ed25519 signature from provider
     */
    PROVIDER_SIGNATURE(index: number): number | null;
    providerSignatureLength(): number;
    providerSignatureArray(): Uint8Array | null;
    /**
     * Key algorithm for buyer encryption public key
     */
    KEY_ALGORITHM(): string | null;
    KEY_ALGORITHM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Request rate limit
     */
    RATE_LIMIT(): number;
    /**
     * Maximum records returned per request
     */
    MAX_RECORDS_PER_REQUEST(): number;
    /**
     * Provider-side grant status
     */
    STATUS(): grantLifecycleStatus;
    /**
     * Payment amount in smallest unit
     */
    PAYMENT_AMOUNT(): bigint;
    /**
     * Payment currency
     */
    PAYMENT_CURRENCY(): string | null;
    PAYMENT_CURRENCY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Payment chain or processor
     */
    PAYMENT_CHAIN(): string | null;
    PAYMENT_CHAIN(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Unix timestamp of next renewal
     */
    NEXT_RENEWAL(): bigint;
    /**
     * Whether renewal is automatic
     */
    AUTO_RENEW(): boolean;
    /**
     * Renewal count
     */
    RENEWAL_COUNT(): number;
    /**
     * Total requests made under this grant
     */
    TOTAL_REQUESTS(): bigint;
    /**
     * Total records delivered under this grant
     */
    TOTAL_RECORDS(): bigint;
    /**
     * Unix timestamp of last access
     */
    LAST_ACCESS(): bigint;
    /**
     * PubSub or direct delivery topic
     */
    DELIVERY_TOPIC(): string | null;
    DELIVERY_TOPIC(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Unix timestamp when the grant record was created
     */
    CREATED_AT(): bigint;
    /**
     * Unix timestamp when the grant record was updated
     */
    UPDATED_AT(): bigint;
    /**
     * Provider notes
     */
    NOTES(): string | null;
    NOTES(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Provider peer ID
     */
    PROVIDER_PEER_ID(): string | null;
    PROVIDER_PEER_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Base64-encoded signed grant response bytes
     */
    GRANT_RESPONSE_BASE64(): string | null;
    GRANT_RESPONSE_BASE64(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Field-level stream policy bound to this grant
     */
    FIELD_STREAM_POLICY(obj?: GrantFieldStreamPolicy): GrantFieldStreamPolicy | null;
    /**
     * Payment gateway / processor identifier for Gateway Token Mode fiat settlement.
     */
    PAYMENT_PROVIDER_ID(): string | null;
    PAYMENT_PROVIDER_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Signature algorithm that produced `PROVIDER_SIGNATURE` (e.g., "ed25519", "ml-dsa-65").
     * Absent means ed25519 for legacy grants.
     */
    SIGNATURE_ALGORITHM(): string | null;
    SIGNATURE_ALGORITHM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Monotonically increasing revision sequence number for anti-rollback enforcement.
     */
    REVISION_SEQ(): bigint;
    /**
     * Unix timestamp in milliseconds when this grant was revoked; 0 = not revoked.
     */
    REVOKED_AT_MS(): bigint;
    /**
     * Explicit-status guard defeating the fail-open FlatBuffers vtable default
     * `STATUS: grantLifecycleStatus = Active` (ordinal 0). Stage-1 verifiers
     * MUST require `STATUS_EXPLICIT == true` before honoring `STATUS == Active`;
     * any record with `STATUS_EXPLICIT == false` (absent or unset) MUST fail closed.
     */
    STATUS_EXPLICIT(): boolean;
    /**
     * Unique identifier of an organization pre-enrollment / seat invite claim.
     */
    INVITE_ID(): string | null;
    INVITE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Single-use high-entropy invite nonce (no raw or unsalted email hashes).
     */
    INVITE_NONCE(): string | null;
    INVITE_NONCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Organization admin signature over the invite commitment (`INVITE_ID`,
     * `INVITE_NONCE`, `GROUP_ID`, `SEAT_LIMIT`, `EXPIRES_AT`, `REVISION_SEQ`).
     */
    ORG_INVITE_SIGNATURE(index: number): number | null;
    orgInviteSignatureLength(): number;
    orgInviteSignatureArray(): Uint8Array | null;
    /**
     * IPFS CID of the claimant user's signed `$EPM` claiming the invite.
     */
    CLAIMANT_EPM_CID(): string | null;
    CLAIMANT_EPM_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Claimant's counter-signature binding `CLAIMANT_EPM_CID` to `INVITE_ID`
     * and `INVITE_NONCE` (completes the double-signed pre-enrollment claim).
     */
    CLAIMANT_SIGNATURE(index: number): number | null;
    claimantSignatureLength(): number;
    claimantSignatureArray(): Uint8Array | null;
    /**
     * Target hierarchical org group identifier (`$OGR.GROUP_ID`) bound to this grant.
     */
    GROUP_ID(): string | null;
    GROUP_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Maximum concurrent seat allocation authorized by this grant; 0 = single/unspecified.
     */
    SEAT_LIMIT(): number;
    static startACL(builder: flatbuffers.Builder): void;
    static addGrantId(builder: flatbuffers.Builder, GRANT_IDOffset: flatbuffers.Offset): void;
    static addListingId(builder: flatbuffers.Builder, LISTING_IDOffset: flatbuffers.Offset): void;
    static addBuyerPeerId(builder: flatbuffers.Builder, BUYER_PEER_IDOffset: flatbuffers.Offset): void;
    static addBuyerEncryptionPubkey(builder: flatbuffers.Builder, BUYER_ENCRYPTION_PUBKEYOffset: flatbuffers.Offset): void;
    static createBuyerEncryptionPubkeyVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startBuyerEncryptionPubkeyVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAccessType(builder: flatbuffers.Builder, ACCESS_TYPE: accessCategory): void;
    static addTierName(builder: flatbuffers.Builder, TIER_NAMEOffset: flatbuffers.Offset): void;
    static addGrantedAt(builder: flatbuffers.Builder, GRANTED_AT: bigint): void;
    static addExpiresAt(builder: flatbuffers.Builder, EXPIRES_AT: bigint): void;
    static addPaymentTxHash(builder: flatbuffers.Builder, PAYMENT_TX_HASHOffset: flatbuffers.Offset): void;
    static addPaymentMethod(builder: flatbuffers.Builder, PAYMENT_METHOD: paymentMethod): void;
    static addProviderSignature(builder: flatbuffers.Builder, PROVIDER_SIGNATUREOffset: flatbuffers.Offset): void;
    static createProviderSignatureVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startProviderSignatureVector(builder: flatbuffers.Builder, numElems: number): void;
    static addKeyAlgorithm(builder: flatbuffers.Builder, KEY_ALGORITHMOffset: flatbuffers.Offset): void;
    static addRateLimit(builder: flatbuffers.Builder, RATE_LIMIT: number): void;
    static addMaxRecordsPerRequest(builder: flatbuffers.Builder, MAX_RECORDS_PER_REQUEST: number): void;
    static addStatus(builder: flatbuffers.Builder, STATUS: grantLifecycleStatus): void;
    static addPaymentAmount(builder: flatbuffers.Builder, PAYMENT_AMOUNT: bigint): void;
    static addPaymentCurrency(builder: flatbuffers.Builder, PAYMENT_CURRENCYOffset: flatbuffers.Offset): void;
    static addPaymentChain(builder: flatbuffers.Builder, PAYMENT_CHAINOffset: flatbuffers.Offset): void;
    static addNextRenewal(builder: flatbuffers.Builder, NEXT_RENEWAL: bigint): void;
    static addAutoRenew(builder: flatbuffers.Builder, AUTO_RENEW: boolean): void;
    static addRenewalCount(builder: flatbuffers.Builder, RENEWAL_COUNT: number): void;
    static addTotalRequests(builder: flatbuffers.Builder, TOTAL_REQUESTS: bigint): void;
    static addTotalRecords(builder: flatbuffers.Builder, TOTAL_RECORDS: bigint): void;
    static addLastAccess(builder: flatbuffers.Builder, LAST_ACCESS: bigint): void;
    static addDeliveryTopic(builder: flatbuffers.Builder, DELIVERY_TOPICOffset: flatbuffers.Offset): void;
    static addCreatedAt(builder: flatbuffers.Builder, CREATED_AT: bigint): void;
    static addUpdatedAt(builder: flatbuffers.Builder, UPDATED_AT: bigint): void;
    static addNotes(builder: flatbuffers.Builder, NOTESOffset: flatbuffers.Offset): void;
    static addProviderPeerId(builder: flatbuffers.Builder, PROVIDER_PEER_IDOffset: flatbuffers.Offset): void;
    static addGrantResponseBase64(builder: flatbuffers.Builder, GRANT_RESPONSE_BASE64Offset: flatbuffers.Offset): void;
    static addFieldStreamPolicy(builder: flatbuffers.Builder, FIELD_STREAM_POLICYOffset: flatbuffers.Offset): void;
    static addPaymentProviderId(builder: flatbuffers.Builder, PAYMENT_PROVIDER_IDOffset: flatbuffers.Offset): void;
    static addSignatureAlgorithm(builder: flatbuffers.Builder, SIGNATURE_ALGORITHMOffset: flatbuffers.Offset): void;
    static addRevisionSeq(builder: flatbuffers.Builder, REVISION_SEQ: bigint): void;
    static addRevokedAtMs(builder: flatbuffers.Builder, REVOKED_AT_MS: bigint): void;
    static addStatusExplicit(builder: flatbuffers.Builder, STATUS_EXPLICIT: boolean): void;
    static addInviteId(builder: flatbuffers.Builder, INVITE_IDOffset: flatbuffers.Offset): void;
    static addInviteNonce(builder: flatbuffers.Builder, INVITE_NONCEOffset: flatbuffers.Offset): void;
    static addOrgInviteSignature(builder: flatbuffers.Builder, ORG_INVITE_SIGNATUREOffset: flatbuffers.Offset): void;
    static createOrgInviteSignatureVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startOrgInviteSignatureVector(builder: flatbuffers.Builder, numElems: number): void;
    static addClaimantEpmCid(builder: flatbuffers.Builder, CLAIMANT_EPM_CIDOffset: flatbuffers.Offset): void;
    static addClaimantSignature(builder: flatbuffers.Builder, CLAIMANT_SIGNATUREOffset: flatbuffers.Offset): void;
    static createClaimantSignatureVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startClaimantSignatureVector(builder: flatbuffers.Builder, numElems: number): void;
    static addGroupId(builder: flatbuffers.Builder, GROUP_IDOffset: flatbuffers.Offset): void;
    static addSeatLimit(builder: flatbuffers.Builder, SEAT_LIMIT: number): void;
    static endACL(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishACLBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedACLBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): ACLT;
    unpackTo(_o: ACLT): void;
}
export declare class ACLT implements flatbuffers.IGeneratedObject {
    GRANT_ID: string | Uint8Array | null;
    LISTING_ID: string | Uint8Array | null;
    BUYER_PEER_ID: string | Uint8Array | null;
    BUYER_ENCRYPTION_PUBKEY: (number)[];
    ACCESS_TYPE: accessCategory;
    TIER_NAME: string | Uint8Array | null;
    GRANTED_AT: bigint;
    EXPIRES_AT: bigint;
    PAYMENT_TX_HASH: string | Uint8Array | null;
    PAYMENT_METHOD: paymentMethod;
    PROVIDER_SIGNATURE: (number)[];
    KEY_ALGORITHM: string | Uint8Array | null;
    RATE_LIMIT: number;
    MAX_RECORDS_PER_REQUEST: number;
    STATUS: grantLifecycleStatus;
    PAYMENT_AMOUNT: bigint;
    PAYMENT_CURRENCY: string | Uint8Array | null;
    PAYMENT_CHAIN: string | Uint8Array | null;
    NEXT_RENEWAL: bigint;
    AUTO_RENEW: boolean;
    RENEWAL_COUNT: number;
    TOTAL_REQUESTS: bigint;
    TOTAL_RECORDS: bigint;
    LAST_ACCESS: bigint;
    DELIVERY_TOPIC: string | Uint8Array | null;
    CREATED_AT: bigint;
    UPDATED_AT: bigint;
    NOTES: string | Uint8Array | null;
    PROVIDER_PEER_ID: string | Uint8Array | null;
    GRANT_RESPONSE_BASE64: string | Uint8Array | null;
    FIELD_STREAM_POLICY: GrantFieldStreamPolicyT | null;
    PAYMENT_PROVIDER_ID: string | Uint8Array | null;
    SIGNATURE_ALGORITHM: string | Uint8Array | null;
    REVISION_SEQ: bigint;
    REVOKED_AT_MS: bigint;
    STATUS_EXPLICIT: boolean;
    INVITE_ID: string | Uint8Array | null;
    INVITE_NONCE: string | Uint8Array | null;
    ORG_INVITE_SIGNATURE: (number)[];
    CLAIMANT_EPM_CID: string | Uint8Array | null;
    CLAIMANT_SIGNATURE: (number)[];
    GROUP_ID: string | Uint8Array | null;
    SEAT_LIMIT: number;
    constructor(GRANT_ID?: string | Uint8Array | null, LISTING_ID?: string | Uint8Array | null, BUYER_PEER_ID?: string | Uint8Array | null, BUYER_ENCRYPTION_PUBKEY?: (number)[], ACCESS_TYPE?: accessCategory, TIER_NAME?: string | Uint8Array | null, GRANTED_AT?: bigint, EXPIRES_AT?: bigint, PAYMENT_TX_HASH?: string | Uint8Array | null, PAYMENT_METHOD?: paymentMethod, PROVIDER_SIGNATURE?: (number)[], KEY_ALGORITHM?: string | Uint8Array | null, RATE_LIMIT?: number, MAX_RECORDS_PER_REQUEST?: number, STATUS?: grantLifecycleStatus, PAYMENT_AMOUNT?: bigint, PAYMENT_CURRENCY?: string | Uint8Array | null, PAYMENT_CHAIN?: string | Uint8Array | null, NEXT_RENEWAL?: bigint, AUTO_RENEW?: boolean, RENEWAL_COUNT?: number, TOTAL_REQUESTS?: bigint, TOTAL_RECORDS?: bigint, LAST_ACCESS?: bigint, DELIVERY_TOPIC?: string | Uint8Array | null, CREATED_AT?: bigint, UPDATED_AT?: bigint, NOTES?: string | Uint8Array | null, PROVIDER_PEER_ID?: string | Uint8Array | null, GRANT_RESPONSE_BASE64?: string | Uint8Array | null, FIELD_STREAM_POLICY?: GrantFieldStreamPolicyT | null, PAYMENT_PROVIDER_ID?: string | Uint8Array | null, SIGNATURE_ALGORITHM?: string | Uint8Array | null, REVISION_SEQ?: bigint, REVOKED_AT_MS?: bigint, STATUS_EXPLICIT?: boolean, INVITE_ID?: string | Uint8Array | null, INVITE_NONCE?: string | Uint8Array | null, ORG_INVITE_SIGNATURE?: (number)[], CLAIMANT_EPM_CID?: string | Uint8Array | null, CLAIMANT_SIGNATURE?: (number)[], GROUP_ID?: string | Uint8Array | null, SEAT_LIMIT?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ACL.d.ts.map