import * as flatbuffers from 'flatbuffers';
import { ObservedElementState, ObservedElementStateT } from './ObservedElementState.js';
/**
 * How the object was configured at one time, as an observation shows it. A
 * snapshot MUST name the observation: ANI_REF_ID, SOURCE_CITATION or both. A
 * reader refuses one that names neither.
 */
export declare class ObservedConfigSnapshot implements flatbuffers.IUnpackableObject<ObservedConfigSnapshotT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ObservedConfigSnapshot;
    static getRootAsObservedConfigSnapshot(bb: flatbuffers.ByteBuffer, obj?: ObservedConfigSnapshot): ObservedConfigSnapshot;
    static getSizePrefixedRootAsObservedConfigSnapshot(bb: flatbuffers.ByteBuffer, obj?: ObservedConfigSnapshot): ObservedConfigSnapshot;
    /**
     * When it was seen (RFC 3339 UTC)
     */
    OBS_EPOCH(): string | null;
    OBS_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * $ANI.ID of the picture that shows it
     */
    ANI_REF_ID(): string | null;
    ANI_REF_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * $VAM variant that renders this configuration
     */
    VAM_VARIANT_ID(): string | null;
    VAM_VARIANT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The parts and their states. A part that was not seen is absent
     */
    ELEMENTS(index: number, obj?: ObservedElementState): ObservedElementState | null;
    elementsLength(): number;
    /**
     * Objects seen docked to it; "UNKNOWN" for one that nobody identified
     */
    DOCKED_OBJECT_IDS(index: number): string;
    DOCKED_OBJECT_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    dockedObjectIdsLength(): number;
    /**
     * What was seen in the payload bay, in words. Never a guess of what it is
     */
    BAY_CONTENTS_DESC(): string | null;
    BAY_CONTENTS_DESC(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * True when it differs from how the object or its kind was seen before
     */
    BASELINE_DEVIATION_FLAG(): boolean;
    /**
     * The difference, in words
     */
    DEVIATION_SUMMARY(): string | null;
    DEVIATION_SUMMARY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Where it was read: a citation or an address
     */
    SOURCE_CITATION(): string | null;
    SOURCE_CITATION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startObservedConfigSnapshot(builder: flatbuffers.Builder): void;
    static addObsEpoch(builder: flatbuffers.Builder, OBS_EPOCHOffset: flatbuffers.Offset): void;
    static addAniRefId(builder: flatbuffers.Builder, ANI_REF_IDOffset: flatbuffers.Offset): void;
    static addVamVariantId(builder: flatbuffers.Builder, VAM_VARIANT_IDOffset: flatbuffers.Offset): void;
    static addElements(builder: flatbuffers.Builder, ELEMENTSOffset: flatbuffers.Offset): void;
    static createElementsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startElementsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addDockedObjectIds(builder: flatbuffers.Builder, DOCKED_OBJECT_IDSOffset: flatbuffers.Offset): void;
    static createDockedObjectIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startDockedObjectIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addBayContentsDesc(builder: flatbuffers.Builder, BAY_CONTENTS_DESCOffset: flatbuffers.Offset): void;
    static addBaselineDeviationFlag(builder: flatbuffers.Builder, BASELINE_DEVIATION_FLAG: boolean): void;
    static addDeviationSummary(builder: flatbuffers.Builder, DEVIATION_SUMMARYOffset: flatbuffers.Offset): void;
    static addSourceCitation(builder: flatbuffers.Builder, SOURCE_CITATIONOffset: flatbuffers.Offset): void;
    static endObservedConfigSnapshot(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createObservedConfigSnapshot(builder: flatbuffers.Builder, OBS_EPOCHOffset: flatbuffers.Offset, ANI_REF_IDOffset: flatbuffers.Offset, VAM_VARIANT_IDOffset: flatbuffers.Offset, ELEMENTSOffset: flatbuffers.Offset, DOCKED_OBJECT_IDSOffset: flatbuffers.Offset, BAY_CONTENTS_DESCOffset: flatbuffers.Offset, BASELINE_DEVIATION_FLAG: boolean, DEVIATION_SUMMARYOffset: flatbuffers.Offset, SOURCE_CITATIONOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ObservedConfigSnapshotT;
    unpackTo(_o: ObservedConfigSnapshotT): void;
}
export declare class ObservedConfigSnapshotT implements flatbuffers.IGeneratedObject {
    OBS_EPOCH: string | Uint8Array | null;
    ANI_REF_ID: string | Uint8Array | null;
    VAM_VARIANT_ID: string | Uint8Array | null;
    ELEMENTS: (ObservedElementStateT)[];
    DOCKED_OBJECT_IDS: (string)[];
    BAY_CONTENTS_DESC: string | Uint8Array | null;
    BASELINE_DEVIATION_FLAG: boolean;
    DEVIATION_SUMMARY: string | Uint8Array | null;
    SOURCE_CITATION: string | Uint8Array | null;
    constructor(OBS_EPOCH?: string | Uint8Array | null, ANI_REF_ID?: string | Uint8Array | null, VAM_VARIANT_ID?: string | Uint8Array | null, ELEMENTS?: (ObservedElementStateT)[], DOCKED_OBJECT_IDS?: (string)[], BAY_CONTENTS_DESC?: string | Uint8Array | null, BASELINE_DEVIATION_FLAG?: boolean, DEVIATION_SUMMARY?: string | Uint8Array | null, SOURCE_CITATION?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ObservedConfigSnapshot.d.ts.map