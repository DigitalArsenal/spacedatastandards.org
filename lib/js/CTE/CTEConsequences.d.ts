import * as flatbuffers from 'flatbuffers';
import { XRCArtifact, XRCArtifactT } from './XRCArtifact.js';
import { msrBasis } from './msrBasis.js';
/**
 * What the entry may cost others.
 */
export declare class CTEConsequences implements flatbuffers.IUnpackableObject<CTEConsequencesT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CTEConsequences;
    static getRootAsCTEConsequences(bb: flatbuffers.ByteBuffer, obj?: CTEConsequences): CTEConsequences;
    static getSizePrefixedRootAsCTEConsequences(bb: flatbuffers.ByteBuffer, obj?: CTEConsequences): CTEConsequences;
    /**
     * Debris expected, in words, and the records it rests on (a debris estimate, STANDARD set by
     * the record). The words carry no computed figure.
     */
    DEBRIS_TEXT(): string | null;
    DEBRIS_TEXT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    DEBRIS_REFS(index: number, obj?: XRCArtifact): XRCArtifact | null;
    debrisRefsLength(): number;
    /**
     * Third parties affected: catalog objects and entity or organization IDs the run used.
     */
    THIRD_PARTY_NORAD_CAT_IDS(index: number): number | null;
    thirdPartyNoradCatIdsLength(): number;
    thirdPartyNoradCatIdsArray(): Uint32Array | null;
    THIRD_PARTY_IDS(index: number): string;
    THIRD_PARTY_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    thirdPartyIdsLength(): number;
    /**
     * How the consequences were arrived at: COMPUTED from records, REASONED by the planner or
     * ASSUMED.
     */
    BASIS(): msrBasis;
    static startCTEConsequences(builder: flatbuffers.Builder): void;
    static addDebrisText(builder: flatbuffers.Builder, DEBRIS_TEXTOffset: flatbuffers.Offset): void;
    static addDebrisRefs(builder: flatbuffers.Builder, DEBRIS_REFSOffset: flatbuffers.Offset): void;
    static createDebrisRefsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startDebrisRefsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addThirdPartyNoradCatIds(builder: flatbuffers.Builder, THIRD_PARTY_NORAD_CAT_IDSOffset: flatbuffers.Offset): void;
    static createThirdPartyNoradCatIdsVector(builder: flatbuffers.Builder, data: number[] | Uint32Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createThirdPartyNoradCatIdsVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startThirdPartyNoradCatIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addThirdPartyIds(builder: flatbuffers.Builder, THIRD_PARTY_IDSOffset: flatbuffers.Offset): void;
    static createThirdPartyIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startThirdPartyIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addBasis(builder: flatbuffers.Builder, BASIS: msrBasis): void;
    static endCTEConsequences(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createCTEConsequences(builder: flatbuffers.Builder, DEBRIS_TEXTOffset: flatbuffers.Offset, DEBRIS_REFSOffset: flatbuffers.Offset, THIRD_PARTY_NORAD_CAT_IDSOffset: flatbuffers.Offset, THIRD_PARTY_IDSOffset: flatbuffers.Offset, BASIS: msrBasis): flatbuffers.Offset;
    unpack(): CTEConsequencesT;
    unpackTo(_o: CTEConsequencesT): void;
}
export declare class CTEConsequencesT implements flatbuffers.IGeneratedObject {
    DEBRIS_TEXT: string | Uint8Array | null;
    DEBRIS_REFS: (XRCArtifactT)[];
    THIRD_PARTY_NORAD_CAT_IDS: (number)[];
    THIRD_PARTY_IDS: (string)[];
    BASIS: msrBasis;
    constructor(DEBRIS_TEXT?: string | Uint8Array | null, DEBRIS_REFS?: (XRCArtifactT)[], THIRD_PARTY_NORAD_CAT_IDS?: (number)[], THIRD_PARTY_IDS?: (string)[], BASIS?: msrBasis);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CTEConsequences.d.ts.map