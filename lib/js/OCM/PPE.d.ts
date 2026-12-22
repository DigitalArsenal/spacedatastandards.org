import * as flatbuffers from 'flatbuffers';
import { CAT, CATT } from './CAT.js';
import { PPEBuild, PPEBuildT } from './PPEBuild.js';
import { PPEInputLink, PPEInputLinkT } from './PPEInputLink.js';
import { PPEIntervalProvenance, PPEIntervalProvenanceT } from './PPEIntervalProvenance.js';
import { PPEOrbitalElementRecord, PPEOrbitalElementRecordT } from './PPEOrbitalElementRecord.js';
import { PPEPositionRecord, PPEPositionRecordT } from './PPEPositionRecord.js';
import { PVN, PVNT } from './PVN.js';
import { RFM, RFMT } from './RFM.js';
import { polynomialBasisType } from './polynomialBasisType.js';
import { ppeWindowStatus } from './ppeWindowStatus.js';
import { timingStandard } from './timingStandard.js';
/**
 * Polynomial Ephemeris — top-level message containing metadata and
 * one or more polynomial coefficient records for a single space object.
 *
 * A PPE message may contain position records, orbital element records, or both.
 * Records should be ordered chronologically by EPOCH_MID and should collectively
 * cover the time span [START_TIME, STOP_TIME] without gaps, except the windows
 * listed in UNSERVED_MID_SECONDS.
 */
