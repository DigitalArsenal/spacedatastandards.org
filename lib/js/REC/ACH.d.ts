import * as flatbuffers from 'flatbuffers';
import { ACHPathResult, ACHPathResultT } from './ACHPathResult.js';
import { ACHPathSpec, ACHPathSpecT } from './ACHPathSpec.js';
import { ACHRankedSample, ACHRankedSampleT } from './ACHRankedSample.js';
import { ACHRecordRef, ACHRecordRefT } from './ACHRecordRef.js';
import { ACHRelayConfig, ACHRelayConfigT } from './ACHRelayConfig.js';
import { ACHRelayNodePhase, ACHRelayNodePhaseT } from './ACHRelayNodePhase.js';
import { ACHRoutedInterval, ACHRoutedIntervalT } from './ACHRoutedInterval.js';
import { ACHSensorGate, ACHSensorGateT } from './ACHSensorGate.js';
import { ACHSeparationEvidence, ACHSeparationEvidenceT } from './ACHSeparationEvidence.js';
import { ACHWindow, ACHWindowT } from './ACHWindow.js';
import { achEnvelopeKind } from './achEnvelopeKind.js';
import { achResultState } from './achResultState.js';
import { achSearchMode } from './achSearchMode.js';
/**
 * Access Chain Analysis request or result.
 */
