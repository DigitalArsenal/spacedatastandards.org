import * as flatbuffers from 'flatbuffers';
import { DPMRecordWindow, DPMRecordWindowT } from './DPMRecordWindow.js';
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
     * Deterministic non-JSON canonical query text derived solely from the
     * complete typed selection fields of this `DPMQueryBinding`.
     *
     * Encoding rules (exact ordering, presence, bounds, and digest):
     *   - UTF-8 `key=value` pairs joined by `&` in strictly ascending ASCII
     *     lexicographical order of `key`, with each `value` percent-encoded
     *     using URL query escaping (RFC 3986 / `application/x-www-form-urlencoded`).
     *   - JSON representations (e.g. text starting with `{` or `[`) are NOT
     *     permitted on the typed read path and MUST be refused by verifiers.
     *   - Exact key set, typed-field mapping, and presence rules (in ASCII order):
     *     1. `activePayloads=true` iff `ACTIVE_PAYLOADS == true`.
     *     2. `allowLargeResultSet=true` iff `ALLOW_LARGE_RESULT_SET == true`.
     *     3. `batchId=<v>` iff `BATCH_IDS` is non-empty (sorted unique non-empty
     *        values, comma-joined when multiple).
     *     4. `caReadyResidentSet=true` iff `CA_READY_RESIDENT_SET == true`.
     *     5. `day=<v>` iff `EPOCH_DAY` is non-empty (`YYYY-MM-DD` UTC).
     *     6. `entityId=<v>` iff `ENTITY_ID` is non-empty.
     *     7. `from=<v>` iff `WINDOW_START` is non-empty (ISO 8601 UTC).
     *     8. `limit=<n>` iff `RECORD_WINDOW` is present (`REQUESTED_LIMIT`,
     *        unsigned base-10 integer; `0` means unbounded).
     *     9. `noradCatId=<n>` iff `HAS_NORAD_CAT_ID == true` (`NORAD_CAT_ID`,
     *        unsigned base-10 integer, including `0`).
     *     10. `objectType=<v>` iff `OBJECT_TYPE` is non-empty.
     *     11. `offset=<n>` iff `RECORD_WINDOW` is present (`RECORD_OFFSET`,
     *         unsigned base-10 integer, including `0`).
     *     12. `opsStatusCode=<v>` iff `OPS_STATUS_CODE` is non-empty.
     *     13. `orderByCid=true` iff `ORDER_BY_CID == true`.
     *     14. `providerId=<v>` iff `PROVIDER_IDS` is non-empty (sorted unique
     *         non-empty values, comma-joined when multiple).
     *     15. `publicationCutoff=<n>` iff `PUBLICATION_CUTOFF > 0`.
     *     16. `publicationSourceCutoff=<n>` iff `PUBLICATION_SOURCE_CUTOFF > 0`.
     *     17. `publicationSourceSequences=<n1,n2,...>` iff
     *         `PUBLICATION_SOURCE_SEQUENCES` is non-empty (exact sequence order,
     *         comma-joined unsigned base-10 integers).
     *     18. `schemaName=<v>` iff `SCHEMA_NAMES` is non-empty (sorted unique
     *         non-empty values, comma-joined when multiple).
     *     19. `sourceName=<v>` iff `SOURCE_NAMES` is non-empty (sorted unique
     *         non-empty values, comma-joined when multiple).
     *     20. `to=<v>` iff `WINDOW_END` is non-empty (ISO 8601 UTC).
     *     21. `totalRecordCount=<n>` iff `RECORD_WINDOW` is present
     *         (`TOTAL_RECORD_COUNT`, unsigned base-10 integer, including `0`).
     *   - Digest rule: `QUERY_SHA256` MUST equal the lowercase 64-hex SHA-256
     *     of the exact UTF-8 bytes of `CANONICAL_QUERY`. Verifiers MUST
     *     reconstruct canonical text from the typed fields, verify exact string
     *     equality with `CANONICAL_QUERY`, and verify `QUERY_SHA256`.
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
     * Optional signed row-window bounds and full pre-pagination batch count for
     * paginated shard publications. Absent (`null`) when unpaginated or legacy.
     */
    RECORD_WINDOW(obj?: DPMRecordWindow): DPMRecordWindow | null;
    /**
     * Publication journal global cutoff sequence pinning the exact snapshot;
     * 0 when unset.
     */
    PUBLICATION_CUTOFF(): bigint;
    /**
     * Publication journal source-local cutoff sequence pinning the source
     * snapshot; 0 when unset.
     */
    PUBLICATION_SOURCE_CUTOFF(): bigint;
    /**
     * Exact ordered publication journal source sequences bound to this snapshot;
     * empty when unset.
     */
    PUBLICATION_SOURCE_SEQUENCES(index: number): bigint | null;
    publicationSourceSequencesLength(): number;
    /**
     * UTC epoch day predicate in YYYY-MM-DD format; empty when unset.
     */
    EPOCH_DAY(): string | null;
    EPOCH_DAY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * True when NORAD_CAT_ID carries an explicit numeric filter predicate
     * (distinguishes an explicit 0 predicate from an unset filter).
     */
    HAS_NORAD_CAT_ID(): boolean;
    /**
     * NORAD catalog identifier predicate; meaningful only when HAS_NORAD_CAT_ID
     * is true.
     */
    NORAD_CAT_ID(): number;
    /**
     * Entity identifier predicate; empty when unset.
     */
    ENTITY_ID(): string | null;
    ENTITY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Object type predicate, e.g. PAYLOAD, ROCKET_BODY, DEBRIS; empty when unset.
     */
    OBJECT_TYPE(): string | null;
    OBJECT_TYPE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Operational status code predicate, e.g. OPERATIONAL; empty when unset.
     */
    OPS_STATUS_CODE(): string | null;
    OPS_STATUS_CODE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * True when selection is restricted to active payload records.
     */
    ACTIVE_PAYLOADS(): boolean;
    /**
     * True when selection is restricted to conjunction-assessment-ready resident
     * space objects.
     */
    CA_READY_RESIDENT_SET(): boolean;
    /**
     * True when the query explicitly permitted large result sets.
     */
    ALLOW_LARGE_RESULT_SET(): boolean;
    /**
     * True when result ordering is explicitly ascending record CID order.
     */
    ORDER_BY_CID(): boolean;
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
    static addRecordWindow(builder: flatbuffers.Builder, RECORD_WINDOWOffset: flatbuffers.Offset): void;
    static addPublicationCutoff(builder: flatbuffers.Builder, PUBLICATION_CUTOFF: bigint): void;
    static addPublicationSourceCutoff(builder: flatbuffers.Builder, PUBLICATION_SOURCE_CUTOFF: bigint): void;
    static addPublicationSourceSequences(builder: flatbuffers.Builder, PUBLICATION_SOURCE_SEQUENCESOffset: flatbuffers.Offset): void;
    static createPublicationSourceSequencesVector(builder: flatbuffers.Builder, data: bigint[]): flatbuffers.Offset;
    static startPublicationSourceSequencesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addEpochDay(builder: flatbuffers.Builder, EPOCH_DAYOffset: flatbuffers.Offset): void;
    static addHasNoradCatId(builder: flatbuffers.Builder, HAS_NORAD_CAT_ID: boolean): void;
    static addNoradCatId(builder: flatbuffers.Builder, NORAD_CAT_ID: number): void;
    static addEntityId(builder: flatbuffers.Builder, ENTITY_IDOffset: flatbuffers.Offset): void;
    static addObjectType(builder: flatbuffers.Builder, OBJECT_TYPEOffset: flatbuffers.Offset): void;
    static addOpsStatusCode(builder: flatbuffers.Builder, OPS_STATUS_CODEOffset: flatbuffers.Offset): void;
    static addActivePayloads(builder: flatbuffers.Builder, ACTIVE_PAYLOADS: boolean): void;
    static addCaReadyResidentSet(builder: flatbuffers.Builder, CA_READY_RESIDENT_SET: boolean): void;
    static addAllowLargeResultSet(builder: flatbuffers.Builder, ALLOW_LARGE_RESULT_SET: boolean): void;
    static addOrderByCid(builder: flatbuffers.Builder, ORDER_BY_CID: boolean): void;
    static endDPMQueryBinding(builder: flatbuffers.Builder): flatbuffers.Offset;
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
    RECORD_WINDOW: DPMRecordWindowT | null;
    PUBLICATION_CUTOFF: bigint;
    PUBLICATION_SOURCE_CUTOFF: bigint;
    PUBLICATION_SOURCE_SEQUENCES: (bigint)[];
    EPOCH_DAY: string | Uint8Array | null;
    HAS_NORAD_CAT_ID: boolean;
    NORAD_CAT_ID: number;
    ENTITY_ID: string | Uint8Array | null;
    OBJECT_TYPE: string | Uint8Array | null;
    OPS_STATUS_CODE: string | Uint8Array | null;
    ACTIVE_PAYLOADS: boolean;
    CA_READY_RESIDENT_SET: boolean;
    ALLOW_LARGE_RESULT_SET: boolean;
    ORDER_BY_CID: boolean;
    constructor(CANONICAL_QUERY?: string | Uint8Array | null, QUERY_SHA256?: string | Uint8Array | null, RESULT_SHA256?: string | Uint8Array | null, QUERY_ENGINE?: string | Uint8Array | null, QUERY_ENGINE_VERSION?: string | Uint8Array | null, CANONICAL_ORDER?: string | Uint8Array | null, QUERY_PROTOCOL?: string | Uint8Array | null, SCHEMA_NAMES?: (string)[], PROVIDER_IDS?: (string)[], SOURCE_NAMES?: (string)[], BATCH_IDS?: (string)[], WINDOW_START?: string | Uint8Array | null, WINDOW_END?: string | Uint8Array | null, RECORD_WINDOW?: DPMRecordWindowT | null, PUBLICATION_CUTOFF?: bigint, PUBLICATION_SOURCE_CUTOFF?: bigint, PUBLICATION_SOURCE_SEQUENCES?: (bigint)[], EPOCH_DAY?: string | Uint8Array | null, HAS_NORAD_CAT_ID?: boolean, NORAD_CAT_ID?: number, ENTITY_ID?: string | Uint8Array | null, OBJECT_TYPE?: string | Uint8Array | null, OPS_STATUS_CODE?: string | Uint8Array | null, ACTIVE_PAYLOADS?: boolean, CA_READY_RESIDENT_SET?: boolean, ALLOW_LARGE_RESULT_SET?: boolean, ORDER_BY_CID?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=DPMQueryBinding.d.ts.map