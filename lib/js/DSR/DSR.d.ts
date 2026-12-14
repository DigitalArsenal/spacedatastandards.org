import * as flatbuffers from 'flatbuffers';
import { DSRServedType, DSRServedTypeT } from './DSRServedType.js';
import { dsrRevisionKind } from './dsrRevisionKind.js';
import { dsrStatus } from './dsrStatus.js';
/**
 * What an SDN node knows about one external data source it proxies.
 */
export declare class DSR implements flatbuffers.IUnpackableObject<DSRT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): DSR;
    static getRootAsDSR(bb: flatbuffers.ByteBuffer, obj?: DSR): DSR;
    static getSizePrefixedRootAsDSR(bb: flatbuffers.ByteBuffer, obj?: DSR): DSR;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Stable identifier of the source, unique on the serving node, e.g.
     * "skydex", "dsn-now".
     */
    SOURCE_ID(): string;
    SOURCE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Display name, e.g. "Skydex".
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Who publishes the source, e.g. "NASA Jet Propulsion Laboratory".
     */
    PROVIDER(): string | null;
    PROVIDER(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Root URL of the upstream the proxy reads: a document endpoint or the
     * repository the records are read from.
     */
    BASE_URL(): string | null;
    BASE_URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * What the source holds, in a sentence or two.
     */
    DESCRIPTION(): string | null;
    DESCRIPTION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * SPDX identifier of the terms that cover the served records, e.g.
     * "CC-BY-4.0"; empty when the source states none (unknown terms, never a
     * grant).
     */
    LICENSE(): string | null;
    LICENSE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * URL of the license text.
     */
    LICENSE_URL(): string | null;
    LICENSE_URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Credit the source requires on its records and anything derived from
     * them, verbatim.
     */
    ATTRIBUTION(): string | null;
    ATTRIBUTION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * URL of the source's own terms of use, when it publishes them.
     */
    TERMS_URL(): string | null;
    TERMS_URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Record types the proxy serves from this source.
     */
    SERVED_TYPES(index: number, obj?: DSRServedType): DSRServedType | null;
    servedTypesLength(): number;
    /**
     * How REVISION identifies the upstream version.
     */
    REVISION_KIND(): dsrRevisionKind;
    /**
     * Upstream version the proxy last saw, per REVISION_KIND, e.g. a git
     * commit SHA.
     */
    REVISION(): string | null;
    REVISION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * HTTP ETag of the last probe response, verbatim; the validator of the
     * next conditional probe.
     */
    ETAG(): string | null;
    ETAG(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * HTTP Last-Modified of the last probe response, verbatim.
     */
    LAST_MODIFIED(): string | null;
    LAST_MODIFIED(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * When the upstream last changed (Unix ms, UTC); 0 = not known.
     */
    UPSTREAM_UPDATED_AT_MS(): bigint;
    /**
     * When the proxy last probed the upstream (Unix ms, UTC); 0 = never.
     */
    LAST_CHECKED_AT_MS(): bigint;
    /**
     * Seconds between the proxy's probes of the upstream; 0 = not scheduled.
     */
    REFRESH_CADENCE_S(): number;
    /**
     * Health of the upstream as of LAST_CHECKED_AT_MS.
     */
    STATUS(): dsrStatus;
    /**
     * Message of the most recent failed probe or pass-through upstream
     * request; empty when none.
     */
    LAST_ERROR(): string | null;
    LAST_ERROR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * When LAST_ERROR occurred (Unix ms, UTC); 0 = none.
     */
    LAST_ERROR_AT_MS(): bigint;
    /**
     * Most upstream requests per minute the proxy makes to this source; 0 = no
     * limit applied.
     */
    RATE_LIMIT_PER_MIN(): number;
    /**
     * Most records the proxy returns in one $QRP page; 0 = no limit beyond
     * the request's LIMIT.
     */
    MAX_RECORDS_PER_RESPONSE(): number;
    /**
     * $STF.LISTING_ID of the listing that sells access to this source; empty
     * when access is open.
     */
    LISTING_ID(): string | null;
    LISTING_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startDSR(builder: flatbuffers.Builder): void;
    static addSourceId(builder: flatbuffers.Builder, SOURCE_IDOffset: flatbuffers.Offset): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addProvider(builder: flatbuffers.Builder, PROVIDEROffset: flatbuffers.Offset): void;
    static addBaseUrl(builder: flatbuffers.Builder, BASE_URLOffset: flatbuffers.Offset): void;
    static addDescription(builder: flatbuffers.Builder, DESCRIPTIONOffset: flatbuffers.Offset): void;
    static addLicense(builder: flatbuffers.Builder, LICENSEOffset: flatbuffers.Offset): void;
    static addLicenseUrl(builder: flatbuffers.Builder, LICENSE_URLOffset: flatbuffers.Offset): void;
    static addAttribution(builder: flatbuffers.Builder, ATTRIBUTIONOffset: flatbuffers.Offset): void;
    static addTermsUrl(builder: flatbuffers.Builder, TERMS_URLOffset: flatbuffers.Offset): void;
    static addServedTypes(builder: flatbuffers.Builder, SERVED_TYPESOffset: flatbuffers.Offset): void;
    static createServedTypesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startServedTypesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRevisionKind(builder: flatbuffers.Builder, REVISION_KIND: dsrRevisionKind): void;
    static addRevision(builder: flatbuffers.Builder, REVISIONOffset: flatbuffers.Offset): void;
    static addEtag(builder: flatbuffers.Builder, ETAGOffset: flatbuffers.Offset): void;
    static addLastModified(builder: flatbuffers.Builder, LAST_MODIFIEDOffset: flatbuffers.Offset): void;
    static addUpstreamUpdatedAtMs(builder: flatbuffers.Builder, UPSTREAM_UPDATED_AT_MS: bigint): void;
    static addLastCheckedAtMs(builder: flatbuffers.Builder, LAST_CHECKED_AT_MS: bigint): void;
    static addRefreshCadenceS(builder: flatbuffers.Builder, REFRESH_CADENCE_S: number): void;
    static addStatus(builder: flatbuffers.Builder, STATUS: dsrStatus): void;
    static addLastError(builder: flatbuffers.Builder, LAST_ERROROffset: flatbuffers.Offset): void;
    static addLastErrorAtMs(builder: flatbuffers.Builder, LAST_ERROR_AT_MS: bigint): void;
    static addRateLimitPerMin(builder: flatbuffers.Builder, RATE_LIMIT_PER_MIN: number): void;
    static addMaxRecordsPerResponse(builder: flatbuffers.Builder, MAX_RECORDS_PER_RESPONSE: number): void;
    static addListingId(builder: flatbuffers.Builder, LISTING_IDOffset: flatbuffers.Offset): void;
    static endDSR(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishDSRBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedDSRBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createDSR(builder: flatbuffers.Builder, SOURCE_IDOffset: flatbuffers.Offset, NAMEOffset: flatbuffers.Offset, PROVIDEROffset: flatbuffers.Offset, BASE_URLOffset: flatbuffers.Offset, DESCRIPTIONOffset: flatbuffers.Offset, LICENSEOffset: flatbuffers.Offset, LICENSE_URLOffset: flatbuffers.Offset, ATTRIBUTIONOffset: flatbuffers.Offset, TERMS_URLOffset: flatbuffers.Offset, SERVED_TYPESOffset: flatbuffers.Offset, REVISION_KIND: dsrRevisionKind, REVISIONOffset: flatbuffers.Offset, ETAGOffset: flatbuffers.Offset, LAST_MODIFIEDOffset: flatbuffers.Offset, UPSTREAM_UPDATED_AT_MS: bigint, LAST_CHECKED_AT_MS: bigint, REFRESH_CADENCE_S: number, STATUS: dsrStatus, LAST_ERROROffset: flatbuffers.Offset, LAST_ERROR_AT_MS: bigint, RATE_LIMIT_PER_MIN: number, MAX_RECORDS_PER_RESPONSE: number, LISTING_IDOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): DSRT;
    unpackTo(_o: DSRT): void;
}
export declare class DSRT implements flatbuffers.IGeneratedObject {
    SOURCE_ID: string | Uint8Array | null;
    NAME: string | Uint8Array | null;
    PROVIDER: string | Uint8Array | null;
    BASE_URL: string | Uint8Array | null;
    DESCRIPTION: string | Uint8Array | null;
    LICENSE: string | Uint8Array | null;
    LICENSE_URL: string | Uint8Array | null;
    ATTRIBUTION: string | Uint8Array | null;
    TERMS_URL: string | Uint8Array | null;
    SERVED_TYPES: (DSRServedTypeT)[];
    REVISION_KIND: dsrRevisionKind;
    REVISION: string | Uint8Array | null;
    ETAG: string | Uint8Array | null;
    LAST_MODIFIED: string | Uint8Array | null;
    UPSTREAM_UPDATED_AT_MS: bigint;
    LAST_CHECKED_AT_MS: bigint;
    REFRESH_CADENCE_S: number;
    STATUS: dsrStatus;
    LAST_ERROR: string | Uint8Array | null;
    LAST_ERROR_AT_MS: bigint;
    RATE_LIMIT_PER_MIN: number;
    MAX_RECORDS_PER_RESPONSE: number;
    LISTING_ID: string | Uint8Array | null;
    constructor(SOURCE_ID?: string | Uint8Array | null, NAME?: string | Uint8Array | null, PROVIDER?: string | Uint8Array | null, BASE_URL?: string | Uint8Array | null, DESCRIPTION?: string | Uint8Array | null, LICENSE?: string | Uint8Array | null, LICENSE_URL?: string | Uint8Array | null, ATTRIBUTION?: string | Uint8Array | null, TERMS_URL?: string | Uint8Array | null, SERVED_TYPES?: (DSRServedTypeT)[], REVISION_KIND?: dsrRevisionKind, REVISION?: string | Uint8Array | null, ETAG?: string | Uint8Array | null, LAST_MODIFIED?: string | Uint8Array | null, UPSTREAM_UPDATED_AT_MS?: bigint, LAST_CHECKED_AT_MS?: bigint, REFRESH_CADENCE_S?: number, STATUS?: dsrStatus, LAST_ERROR?: string | Uint8Array | null, LAST_ERROR_AT_MS?: bigint, RATE_LIMIT_PER_MIN?: number, MAX_RECORDS_PER_RESPONSE?: number, LISTING_ID?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=DSR.d.ts.map