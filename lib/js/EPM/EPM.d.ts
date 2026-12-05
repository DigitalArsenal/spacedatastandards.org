import * as flatbuffers from 'flatbuffers';
import { Address, AddressT } from './Address.js';
import { ChainProof, ChainProofT } from './ChainProof.js';
import { CryptoKey, CryptoKeyT } from './CryptoKey.js';
import { DomainProof, DomainProofT } from './DomainProof.js';
import { EntityType } from './EntityType.js';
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
    constructor(DN?: string | Uint8Array | null, LEGAL_NAME?: string | Uint8Array | null, FAMILY_NAME?: string | Uint8Array | null, GIVEN_NAME?: string | Uint8Array | null, ADDITIONAL_NAME?: string | Uint8Array | null, HONORIFIC_PREFIX?: string | Uint8Array | null, HONORIFIC_SUFFIX?: string | Uint8Array | null, JOB_TITLE?: string | Uint8Array | null, OCCUPATION?: string | Uint8Array | null, ADDRESS?: AddressT | null, ALTERNATE_NAMES?: (string)[], EMAIL?: string | Uint8Array | null, TELEPHONE?: string | Uint8Array | null, KEYS?: (CryptoKeyT)[], MULTIFORMAT_ADDRESS?: (string)[], SIGNATURE?: string | Uint8Array | null, SIGNATURE_TIMESTAMP?: bigint, CHAIN_PROOFS?: (ChainProofT)[], ENTITY_TYPE?: EntityType, SIGNATURE_ALGORITHM?: string | Uint8Array | null, DOMAIN_PROOFS?: (DomainProofT)[], PHOTO?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=EPM.d.ts.map