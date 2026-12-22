import * as flatbuffers from 'flatbuffers';
import { PFTAssumption, PFTAssumptionT } from './PFTAssumption.js';
import { PFTConstituent, PFTConstituentT } from './PFTConstituent.js';
import { PFTMissingInput, PFTMissingInputT } from './PFTMissingInput.js';
import { PFTPuff, PFTPuffT } from './PFTPuff.js';
import { XRCArtifact, XRCArtifactT } from './XRCArtifact.js';
import { pftSourceKind } from './pftSourceKind.js';
/**
 * Puff trail.
 */
export declare class PFT implements flatbuffers.IUnpackableObject<PFTT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PFT;
    static getRootAsPFT(bb: flatbuffers.ByteBuffer, obj?: PFT): PFT;
    static getSizePrefixedRootAsPFT(bb: flatbuffers.ByteBuffer, obj?: PFT): PFT;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Identifier of the trail, stable across revisions by its producer.
     */
    TRAIL_ID(): string;
    TRAIL_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * What left the trail.
     */
    SOURCE_KIND(): pftSourceKind;
    /**
     * Name of the trail, such as the mission.
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Vehicle or body that left it.
     */
    VEHICLE_NAME(): string | null;
    VEHICLE_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * When the record was written, ISO 8601 in UTC with its trailing Z. Absent where the producer has
     * no clock.
     */
    CREATED_AT(): string | null;
    CREATED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Time that RELEASE_TIME_S counts from: the liftoff of a launch. ISO 8601
     * in UTC with its trailing Z, such as 2026-01-01T00:00:00Z. A time without
     * the Z, or with another offset, is not valid.
     */
    EPOCH(): string;
    EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Identifier of the producing module.
     */
    PRODUCER(): string | null;
    PRODUCER(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Its version.
     */
    PRODUCER_VERSION(): string | null;
    PRODUCER_VERSION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Records the trail was made from.
     */
    INPUTS(index: number, obj?: XRCArtifact): XRCArtifact | null;
    inputsLength(): number;
    /**
     * Kinds of matter in the trail and how they meet light.
     */
    CONSTITUENTS(index: number, obj?: PFTConstituent): PFTConstituent | null;
    constituentsLength(): number;
    /**
     * The puffs, in order of release.
     */
    PUFFS(index: number, obj?: PFTPuff): PFTPuff | null;
    puffsLength(): number;
    /**
     * Optical depth under which a puff counts as gone from sight.
     */
    VISIBLE_OPTICAL_DEPTH(): number;
    /**
     * Longest age the producer vouches for, s. NaN: not stated.
     */
    VALID_AGE_S(): number;
    /**
     * Highest release height the producer worked out, m. The source may have
     * released more above it. NaN: not stated.
     */
    TOP_ALTITUDE_M(): number;
    /**
     * What was taken without data.
     */
    ASSUMPTIONS(index: number, obj?: PFTAssumption): PFTAssumption | null;
    assumptionsLength(): number;
    /**
     * Inputs that were not there.
     */
    MISSING_INPUTS(index: number, obj?: PFTMissingInput): PFTMissingInput | null;
    missingInputsLength(): number;
    static startPFT(builder: flatbuffers.Builder): void;
    static addTrailId(builder: flatbuffers.Builder, TRAIL_IDOffset: flatbuffers.Offset): void;
    static addSourceKind(builder: flatbuffers.Builder, SOURCE_KIND: pftSourceKind): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addVehicleName(builder: flatbuffers.Builder, VEHICLE_NAMEOffset: flatbuffers.Offset): void;
    static addCreatedAt(builder: flatbuffers.Builder, CREATED_ATOffset: flatbuffers.Offset): void;
    static addEpoch(builder: flatbuffers.Builder, EPOCHOffset: flatbuffers.Offset): void;
    static addProducer(builder: flatbuffers.Builder, PRODUCEROffset: flatbuffers.Offset): void;
    static addProducerVersion(builder: flatbuffers.Builder, PRODUCER_VERSIONOffset: flatbuffers.Offset): void;
    static addInputs(builder: flatbuffers.Builder, INPUTSOffset: flatbuffers.Offset): void;
    static createInputsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startInputsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addConstituents(builder: flatbuffers.Builder, CONSTITUENTSOffset: flatbuffers.Offset): void;
    static createConstituentsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startConstituentsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addPuffs(builder: flatbuffers.Builder, PUFFSOffset: flatbuffers.Offset): void;
    static createPuffsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startPuffsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addVisibleOpticalDepth(builder: flatbuffers.Builder, VISIBLE_OPTICAL_DEPTH: number): void;
    static addValidAgeS(builder: flatbuffers.Builder, VALID_AGE_S: number): void;
    static addTopAltitudeM(builder: flatbuffers.Builder, TOP_ALTITUDE_M: number): void;
    static addAssumptions(builder: flatbuffers.Builder, ASSUMPTIONSOffset: flatbuffers.Offset): void;
    static createAssumptionsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startAssumptionsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMissingInputs(builder: flatbuffers.Builder, MISSING_INPUTSOffset: flatbuffers.Offset): void;
    static createMissingInputsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startMissingInputsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endPFT(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishPFTBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedPFTBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createPFT(builder: flatbuffers.Builder, TRAIL_IDOffset: flatbuffers.Offset, SOURCE_KIND: pftSourceKind, NAMEOffset: flatbuffers.Offset, VEHICLE_NAMEOffset: flatbuffers.Offset, CREATED_ATOffset: flatbuffers.Offset, EPOCHOffset: flatbuffers.Offset, PRODUCEROffset: flatbuffers.Offset, PRODUCER_VERSIONOffset: flatbuffers.Offset, INPUTSOffset: flatbuffers.Offset, CONSTITUENTSOffset: flatbuffers.Offset, PUFFSOffset: flatbuffers.Offset, VISIBLE_OPTICAL_DEPTH: number, VALID_AGE_S: number, TOP_ALTITUDE_M: number, ASSUMPTIONSOffset: flatbuffers.Offset, MISSING_INPUTSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): PFTT;
    unpackTo(_o: PFTT): void;
}
export declare class PFTT implements flatbuffers.IGeneratedObject {
    TRAIL_ID: string | Uint8Array | null;
    SOURCE_KIND: pftSourceKind;
    NAME: string | Uint8Array | null;
    VEHICLE_NAME: string | Uint8Array | null;
    CREATED_AT: string | Uint8Array | null;
    EPOCH: string | Uint8Array | null;
    PRODUCER: string | Uint8Array | null;
    PRODUCER_VERSION: string | Uint8Array | null;
    INPUTS: (XRCArtifactT)[];
    CONSTITUENTS: (PFTConstituentT)[];
    PUFFS: (PFTPuffT)[];
    VISIBLE_OPTICAL_DEPTH: number;
    VALID_AGE_S: number;
    TOP_ALTITUDE_M: number;
    ASSUMPTIONS: (PFTAssumptionT)[];
    MISSING_INPUTS: (PFTMissingInputT)[];
    constructor(TRAIL_ID?: string | Uint8Array | null, SOURCE_KIND?: pftSourceKind, NAME?: string | Uint8Array | null, VEHICLE_NAME?: string | Uint8Array | null, CREATED_AT?: string | Uint8Array | null, EPOCH?: string | Uint8Array | null, PRODUCER?: string | Uint8Array | null, PRODUCER_VERSION?: string | Uint8Array | null, INPUTS?: (XRCArtifactT)[], CONSTITUENTS?: (PFTConstituentT)[], PUFFS?: (PFTPuffT)[], VISIBLE_OPTICAL_DEPTH?: number, VALID_AGE_S?: number, TOP_ALTITUDE_M?: number, ASSUMPTIONS?: (PFTAssumptionT)[], MISSING_INPUTS?: (PFTMissingInputT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PFT.d.ts.map