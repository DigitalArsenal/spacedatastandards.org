import * as flatbuffers from 'flatbuffers';
/**
 * One companion input to a scenario, identified by its exact record bytes.
 */
export declare class SCNInputRecord implements flatbuffers.IUnpackableObject<SCNInputRecordT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SCNInputRecord;
    static getRootAsSCNInputRecord(bb: flatbuffers.ByteBuffer, obj?: SCNInputRecord): SCNInputRecord;
    static getSizePrefixedRootAsSCNInputRecord(bb: flatbuffers.ByteBuffer, obj?: SCNInputRecord): SCNInputRecord;
    /**
     * Three-letter SDS code without the dollar sign, such as EGP or OOE.
     */
    STANDARD(): string;
    STANDARD(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * CIDv1 raw SHA-256 of the root FlatBuffer with its file identifier and
     * no length prefix. The identifier must match STANDARD.
     */
    CID(): string;
    CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    static startSCNInputRecord(builder: flatbuffers.Builder): void;
    static addStandard(builder: flatbuffers.Builder, STANDARDOffset: flatbuffers.Offset): void;
    static addCid(builder: flatbuffers.Builder, CIDOffset: flatbuffers.Offset): void;
    static endSCNInputRecord(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSCNInputRecord(builder: flatbuffers.Builder, STANDARDOffset: flatbuffers.Offset, CIDOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): SCNInputRecordT;
    unpackTo(_o: SCNInputRecordT): void;
}
export declare class SCNInputRecordT implements flatbuffers.IGeneratedObject {
    STANDARD: string | Uint8Array | null;
    CID: string | Uint8Array | null;
    constructor(STANDARD?: string | Uint8Array | null, CID?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SCNInputRecord.d.ts.map