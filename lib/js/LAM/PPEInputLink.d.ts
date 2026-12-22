import * as flatbuffers from 'flatbuffers';
/**
 * Immutable content-addressed link to one input record used to build or
 * replay a `$PPE` trajectory or one of its provenance intervals.
 */
export declare class PPEInputLink implements flatbuffers.IUnpackableObject<PPEInputLinkT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PPEInputLink;
    static getRootAsPPEInputLink(bb: flatbuffers.ByteBuffer, obj?: PPEInputLink): PPEInputLink;
    static getSizePrefixedRootAsPPEInputLink(bb: flatbuffers.ByteBuffer, obj?: PPEInputLink): PPEInputLink;
    /**
     * Four-character SDS standard code (e.g., `$OEM`, `$OMM`, `$OCM`, `$MLS`,
     * `$PCF`, `$EOP`, `$SPW`, `$TDM`, `$PPE`) or upstream artifact type when
     * referencing raw source bytes.
     */
    STANDARD(): string | null;
    STANDARD(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Immutable CIDv1 (raw codec, sha2-256) of the exact input bytes.
     */
    CID(): string;
    CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Lowercase 64-hex SHA-256 of the exact input bytes (empty when redundant with CID).
     */
    SHA256(): string | null;
    SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Role of this input (e.g., `ephemeris`, `anchor`, `observations`, `force_model`, `eop`, `space_weather`).
     */
    ROLE(): string | null;
    ROLE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional stable record identifier within the referenced standard.
     */
    RECORD_ID(): string | null;
    RECORD_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startPPEInputLink(builder: flatbuffers.Builder): void;
    static addStandard(builder: flatbuffers.Builder, STANDARDOffset: flatbuffers.Offset): void;
    static addCid(builder: flatbuffers.Builder, CIDOffset: flatbuffers.Offset): void;
    static addSha256(builder: flatbuffers.Builder, SHA256Offset: flatbuffers.Offset): void;
    static addRole(builder: flatbuffers.Builder, ROLEOffset: flatbuffers.Offset): void;
    static addRecordId(builder: flatbuffers.Builder, RECORD_IDOffset: flatbuffers.Offset): void;
    static endPPEInputLink(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPPEInputLink(builder: flatbuffers.Builder, STANDARDOffset: flatbuffers.Offset, CIDOffset: flatbuffers.Offset, SHA256Offset: flatbuffers.Offset, ROLEOffset: flatbuffers.Offset, RECORD_IDOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): PPEInputLinkT;
    unpackTo(_o: PPEInputLinkT): void;
}
export declare class PPEInputLinkT implements flatbuffers.IGeneratedObject {
    STANDARD: string | Uint8Array | null;
    CID: string | Uint8Array | null;
    SHA256: string | Uint8Array | null;
    ROLE: string | Uint8Array | null;
    RECORD_ID: string | Uint8Array | null;
    constructor(STANDARD?: string | Uint8Array | null, CID?: string | Uint8Array | null, SHA256?: string | Uint8Array | null, ROLE?: string | Uint8Array | null, RECORD_ID?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PPEInputLink.d.ts.map