import * as flatbuffers from 'flatbuffers';
import { ADFFollowUp, ADFFollowUpT } from './ADFFollowUp.js';
import { ADFHeliocentricOrbit, ADFHeliocentricOrbitT } from './ADFHeliocentricOrbit.js';
import { ADFMediaRef, ADFMediaRefT } from './ADFMediaRef.js';
import { ADFReproFile, ADFReproFileT } from './ADFReproFile.js';
import { ADFSummaryRow, ADFSummaryRowT } from './ADFSummaryRow.js';
import { ADFVettingCheck, ADFVettingCheckT } from './ADFVettingCheck.js';
import { ADFViewerData, ADFViewerDataT } from './ADFViewerData.js';
import { PVN, PVNT } from './PVN.js';
import { adfClaimType } from './adfClaimType.js';
import { adfStatus } from './adfStatus.js';
import { adfViewerKind } from './adfViewerKind.js';
/**
 * Astronomical Discovery Finding (ADF)
 */
export declare class ADF implements flatbuffers.IUnpackableObject<ADFT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ADF;
    static getRootAsADF(bb: flatbuffers.ByteBuffer, obj?: ADF): ADF;
    static getSizePrefixedRootAsADF(bb: flatbuffers.ByteBuffer, obj?: ADF): ADF;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Stable lowercase slug identifier (e.g., "2017-ht119", "gaia-bh-4041396").
     */
    ID(): string;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Human-readable title or designation of the object or finding.
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Plain-English one-liner shown under the title (<= 120 chars for Skydex).
     */
    SHORT_DESCRIPTION(): string | null;
    SHORT_DESCRIPTION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional secondary headline subtitle.
     */
    SUBTITLE(): string | null;
    SUBTITLE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * One-sentence scientific claim stated by the discoverer.
     */
    CLAIM(): string | null;
    CLAIM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Structured claim classification.
     */
    CLAIM_KIND(): adfClaimType;
    /**
     * Verbatim claim_type string preserved from the source document.
     */
    CLAIM_TYPE_TEXT(): string | null;
    CLAIM_TYPE_TEXT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Structured publication lifecycle status.
     */
    LIFECYCLE_STATUS(): adfStatus;
    /**
     * Verbatim status string preserved from the source document.
     */
    STATUS_TEXT(): string | null;
    STATUS_TEXT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Open-ended astronomical object or phenomenon kind (e.g., "dwarf-planet-candidate").
     */
    KIND(): string | null;
    KIND(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * True for moving Solar System bodies requiring epoch-dependent cone/SkyBoT checks.
     */
    MOVING(): boolean;
    /**
     * True when the finding concerns a companion, dip, or signal on a known cataloged host star.
     */
    KNOWN_HOST(): boolean;
    /**
     * Number of candidates in a multi-object batch finding (0 for single-object findings, >= 2 for batches).
     */
    BATCH_COUNT(): number;
    /**
     * Interactive viewer panel kind declared for the finding card.
     */
    VIEWER_KIND(): adfViewerKind;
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
     * Observation Modified Julian Date; meaningful when HAS_EPOCH_MJD.
     */
    EPOCH_MJD(): number;
    /**
     * True when EPOCH_MJD is populated.
     */
    HAS_EPOCH_MJD(): boolean;
    /**
     * Discoverer attribution line (e.g., "Name (@github-handle)").
     */
    DISCOVERER(): string | null;
    DISCOVERER(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Discovery or submission calendar date (ISO YYYY-MM-DD).
     */
    DISCOVERED_DATE(): string | null;
    DISCOVERED_DATE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Credit: telescope / observatory / team that acquired the data.
     */
    OBSERVED_BY(): string | null;
    OBSERVED_BY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Credit: pipeline or person who reduced measurements.
     */
    MEASURED_BY(): string | null;
    MEASURED_BY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Credit: discoverer(s) credited for identifying the finding.
     */
    FOUND_BY(): string | null;
    FOUND_BY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Primary survey or archive name (e.g., "Rubin DP2", "Gaia DR4").
     */
    SURVEY(): string | null;
    SURVEY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Survey data release identifier.
     */
    DATA_RELEASE(): string | null;
    DATA_RELEASE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Data usage and redistribution rules stated by the survey.
     */
    USAGE_RULES(): string | null;
    USAGE_RULES(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Date the discoverer ran known-object checks (ISO YYYY-MM-DD).
     */
    KNOWN_CHECK_DATE(): string | null;
    KNOWN_CHECK_DATE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Summary of the discoverer's known-object check outcome.
     */
    KNOWN_CHECK_RESULT(): string | null;
    KNOWN_CHECK_RESULT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Official clearing-house submission status or receipt ("not yet", MPC/TNS/VSX ID).
     */
    REPORTED_TO(): string | null;
    REPORTED_TO(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Registry identifier (e.g., "skydex").
     */
    REGISTRY_NAME(): string | null;
    REGISTRY_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Canonical repository slug backing the registry (e.g., "macrogrants/skydex").
     */
    SOURCE_REPO(): string | null;
    SOURCE_REPO(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Canonical public permalink URL (e.g., "https://skydex.org/2017-ht119").
     */
    SOURCE_URL(): string | null;
    SOURCE_URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional pull-request preview URL (e.g., "https://skydex.org/pr/42").
     */
    PREVIEW_URL(): string | null;
    PREVIEW_URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Pull request number in SOURCE_REPO, when opened or merged (0 if unset).
     */
    PR_NUMBER(): number;
    /**
     * Git commit SHA timestamping this finding revision, when known.
     */
    COMMIT_SHA(): string | null;
    COMMIT_SHA(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Lowercase 64-hex SHA-256 digest of the canonical finding Markdown bytes.
     */
    CONTENT_SHA256(): string | null;
    CONTENT_SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Publication or ingestion timestamp, Unix milliseconds UTC.
     */
    PUBLISHED_AT_MS(): bigint;
    /**
     * Command line that reproduces the core calculation and figures.
     */
    REPRODUCE_COMMAND(): string | null;
    REPRODUCE_COMMAND(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional external code repository URL pinned to a commit or tag.
     */
    REPRODUCE_REPO(): string | null;
    REPRODUCE_REPO(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Description of public archive or TAP query inputs for large raw datasets.
     */
    DATA_INPUTS(): string | null;
    DATA_INPUTS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Markdown Evidence section text.
     */
    EVIDENCE(): string | null;
    EVIDENCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Markdown Measured section text.
     */
    MEASURED(): string | null;
    MEASURED(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Markdown Inferred section text.
     */
    INFERRED(): string | null;
    INFERRED(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Markdown Confidence section text.
     */
    CONFIDENCE(): string | null;
    CONFIDENCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Markdown Left out section text.
     */
    LEFT_OUT(): string | null;
    LEFT_OUT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Markdown Open questions section text.
     */
    OPEN_QUESTIONS(): string | null;
    OPEN_QUESTIONS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Markdown Corrections section text (dated updates or withdrawal notes).
     */
    CORRECTIONS(): string | null;
    CORRECTIONS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Extracted lowercase GitHub/owner handles authorized to update this finding.
     */
    DISCOVERER_HANDLES(index: number): string;
    DISCOVERER_HANDLES(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    discovererHandlesLength(): number;
    /**
     * Catalog identifiers, designations, and aliases (e.g., "Gaia DR4 ...", "2017 HT119").
     */
    IDENTIFIERS(index: number): string;
    IDENTIFIERS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    identifiersLength(): number;
    /**
     * Known-object catalog sources checked by the discoverer.
     */
    KNOWN_CHECK_SOURCES(index: number): string;
    KNOWN_CHECK_SOURCES(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    knownCheckSourcesLength(): number;
    /**
     * Compact key/value ledger summary rows.
     */
    SUMMARY_ROWS(index: number, obj?: ADFSummaryRow): ADFSummaryRow | null;
    summaryRowsLength(): number;
    /**
     * Optional heliocentric Keplerian orbit solution for Solar System findings.
     */
    ORBIT(obj?: ADFHeliocentricOrbit): ADFHeliocentricOrbit | null;
    /**
     * Typed interactive viewer payload (export pill, observing nights, 2D plot series, sky markers).
     */
    VIEWER_DATA(obj?: ADFViewerData): ADFViewerData | null;
    /**
     * Cutout plates and figure media references.
     */
    IMAGES(index: number, obj?: ADFMediaRef): ADFMediaRef | null;
    imagesLength(): number;
    /**
     * Attached reproducible code, astrometry, and derived result files.
     */
    REPRODUCE_FILES(index: number, obj?: ADFReproFile): ADFReproFile | null;
    reproduceFilesLength(): number;
    /**
     * Automated hygiene, deduplication, PR policy, and external catalog vetting checks.
     */
    VETTING_CHECKS(index: number, obj?: ADFVettingCheck): ADFVettingCheck | null;
    vettingChecksLength(): number;
    /**
     * Hard validation failure messages that must be fixed before publication.
     */
    HARD_ERRORS(index: number): string;
    HARD_ERRORS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    hardErrorsLength(): number;
    /**
     * Per-record source, provider, software, license terms, and lineage.
     */
    PROVENANCE(obj?: PVN): PVN | null;
    /**
     * Follow-ups and corrections attached to this finding, in source order.
     */
    FOLLOW_UPS(index: number, obj?: ADFFollowUp): ADFFollowUp | null;
    followUpsLength(): number;
    static startADF(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addShortDescription(builder: flatbuffers.Builder, SHORT_DESCRIPTIONOffset: flatbuffers.Offset): void;
    static addSubtitle(builder: flatbuffers.Builder, SUBTITLEOffset: flatbuffers.Offset): void;
    static addClaim(builder: flatbuffers.Builder, CLAIMOffset: flatbuffers.Offset): void;
    static addClaimKind(builder: flatbuffers.Builder, CLAIM_KIND: adfClaimType): void;
    static addClaimTypeText(builder: flatbuffers.Builder, CLAIM_TYPE_TEXTOffset: flatbuffers.Offset): void;
    static addLifecycleStatus(builder: flatbuffers.Builder, LIFECYCLE_STATUS: adfStatus): void;
    static addStatusText(builder: flatbuffers.Builder, STATUS_TEXTOffset: flatbuffers.Offset): void;
    static addKind(builder: flatbuffers.Builder, KINDOffset: flatbuffers.Offset): void;
    static addMoving(builder: flatbuffers.Builder, MOVING: boolean): void;
    static addKnownHost(builder: flatbuffers.Builder, KNOWN_HOST: boolean): void;
    static addBatchCount(builder: flatbuffers.Builder, BATCH_COUNT: number): void;
    static addViewerKind(builder: flatbuffers.Builder, VIEWER_KIND: adfViewerKind): void;
    static addRaDeg(builder: flatbuffers.Builder, RA_DEG: number): void;
    static addDecDeg(builder: flatbuffers.Builder, DEC_DEG: number): void;
    static addHasCoords(builder: flatbuffers.Builder, HAS_COORDS: boolean): void;
    static addEpochMjd(builder: flatbuffers.Builder, EPOCH_MJD: number): void;
    static addHasEpochMjd(builder: flatbuffers.Builder, HAS_EPOCH_MJD: boolean): void;
    static addDiscoverer(builder: flatbuffers.Builder, DISCOVEREROffset: flatbuffers.Offset): void;
    static addDiscoveredDate(builder: flatbuffers.Builder, DISCOVERED_DATEOffset: flatbuffers.Offset): void;
    static addObservedBy(builder: flatbuffers.Builder, OBSERVED_BYOffset: flatbuffers.Offset): void;
    static addMeasuredBy(builder: flatbuffers.Builder, MEASURED_BYOffset: flatbuffers.Offset): void;
    static addFoundBy(builder: flatbuffers.Builder, FOUND_BYOffset: flatbuffers.Offset): void;
    static addSurvey(builder: flatbuffers.Builder, SURVEYOffset: flatbuffers.Offset): void;
    static addDataRelease(builder: flatbuffers.Builder, DATA_RELEASEOffset: flatbuffers.Offset): void;
    static addUsageRules(builder: flatbuffers.Builder, USAGE_RULESOffset: flatbuffers.Offset): void;
    static addKnownCheckDate(builder: flatbuffers.Builder, KNOWN_CHECK_DATEOffset: flatbuffers.Offset): void;
    static addKnownCheckResult(builder: flatbuffers.Builder, KNOWN_CHECK_RESULTOffset: flatbuffers.Offset): void;
    static addReportedTo(builder: flatbuffers.Builder, REPORTED_TOOffset: flatbuffers.Offset): void;
    static addRegistryName(builder: flatbuffers.Builder, REGISTRY_NAMEOffset: flatbuffers.Offset): void;
    static addSourceRepo(builder: flatbuffers.Builder, SOURCE_REPOOffset: flatbuffers.Offset): void;
    static addSourceUrl(builder: flatbuffers.Builder, SOURCE_URLOffset: flatbuffers.Offset): void;
    static addPreviewUrl(builder: flatbuffers.Builder, PREVIEW_URLOffset: flatbuffers.Offset): void;
    static addPrNumber(builder: flatbuffers.Builder, PR_NUMBER: number): void;
    static addCommitSha(builder: flatbuffers.Builder, COMMIT_SHAOffset: flatbuffers.Offset): void;
    static addContentSha256(builder: flatbuffers.Builder, CONTENT_SHA256Offset: flatbuffers.Offset): void;
    static addPublishedAtMs(builder: flatbuffers.Builder, PUBLISHED_AT_MS: bigint): void;
    static addReproduceCommand(builder: flatbuffers.Builder, REPRODUCE_COMMANDOffset: flatbuffers.Offset): void;
    static addReproduceRepo(builder: flatbuffers.Builder, REPRODUCE_REPOOffset: flatbuffers.Offset): void;
    static addDataInputs(builder: flatbuffers.Builder, DATA_INPUTSOffset: flatbuffers.Offset): void;
    static addEvidence(builder: flatbuffers.Builder, EVIDENCEOffset: flatbuffers.Offset): void;
    static addMeasured(builder: flatbuffers.Builder, MEASUREDOffset: flatbuffers.Offset): void;
    static addInferred(builder: flatbuffers.Builder, INFERREDOffset: flatbuffers.Offset): void;
    static addConfidence(builder: flatbuffers.Builder, CONFIDENCEOffset: flatbuffers.Offset): void;
    static addLeftOut(builder: flatbuffers.Builder, LEFT_OUTOffset: flatbuffers.Offset): void;
    static addOpenQuestions(builder: flatbuffers.Builder, OPEN_QUESTIONSOffset: flatbuffers.Offset): void;
    static addCorrections(builder: flatbuffers.Builder, CORRECTIONSOffset: flatbuffers.Offset): void;
    static addDiscovererHandles(builder: flatbuffers.Builder, DISCOVERER_HANDLESOffset: flatbuffers.Offset): void;
    static createDiscovererHandlesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startDiscovererHandlesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addIdentifiers(builder: flatbuffers.Builder, IDENTIFIERSOffset: flatbuffers.Offset): void;
    static createIdentifiersVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startIdentifiersVector(builder: flatbuffers.Builder, numElems: number): void;
    static addKnownCheckSources(builder: flatbuffers.Builder, KNOWN_CHECK_SOURCESOffset: flatbuffers.Offset): void;
    static createKnownCheckSourcesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startKnownCheckSourcesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSummaryRows(builder: flatbuffers.Builder, SUMMARY_ROWSOffset: flatbuffers.Offset): void;
    static createSummaryRowsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSummaryRowsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addOrbit(builder: flatbuffers.Builder, ORBITOffset: flatbuffers.Offset): void;
    static addViewerData(builder: flatbuffers.Builder, VIEWER_DATAOffset: flatbuffers.Offset): void;
    static addImages(builder: flatbuffers.Builder, IMAGESOffset: flatbuffers.Offset): void;
    static createImagesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startImagesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addReproduceFiles(builder: flatbuffers.Builder, REPRODUCE_FILESOffset: flatbuffers.Offset): void;
    static createReproduceFilesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startReproduceFilesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addVettingChecks(builder: flatbuffers.Builder, VETTING_CHECKSOffset: flatbuffers.Offset): void;
    static createVettingChecksVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startVettingChecksVector(builder: flatbuffers.Builder, numElems: number): void;
    static addHardErrors(builder: flatbuffers.Builder, HARD_ERRORSOffset: flatbuffers.Offset): void;
    static createHardErrorsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startHardErrorsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addProvenance(builder: flatbuffers.Builder, PROVENANCEOffset: flatbuffers.Offset): void;
    static addFollowUps(builder: flatbuffers.Builder, FOLLOW_UPSOffset: flatbuffers.Offset): void;
    static createFollowUpsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startFollowUpsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endADF(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishADFBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedADFBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): ADFT;
    unpackTo(_o: ADFT): void;
}
export declare class ADFT implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    NAME: string | Uint8Array | null;
    SHORT_DESCRIPTION: string | Uint8Array | null;
    SUBTITLE: string | Uint8Array | null;
    CLAIM: string | Uint8Array | null;
    CLAIM_KIND: adfClaimType;
    CLAIM_TYPE_TEXT: string | Uint8Array | null;
    LIFECYCLE_STATUS: adfStatus;
    STATUS_TEXT: string | Uint8Array | null;
    KIND: string | Uint8Array | null;
    MOVING: boolean;
    KNOWN_HOST: boolean;
    BATCH_COUNT: number;
    VIEWER_KIND: adfViewerKind;
    RA_DEG: number;
    DEC_DEG: number;
    HAS_COORDS: boolean;
    EPOCH_MJD: number;
    HAS_EPOCH_MJD: boolean;
    DISCOVERER: string | Uint8Array | null;
    DISCOVERED_DATE: string | Uint8Array | null;
    OBSERVED_BY: string | Uint8Array | null;
    MEASURED_BY: string | Uint8Array | null;
    FOUND_BY: string | Uint8Array | null;
    SURVEY: string | Uint8Array | null;
    DATA_RELEASE: string | Uint8Array | null;
    USAGE_RULES: string | Uint8Array | null;
    KNOWN_CHECK_DATE: string | Uint8Array | null;
    KNOWN_CHECK_RESULT: string | Uint8Array | null;
    REPORTED_TO: string | Uint8Array | null;
    REGISTRY_NAME: string | Uint8Array | null;
    SOURCE_REPO: string | Uint8Array | null;
    SOURCE_URL: string | Uint8Array | null;
    PREVIEW_URL: string | Uint8Array | null;
    PR_NUMBER: number;
    COMMIT_SHA: string | Uint8Array | null;
    CONTENT_SHA256: string | Uint8Array | null;
    PUBLISHED_AT_MS: bigint;
    REPRODUCE_COMMAND: string | Uint8Array | null;
    REPRODUCE_REPO: string | Uint8Array | null;
    DATA_INPUTS: string | Uint8Array | null;
    EVIDENCE: string | Uint8Array | null;
    MEASURED: string | Uint8Array | null;
    INFERRED: string | Uint8Array | null;
    CONFIDENCE: string | Uint8Array | null;
    LEFT_OUT: string | Uint8Array | null;
    OPEN_QUESTIONS: string | Uint8Array | null;
    CORRECTIONS: string | Uint8Array | null;
    DISCOVERER_HANDLES: (string)[];
    IDENTIFIERS: (string)[];
    KNOWN_CHECK_SOURCES: (string)[];
    SUMMARY_ROWS: (ADFSummaryRowT)[];
    ORBIT: ADFHeliocentricOrbitT | null;
    VIEWER_DATA: ADFViewerDataT | null;
    IMAGES: (ADFMediaRefT)[];
    REPRODUCE_FILES: (ADFReproFileT)[];
    VETTING_CHECKS: (ADFVettingCheckT)[];
    HARD_ERRORS: (string)[];
    PROVENANCE: PVNT | null;
    FOLLOW_UPS: (ADFFollowUpT)[];
    constructor(ID?: string | Uint8Array | null, NAME?: string | Uint8Array | null, SHORT_DESCRIPTION?: string | Uint8Array | null, SUBTITLE?: string | Uint8Array | null, CLAIM?: string | Uint8Array | null, CLAIM_KIND?: adfClaimType, CLAIM_TYPE_TEXT?: string | Uint8Array | null, LIFECYCLE_STATUS?: adfStatus, STATUS_TEXT?: string | Uint8Array | null, KIND?: string | Uint8Array | null, MOVING?: boolean, KNOWN_HOST?: boolean, BATCH_COUNT?: number, VIEWER_KIND?: adfViewerKind, RA_DEG?: number, DEC_DEG?: number, HAS_COORDS?: boolean, EPOCH_MJD?: number, HAS_EPOCH_MJD?: boolean, DISCOVERER?: string | Uint8Array | null, DISCOVERED_DATE?: string | Uint8Array | null, OBSERVED_BY?: string | Uint8Array | null, MEASURED_BY?: string | Uint8Array | null, FOUND_BY?: string | Uint8Array | null, SURVEY?: string | Uint8Array | null, DATA_RELEASE?: string | Uint8Array | null, USAGE_RULES?: string | Uint8Array | null, KNOWN_CHECK_DATE?: string | Uint8Array | null, KNOWN_CHECK_RESULT?: string | Uint8Array | null, REPORTED_TO?: string | Uint8Array | null, REGISTRY_NAME?: string | Uint8Array | null, SOURCE_REPO?: string | Uint8Array | null, SOURCE_URL?: string | Uint8Array | null, PREVIEW_URL?: string | Uint8Array | null, PR_NUMBER?: number, COMMIT_SHA?: string | Uint8Array | null, CONTENT_SHA256?: string | Uint8Array | null, PUBLISHED_AT_MS?: bigint, REPRODUCE_COMMAND?: string | Uint8Array | null, REPRODUCE_REPO?: string | Uint8Array | null, DATA_INPUTS?: string | Uint8Array | null, EVIDENCE?: string | Uint8Array | null, MEASURED?: string | Uint8Array | null, INFERRED?: string | Uint8Array | null, CONFIDENCE?: string | Uint8Array | null, LEFT_OUT?: string | Uint8Array | null, OPEN_QUESTIONS?: string | Uint8Array | null, CORRECTIONS?: string | Uint8Array | null, DISCOVERER_HANDLES?: (string)[], IDENTIFIERS?: (string)[], KNOWN_CHECK_SOURCES?: (string)[], SUMMARY_ROWS?: (ADFSummaryRowT)[], ORBIT?: ADFHeliocentricOrbitT | null, VIEWER_DATA?: ADFViewerDataT | null, IMAGES?: (ADFMediaRefT)[], REPRODUCE_FILES?: (ADFReproFileT)[], VETTING_CHECKS?: (ADFVettingCheckT)[], HARD_ERRORS?: (string)[], PROVENANCE?: PVNT | null, FOLLOW_UPS?: (ADFFollowUpT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ADF.d.ts.map