export declare class ACH implements flatbuffers.IUnpackableObject<ACHT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ACH;
    static getRootAsACH(bb: flatbuffers.ByteBuffer, obj?: ACH): ACH;
    static getSizePrefixedRootAsACH(bb: flatbuffers.ByteBuffer, obj?: ACH): ACH;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    ANALYSIS_ID(): string | null;
    ANALYSIS_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    ENVELOPE_KIND(): achEnvelopeKind;
    RESULT_STATE(): achResultState;
    SEARCH_MODE(): achSearchMode;
    SOURCE_OBJECT_ID(): string | null;
    SOURCE_OBJECT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SERVICE_RATE_BPS(): number;
    MAX_HOPS(): number;
    MAX_CANDIDATE_PATHS(): number;
    STUDY_START_S(): number;
    STUDY_END_S(): number;
    TOTAL_SERVICE_DURATION_S(): number;
    SERVICE_AVAILABILITY_FRACTION(): number;
    LOST_DURATION_S(): number;
    SOURCE_DIGEST_SHA256(): string | null;
    SOURCE_DIGEST_SHA256(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    ERROR_CODE(): string | null;
    ERROR_CODE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    ERROR_MESSAGE(): string | null;
    ERROR_MESSAGE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SIMULTANEOUS_RELAYS(index: number): string;
    SIMULTANEOUS_RELAYS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    simultaneousRelaysLength(): number;
    DESTINATION_SITE_IDS(index: number): string;
    DESTINATION_SITE_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    destinationSiteIdsLength(): number;
    LINK_ANALYSIS_FILTER(index: number): string;
    LINK_ANALYSIS_FILTER(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    linkAnalysisFilterLength(): number;
    EXCLUDED_GROUND_STATIONS(index: number): string;
    EXCLUDED_GROUND_STATIONS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    excludedGroundStationsLength(): number;
    SENSOR_GATE(obj?: ACHSensorGate): ACHSensorGate | null;
    EXPLICIT_PATHS(index: number, obj?: ACHPathSpec): ACHPathSpec | null;
    explicitPathsLength(): number;
    PATH_RESULTS(index: number, obj?: ACHPathResult): ACHPathResult | null;
    pathResultsLength(): number;
    UNION_WINDOWS(index: number, obj?: ACHWindow): ACHWindow | null;
    unionWindowsLength(): number;
    LOST_WINDOWS(index: number, obj?: ACHWindow): ACHWindow | null;
    lostWindowsLength(): number;
    RANKED_SAMPLES(index: number, obj?: ACHRankedSample): ACHRankedSample | null;
    rankedSamplesLength(): number;
    /**
     * Optional typed configuration for multi-body optical/RF relay evaluation.
     * Absent (`null`) on single-body or legacy `$ACH` records.
     */
    RELAY_CONFIG(obj?: ACHRelayConfig): ACHRelayConfig | null;
    /**
     * Typed immutable references to participating `$SIT`, `$EGP`, `$OMM`, `$OEM`,
     * `$PPE`, `$CDS`, `$ACW`, `$SNR`, and `$PCE` records.
     */
    INPUT_REFERENCES(index: number, obj?: ACHRecordRef): ACHRecordRef | null;
    inputReferencesLength(): number;
    /**
     * Typed orbital plane, phasing, and attraction-center definitions for every
     * relay satellite node evaluated in the multi-body design.
     */
    RELAY_PHASES(index: number, obj?: ACHRelayNodePhase): ACHRelayNodePhase | null;
    relayPhasesLength(): number;
    /**
     * Optional geometric pairwise separation verification evidence for the relay design.
     */
    SEPARATION_EVIDENCE(obj?: ACHSeparationEvidence): ACHSeparationEvidence | null;
    /**
     * Chronologically ordered active routed handover intervals (exact routed times,
     * hop sequences, bottleneck margins, latencies, and make-before-break flags).
     */
    ROUTED_INTERVALS(index: number, obj?: ACHRoutedInterval): ACHRoutedInterval | null;
    routedIntervalsLength(): number;
    static startACH(builder: flatbuffers.Builder): void;
    static addAnalysisId(builder: flatbuffers.Builder, ANALYSIS_IDOffset: flatbuffers.Offset): void;
    static addEnvelopeKind(builder: flatbuffers.Builder, ENVELOPE_KIND: achEnvelopeKind): void;
    static addResultState(builder: flatbuffers.Builder, RESULT_STATE: achResultState): void;
    static addSearchMode(builder: flatbuffers.Builder, SEARCH_MODE: achSearchMode): void;
    static addSourceObjectId(builder: flatbuffers.Builder, SOURCE_OBJECT_IDOffset: flatbuffers.Offset): void;
    static addServiceRateBps(builder: flatbuffers.Builder, SERVICE_RATE_BPS: number): void;
    static addMaxHops(builder: flatbuffers.Builder, MAX_HOPS: number): void;
    static addMaxCandidatePaths(builder: flatbuffers.Builder, MAX_CANDIDATE_PATHS: number): void;
    static addStudyStartS(builder: flatbuffers.Builder, STUDY_START_S: number): void;
    static addStudyEndS(builder: flatbuffers.Builder, STUDY_END_S: number): void;
    static addTotalServiceDurationS(builder: flatbuffers.Builder, TOTAL_SERVICE_DURATION_S: number): void;
    static addServiceAvailabilityFraction(builder: flatbuffers.Builder, SERVICE_AVAILABILITY_FRACTION: number): void;
    static addLostDurationS(builder: flatbuffers.Builder, LOST_DURATION_S: number): void;
    static addSourceDigestSha256(builder: flatbuffers.Builder, SOURCE_DIGEST_SHA256Offset: flatbuffers.Offset): void;
    static addErrorCode(builder: flatbuffers.Builder, ERROR_CODEOffset: flatbuffers.Offset): void;
    static addErrorMessage(builder: flatbuffers.Builder, ERROR_MESSAGEOffset: flatbuffers.Offset): void;
    static addSimultaneousRelays(builder: flatbuffers.Builder, SIMULTANEOUS_RELAYSOffset: flatbuffers.Offset): void;
    static createSimultaneousRelaysVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSimultaneousRelaysVector(builder: flatbuffers.Builder, numElems: number): void;
    static addDestinationSiteIds(builder: flatbuffers.Builder, DESTINATION_SITE_IDSOffset: flatbuffers.Offset): void;
    static createDestinationSiteIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startDestinationSiteIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addLinkAnalysisFilter(builder: flatbuffers.Builder, LINK_ANALYSIS_FILTEROffset: flatbuffers.Offset): void;
    static createLinkAnalysisFilterVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startLinkAnalysisFilterVector(builder: flatbuffers.Builder, numElems: number): void;
    static addExcludedGroundStations(builder: flatbuffers.Builder, EXCLUDED_GROUND_STATIONSOffset: flatbuffers.Offset): void;
    static createExcludedGroundStationsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startExcludedGroundStationsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSensorGate(builder: flatbuffers.Builder, SENSOR_GATEOffset: flatbuffers.Offset): void;
    static addExplicitPaths(builder: flatbuffers.Builder, EXPLICIT_PATHSOffset: flatbuffers.Offset): void;
    static createExplicitPathsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startExplicitPathsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addPathResults(builder: flatbuffers.Builder, PATH_RESULTSOffset: flatbuffers.Offset): void;
    static createPathResultsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startPathResultsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addUnionWindows(builder: flatbuffers.Builder, UNION_WINDOWSOffset: flatbuffers.Offset): void;
    static createUnionWindowsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startUnionWindowsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addLostWindows(builder: flatbuffers.Builder, LOST_WINDOWSOffset: flatbuffers.Offset): void;
    static createLostWindowsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startLostWindowsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRankedSamples(builder: flatbuffers.Builder, RANKED_SAMPLESOffset: flatbuffers.Offset): void;
    static createRankedSamplesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startRankedSamplesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRelayConfig(builder: flatbuffers.Builder, RELAY_CONFIGOffset: flatbuffers.Offset): void;
    static addInputReferences(builder: flatbuffers.Builder, INPUT_REFERENCESOffset: flatbuffers.Offset): void;
    static createInputReferencesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startInputReferencesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRelayPhases(builder: flatbuffers.Builder, RELAY_PHASESOffset: flatbuffers.Offset): void;
    static createRelayPhasesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startRelayPhasesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSeparationEvidence(builder: flatbuffers.Builder, SEPARATION_EVIDENCEOffset: flatbuffers.Offset): void;
    static addRoutedIntervals(builder: flatbuffers.Builder, ROUTED_INTERVALSOffset: flatbuffers.Offset): void;
    static createRoutedIntervalsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startRoutedIntervalsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endACH(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishACHBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedACHBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): ACHT;
    unpackTo(_o: ACHT): void;
}
export declare class ACHT implements flatbuffers.IGeneratedObject {
    ANALYSIS_ID: string | Uint8Array | null;
    ENVELOPE_KIND: achEnvelopeKind;
    RESULT_STATE: achResultState;
    SEARCH_MODE: achSearchMode;
    SOURCE_OBJECT_ID: string | Uint8Array | null;
    SERVICE_RATE_BPS: number;
    MAX_HOPS: number;
    MAX_CANDIDATE_PATHS: number;
    STUDY_START_S: number;
    STUDY_END_S: number;
    TOTAL_SERVICE_DURATION_S: number;
    SERVICE_AVAILABILITY_FRACTION: number;
    LOST_DURATION_S: number;
    SOURCE_DIGEST_SHA256: string | Uint8Array | null;
    ERROR_CODE: string | Uint8Array | null;
    ERROR_MESSAGE: string | Uint8Array | null;
    SIMULTANEOUS_RELAYS: (string)[];
    DESTINATION_SITE_IDS: (string)[];
    LINK_ANALYSIS_FILTER: (string)[];
    EXCLUDED_GROUND_STATIONS: (string)[];
    SENSOR_GATE: ACHSensorGateT | null;
    EXPLICIT_PATHS: (ACHPathSpecT)[];
    PATH_RESULTS: (ACHPathResultT)[];
    UNION_WINDOWS: (ACHWindowT)[];
    LOST_WINDOWS: (ACHWindowT)[];
    RANKED_SAMPLES: (ACHRankedSampleT)[];
    RELAY_CONFIG: ACHRelayConfigT | null;
    INPUT_REFERENCES: (ACHRecordRefT)[];
    RELAY_PHASES: (ACHRelayNodePhaseT)[];
    SEPARATION_EVIDENCE: ACHSeparationEvidenceT | null;
    ROUTED_INTERVALS: (ACHRoutedIntervalT)[];
    constructor(ANALYSIS_ID?: string | Uint8Array | null, ENVELOPE_KIND?: achEnvelopeKind, RESULT_STATE?: achResultState, SEARCH_MODE?: achSearchMode, SOURCE_OBJECT_ID?: string | Uint8Array | null, SERVICE_RATE_BPS?: number, MAX_HOPS?: number, MAX_CANDIDATE_PATHS?: number, STUDY_START_S?: number, STUDY_END_S?: number, TOTAL_SERVICE_DURATION_S?: number, SERVICE_AVAILABILITY_FRACTION?: number, LOST_DURATION_S?: number, SOURCE_DIGEST_SHA256?: string | Uint8Array | null, ERROR_CODE?: string | Uint8Array | null, ERROR_MESSAGE?: string | Uint8Array | null, SIMULTANEOUS_RELAYS?: (string)[], DESTINATION_SITE_IDS?: (string)[], LINK_ANALYSIS_FILTER?: (string)[], EXCLUDED_GROUND_STATIONS?: (string)[], SENSOR_GATE?: ACHSensorGateT | null, EXPLICIT_PATHS?: (ACHPathSpecT)[], PATH_RESULTS?: (ACHPathResultT)[], UNION_WINDOWS?: (ACHWindowT)[], LOST_WINDOWS?: (ACHWindowT)[], RANKED_SAMPLES?: (ACHRankedSampleT)[], RELAY_CONFIG?: ACHRelayConfigT | null, INPUT_REFERENCES?: (ACHRecordRefT)[], RELAY_PHASES?: (ACHRelayNodePhaseT)[], SEPARATION_EVIDENCE?: ACHSeparationEvidenceT | null, ROUTED_INTERVALS?: (ACHRoutedIntervalT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ACH.d.ts.map