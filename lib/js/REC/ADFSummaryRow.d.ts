import * as flatbuffers from 'flatbuffers';
/**
 * Compact key/value display row on a finding ledger card.
 */
export declare class ADFSummaryRow implements flatbuffers.IUnpackableObject<ADFSummaryRowT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ADFSummaryRow;
    static getRootAsADFSummaryRow(bb: flatbuffers.ByteBuffer, obj?: ADFSummaryRow): ADFSummaryRow;
    static getSizePrefixedRootAsADFSummaryRow(bb: flatbuffers.ByteBuffer, obj?: ADFSummaryRow): ADFSummaryRow;
    /**
     * Row label (e.g., "orbit", "size", "mass fn", "arc").
     */
    LABEL(): string | null;
    LABEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Primary formatted value string (e.g., "~600 km", "P 1501.0 d").
     */
    VALUE(): string | null;
    VALUE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Secondary uncertainty or contextual detail string.
     */
    DETAIL(): string | null;
    DETAIL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startADFSummaryRow(builder: flatbuffers.Builder): void;
    static addLabel(builder: flatbuffers.Builder, LABELOffset: flatbuffers.Offset): void;
    static addValue(builder: flatbuffers.Builder, VALUEOffset: flatbuffers.Offset): void;
    static addDetail(builder: flatbuffers.Builder, DETAILOffset: flatbuffers.Offset): void;
    static endADFSummaryRow(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createADFSummaryRow(builder: flatbuffers.Builder, LABELOffset: flatbuffers.Offset, VALUEOffset: flatbuffers.Offset, DETAILOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ADFSummaryRowT;
    unpackTo(_o: ADFSummaryRowT): void;
}
export declare class ADFSummaryRowT implements flatbuffers.IGeneratedObject {
    LABEL: string | Uint8Array | null;
    VALUE: string | Uint8Array | null;
    DETAIL: string | Uint8Array | null;
    constructor(LABEL?: string | Uint8Array | null, VALUE?: string | Uint8Array | null, DETAIL?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ADFSummaryRow.d.ts.map