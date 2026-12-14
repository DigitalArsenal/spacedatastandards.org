import * as flatbuffers from 'flatbuffers';
import { dsrRevisionKind } from './dsrRevisionKind.js';
/**
 * One SDS record type the proxy serves from this source.
 */
export declare class DSRServedType implements flatbuffers.IUnpackableObject<DSRServedTypeT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): DSRServedType;
    static getRootAsDSRServedType(bb: flatbuffers.ByteBuffer, obj?: DSRServedType): DSRServedType;
    static getSizePrefixedRootAsDSRServedType(bb: flatbuffers.ByteBuffer, obj?: DSRServedType): DSRServedType;
    /**
     * Three-letter SDS code without the dollar sign, e.g. "ADF". A $QRP
     * request names it in SCHEMA_NAME.
     */
    SCHEMA_CODE(): string;
    SCHEMA_CODE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * SDS schema version of the served records, from the standard's main.fbs
     * header, e.g. "1.324.2".
     */
    SCHEMA_VERSION(): string | null;
    SCHEMA_VERSION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * True when UPSTREAM_RECORD_COUNT is known.
     */
    HAS_UPSTREAM_RECORD_COUNT(): boolean;
    /**
     * Records of this type the upstream holds as of the probe at
     * LAST_CHECKED_AT_MS; a live source counts its current snapshot. Valid only
     * when HAS_UPSTREAM_RECORD_COUNT is true.
     */
    UPSTREAM_RECORD_COUNT(): bigint;
    /**
     * When the upstream last changed the data behind this type (Unix ms, UTC);
     * 0 = not known.
     */
    UPSTREAM_UPDATED_AT_MS(): bigint;
    /**
     * Upstream resource this type is read from when it is not BASE_URL, e.g.
     * DSN Now config.xml for $GST.
     */
    SOURCE_URL(): string | null;
    SOURCE_URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * How REVISION identifies the version of SOURCE_URL; UNSPECIFIED = the
     * source-level REVISION applies.
     */
    REVISION_KIND(): dsrRevisionKind;
    /**
     * Upstream version this type reflects, per REVISION_KIND.
     */
    REVISION(): string | null;
    REVISION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startDSRServedType(builder: flatbuffers.Builder): void;
    static addSchemaCode(builder: flatbuffers.Builder, SCHEMA_CODEOffset: flatbuffers.Offset): void;
    static addSchemaVersion(builder: flatbuffers.Builder, SCHEMA_VERSIONOffset: flatbuffers.Offset): void;
    static addHasUpstreamRecordCount(builder: flatbuffers.Builder, HAS_UPSTREAM_RECORD_COUNT: boolean): void;
    static addUpstreamRecordCount(builder: flatbuffers.Builder, UPSTREAM_RECORD_COUNT: bigint): void;
    static addUpstreamUpdatedAtMs(builder: flatbuffers.Builder, UPSTREAM_UPDATED_AT_MS: bigint): void;
    static addSourceUrl(builder: flatbuffers.Builder, SOURCE_URLOffset: flatbuffers.Offset): void;
    static addRevisionKind(builder: flatbuffers.Builder, REVISION_KIND: dsrRevisionKind): void;
    static addRevision(builder: flatbuffers.Builder, REVISIONOffset: flatbuffers.Offset): void;
    static endDSRServedType(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createDSRServedType(builder: flatbuffers.Builder, SCHEMA_CODEOffset: flatbuffers.Offset, SCHEMA_VERSIONOffset: flatbuffers.Offset, HAS_UPSTREAM_RECORD_COUNT: boolean, UPSTREAM_RECORD_COUNT: bigint, UPSTREAM_UPDATED_AT_MS: bigint, SOURCE_URLOffset: flatbuffers.Offset, REVISION_KIND: dsrRevisionKind, REVISIONOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): DSRServedTypeT;
    unpackTo(_o: DSRServedTypeT): void;
}
export declare class DSRServedTypeT implements flatbuffers.IGeneratedObject {
    SCHEMA_CODE: string | Uint8Array | null;
    SCHEMA_VERSION: string | Uint8Array | null;
    HAS_UPSTREAM_RECORD_COUNT: boolean;
    UPSTREAM_RECORD_COUNT: bigint;
    UPSTREAM_UPDATED_AT_MS: bigint;
    SOURCE_URL: string | Uint8Array | null;
    REVISION_KIND: dsrRevisionKind;
    REVISION: string | Uint8Array | null;
    constructor(SCHEMA_CODE?: string | Uint8Array | null, SCHEMA_VERSION?: string | Uint8Array | null, HAS_UPSTREAM_RECORD_COUNT?: boolean, UPSTREAM_RECORD_COUNT?: bigint, UPSTREAM_UPDATED_AT_MS?: bigint, SOURCE_URL?: string | Uint8Array | null, REVISION_KIND?: dsrRevisionKind, REVISION?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=DSRServedType.d.ts.map