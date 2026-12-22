import * as flatbuffers from 'flatbuffers';
/**
 * Signed row-window bounds and full pre-pagination count for one published
 * shard slice. Absent (`null`) on `DPMQueryBinding` when the manifest covers
 * an unpaginated full selection or predates signed window binding. When
 * present, every field is covered by `DPM.PROVIDER_SIGNATURE` and MUST agree
 * with the absolute ordering established by `DPMQueryBinding.CANONICAL_ORDER`:
 *   - `RECORD_OFFSET` is the 0-based absolute starting row index in the
 *     ordered selection before pagination.
 *   - `REQUESTED_LIMIT` is the requested page/window row limit (0 when
 *     unbounded).
 *   - `TOTAL_RECORD_COUNT` is the full matching record count of the complete
 *     ordered selection before pagination (the full batch count across all
 *     windows).
 * A short final window is valid when
 * `RECORD_OFFSET + window_record_count == TOTAL_RECORD_COUNT` and
 * `window_record_count <= REQUESTED_LIMIT` (when `REQUESTED_LIMIT > 0`).
 * Multi-window readers MUST verify contiguous absolute offsets starting at 0
 * (`next.RECORD_OFFSET == prev.RECORD_OFFSET + prev_record_count`), identical
 * `TOTAL_RECORD_COUNT` and publication snapshot bindings across every window,
 * and reject overlapping, reordered, omitted, out-of-range, or substituted
 * pages.
 */
export declare class DPMRecordWindow implements flatbuffers.IUnpackableObject<DPMRecordWindowT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): DPMRecordWindow;
    static getRootAsDPMRecordWindow(bb: flatbuffers.ByteBuffer, obj?: DPMRecordWindow): DPMRecordWindow;
    static getSizePrefixedRootAsDPMRecordWindow(bb: flatbuffers.ByteBuffer, obj?: DPMRecordWindow): DPMRecordWindow;
    /**
     * 0-based absolute row offset in the ordered selection before pagination.
     */
    RECORD_OFFSET(): bigint;
    /**
     * Requested maximum record count for this published window (0 = unbounded).
     */
    REQUESTED_LIMIT(): bigint;
    /**
     * Full record count of the complete ordered selection before pagination.
     */
    TOTAL_RECORD_COUNT(): bigint;
    static startDPMRecordWindow(builder: flatbuffers.Builder): void;
    static addRecordOffset(builder: flatbuffers.Builder, RECORD_OFFSET: bigint): void;
    static addRequestedLimit(builder: flatbuffers.Builder, REQUESTED_LIMIT: bigint): void;
    static addTotalRecordCount(builder: flatbuffers.Builder, TOTAL_RECORD_COUNT: bigint): void;
    static endDPMRecordWindow(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createDPMRecordWindow(builder: flatbuffers.Builder, RECORD_OFFSET: bigint, REQUESTED_LIMIT: bigint, TOTAL_RECORD_COUNT: bigint): flatbuffers.Offset;
    unpack(): DPMRecordWindowT;
    unpackTo(_o: DPMRecordWindowT): void;
}
export declare class DPMRecordWindowT implements flatbuffers.IGeneratedObject {
    RECORD_OFFSET: bigint;
    REQUESTED_LIMIT: bigint;
    TOTAL_RECORD_COUNT: bigint;
    constructor(RECORD_OFFSET?: bigint, REQUESTED_LIMIT?: bigint, TOTAL_RECORD_COUNT?: bigint);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=DPMRecordWindow.d.ts.map