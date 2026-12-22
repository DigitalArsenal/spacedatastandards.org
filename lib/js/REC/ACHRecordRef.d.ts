import * as flatbuffers from 'flatbuffers';
/**
 * Typed reference to an SDS domain record participating in a multi-body relay
 * design or access chain without duplicating its payload.
 */
export declare class ACHRecordRef implements flatbuffers.IUnpackableObject<ACHRecordRefT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ACHRecordRef;
    static getRootAsACHRecordRef(bb: flatbuffers.ByteBuffer, obj?: ACHRecordRef): ACHRecordRef;
    static getSizePrefixedRootAsACHRecordRef(bb: flatbuffers.ByteBuffer, obj?: ACHRecordRef): ACHRecordRef;
    /**
     * Role in the relay chain (e.g., `source_site`, `destination_site`,
     * `lunar_constellation`, `geo_constellation`, `ephemeris`, `design`, `hop_access`, `link_budget`).
     */
    ROLE(): string | null;
    ROLE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Four-character SDS standard code (`$SIT`, `$EGP`, `$OMM`, `$OEM`, `$PPE`, `$CDS`, `$ACW`, `$SNR`, `$PCE`).
     */
    STANDARD(): string | null;
    STANDARD(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Scenario-local reference ID (`SCNReference.REFERENCE_ID`) when bound to a scenario.
     */
    REFERENCE_ID(): string | null;
    REFERENCE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Stable domain record identifier within STANDARD.
     */
    RECORD_ID(): string | null;
    RECORD_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Immutable CIDv1 of the exact referenced SDS record bytes.
     */
    CID(): string | null;
    CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * NAIF integer code of the body associated with this reference (0 when unset).
     */
    BODY_NAIF_ID(): number;
    static startACHRecordRef(builder: flatbuffers.Builder): void;
    static addRole(builder: flatbuffers.Builder, ROLEOffset: flatbuffers.Offset): void;
    static addStandard(builder: flatbuffers.Builder, STANDARDOffset: flatbuffers.Offset): void;
    static addReferenceId(builder: flatbuffers.Builder, REFERENCE_IDOffset: flatbuffers.Offset): void;
    static addRecordId(builder: flatbuffers.Builder, RECORD_IDOffset: flatbuffers.Offset): void;
    static addCid(builder: flatbuffers.Builder, CIDOffset: flatbuffers.Offset): void;
    static addBodyNaifId(builder: flatbuffers.Builder, BODY_NAIF_ID: number): void;
    static endACHRecordRef(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createACHRecordRef(builder: flatbuffers.Builder, ROLEOffset: flatbuffers.Offset, STANDARDOffset: flatbuffers.Offset, REFERENCE_IDOffset: flatbuffers.Offset, RECORD_IDOffset: flatbuffers.Offset, CIDOffset: flatbuffers.Offset, BODY_NAIF_ID: number): flatbuffers.Offset;
    unpack(): ACHRecordRefT;
    unpackTo(_o: ACHRecordRefT): void;
}
export declare class ACHRecordRefT implements flatbuffers.IGeneratedObject {
    ROLE: string | Uint8Array | null;
    STANDARD: string | Uint8Array | null;
    REFERENCE_ID: string | Uint8Array | null;
    RECORD_ID: string | Uint8Array | null;
    CID: string | Uint8Array | null;
    BODY_NAIF_ID: number;
    constructor(ROLE?: string | Uint8Array | null, STANDARD?: string | Uint8Array | null, REFERENCE_ID?: string | Uint8Array | null, RECORD_ID?: string | Uint8Array | null, CID?: string | Uint8Array | null, BODY_NAIF_ID?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ACHRecordRef.d.ts.map