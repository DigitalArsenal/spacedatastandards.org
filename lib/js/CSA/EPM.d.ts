import * as flatbuffers from 'flatbuffers';
import { Address, AddressT } from './Address.js';
import { ChainProof, ChainProofT } from './ChainProof.js';
import { CryptoKey, CryptoKeyT } from './CryptoKey.js';
import { DomainProof, DomainProofT } from './DomainProof.js';
import { EPMContactPoint, EPMContactPointT } from './EPMContactPoint.js';
import { EPMExternalIdentifier, EPMExternalIdentifierT } from './EPMExternalIdentifier.js';
import { EPMFounding, EPMFoundingT } from './EPMFounding.js';
import { EPMLogoProvenance, EPMLogoProvenanceT } from './EPMLogoProvenance.js';
import { EPMOrganizationSize, EPMOrganizationSizeT } from './EPMOrganizationSize.js';
import { EntityType } from './EntityType.js';
import { epmOrganizationRole } from './epmOrganizationRole.js';
import { epmOrganizationStatus } from './epmOrganizationStatus.js';
/**
 * Entity Profile Message
 */
export declare class EPM implements flatbuffers.IUnpackableObject<EPMT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): EPM;
    static getRootAsEPM(bb: flatbuffers.ByteBuffer, obj?: EPM): EPM;
    static getSizePrefixedRootAsEPM(bb: flatbuffers.ByteBuffer, obj?: EPM): EPM;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Distinguished Name of the entity
     */
    DN(): string | null;
    DN(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Common name of the entity (person or organization)
     */
    LEGAL_NAME(): string | null;
    LEGAL_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Family name or surname of the person
     */
    FAMILY_NAME(): string | null;
    FAMILY_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Given name or first name of the person
     */
    GIVEN_NAME(): string | null;
    GIVEN_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Additional name or middle name of the person
     */
    ADDITIONAL_NAME(): string | null;
    ADDITIONAL_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Honorific prefix preceding the person's name (e.g., Mr., Dr.)
     */
    HONORIFIC_PREFIX(): string | null;
    HONORIFIC_PREFIX(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Honorific suffix following the person's name (e.g., Jr., Sr.)
     */
    HONORIFIC_SUFFIX(): string | null;
    HONORIFIC_SUFFIX(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Job title of the person
     */
    JOB_TITLE(): string | null;
    JOB_TITLE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Occupation of the person
     */
    OCCUPATION(): string | null;
    OCCUPATION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Physical Address
     */
    ADDRESS(obj?: Address): Address | null;
    /**
     * Alternate names for the entity
     */
    ALTERNATE_NAMES(index: number): string;
    ALTERNATE_NAMES(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    alternateNamesLength(): number;
    /**
     * Email address of the entity
     */
    EMAIL(): string | null;
    EMAIL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Telephone number of the entity
     */
    TELEPHONE(): string | null;
    TELEPHONE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Cryptographic keys associated with the entity
     */
    KEYS(index: number, obj?: CryptoKey): CryptoKey | null;
    keysLength(): number;
    /**
     * Multiformat addresses associated with the entity
     */
    MULTIFORMAT_ADDRESS(index: number): string;
    MULTIFORMAT_ADDRESS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    multiformatAddressLength(): number;
    /**
     * Signature over canonical EPM content (hex), produced by the entity's
     * signing key under the algorithm declared in SIGNATURE_ALGORITHM
     * (absent declaration = Ed25519)
     */
    SIGNATURE(): string | null;
    SIGNATURE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Unix timestamp (seconds) when the EPM was signed
     */
    SIGNATURE_TIMESTAMP(): bigint;
    /**
     * Chain binding proofs linking blockchain keys to the same HD wallet
     */
    CHAIN_PROOFS(index: number, obj?: ChainProof): ChainProof | null;
    chainProofsLength(): number;
    /**
     * Type of entity represented by this profile
     */
    ENTITY_TYPE(): EntityType;
    /**
     * Signature algorithm that produced SIGNATURE (e.g., "ed25519",
     * "secp256k1", "ml-dsa-65", "ml-dsa-87", "slh-dsa-sha2-256s"). ABSENT means ed25519 — this single default is what keeps
     * every EPM signed before this field existed verifying unchanged, so the
     * field MUST NOT be made required. The signing key is the first CryptoKey
     * in KEYS with KEY_TYPE Signing whose ALGORITHM matches this declaration
     * (an absent CryptoKey.ALGORITHM likewise means ed25519)
     */
    SIGNATURE_ALGORITHM(): string | null;
    SIGNATURE_ALGORITHM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * DNS domain binding proofs linking domains to the same HD wallet —
     * symmetric with CHAIN_PROOFS
     */
    DOMAIN_PROOFS(index: number, obj?: DomainProof): DomainProof | null;
    domainProofsLength(): number;
    /**
     * Photo or logo of the entity (the vCard PHOTO property), as an RFC 2397
     * data URI carrying a JPEG or PNG image, e.g.
     * "data:image/jpeg;base64,/9j/4AAQ…". Every peer that resolves the entity
     * fetches the record, so a producer keeps the image small (a few tens of
     * kilobytes at most). Signed like every other content field: it
     * participates in the canonical preimage (CANONICAL_SERIALIZATION.md)
     */
    PHOTO(): string | null;
    PHOTO(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Publisher-stable key of an organization (ENTITY_TYPE Organization only):
     * lowercase ASCII letters, digits and hyphens. The publisher that first
     * issues the organization's record assigns it, keeps it unique among the
     * organization records it publishes, and never reuses it. It is never a
     * public key and never derived from a name: it stays the same when the
     * signing key rotates and when the organization claims a placeholder
     * record and republishes it under its own keys. $SIT parties and product
     * records ($SPC, $BUS, $OPP, $SUE, $CAR) reference the organization by it
     */
    ORGANIZATION_ID(): string | null;
    ORGANIZATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The organization's official website, an absolute https URL
     */
    WEBSITE(): string | null;
    WEBSITE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The organization's records in external registers
     */
    EXTERNAL_IDENTIFIERS(index: number, obj?: EPMExternalIdentifier): EPMExternalIdentifier | null;
    externalIdentifiersLength(): number;
    /**
     * What the organization does, each role once (UNSPECIFIED never listed)
     */
    ORGANIZATION_ROLES(index: number): epmOrganizationRole | null;
    organizationRolesLength(): number;
    organizationRolesArray(): Int8Array | null;
    /**
     * ORGANIZATION_ID of the organization that owns or controls this one.
     * Absent for a top-level organization or when not known. Subsidiaries are
     * not stored here: they are the records whose PARENT_ORGANIZATION_ID
     * equals this record's ORGANIZATION_ID
     */
    PARENT_ORGANIZATION_ID(): string | null;
    PARENT_ORGANIZATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Where the organization stands
     */
    ORGANIZATION_STATUS(): epmOrganizationStatus;
    /**
     * Where PHOTO was obtained and on what terms, when PHOTO is a logo taken
     * from a third-party source
     */
    LOGO_PROVENANCE(obj?: EPMLogoProvenance): EPMLogoProvenance | null;
    /**
     * Further ways to reach the entity (sales, press, support, security, per
     * region). EMAIL, TELEPHONE and ADDRESS stay the primary contact. Offices
     * and factories with their own location are $SIT records whose
     * PARTIES[].ORGANIZATION_ID names this record, not contact points
     */
    CONTACT_POINTS(index: number, obj?: EPMContactPoint): EPMContactPoint | null;
    contactPointsLength(): number;
    /**
     * Monotonically increasing revision sequence number for this entity's EPM
     * (anti-rollback). 0 means unset (legacy records).
     */
    REVISION_SEQ(): bigint;
    /**
     * IPFS CID of the immediately preceding EPM revision in this entity's
     * hash-chained identity history. Empty for initial/legacy records.
     */
    PREVIOUS_EPM_CID(): string | null;
    PREVIOUS_EPM_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Unix timestamp in milliseconds after which this EPM revision MUST NOT be
     * treated as current without republication; 0 = no expiry stated.
     */
    EXPIRES_AT_MS(): bigint;
    /**
     * True when this EPM revision explicitly revokes the entity identity / key
     * set (tombstone). Verifiers reject revoked identities fail-closed.
     */
    REVOKED(): boolean;
    /**
     * Dual cross-signature binding the classical libp2p transport PeerID key
     * (`KEY_ROLE == TRANSPORT_PEER_ID`) to the root identity signing key
     * (`KEY_ROLE == IDENTITY_SIGNING`, e.g., ML-DSA-65). Computed prior to outer
     * `EPM.SIGNATURE` and included in the canonical JCS preimage when non-empty.
     */
    TRANSPORT_BINDING_SIGNATURE(index: number): number | null;
    transportBindingSignatureLength(): number;
    transportBindingSignatureArray(): Uint8Array | null;
    /**
     * IPFS CID of the entity's profile photo or logo, decoupling large images
     * from inline `PHOTO` data URIs to avoid 64 KiB transport payload limits.
     */
    PHOTO_CID(): string | null;
    PHOTO_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Sourced organization size tier and quantitative basis (ENTITY_TYPE
     * Organization only). Absent when no sourced size figure is available;
     * never guessed. Inside the signed preimage (CANONICAL_SERIALIZATION.md
     * rule 10).
     */
    ORGANIZATION_SIZE(obj?: EPMOrganizationSize): EPMOrganizationSize | null;
    /**
     * Sourced organization founding year (ENTITY_TYPE Organization only).
     * Absent when unknown; never guessed. Inside the signed preimage
     * (CANONICAL_SERIALIZATION.md rule 10).
     */
    FOUNDING(obj?: EPMFounding): EPMFounding | null;
    static startEPM(builder: flatbuffers.Builder): void;
    static addDn(builder: flatbuffers.Builder, DNOffset: flatbuffers.Offset): void;
    static addLegalName(builder: flatbuffers.Builder, LEGAL_NAMEOffset: flatbuffers.Offset): void;
    static addFamilyName(builder: flatbuffers.Builder, FAMILY_NAMEOffset: flatbuffers.Offset): void;
    static addGivenName(builder: flatbuffers.Builder, GIVEN_NAMEOffset: flatbuffers.Offset): void;
    static addAdditionalName(builder: flatbuffers.Builder, ADDITIONAL_NAMEOffset: flatbuffers.Offset): void;
    static addHonorificPrefix(builder: flatbuffers.Builder, HONORIFIC_PREFIXOffset: flatbuffers.Offset): void;
    static addHonorificSuffix(builder: flatbuffers.Builder, HONORIFIC_SUFFIXOffset: flatbuffers.Offset): void;
    static addJobTitle(builder: flatbuffers.Builder, JOB_TITLEOffset: flatbuffers.Offset): void;
    static addOccupation(builder: flatbuffers.Builder, OCCUPATIONOffset: flatbuffers.Offset): void;
    static addAddress(builder: flatbuffers.Builder, ADDRESSOffset: flatbuffers.Offset): void;
    static addAlternateNames(builder: flatbuffers.Builder, ALTERNATE_NAMESOffset: flatbuffers.Offset): void;
    static createAlternateNamesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startAlternateNamesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addEmail(builder: flatbuffers.Builder, EMAILOffset: flatbuffers.Offset): void;
    static addTelephone(builder: flatbuffers.Builder, TELEPHONEOffset: flatbuffers.Offset): void;
    static addKeys(builder: flatbuffers.Builder, KEYSOffset: flatbuffers.Offset): void;
    static createKeysVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startKeysVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMultiformatAddress(builder: flatbuffers.Builder, MULTIFORMAT_ADDRESSOffset: flatbuffers.Offset): void;
    static createMultiformatAddressVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startMultiformatAddressVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSignature(builder: flatbuffers.Builder, SIGNATUREOffset: flatbuffers.Offset): void;
    static addSignatureTimestamp(builder: flatbuffers.Builder, SIGNATURE_TIMESTAMP: bigint): void;
    static addChainProofs(builder: flatbuffers.Builder, CHAIN_PROOFSOffset: flatbuffers.Offset): void;
    static createChainProofsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startChainProofsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addEntityType(builder: flatbuffers.Builder, ENTITY_TYPE: EntityType): void;
    static addSignatureAlgorithm(builder: flatbuffers.Builder, SIGNATURE_ALGORITHMOffset: flatbuffers.Offset): void;
    static addDomainProofs(builder: flatbuffers.Builder, DOMAIN_PROOFSOffset: flatbuffers.Offset): void;
    static createDomainProofsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startDomainProofsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addPhoto(builder: flatbuffers.Builder, PHOTOOffset: flatbuffers.Offset): void;
    static addOrganizationId(builder: flatbuffers.Builder, ORGANIZATION_IDOffset: flatbuffers.Offset): void;
    static addWebsite(builder: flatbuffers.Builder, WEBSITEOffset: flatbuffers.Offset): void;
    static addExternalIdentifiers(builder: flatbuffers.Builder, EXTERNAL_IDENTIFIERSOffset: flatbuffers.Offset): void;
    static createExternalIdentifiersVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startExternalIdentifiersVector(builder: flatbuffers.Builder, numElems: number): void;
    static addOrganizationRoles(builder: flatbuffers.Builder, ORGANIZATION_ROLESOffset: flatbuffers.Offset): void;
    static createOrganizationRolesVector(builder: flatbuffers.Builder, data: epmOrganizationRole[]): flatbuffers.Offset;
    static startOrganizationRolesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addParentOrganizationId(builder: flatbuffers.Builder, PARENT_ORGANIZATION_IDOffset: flatbuffers.Offset): void;
    static addOrganizationStatus(builder: flatbuffers.Builder, ORGANIZATION_STATUS: epmOrganizationStatus): void;
    static addLogoProvenance(builder: flatbuffers.Builder, LOGO_PROVENANCEOffset: flatbuffers.Offset): void;
    static addContactPoints(builder: flatbuffers.Builder, CONTACT_POINTSOffset: flatbuffers.Offset): void;
    static createContactPointsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startContactPointsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRevisionSeq(builder: flatbuffers.Builder, REVISION_SEQ: bigint): void;
    static addPreviousEpmCid(builder: flatbuffers.Builder, PREVIOUS_EPM_CIDOffset: flatbuffers.Offset): void;
    static addExpiresAtMs(builder: flatbuffers.Builder, EXPIRES_AT_MS: bigint): void;
    static addRevoked(builder: flatbuffers.Builder, REVOKED: boolean): void;
    static addTransportBindingSignature(builder: flatbuffers.Builder, TRANSPORT_BINDING_SIGNATUREOffset: flatbuffers.Offset): void;
    static createTransportBindingSignatureVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startTransportBindingSignatureVector(builder: flatbuffers.Builder, numElems: number): void;
    static addPhotoCid(builder: flatbuffers.Builder, PHOTO_CIDOffset: flatbuffers.Offset): void;
    static addOrganizationSize(builder: flatbuffers.Builder, ORGANIZATION_SIZEOffset: flatbuffers.Offset): void;
    static addFounding(builder: flatbuffers.Builder, FOUNDINGOffset: flatbuffers.Offset): void;
    static endEPM(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishEPMBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedEPMBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): EPMT;
    unpackTo(_o: EPMT): void;
}
export declare class EPMT implements flatbuffers.IGeneratedObject {
    DN: string | Uint8Array | null;
    LEGAL_NAME: string | Uint8Array | null;
    FAMILY_NAME: string | Uint8Array | null;
    GIVEN_NAME: string | Uint8Array | null;
    ADDITIONAL_NAME: string | Uint8Array | null;
    HONORIFIC_PREFIX: string | Uint8Array | null;
    HONORIFIC_SUFFIX: string | Uint8Array | null;
    JOB_TITLE: string | Uint8Array | null;
    OCCUPATION: string | Uint8Array | null;
    ADDRESS: AddressT | null;
    ALTERNATE_NAMES: (string)[];
    EMAIL: string | Uint8Array | null;
    TELEPHONE: string | Uint8Array | null;
    KEYS: (CryptoKeyT)[];
    MULTIFORMAT_ADDRESS: (string)[];
    SIGNATURE: string | Uint8Array | null;
    SIGNATURE_TIMESTAMP: bigint;
    CHAIN_PROOFS: (ChainProofT)[];
    ENTITY_TYPE: EntityType;
    SIGNATURE_ALGORITHM: string | Uint8Array | null;
    DOMAIN_PROOFS: (DomainProofT)[];
    PHOTO: string | Uint8Array | null;
    ORGANIZATION_ID: string | Uint8Array | null;
    WEBSITE: string | Uint8Array | null;
    EXTERNAL_IDENTIFIERS: (EPMExternalIdentifierT)[];
    ORGANIZATION_ROLES: (epmOrganizationRole)[];
    PARENT_ORGANIZATION_ID: string | Uint8Array | null;
    ORGANIZATION_STATUS: epmOrganizationStatus;
    LOGO_PROVENANCE: EPMLogoProvenanceT | null;
    CONTACT_POINTS: (EPMContactPointT)[];
    REVISION_SEQ: bigint;
    PREVIOUS_EPM_CID: string | Uint8Array | null;
    EXPIRES_AT_MS: bigint;
    REVOKED: boolean;
    TRANSPORT_BINDING_SIGNATURE: (number)[];
    PHOTO_CID: string | Uint8Array | null;
    ORGANIZATION_SIZE: EPMOrganizationSizeT | null;
    FOUNDING: EPMFoundingT | null;
    constructor(DN?: string | Uint8Array | null, LEGAL_NAME?: string | Uint8Array | null, FAMILY_NAME?: string | Uint8Array | null, GIVEN_NAME?: string | Uint8Array | null, ADDITIONAL_NAME?: string | Uint8Array | null, HONORIFIC_PREFIX?: string | Uint8Array | null, HONORIFIC_SUFFIX?: string | Uint8Array | null, JOB_TITLE?: string | Uint8Array | null, OCCUPATION?: string | Uint8Array | null, ADDRESS?: AddressT | null, ALTERNATE_NAMES?: (string)[], EMAIL?: string | Uint8Array | null, TELEPHONE?: string | Uint8Array | null, KEYS?: (CryptoKeyT)[], MULTIFORMAT_ADDRESS?: (string)[], SIGNATURE?: string | Uint8Array | null, SIGNATURE_TIMESTAMP?: bigint, CHAIN_PROOFS?: (ChainProofT)[], ENTITY_TYPE?: EntityType, SIGNATURE_ALGORITHM?: string | Uint8Array | null, DOMAIN_PROOFS?: (DomainProofT)[], PHOTO?: string | Uint8Array | null, ORGANIZATION_ID?: string | Uint8Array | null, WEBSITE?: string | Uint8Array | null, EXTERNAL_IDENTIFIERS?: (EPMExternalIdentifierT)[], ORGANIZATION_ROLES?: (epmOrganizationRole)[], PARENT_ORGANIZATION_ID?: string | Uint8Array | null, ORGANIZATION_STATUS?: epmOrganizationStatus, LOGO_PROVENANCE?: EPMLogoProvenanceT | null, CONTACT_POINTS?: (EPMContactPointT)[], REVISION_SEQ?: bigint, PREVIOUS_EPM_CID?: string | Uint8Array | null, EXPIRES_AT_MS?: bigint, REVOKED?: boolean, TRANSPORT_BINDING_SIGNATURE?: (number)[], PHOTO_CID?: string | Uint8Array | null, ORGANIZATION_SIZE?: EPMOrganizationSizeT | null, FOUNDING?: EPMFoundingT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=EPM.d.ts.map