import * as flatbuffers from 'flatbuffers';
import { COTDetail, COTDetailT } from './COTDetail.js';
import { COTHowType } from './COTHowType.js';
import { COTPoint, COTPointT } from './COTPoint.js';
import { ENC, ENCT } from './ENC.js';
import { cotDisclosureMode } from './cotDisclosureMode.js';
/**
 * Cursor on Target Event
 */
export declare class COT implements flatbuffers.IUnpackableObject<COTT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): COT;
    static getRootAsCOT(bb: flatbuffers.ByteBuffer, obj?: COT): COT;
    static getSizePrefixedRootAsCOT(bb: flatbuffers.ByteBuffer, obj?: COT): COT;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Schema version
     */
    VERSION(): string | null;
    VERSION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Globally unique event identifier
     */
    UID(): string | null;
    UID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * CoT event type (dot-delimited MIL-STD-2525/APP-6 hierarchy)
     * e.g. "a-f-G-U-C" = atom, friend, Ground, Unit, Combat
     */
    TYPE(): string | null;
    TYPE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * How the event was generated (e.g. "m-g" = machine GPS)
     */
    HOW(): COTHowType;
    /**
     * Time the event was generated (ISO 8601)
     */
    TIME(): string | null;
    TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Time the event information was valid (ISO 8601)
     */
    START(): string | null;
    START(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Time the event information is no longer valid (ISO 8601)
     */
    STALE(): string | null;
    STALE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Access control marking
     */
    ACCESS(): string | null;
    ACCESS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Quality of service
     */
    QOS(): string | null;
    QOS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Operational status
     */
    OPEX(): string | null;
    OPEX(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Point location (empty in E2EE rooms where POINT + DETAIL travel encrypted in CIPHERTEXT)
     */
    POINT(obj?: COTPoint): COTPoint | null;
    /**
     * Detailed event information (empty in E2EE rooms)
     */
    DETAIL(obj?: COTDetail): COTDetail | null;
    /**
     * Optional room or operational net identifier ($SRM.ROOM_ID).
     */
    ROOM_ID(): string | null;
    ROOM_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Author signing public key hex (matches $EPM / $DVA).
     */
    AUTHOR_PUBKEY(): string | null;
    AUTHOR_PUBKEY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional CID of the author's $EPM profile snapshot.
     */
    AUTHOR_EPM_CID(): string | null;
    AUTHOR_EPM_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional CID of the emitting device's hardware-attested $DVA delegation certificate.
     */
    DEVICE_ATTESTATION_CID(): string | null;
    DEVICE_ATTESTATION_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Room content-key epoch used for encryption (0 for plaintext).
     */
    KEY_EPOCH(): bigint;
    /**
     * OPSEC location disclosure posture enforced by the emitting client.
     */
    DISCLOSURE_MODE(): cotDisclosureMode;
    /**
     * H3 hexagonal resolution [0..15] when DISCLOSURE_MODE == H3_COARSENED.
     */
    H3_RESOLUTION(): number;
    /**
     * True when the OS reported a simulated/mocked location source (anti-spoofing telemetry).
     */
    LOCATION_IS_SIMULATED(): boolean;
    /**
     * Ephemeral time-to-live in milliseconds (default 30000 ms; not persisted unless recording).
     */
    EPHEMERAL_TTL_MS(): number;
    /**
     * Encryption header ($ENC with SYMMETRIC=AES_256_GCM) for private/compartmented rooms.
     */
    ENCRYPTION_HEADER(obj?: ENC): ENC | null;
    /**
     * AES-256-GCM ciphertext of serialized inner $COT (POINT + DETAIL) with ENCRYPTION_HEADER as AAD.
     */
    CIPHERTEXT(index: number): number | null;
    ciphertextLength(): number;
    ciphertextArray(): Uint8Array | null;
    /**
     * Signature algorithm identifier ("ml-dsa-65", "ml-dsa-87", "ed25519").
     */
    SIGNATURE_ALGORITHM(): string | null;
    SIGNATURE_ALGORITHM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Author signature over "$COT\0" followed by canonical FlatBuffer bytes with SIGNATURE zeroed.
     */
    SIGNATURE(index: number): number | null;
    signatureLength(): number;
    signatureArray(): Uint8Array | null;
    static startCOT(builder: flatbuffers.Builder): void;
    static addVersion(builder: flatbuffers.Builder, VERSIONOffset: flatbuffers.Offset): void;
    static addUid(builder: flatbuffers.Builder, UIDOffset: flatbuffers.Offset): void;
    static addType(builder: flatbuffers.Builder, TYPEOffset: flatbuffers.Offset): void;
    static addHow(builder: flatbuffers.Builder, HOW: COTHowType): void;
    static addTime(builder: flatbuffers.Builder, TIMEOffset: flatbuffers.Offset): void;
    static addStart(builder: flatbuffers.Builder, STARTOffset: flatbuffers.Offset): void;
    static addStale(builder: flatbuffers.Builder, STALEOffset: flatbuffers.Offset): void;
    static addAccess(builder: flatbuffers.Builder, ACCESSOffset: flatbuffers.Offset): void;
    static addQos(builder: flatbuffers.Builder, QOSOffset: flatbuffers.Offset): void;
    static addOpex(builder: flatbuffers.Builder, OPEXOffset: flatbuffers.Offset): void;
    static addPoint(builder: flatbuffers.Builder, POINTOffset: flatbuffers.Offset): void;
    static addDetail(builder: flatbuffers.Builder, DETAILOffset: flatbuffers.Offset): void;
    static addRoomId(builder: flatbuffers.Builder, ROOM_IDOffset: flatbuffers.Offset): void;
    static addAuthorPubkey(builder: flatbuffers.Builder, AUTHOR_PUBKEYOffset: flatbuffers.Offset): void;
    static addAuthorEpmCid(builder: flatbuffers.Builder, AUTHOR_EPM_CIDOffset: flatbuffers.Offset): void;
    static addDeviceAttestationCid(builder: flatbuffers.Builder, DEVICE_ATTESTATION_CIDOffset: flatbuffers.Offset): void;
    static addKeyEpoch(builder: flatbuffers.Builder, KEY_EPOCH: bigint): void;
    static addDisclosureMode(builder: flatbuffers.Builder, DISCLOSURE_MODE: cotDisclosureMode): void;
    static addH3Resolution(builder: flatbuffers.Builder, H3_RESOLUTION: number): void;
    static addLocationIsSimulated(builder: flatbuffers.Builder, LOCATION_IS_SIMULATED: boolean): void;
    static addEphemeralTtlMs(builder: flatbuffers.Builder, EPHEMERAL_TTL_MS: number): void;
    static addEncryptionHeader(builder: flatbuffers.Builder, ENCRYPTION_HEADEROffset: flatbuffers.Offset): void;
    static addCiphertext(builder: flatbuffers.Builder, CIPHERTEXTOffset: flatbuffers.Offset): void;
    static createCiphertextVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startCiphertextVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSignatureAlgorithm(builder: flatbuffers.Builder, SIGNATURE_ALGORITHMOffset: flatbuffers.Offset): void;
    static addSignature(builder: flatbuffers.Builder, SIGNATUREOffset: flatbuffers.Offset): void;
    static createSignatureVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startSignatureVector(builder: flatbuffers.Builder, numElems: number): void;
    static endCOT(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishCOTBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedCOTBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): COTT;
    unpackTo(_o: COTT): void;
}
export declare class COTT implements flatbuffers.IGeneratedObject {
    VERSION: string | Uint8Array | null;
    UID: string | Uint8Array | null;
    TYPE: string | Uint8Array | null;
    HOW: COTHowType;
    TIME: string | Uint8Array | null;
    START: string | Uint8Array | null;
    STALE: string | Uint8Array | null;
    ACCESS: string | Uint8Array | null;
    QOS: string | Uint8Array | null;
    OPEX: string | Uint8Array | null;
    POINT: COTPointT | null;
    DETAIL: COTDetailT | null;
    ROOM_ID: string | Uint8Array | null;
    AUTHOR_PUBKEY: string | Uint8Array | null;
    AUTHOR_EPM_CID: string | Uint8Array | null;
    DEVICE_ATTESTATION_CID: string | Uint8Array | null;
    KEY_EPOCH: bigint;
    DISCLOSURE_MODE: cotDisclosureMode;
    H3_RESOLUTION: number;
    LOCATION_IS_SIMULATED: boolean;
    EPHEMERAL_TTL_MS: number;
    ENCRYPTION_HEADER: ENCT | null;
    CIPHERTEXT: (number)[];
    SIGNATURE_ALGORITHM: string | Uint8Array | null;
    SIGNATURE: (number)[];
    constructor(VERSION?: string | Uint8Array | null, UID?: string | Uint8Array | null, TYPE?: string | Uint8Array | null, HOW?: COTHowType, TIME?: string | Uint8Array | null, START?: string | Uint8Array | null, STALE?: string | Uint8Array | null, ACCESS?: string | Uint8Array | null, QOS?: string | Uint8Array | null, OPEX?: string | Uint8Array | null, POINT?: COTPointT | null, DETAIL?: COTDetailT | null, ROOM_ID?: string | Uint8Array | null, AUTHOR_PUBKEY?: string | Uint8Array | null, AUTHOR_EPM_CID?: string | Uint8Array | null, DEVICE_ATTESTATION_CID?: string | Uint8Array | null, KEY_EPOCH?: bigint, DISCLOSURE_MODE?: cotDisclosureMode, H3_RESOLUTION?: number, LOCATION_IS_SIMULATED?: boolean, EPHEMERAL_TTL_MS?: number, ENCRYPTION_HEADER?: ENCT | null, CIPHERTEXT?: (number)[], SIGNATURE_ALGORITHM?: string | Uint8Array | null, SIGNATURE?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=COT.d.ts.map