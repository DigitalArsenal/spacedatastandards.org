import * as flatbuffers from 'flatbuffers';
import { VST, VSTT } from './VST.js';
/**
 * One guided tour or interactive lesson checkpoint embedded in a scenario (#3388).
 */
export declare class SCNTourStep implements flatbuffers.IUnpackableObject<SCNTourStepT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SCNTourStep;
    static getRootAsSCNTourStep(bb: flatbuffers.ByteBuffer, obj?: SCNTourStep): SCNTourStep;
    static getSizePrefixedRootAsSCNTourStep(bb: flatbuffers.ByteBuffer, obj?: SCNTourStep): SCNTourStep;
    /**
     * Stable step identifier within the tour.
     */
    STEP_ID(): string | null;
    STEP_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Short heading displayed in the Educational workspace step card.
     */
    TITLE(): string | null;
    TITLE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Plain-English narrative text explaining the orbital concept at this step.
     */
    NARRATIVE(): string | null;
    NARRATIVE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional camera viewpoint keyframe applied when entering this step.
     */
    VIEW_STATE(obj?: VST): VST | null;
    /**
     * Optional ISO-8601 UTC simulation epoch jumped to when entering this step.
     */
    EPOCH(): string | null;
    EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional simulation clock speed multiplier (NaN keeps current rate).
     */
    SIM_SPEED(): number;
    /**
     * Reference ids highlighted on the 3D globe during this step.
     */
    HIGHLIGHT_IDS(index: number): string;
    HIGHLIGHT_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    highlightIdsLength(): number;
    /**
     * Optional interactive lab objective prompt evaluated against WASM outputs.
     */
    OBJECTIVE(): string | null;
    OBJECTIVE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Suggested reading or playback duration in seconds (NaN when untimed).
     */
    DURATION_SEC(): number;
    static startSCNTourStep(builder: flatbuffers.Builder): void;
    static addStepId(builder: flatbuffers.Builder, STEP_IDOffset: flatbuffers.Offset): void;
    static addTitle(builder: flatbuffers.Builder, TITLEOffset: flatbuffers.Offset): void;
    static addNarrative(builder: flatbuffers.Builder, NARRATIVEOffset: flatbuffers.Offset): void;
    static addViewState(builder: flatbuffers.Builder, VIEW_STATEOffset: flatbuffers.Offset): void;
    static addEpoch(builder: flatbuffers.Builder, EPOCHOffset: flatbuffers.Offset): void;
    static addSimSpeed(builder: flatbuffers.Builder, SIM_SPEED: number): void;
    static addHighlightIds(builder: flatbuffers.Builder, HIGHLIGHT_IDSOffset: flatbuffers.Offset): void;
    static createHighlightIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startHighlightIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addObjective(builder: flatbuffers.Builder, OBJECTIVEOffset: flatbuffers.Offset): void;
    static addDurationSec(builder: flatbuffers.Builder, DURATION_SEC: number): void;
    static endSCNTourStep(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): SCNTourStepT;
    unpackTo(_o: SCNTourStepT): void;
}
export declare class SCNTourStepT implements flatbuffers.IGeneratedObject {
    STEP_ID: string | Uint8Array | null;
    TITLE: string | Uint8Array | null;
    NARRATIVE: string | Uint8Array | null;
    VIEW_STATE: VSTT | null;
    EPOCH: string | Uint8Array | null;
    SIM_SPEED: number;
    HIGHLIGHT_IDS: (string)[];
    OBJECTIVE: string | Uint8Array | null;
    DURATION_SEC: number;
    constructor(STEP_ID?: string | Uint8Array | null, TITLE?: string | Uint8Array | null, NARRATIVE?: string | Uint8Array | null, VIEW_STATE?: VSTT | null, EPOCH?: string | Uint8Array | null, SIM_SPEED?: number, HIGHLIGHT_IDS?: (string)[], OBJECTIVE?: string | Uint8Array | null, DURATION_SEC?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SCNTourStep.d.ts.map