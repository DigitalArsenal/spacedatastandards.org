import * as flatbuffers from 'flatbuffers';
import { XMTAvailableContent, XMTAvailableContentT } from './XMTAvailableContent.js';
import { XMTRecordRef, XMTRecordRefT } from './XMTRecordRef.js';
/**
 * A current or historical product and its production lineage. Historical
 * scores join current products on OBJECT_KEY, PRODUCT, SOURCE_ID, producer
 * hash, propagator hash and CONFIGURATION.CID. RECORD and INPUTS identify
 * the exact per-run bytes; they need not match across prediction origins.
 * The module verifies the record's bound object, theory and admission. A
 * record reference's CID and SHA256 must identify the same bytes. Receipt
 * artifact digests must agree with PRODUCER_SHA256 and PROPAGATOR_SHA256.
 * Configuration, producer, evaluator and all production inputs must be
 * available no later than the product's issuance/availability and origin.
 */
export declare class XMTCausalProduct implements flatbuffers.IUnpackableObject<XMTCausalProductT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): XMTCausalProduct;
    static getRootAsXMTCausalProduct(bb: flatbuffers.ByteBuffer, obj?: XMTCausalProduct): XMTCausalProduct;
    static getSizePrefixedRootAsXMTCausalProduct(bb: flatbuffers.ByteBuffer, obj?: XMTCausalProduct): XMTCausalProduct;
    /**
     * A bound XMTIntegratedObject.KEY; unkeyed ordinal identities are not
     * eligible for per-object causal evidence.
     */
    OBJECT_KEY(): string | null;
    OBJECT_KEY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Mean element theory: "sgp4", "sgp4xp", or "ap".
     */
    PRODUCT(): string | null;
    PRODUCT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SOURCE_ID(): string | null;
    SOURCE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    RECORD(obj?: XMTRecordRef): XMTRecordRef | null;
    AVAILABLE_AT_MS(): bigint;
    /**
     * SHA-256 of the actual producer artifact, agreeing with PVN when present.
     */
    PRODUCER_SHA256(): string | null;
    PRODUCER_SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * SHA-256 of the actual artifact that evaluates this product's theory.
     */
    PROPAGATOR_SHA256(): string | null;
    PROPAGATOR_SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Immutable production recipe configuration, not an opaque context label
     * or the individual run's data. Propagation/fit configuration is $PCF.
     * The profile states how run-specific inputs instantiate it; its content
     * may remain access-controlled. Never remove fields ad hoc to force a
     * configuration match.
     */
    CONFIGURATION(obj?: XMTAvailableContent): XMTAvailableContent | null;
    /**
     * Exact run inputs, including resolved $PCF, orbit/weather records and
     * producer/evaluator artifacts. Availability is required for each input.
     */
    INPUTS(index: number, obj?: XMTAvailableContent): XMTAvailableContent | null;
    inputsLength(): number;
    /**
     * Current inventory validity/refusal, separate from evidence sufficiency.
     * These flags can only disqualify a candidate; VALID cannot override the
     * module's verification of record identity, theory or admission.
     */
    VALID(): boolean;
    REFUSED(): boolean;
    static startXMTCausalProduct(builder: flatbuffers.Builder): void;
    static addObjectKey(builder: flatbuffers.Builder, OBJECT_KEYOffset: flatbuffers.Offset): void;
    static addProduct(builder: flatbuffers.Builder, PRODUCTOffset: flatbuffers.Offset): void;
    static addSourceId(builder: flatbuffers.Builder, SOURCE_IDOffset: flatbuffers.Offset): void;
    static addRecord(builder: flatbuffers.Builder, RECORDOffset: flatbuffers.Offset): void;
    static addAvailableAtMs(builder: flatbuffers.Builder, AVAILABLE_AT_MS: bigint): void;
    static addProducerSha256(builder: flatbuffers.Builder, PRODUCER_SHA256Offset: flatbuffers.Offset): void;
    static addPropagatorSha256(builder: flatbuffers.Builder, PROPAGATOR_SHA256Offset: flatbuffers.Offset): void;
    static addConfiguration(builder: flatbuffers.Builder, CONFIGURATIONOffset: flatbuffers.Offset): void;
    static addInputs(builder: flatbuffers.Builder, INPUTSOffset: flatbuffers.Offset): void;
    static createInputsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startInputsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addValid(builder: flatbuffers.Builder, VALID: boolean): void;
    static addRefused(builder: flatbuffers.Builder, REFUSED: boolean): void;
    static endXMTCausalProduct(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): XMTCausalProductT;
    unpackTo(_o: XMTCausalProductT): void;
}
export declare class XMTCausalProductT implements flatbuffers.IGeneratedObject {
    OBJECT_KEY: string | Uint8Array | null;
    PRODUCT: string | Uint8Array | null;
    SOURCE_ID: string | Uint8Array | null;
    RECORD: XMTRecordRefT | null;
    AVAILABLE_AT_MS: bigint;
    PRODUCER_SHA256: string | Uint8Array | null;
    PROPAGATOR_SHA256: string | Uint8Array | null;
    CONFIGURATION: XMTAvailableContentT | null;
    INPUTS: (XMTAvailableContentT)[];
    VALID: boolean;
    REFUSED: boolean;
    constructor(OBJECT_KEY?: string | Uint8Array | null, PRODUCT?: string | Uint8Array | null, SOURCE_ID?: string | Uint8Array | null, RECORD?: XMTRecordRefT | null, AVAILABLE_AT_MS?: bigint, PRODUCER_SHA256?: string | Uint8Array | null, PROPAGATOR_SHA256?: string | Uint8Array | null, CONFIGURATION?: XMTAvailableContentT | null, INPUTS?: (XMTAvailableContentT)[], VALID?: boolean, REFUSED?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=XMTCausalProduct.d.ts.map