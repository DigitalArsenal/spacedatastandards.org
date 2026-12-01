import * as flatbuffers from 'flatbuffers';
import { AGPGrid, AGPGridT } from './AGPGrid.js';
import { RFLProvenance, RFLProvenanceT } from './RFLProvenance.js';
import { agpGround } from './agpGround.js';
/**
 * Antenna Gain Pattern
 */
export declare class AGP implements flatbuffers.IUnpackableObject<AGPT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): AGP;
    static getRootAsAGP(bb: flatbuffers.ByteBuffer, obj?: AGP): AGP;
    static getSizePrefixedRootAsAGP(bb: flatbuffers.ByteBuffer, obj?: AGP): AGP;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    AGP_ID(): string;
    AGP_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Name of the antenna.
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The physical features that fix this record's frame: what +Z (cone angle
     * 0) and +X (clock angle 0) are on the antenna and its mounting. Required:
     * a gain grid with no stated frame cannot be pointed.
     */
    FRAME_DESCRIPTION(): string;
    FRAME_DESCRIPTION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * The numerical method and program of a solved pattern, e.g. "NEC-2". The
     * producing module and its version are PROVENANCE.MODULE_ID and
     * PROVENANCE.MODULE_VERSION.
     */
    SOLVER(): string | null;
    SOLVER(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The solver's input deck, complete, as text.
     */
    DECK(): string | null;
    DECK(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Identifier or content hash of the solved geometry when DECK is absent.
     */
    GEOMETRY_REFERENCE(): string | null;
    GEOMETRY_REFERENCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Number of segments in the solved structure. 0 = not stated.
     */
    SEGMENT_COUNT(): number;
    /**
     * The ground under the solved antenna.
     */
    GROUND(): agpGround;
    /**
     * Relative permittivity of a finite ground. 0 = not stated.
     */
    GROUND_RELATIVE_PERMITTIVITY(): number;
    /**
     * Conductivity of a finite ground, siemens per metre.
     */
    GROUND_CONDUCTIVITY_S_PER_M(): number;
    /**
     * The range or chamber a measured pattern was taken in.
     */
    FACILITY(): string | null;
    FACILITY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The report or data set the measured values come from, with the gain
     * standard when the source names one.
     */
    MEASUREMENT_REFERENCE(): string | null;
    MEASUREMENT_REFERENCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Unix ms this record was serialized.
     */
    COMPUTED_AT(): bigint;
    PRODUCER_ID(): string;
    PRODUCER_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * One grid for each frequency, ascending by FREQUENCY_MHZ.
     */
    GRIDS(index: number, obj?: AGPGrid): AGPGrid | null;
    gridsLength(): number;
    PROVENANCE(obj?: RFLProvenance): RFLProvenance | null;
    /**
     * Ed25519 signature over the size-prefixed FlatBuffer with both 64-byte
     * signature payloads zeroed while preserving their vectors and offsets.
     */
    SIGNATURE(index: number): number | null;
    signatureLength(): number;
    signatureArray(): Uint8Array;
    /**
     * Ed25519 signature over canonical JSON with IDL field order and
     * capitalization, no insignificant whitespace, and both signature fields
     * omitted.
     */
    CANONICAL_JSON_SIGNATURE(index: number): number | null;
    canonicalJsonSignatureLength(): number;
    canonicalJsonSignatureArray(): Uint8Array;
    static startAGP(builder: flatbuffers.Builder): void;
    static addAgpId(builder: flatbuffers.Builder, AGP_IDOffset: flatbuffers.Offset): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addFrameDescription(builder: flatbuffers.Builder, FRAME_DESCRIPTIONOffset: flatbuffers.Offset): void;
    static addSolver(builder: flatbuffers.Builder, SOLVEROffset: flatbuffers.Offset): void;
    static addDeck(builder: flatbuffers.Builder, DECKOffset: flatbuffers.Offset): void;
    static addGeometryReference(builder: flatbuffers.Builder, GEOMETRY_REFERENCEOffset: flatbuffers.Offset): void;
    static addSegmentCount(builder: flatbuffers.Builder, SEGMENT_COUNT: number): void;
    static addGround(builder: flatbuffers.Builder, GROUND: agpGround): void;
    static addGroundRelativePermittivity(builder: flatbuffers.Builder, GROUND_RELATIVE_PERMITTIVITY: number): void;
    static addGroundConductivitySPerM(builder: flatbuffers.Builder, GROUND_CONDUCTIVITY_S_PER_M: number): void;
    static addFacility(builder: flatbuffers.Builder, FACILITYOffset: flatbuffers.Offset): void;
    static addMeasurementReference(builder: flatbuffers.Builder, MEASUREMENT_REFERENCEOffset: flatbuffers.Offset): void;
    static addComputedAt(builder: flatbuffers.Builder, COMPUTED_AT: bigint): void;
    static addProducerId(builder: flatbuffers.Builder, PRODUCER_IDOffset: flatbuffers.Offset): void;
    static addGrids(builder: flatbuffers.Builder, GRIDSOffset: flatbuffers.Offset): void;
    static createGridsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startGridsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addProvenance(builder: flatbuffers.Builder, PROVENANCEOffset: flatbuffers.Offset): void;
    static addSignature(builder: flatbuffers.Builder, SIGNATUREOffset: flatbuffers.Offset): void;
    static createSignatureVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startSignatureVector(builder: flatbuffers.Builder, numElems: number): void;
    static addCanonicalJsonSignature(builder: flatbuffers.Builder, CANONICAL_JSON_SIGNATUREOffset: flatbuffers.Offset): void;
    static createCanonicalJsonSignatureVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startCanonicalJsonSignatureVector(builder: flatbuffers.Builder, numElems: number): void;
    static endAGP(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishAGPBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedAGPBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): AGPT;
    unpackTo(_o: AGPT): void;
}
export declare class AGPT implements flatbuffers.IGeneratedObject {
    AGP_ID: string | Uint8Array | null;
    NAME: string | Uint8Array | null;
    FRAME_DESCRIPTION: string | Uint8Array | null;
    SOLVER: string | Uint8Array | null;
    DECK: string | Uint8Array | null;
    GEOMETRY_REFERENCE: string | Uint8Array | null;
    SEGMENT_COUNT: number;
    GROUND: agpGround;
    GROUND_RELATIVE_PERMITTIVITY: number;
    GROUND_CONDUCTIVITY_S_PER_M: number;
    FACILITY: string | Uint8Array | null;
    MEASUREMENT_REFERENCE: string | Uint8Array | null;
    COMPUTED_AT: bigint;
    PRODUCER_ID: string | Uint8Array | null;
    GRIDS: (AGPGridT)[];
    PROVENANCE: RFLProvenanceT | null;
    SIGNATURE: (number)[];
    CANONICAL_JSON_SIGNATURE: (number)[];
    constructor(AGP_ID?: string | Uint8Array | null, NAME?: string | Uint8Array | null, FRAME_DESCRIPTION?: string | Uint8Array | null, SOLVER?: string | Uint8Array | null, DECK?: string | Uint8Array | null, GEOMETRY_REFERENCE?: string | Uint8Array | null, SEGMENT_COUNT?: number, GROUND?: agpGround, GROUND_RELATIVE_PERMITTIVITY?: number, GROUND_CONDUCTIVITY_S_PER_M?: number, FACILITY?: string | Uint8Array | null, MEASUREMENT_REFERENCE?: string | Uint8Array | null, COMPUTED_AT?: bigint, PRODUCER_ID?: string | Uint8Array | null, GRIDS?: (AGPGridT)[], PROVENANCE?: RFLProvenanceT | null, SIGNATURE?: (number)[], CANONICAL_JSON_SIGNATURE?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=AGP.d.ts.map