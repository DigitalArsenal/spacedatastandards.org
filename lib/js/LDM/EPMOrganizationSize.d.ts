import * as flatbuffers from 'flatbuffers';
import { epmSizeBasis } from './epmSizeBasis.js';
import { epmSizeTier } from './epmSizeTier.js';
/**
 * Sourced organization size assessment: a tier grounded in an explicit
 * quantitative basis value and its provenance. Every figure MUST come from
 * a cited public source; absent on EPM when no sourced figure is available.
 */
export declare class EPMOrganizationSize implements flatbuffers.IUnpackableObject<EPMOrganizationSizeT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): EPMOrganizationSize;
    static getRootAsEPMOrganizationSize(bb: flatbuffers.ByteBuffer, obj?: EPMOrganizationSize): EPMOrganizationSize;
    static getSizePrefixedRootAsEPMOrganizationSize(bb: flatbuffers.ByteBuffer, obj?: EPMOrganizationSize): EPMOrganizationSize;
    /**
     * Coarse size tier derived from BASIS and BASIS_VALUE under the normative
     * thresholds of epmSizeTier. UNSPECIFIED when only a raw basis figure is
     * recorded or when no tier is assigned.
     */
    TIER(): epmSizeTier;
    /**
     * Quantitative basis that BASIS_VALUE measures and that determines TIER.
     */
    BASIS(): epmSizeBasis;
    /**
     * Numeric sort value in the integer unit of BASIS (headcount, whole USD,
     * active spacecraft count, or launch count). 0 means not stated.
     */
    BASIS_VALUE(): bigint;
    /**
     * The figure verbatim as the source states it (e.g., "420 employees",
     * "$4.2 billion FY2025", "184 active satellites").
     */
    STATED_VALUE(): string | null;
    STATED_VALUE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Effective date or reporting period the figure describes, ISO 8601
     * (e.g., "2025", "2025-12-31", or RFC 3339 UTC timestamp). Empty when the
     * source states no effective date.
     */
    AS_OF(): string | null;
    AS_OF(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Exact URL of the public filing, registry record, or official page from
     * which the figure was read.
     */
    SOURCE_URL(): string | null;
    SOURCE_URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * RFC 3339 UTC timestamp when the figure was retrieved from SOURCE_URL.
     */
    RETRIEVED_AT(): string | null;
    RETRIEVED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startEPMOrganizationSize(builder: flatbuffers.Builder): void;
    static addTier(builder: flatbuffers.Builder, TIER: epmSizeTier): void;
    static addBasis(builder: flatbuffers.Builder, BASIS: epmSizeBasis): void;
    static addBasisValue(builder: flatbuffers.Builder, BASIS_VALUE: bigint): void;
    static addStatedValue(builder: flatbuffers.Builder, STATED_VALUEOffset: flatbuffers.Offset): void;
    static addAsOf(builder: flatbuffers.Builder, AS_OFOffset: flatbuffers.Offset): void;
    static addSourceUrl(builder: flatbuffers.Builder, SOURCE_URLOffset: flatbuffers.Offset): void;
    static addRetrievedAt(builder: flatbuffers.Builder, RETRIEVED_ATOffset: flatbuffers.Offset): void;
    static endEPMOrganizationSize(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createEPMOrganizationSize(builder: flatbuffers.Builder, TIER: epmSizeTier, BASIS: epmSizeBasis, BASIS_VALUE: bigint, STATED_VALUEOffset: flatbuffers.Offset, AS_OFOffset: flatbuffers.Offset, SOURCE_URLOffset: flatbuffers.Offset, RETRIEVED_ATOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): EPMOrganizationSizeT;
    unpackTo(_o: EPMOrganizationSizeT): void;
}
export declare class EPMOrganizationSizeT implements flatbuffers.IGeneratedObject {
    TIER: epmSizeTier;
    BASIS: epmSizeBasis;
    BASIS_VALUE: bigint;
    STATED_VALUE: string | Uint8Array | null;
    AS_OF: string | Uint8Array | null;
    SOURCE_URL: string | Uint8Array | null;
    RETRIEVED_AT: string | Uint8Array | null;
    constructor(TIER?: epmSizeTier, BASIS?: epmSizeBasis, BASIS_VALUE?: bigint, STATED_VALUE?: string | Uint8Array | null, AS_OF?: string | Uint8Array | null, SOURCE_URL?: string | Uint8Array | null, RETRIEVED_AT?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=EPMOrganizationSize.d.ts.map