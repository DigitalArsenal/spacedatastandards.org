import * as flatbuffers from 'flatbuffers';
import { ADFMediaRef, ADFMediaRefT } from './ADFMediaRef.js';
import { ADFReproFile, ADFReproFileT } from './ADFReproFile.js';
import { ADFSummaryRow, ADFSummaryRowT } from './ADFSummaryRow.js';
import { ADFViewerData, ADFViewerDataT } from './ADFViewerData.js';
import { adfFollowUpKind } from './adfFollowUpKind.js';
/**
 * Follow-up or correction attached to an existing finding without editing it
 * (Skydex findings/followups/<parent-id>/<slug>.md). Scalar, string, and enum
 * fields precede vector and nested table fields so FlatSQL projects them.
 */
export declare class ADFFollowUp implements flatbuffers.IUnpackableObject<ADFFollowUpT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ADFFollowUp;
    static getRootAsADFFollowUp(bb: flatbuffers.ByteBuffer, obj?: ADFFollowUp): ADFFollowUp;
    static getSizePrefixedRootAsADFFollowUp(bb: flatbuffers.ByteBuffer, obj?: ADFFollowUp): ADFFollowUp;
    /**
     * ID (ADF.ID) of the existing parent finding this follow-up is attached to.
     */
    PARENT_ID(): string | null;
    PARENT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Unique lowercase slug of this follow-up under its parent.
     */
    ID(): string | null;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Concise headline of the follow-up, audit, or refinement.
     */
    TITLE(): string | null;
    TITLE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Structured follow-up kind.
     */
    KIND(): adfFollowUpKind;
    /**
     * Verbatim kind string preserved from the source document (e.g., "follow-up", "refinement").
     */
    KIND_TEXT(): string | null;
    KIND_TEXT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Author attribution line with GitHub handle (e.g., "Name (@github-handle)"); the handle owns edits.
     */
    AUTHOR(): string | null;
    AUTHOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * UTC calendar date of the follow-up (ISO YYYY-MM-DD).
     */
    DATE(): string | null;
    DATE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * One or two sentences stating the result, data checked, and conclusion (24-280 chars for Skydex).
     */
    SUMMARY(): string | null;
    SUMMARY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional external repository, notebook, or paper URL holding the full reproduction.
     */
    REPO(): string | null;
    REPO(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Command line that reproduces the follow-up's calculation.
     */
    REPRODUCE_COMMAND(): string | null;
    REPRODUCE_COMMAND(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Description of the public archive or TAP query inputs the follow-up used.
     */
    DATA_INPUTS(): string | null;
    DATA_INPUTS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Credit: telescope / observatory / team that acquired the follow-up's data.
     */
    OBSERVED_BY(): string | null;
    OBSERVED_BY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Credit: pipeline or person who reduced the follow-up's measurements.
     */
    MEASURED_BY(): string | null;
    MEASURED_BY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Credit: person(s) credited with the follow-up's result.
     */
    FOUND_BY(): string | null;
    FOUND_BY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Official clearing-house submission status or receipt for the follow-up ("not yet", MPC/TNS/VSX ID).
     */
    REPORTED_TO(): string | null;
    REPORTED_TO(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * ICRS Right Ascension in degrees [0, 360]; meaningful when HAS_COORDS.
     */
    RA_DEG(): number;
    /**
     * ICRS Declination in degrees [-90, +90]; meaningful when HAS_COORDS.
     */
    DEC_DEG(): number;
    /**
     * True when RA_DEG and DEC_DEG are populated.
     */
    HAS_COORDS(): boolean;
    /**
     * True when the author has retracted this follow-up (kept, never deleted).
     */
    WITHDRAWN(): boolean;
    /**
     * Markdown body of the follow-up after its front matter (e.g., its Findings section).
     */
    BODY(): string | null;
    BODY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Lowercase GitHub handles authorized to update this follow-up (source "github" list, else extracted from AUTHOR).
     */
    AUTHOR_HANDLES(index: number): string;
    AUTHOR_HANDLES(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    authorHandlesLength(): number;
    /**
     * Compact label/value evidence rows shown in the follow-up ledger.
     */
    EVIDENCE(index: number, obj?: ADFSummaryRow): ADFSummaryRow | null;
    evidenceLength(): number;
    /**
     * Attached reproduction scripts and derived tables.
     */
    REPRODUCE(index: number, obj?: ADFReproFile): ADFReproFile | null;
    reproduceLength(): number;
    /**
     * Optional interactive plot, in the same viewer schema as the parent finding's VIEWER_DATA.
     */
    PLOT(obj?: ADFViewerData): ADFViewerData | null;
    /**
     * Sky cutouts and figures for the follow-up.
     */
    IMAGES(index: number, obj?: ADFMediaRef): ADFMediaRef | null;
    imagesLength(): number;
    static startADFFollowUp(builder: flatbuffers.Builder): void;
    static addParentId(builder: flatbuffers.Builder, PARENT_IDOffset: flatbuffers.Offset): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addTitle(builder: flatbuffers.Builder, TITLEOffset: flatbuffers.Offset): void;
    static addKind(builder: flatbuffers.Builder, KIND: adfFollowUpKind): void;
    static addKindText(builder: flatbuffers.Builder, KIND_TEXTOffset: flatbuffers.Offset): void;
    static addAuthor(builder: flatbuffers.Builder, AUTHOROffset: flatbuffers.Offset): void;
    static addDate(builder: flatbuffers.Builder, DATEOffset: flatbuffers.Offset): void;
    static addSummary(builder: flatbuffers.Builder, SUMMARYOffset: flatbuffers.Offset): void;
    static addRepo(builder: flatbuffers.Builder, REPOOffset: flatbuffers.Offset): void;
    static addReproduceCommand(builder: flatbuffers.Builder, REPRODUCE_COMMANDOffset: flatbuffers.Offset): void;
    static addDataInputs(builder: flatbuffers.Builder, DATA_INPUTSOffset: flatbuffers.Offset): void;
    static addObservedBy(builder: flatbuffers.Builder, OBSERVED_BYOffset: flatbuffers.Offset): void;
    static addMeasuredBy(builder: flatbuffers.Builder, MEASURED_BYOffset: flatbuffers.Offset): void;
    static addFoundBy(builder: flatbuffers.Builder, FOUND_BYOffset: flatbuffers.Offset): void;
    static addReportedTo(builder: flatbuffers.Builder, REPORTED_TOOffset: flatbuffers.Offset): void;
    static addRaDeg(builder: flatbuffers.Builder, RA_DEG: number): void;
    static addDecDeg(builder: flatbuffers.Builder, DEC_DEG: number): void;
    static addHasCoords(builder: flatbuffers.Builder, HAS_COORDS: boolean): void;
    static addWithdrawn(builder: flatbuffers.Builder, WITHDRAWN: boolean): void;
    static addBody(builder: flatbuffers.Builder, BODYOffset: flatbuffers.Offset): void;
    static addAuthorHandles(builder: flatbuffers.Builder, AUTHOR_HANDLESOffset: flatbuffers.Offset): void;
    static createAuthorHandlesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startAuthorHandlesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addEvidence(builder: flatbuffers.Builder, EVIDENCEOffset: flatbuffers.Offset): void;
    static createEvidenceVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startEvidenceVector(builder: flatbuffers.Builder, numElems: number): void;
    static addReproduce(builder: flatbuffers.Builder, REPRODUCEOffset: flatbuffers.Offset): void;
    static createReproduceVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startReproduceVector(builder: flatbuffers.Builder, numElems: number): void;
    static addPlot(builder: flatbuffers.Builder, PLOTOffset: flatbuffers.Offset): void;
    static addImages(builder: flatbuffers.Builder, IMAGESOffset: flatbuffers.Offset): void;
    static createImagesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startImagesVector(builder: flatbuffers.Builder, numElems: number): void;
    static endADFFollowUp(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): ADFFollowUpT;
    unpackTo(_o: ADFFollowUpT): void;
}
export declare class ADFFollowUpT implements flatbuffers.IGeneratedObject {
    PARENT_ID: string | Uint8Array | null;
    ID: string | Uint8Array | null;
    TITLE: string | Uint8Array | null;
    KIND: adfFollowUpKind;
    KIND_TEXT: string | Uint8Array | null;
    AUTHOR: string | Uint8Array | null;
    DATE: string | Uint8Array | null;
    SUMMARY: string | Uint8Array | null;
    REPO: string | Uint8Array | null;
    REPRODUCE_COMMAND: string | Uint8Array | null;
    DATA_INPUTS: string | Uint8Array | null;
    OBSERVED_BY: string | Uint8Array | null;
    MEASURED_BY: string | Uint8Array | null;
    FOUND_BY: string | Uint8Array | null;
    REPORTED_TO: string | Uint8Array | null;
    RA_DEG: number;
    DEC_DEG: number;
    HAS_COORDS: boolean;
    WITHDRAWN: boolean;
    BODY: string | Uint8Array | null;
    AUTHOR_HANDLES: (string)[];
    EVIDENCE: (ADFSummaryRowT)[];
    REPRODUCE: (ADFReproFileT)[];
    PLOT: ADFViewerDataT | null;
    IMAGES: (ADFMediaRefT)[];
    constructor(PARENT_ID?: string | Uint8Array | null, ID?: string | Uint8Array | null, TITLE?: string | Uint8Array | null, KIND?: adfFollowUpKind, KIND_TEXT?: string | Uint8Array | null, AUTHOR?: string | Uint8Array | null, DATE?: string | Uint8Array | null, SUMMARY?: string | Uint8Array | null, REPO?: string | Uint8Array | null, REPRODUCE_COMMAND?: string | Uint8Array | null, DATA_INPUTS?: string | Uint8Array | null, OBSERVED_BY?: string | Uint8Array | null, MEASURED_BY?: string | Uint8Array | null, FOUND_BY?: string | Uint8Array | null, REPORTED_TO?: string | Uint8Array | null, RA_DEG?: number, DEC_DEG?: number, HAS_COORDS?: boolean, WITHDRAWN?: boolean, BODY?: string | Uint8Array | null, AUTHOR_HANDLES?: (string)[], EVIDENCE?: (ADFSummaryRowT)[], REPRODUCE?: (ADFReproFileT)[], PLOT?: ADFViewerDataT | null, IMAGES?: (ADFMediaRefT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ADFFollowUp.d.ts.map