export declare class PPE implements flatbuffers.IUnpackableObject<PPET> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PPE;
    static getRootAsPPE(bb: flatbuffers.ByteBuffer, obj?: PPE): PPE;
    static getSizePrefixedRootAsPPE(bb: flatbuffers.ByteBuffer, obj?: PPE): PPE;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Plain-text comments.
     */
    COMMENT(index: number): string;
    COMMENT(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    commentLength(): number;
    /**
     * Space object identification.
     */
    OBJECT(obj?: CAT): CAT | null;
    /**
     * Origin of the reference frame (e.g., EARTH, MOON, MARS).
     */
    CENTER_NAME(): string | null;
    CENTER_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Reference frame for position/velocity coefficients.
     */
    REFERENCE_FRAME(obj?: RFM): RFM | null;
    /**
     * Time system used for all epochs in this message.
     */
    TIME_SYSTEM(): timingStandard;
    /**
     * Start of the total time span covered by this ephemeris (ISO 8601).
     */
    START_TIME(): string | null;
    START_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * End of the total time span covered by this ephemeris (ISO 8601).
     */
    STOP_TIME(): string | null;
    STOP_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Default polynomial basis type for all records in this message.
     * Individual records may override this with their own BASIS_TYPE field.
     */
    DEFAULT_BASIS_TYPE(): polynomialBasisType;
    /**
     * Array of position polynomial records.
     * Each record covers a time segment; together they span [START_TIME, STOP_TIME].
     */
    POSITION_RECORDS(index: number, obj?: PPEPositionRecord): PPEPositionRecord | null;
    positionRecordsLength(): number;
    /**
     * Array of orbital element polynomial records.
     * Each record covers a time segment; together they span [START_TIME, STOP_TIME].
     */
    ORBITAL_ELEMENT_RECORDS(index: number, obj?: PPEOrbitalElementRecord): PPEOrbitalElementRecord | null;
    orbitalElementRecordsLength(): number;
    /**
     * Generating ephemeris source, verbatim as the generator names itself
     * (e.g., a planetary ephemeris series designation, a numerical propagator
     * name and version, or an in-house tool identifier).
     */
    EPHEMERIS_SOURCE(): string | null;
    EPHEMERIS_SOURCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Fit span in seconds used to generate each polynomial segment.
     * Informational; actual spans are in individual records.
     */
    NOMINAL_SEGMENT_SPAN(): number;
    /**
     * Nominal number of coefficients per segment.
     * Informational; actual counts are in individual records.
     */
    NOMINAL_NUM_COEFFICIENTS(): number;
    /**
     * Where this polynomial ephemeris comes from and the terms it travels under.
     */
    PROVENANCE(obj?: PVN): PVN | null;
    /**
     * The epoch EPOCH_MID_SECONDS and UNSERVED_MID_SECONDS count from (ISO 8601, in
     * TIME_SYSTEM). For an ephemeris derived from an $OCM, its MEAN_ELEMENTS.EPOCH.
     */
    REFERENCE_EPOCH(): string | null;
    REFERENCE_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The builder and inputs of a derived ephemeris; absent for any other.
     */
    BUILD(obj?: PPEBuild): PPEBuild | null;
    /**
     * Middle of each window no record serves, in seconds after REFERENCE_EPOCH.
     * Such a window is a gap in POSITION_RECORDS; a record with no coefficients is
     * never written.
     */
    UNSERVED_MID_SECONDS(index: number): number | null;
    unservedMidSecondsLength(): number;
    unservedMidSecondsArray(): Float64Array | null;
    /**
     * Half-span of each unserved window in seconds, in the order of UNSERVED_MID_SECONDS.
     */
    UNSERVED_HALF_SPAN(index: number): number | null;
    unservedHalfSpanLength(): number;
    unservedHalfSpanArray(): Float64Array | null;
    /**
     * Why each unserved window is not served, in the order of UNSERVED_MID_SECONDS.
     */
    UNSERVED_STATUS(index: number): ppeWindowStatus | null;
    unservedStatusLength(): number;
    unservedStatusArray(): Uint8Array | null;
    /**
     * NAIF integer code of the ephemeris target (SPK segment target), as
     * $OEM OBJECT_NAIF_ID.
     */
    OBJECT_NAIF_ID(): number;
    /**
     * NAIF integer code of the ephemeris center, matching CENTER_NAME (SPK
     * segment center), as $OEM CENTER_NAIF_ID.
     */
    CENTER_NAIF_ID(): number;
    /**
     * Stable mission identifier matching `$MLS.MISSION_ID` so archived `$PPE`
     * trajectories can be indexed and discovered by mission.
     */
    MISSION_ID(): string | null;
    MISSION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Publisher-assigned revision identifier distinguishing multiple coexisting
     * archived revisions for the same mission and object; empty when unversioned.
     */
    REVISION_ID(): string | null;
    REVISION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional CIDv1 of the prior `$PPE` revision superseded by this record,
     * retaining immutable revision lineage across coexisting archive snapshots.
     */
    SUPERSEDES_PPE_CID(): string | null;
    SUPERSEDES_PPE_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Chronologically ordered typed provenance intervals classifying each
     * reconstruction, gap-fill, observation, interpolation, and modeled span.
     */
    INTERVAL_PROVENANCE(index: number, obj?: PPEIntervalProvenance): PPEIntervalProvenance | null;
    intervalProvenanceLength(): number;
    /**
     * Message-level immutable input links for record-level replay.
     */
    INPUT_LINKS(index: number, obj?: PPEInputLink): PPEInputLink | null;
    inputLinksLength(): number;
    static startPPE(builder: flatbuffers.Builder): void;
    static addComment(builder: flatbuffers.Builder, COMMENTOffset: flatbuffers.Offset): void;
    static createCommentVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startCommentVector(builder: flatbuffers.Builder, numElems: number): void;
    static addObject(builder: flatbuffers.Builder, OBJECTOffset: flatbuffers.Offset): void;
    static addCenterName(builder: flatbuffers.Builder, CENTER_NAMEOffset: flatbuffers.Offset): void;
    static addReferenceFrame(builder: flatbuffers.Builder, REFERENCE_FRAMEOffset: flatbuffers.Offset): void;
    static addTimeSystem(builder: flatbuffers.Builder, TIME_SYSTEM: timingStandard): void;
    static addStartTime(builder: flatbuffers.Builder, START_TIMEOffset: flatbuffers.Offset): void;
    static addStopTime(builder: flatbuffers.Builder, STOP_TIMEOffset: flatbuffers.Offset): void;
    static addDefaultBasisType(builder: flatbuffers.Builder, DEFAULT_BASIS_TYPE: polynomialBasisType): void;
    static addPositionRecords(builder: flatbuffers.Builder, POSITION_RECORDSOffset: flatbuffers.Offset): void;
    static createPositionRecordsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startPositionRecordsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addOrbitalElementRecords(builder: flatbuffers.Builder, ORBITAL_ELEMENT_RECORDSOffset: flatbuffers.Offset): void;
    static createOrbitalElementRecordsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startOrbitalElementRecordsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addEphemerisSource(builder: flatbuffers.Builder, EPHEMERIS_SOURCEOffset: flatbuffers.Offset): void;
    static addNominalSegmentSpan(builder: flatbuffers.Builder, NOMINAL_SEGMENT_SPAN: number): void;
    static addNominalNumCoefficients(builder: flatbuffers.Builder, NOMINAL_NUM_COEFFICIENTS: number): void;
    static addProvenance(builder: flatbuffers.Builder, PROVENANCEOffset: flatbuffers.Offset): void;
    static addReferenceEpoch(builder: flatbuffers.Builder, REFERENCE_EPOCHOffset: flatbuffers.Offset): void;
    static addBuild(builder: flatbuffers.Builder, BUILDOffset: flatbuffers.Offset): void;
    static addUnservedMidSeconds(builder: flatbuffers.Builder, UNSERVED_MID_SECONDSOffset: flatbuffers.Offset): void;
    static createUnservedMidSecondsVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createUnservedMidSecondsVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startUnservedMidSecondsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addUnservedHalfSpan(builder: flatbuffers.Builder, UNSERVED_HALF_SPANOffset: flatbuffers.Offset): void;
    static createUnservedHalfSpanVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createUnservedHalfSpanVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startUnservedHalfSpanVector(builder: flatbuffers.Builder, numElems: number): void;
    static addUnservedStatus(builder: flatbuffers.Builder, UNSERVED_STATUSOffset: flatbuffers.Offset): void;
    static createUnservedStatusVector(builder: flatbuffers.Builder, data: ppeWindowStatus[]): flatbuffers.Offset;
    static startUnservedStatusVector(builder: flatbuffers.Builder, numElems: number): void;
    static addObjectNaifId(builder: flatbuffers.Builder, OBJECT_NAIF_ID: number): void;
    static addCenterNaifId(builder: flatbuffers.Builder, CENTER_NAIF_ID: number): void;
    static addMissionId(builder: flatbuffers.Builder, MISSION_IDOffset: flatbuffers.Offset): void;
    static addRevisionId(builder: flatbuffers.Builder, REVISION_IDOffset: flatbuffers.Offset): void;
    static addSupersedesPpeCid(builder: flatbuffers.Builder, SUPERSEDES_PPE_CIDOffset: flatbuffers.Offset): void;
    static addIntervalProvenance(builder: flatbuffers.Builder, INTERVAL_PROVENANCEOffset: flatbuffers.Offset): void;
    static createIntervalProvenanceVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startIntervalProvenanceVector(builder: flatbuffers.Builder, numElems: number): void;
    static addInputLinks(builder: flatbuffers.Builder, INPUT_LINKSOffset: flatbuffers.Offset): void;
    static createInputLinksVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startInputLinksVector(builder: flatbuffers.Builder, numElems: number): void;
    static endPPE(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishPPEBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedPPEBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): PPET;
    unpackTo(_o: PPET): void;
}
export declare class PPET implements flatbuffers.IGeneratedObject {
    COMMENT: (string)[];
    OBJECT: CATT | null;
    CENTER_NAME: string | Uint8Array | null;
    REFERENCE_FRAME: RFMT | null;
    TIME_SYSTEM: timingStandard;
    START_TIME: string | Uint8Array | null;
    STOP_TIME: string | Uint8Array | null;
    DEFAULT_BASIS_TYPE: polynomialBasisType;
    POSITION_RECORDS: (PPEPositionRecordT)[];
    ORBITAL_ELEMENT_RECORDS: (PPEOrbitalElementRecordT)[];
    EPHEMERIS_SOURCE: string | Uint8Array | null;
    NOMINAL_SEGMENT_SPAN: number;
    NOMINAL_NUM_COEFFICIENTS: number;
    PROVENANCE: PVNT | null;
    REFERENCE_EPOCH: string | Uint8Array | null;
    BUILD: PPEBuildT | null;
    UNSERVED_MID_SECONDS: (number)[];
    UNSERVED_HALF_SPAN: (number)[];
    UNSERVED_STATUS: (ppeWindowStatus)[];
    OBJECT_NAIF_ID: number;
    CENTER_NAIF_ID: number;
    MISSION_ID: string | Uint8Array | null;
    REVISION_ID: string | Uint8Array | null;
    SUPERSEDES_PPE_CID: string | Uint8Array | null;
    INTERVAL_PROVENANCE: (PPEIntervalProvenanceT)[];
    INPUT_LINKS: (PPEInputLinkT)[];
    constructor(COMMENT?: (string)[], OBJECT?: CATT | null, CENTER_NAME?: string | Uint8Array | null, REFERENCE_FRAME?: RFMT | null, TIME_SYSTEM?: timingStandard, START_TIME?: string | Uint8Array | null, STOP_TIME?: string | Uint8Array | null, DEFAULT_BASIS_TYPE?: polynomialBasisType, POSITION_RECORDS?: (PPEPositionRecordT)[], ORBITAL_ELEMENT_RECORDS?: (PPEOrbitalElementRecordT)[], EPHEMERIS_SOURCE?: string | Uint8Array | null, NOMINAL_SEGMENT_SPAN?: number, NOMINAL_NUM_COEFFICIENTS?: number, PROVENANCE?: PVNT | null, REFERENCE_EPOCH?: string | Uint8Array | null, BUILD?: PPEBuildT | null, UNSERVED_MID_SECONDS?: (number)[], UNSERVED_HALF_SPAN?: (number)[], UNSERVED_STATUS?: (ppeWindowStatus)[], OBJECT_NAIF_ID?: number, CENTER_NAIF_ID?: number, MISSION_ID?: string | Uint8Array | null, REVISION_ID?: string | Uint8Array | null, SUPERSEDES_PPE_CID?: string | Uint8Array | null, INTERVAL_PROVENANCE?: (PPEIntervalProvenanceT)[], INPUT_LINKS?: (PPEInputLinkT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PPE.d.ts.map