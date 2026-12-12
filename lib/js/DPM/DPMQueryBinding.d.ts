import * as flatbuffers from 'flatbuffers';
/**
 * Canonical query metadata that can replay the dataset selection.
 */
export declare class DPMQueryBinding implements flatbuffers.IUnpackableObject<DPMQueryBindingT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): DPMQueryBinding;
    static getRootAsDPMQueryBinding(bb: flatbuffers.ByteBuffer, obj?: DPMQueryBinding): DPMQueryBinding;
    static getSizePrefixedRootAsDPMQueryBinding(bb: flatbuffers.ByteBuffer, obj?: DPMQueryBinding): DPMQueryBinding;
    /**
     * Canonical query text or canonical JSON representation. FlatSQL/1
     * requires the exact non-JSON text defined above.
     */
    CANONICAL_QUERY(): string;
    CANONICAL_QUERY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * SHA-256 hash of CANONICAL_QUERY, lowercase hex.
     */
    QUERY_SHA256(): string;
    QUERY_SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * SHA-256 hash of the ordered result bytes, lowercase hex.
     */
    RESULT_SHA256(): string;
    RESULT_SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Query engine or profile name, e.g. FlatSQL.
     */
    QUERY_ENGINE(): string | null;
    QUERY_ENGINE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Query engine version or profile version.
     */
    QUERY_ENGINE_VERSION(): string | null;
    QUERY_ENGINE_VERSION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Canonical ordering of result records before RESULT_SHA256 or DATA_ROOT is
     * computed. Providers MUST stream records in this order unless each chunk
     * includes enough proof material to restore and verify the canonical order.
     */
    CANONICAL_ORDER(): string | null;
    CANONICAL_ORDER(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Query protocol name/version for provider-mediated retrieval, e.g.
     * /sdn/dataset-query/1.0.0. A subscriber verifies the PNM and DPM, opens this
     * protocol to the provider, submits the signed query or a permitted subset,
     * and imports only responses that verify against the signed roots. Responses
     * MUST include enough Merkle proof material for each returned record and, for
     * completeness-verifiable range queries, the declared range-boundary proofs.
     */
    QUERY_PROTOCOL(): string | null;
    QUERY_PROTOCOL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * SDS schema names selected by the query.
     */
    SCHEMA_NAMES(index: number): string;
    SCHEMA_NAMES(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    schemaNamesLength(): number;
    /**
     * Provider peer IDs selected by the query.
     */
    PROVIDER_IDS(index: number): string;
    PROVIDER_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    providerIdsLength(): number;
    /**
     * Source names selected by the query.
     */
    SOURCE_NAMES(index: number): string;
    SOURCE_NAMES(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    sourceNamesLength(): number;
    /**
     * Batch IDs selected by the query.
     */
    BATCH_IDS(index: number): string;
    BATCH_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    batchIdsLength(): number;
    /**
     * Inclusive query window start in ISO 8601 UTC.
     */
    WINDOW_START(): string | null;
    WINDOW_START(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Inclusive query window end in ISO 8601 UTC.
     */
    WINDOW_END(): string | null;
    WINDOW_END(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Zero-based row offset in the complete ordered result before pagination.
     * Applies when ROW_LIMIT is nonzero. Independent of the time window.
     */
    ROW_OFFSET(): bigint;
    /**
     * Requested maximum records in this page. Zero means the publisher
     * makes no signed page claim. A final page may contain fewer records.
     */
    ROW_LIMIT(): bigint;
    /**
     * Complete record count after filtering and before pagination, bound to
     * this revision and query order. For a signed page, ROW_OFFSET must not
     * exceed TOTAL_COUNT. The page holds min(ROW_LIMIT, TOTAL_COUNT minus
     * ROW_OFFSET) records. Reassembly starts at zero, covers each successive
     * interval exactly once and ends at TOTAL_COUNT.
     */
    TOTAL_COUNT(): bigint;
    /**
     * Inclusive journal sequence of this snapshot. Zero selects no journal.
     */
    PUBLICATION_CUTOFF(): bigint;
    /**
     * Inclusive sequence in the selected source, zero without a journal.
     */
    PUBLICATION_SOURCE_CUTOFF(): bigint;
    /**
     * Exact source sequences contributing to the retained batch, in order.
     * Gaps are significant. Empty for a whole source or without a journal.
     */
    PUBLICATION_SOURCE_SEQUENCES(index: number): bigint | null;
    publicationSourceSequencesLength(): number;
    /**
     * UTC epoch day (YYYY-MM-DD). Empty leaves the day unrestricted.
     */
    DAY(): string | null;
    DAY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * True when the query filters by catalog number, including zero.
     */
    HAS_NORAD_CAT_ID(): boolean;
    /**
     * Exact catalog number. Must be zero when HAS_NORAD_CAT_ID is false.
     */
    NORAD_CAT_ID(): number;
    /**
     * Exact entity identifier. Empty leaves the entity unrestricted.
     */
    ENTITY_ID(): string | null;
    ENTITY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Indexed object type. Empty leaves the type unrestricted.
     */
    OBJECT_TYPE(): string | null;
    OBJECT_TYPE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Indexed operational status. Empty leaves the status unrestricted.
     */
    OPS_STATUS_CODE(): string | null;
    OPS_STATUS_CODE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Apply the engine's active payload predicate. Default false.
     */
    ACTIVE_PAYLOADS(): boolean;
    /**
     * Apply the engine's conjunction assessment resident set predicate. Default false.
     */
    CA_READY_RESIDENT_SET(): boolean;
    /**
     * Request the engine's large result limit. Default false.
     */
    ALLOW_LARGE_RESULT_SET(): boolean;
    static startDPMQueryBinding(builder: flatbuffers.Builder): void;
    static addCanonicalQuery(builder: flatbuffers.Builder, CANONICAL_QUERYOffset: flatbuffers.Offset): void;
    static addQuerySha256(builder: flatbuffers.Builder, QUERY_SHA256Offset: flatbuffers.Offset): void;
    static addResultSha256(builder: flatbuffers.Builder, RESULT_SHA256Offset: flatbuffers.Offset): void;
    static addQueryEngine(builder: flatbuffers.Builder, QUERY_ENGINEOffset: flatbuffers.Offset): void;
    static addQueryEngineVersion(builder: flatbuffers.Builder, QUERY_ENGINE_VERSIONOffset: flatbuffers.Offset): void;
    static addCanonicalOrder(builder: flatbuffers.Builder, CANONICAL_ORDEROffset: flatbuffers.Offset): void;
    static addQueryProtocol(builder: flatbuffers.Builder, QUERY_PROTOCOLOffset: flatbuffers.Offset): void;
    static addSchemaNames(builder: flatbuffers.Builder, SCHEMA_NAMESOffset: flatbuffers.Offset): void;
    static createSchemaNamesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSchemaNamesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addProviderIds(builder: flatbuffers.Builder, PROVIDER_IDSOffset: flatbuffers.Offset): void;
    static createProviderIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startProviderIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSourceNames(builder: flatbuffers.Builder, SOURCE_NAMESOffset: flatbuffers.Offset): void;
    static createSourceNamesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSourceNamesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addBatchIds(builder: flatbuffers.Builder, BATCH_IDSOffset: flatbuffers.Offset): void;
    static createBatchIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startBatchIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addWindowStart(builder: flatbuffers.Builder, WINDOW_STARTOffset: flatbuffers.Offset): void;
    static addWindowEnd(builder: flatbuffers.Builder, WINDOW_ENDOffset: flatbuffers.Offset): void;
    static addRowOffset(builder: flatbuffers.Builder, ROW_OFFSET: bigint): void;
    static addRowLimit(builder: flatbuffers.Builder, ROW_LIMIT: bigint): void;
    static addTotalCount(builder: flatbuffers.Builder, TOTAL_COUNT: bigint): void;
    static addPublicationCutoff(builder: flatbuffers.Builder, PUBLICATION_CUTOFF: bigint): void;
    static addPublicationSourceCutoff(builder: flatbuffers.Builder, PUBLICATION_SOURCE_CUTOFF: bigint): void;
    static addPublicationSourceSequences(builder: flatbuffers.Builder, PUBLICATION_SOURCE_SEQUENCESOffset: flatbuffers.Offset): void;
    static createPublicationSourceSequencesVector(builder: flatbuffers.Builder, data: bigint[]): flatbuffers.Offset;
    static startPublicationSourceSequencesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addDay(builder: flatbuffers.Builder, DAYOffset: flatbuffers.Offset): void;
    static addHasNoradCatId(builder: flatbuffers.Builder, HAS_NORAD_CAT_ID: boolean): void;
    static addNoradCatId(builder: flatbuffers.Builder, NORAD_CAT_ID: number): void;
    static addEntityId(builder: flatbuffers.Builder, ENTITY_IDOffset: flatbuffers.Offset): void;
    static addObjectType(builder: flatbuffers.Builder, OBJECT_TYPEOffset: flatbuffers.Offset): void;
    static addOpsStatusCode(builder: flatbuffers.Builder, OPS_STATUS_CODEOffset: flatbuffers.Offset): void;
    static addActivePayloads(builder: flatbuffers.Builder, ACTIVE_PAYLOADS: boolean): void;
    static addCaReadyResidentSet(builder: flatbuffers.Builder, CA_READY_RESIDENT_SET: boolean): void;
    static addAllowLargeResultSet(builder: flatbuffers.Builder, ALLOW_LARGE_RESULT_SET: boolean): void;
    static endDPMQueryBinding(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createDPMQueryBinding(builder: flatbuffers.Builder, CANONICAL_QUERYOffset: flatbuffers.Offset, QUERY_SHA256Offset: flatbuffers.Offset, RESULT_SHA256Offset: flatbuffers.Offset, QUERY_ENGINEOffset: flatbuffers.Offset, QUERY_ENGINE_VERSIONOffset: flatbuffers.Offset, CANONICAL_ORDEROffset: flatbuffers.Offset, QUERY_PROTOCOLOffset: flatbuffers.Offset, SCHEMA_NAMESOffset: flatbuffers.Offset, PROVIDER_IDSOffset: flatbuffers.Offset, SOURCE_NAMESOffset: flatbuffers.Offset, BATCH_IDSOffset: flatbuffers.Offset, WINDOW_STARTOffset: flatbuffers.Offset, WINDOW_ENDOffset: flatbuffers.Offset, ROW_OFFSET: bigint, ROW_LIMIT: bigint, TOTAL_COUNT: bigint, PUBLICATION_CUTOFF: bigint, PUBLICATION_SOURCE_CUTOFF: bigint, PUBLICATION_SOURCE_SEQUENCESOffset: flatbuffers.Offset, DAYOffset: flatbuffers.Offset, HAS_NORAD_CAT_ID: boolean, NORAD_CAT_ID: number, ENTITY_IDOffset: flatbuffers.Offset, OBJECT_TYPEOffset: flatbuffers.Offset, OPS_STATUS_CODEOffset: flatbuffers.Offset, ACTIVE_PAYLOADS: boolean, CA_READY_RESIDENT_SET: boolean, ALLOW_LARGE_RESULT_SET: boolean): flatbuffers.Offset;
    unpack(): DPMQueryBindingT;
    unpackTo(_o: DPMQueryBindingT): void;
}
export declare class DPMQueryBindingT implements flatbuffers.IGeneratedObject {
    CANONICAL_QUERY: string | Uint8Array | null;
    QUERY_SHA256: string | Uint8Array | null;
    RESULT_SHA256: string | Uint8Array | null;
    QUERY_ENGINE: string | Uint8Array | null;
    QUERY_ENGINE_VERSION: string | Uint8Array | null;
    CANONICAL_ORDER: string | Uint8Array | null;
    QUERY_PROTOCOL: string | Uint8Array | null;
    SCHEMA_NAMES: (string)[];
    PROVIDER_IDS: (string)[];
    SOURCE_NAMES: (string)[];
    BATCH_IDS: (string)[];
    WINDOW_START: string | Uint8Array | null;
    WINDOW_END: string | Uint8Array | null;
    ROW_OFFSET: bigint;
    ROW_LIMIT: bigint;
    TOTAL_COUNT: bigint;
    PUBLICATION_CUTOFF: bigint;
    PUBLICATION_SOURCE_CUTOFF: bigint;
    PUBLICATION_SOURCE_SEQUENCES: (bigint)[];
    DAY: string | Uint8Array | null;
    HAS_NORAD_CAT_ID: boolean;
    NORAD_CAT_ID: number;
    ENTITY_ID: string | Uint8Array | null;
    OBJECT_TYPE: string | Uint8Array | null;
    OPS_STATUS_CODE: string | Uint8Array | null;
    ACTIVE_PAYLOADS: boolean;
    CA_READY_RESIDENT_SET: boolean;
    ALLOW_LARGE_RESULT_SET: boolean;
    constructor(CANONICAL_QUERY?: string | Uint8Array | null, QUERY_SHA256?: string | Uint8Array | null, RESULT_SHA256?: string | Uint8Array | null, QUERY_ENGINE?: string | Uint8Array | null, QUERY_ENGINE_VERSION?: string | Uint8Array | null, CANONICAL_ORDER?: string | Uint8Array | null, QUERY_PROTOCOL?: string | Uint8Array | null, SCHEMA_NAMES?: (string)[], PROVIDER_IDS?: (string)[], SOURCE_NAMES?: (string)[], BATCH_IDS?: (string)[], WINDOW_START?: string | Uint8Array | null, WINDOW_END?: string | Uint8Array | null, ROW_OFFSET?: bigint, ROW_LIMIT?: bigint, TOTAL_COUNT?: bigint, PUBLICATION_CUTOFF?: bigint, PUBLICATION_SOURCE_CUTOFF?: bigint, PUBLICATION_SOURCE_SEQUENCES?: (bigint)[], DAY?: string | Uint8Array | null, HAS_NORAD_CAT_ID?: boolean, NORAD_CAT_ID?: number, ENTITY_ID?: string | Uint8Array | null, OBJECT_TYPE?: string | Uint8Array | null, OPS_STATUS_CODE?: string | Uint8Array | null, ACTIVE_PAYLOADS?: boolean, CA_READY_RESIDENT_SET?: boolean, ALLOW_LARGE_RESULT_SET?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=DPMQueryBinding.d.ts.map