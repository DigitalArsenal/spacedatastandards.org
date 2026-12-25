import * as flatbuffers from 'flatbuffers';
import { LCVSeries, LCVSeriesT } from './LCVSeries.js';
import { PVN, PVNT } from './PVN.js';
import { lcvTargetKind } from './lcvTargetKind.js';
import { lcvTimeReference } from './lcvTimeReference.js';
import { timingStandard } from './timingStandard.js';
/**
 * Light Curve: brightness over time of one target from one source.
 * A long curve may span several records, one $QRP page each.
 */
export declare class LCV implements flatbuffers.IUnpackableObject<LCVT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): LCV;
    static getRootAsLCV(bb: flatbuffers.ByteBuffer, obj?: LCV): LCV;
    static getSizePrefixedRootAsLCV(bb: flatbuffers.ByteBuffer, obj?: LCV): LCV;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Identifier of this light curve, unique within the publisher.
     */
    ID(): string;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Kind of target.
     */
    TARGET_KIND(): lcvTargetKind;
    /**
     * Target identifier as the source catalogue states it (a string: may need 63 bits).
     */
    TARGET_ID(): string | null;
    TARGET_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Name of the catalogue TARGET_ID belongs to.
     */
    TARGET_CATALOG(): string | null;
    TARGET_CATALOG(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Other designations of the target, e.g. "Gaia DR4 660820614442429056".
     */
    DESIGNATIONS(index: number): string;
    DESIGNATIONS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    designationsLength(): number;
    /**
     * Minor-planet number (SBD.NUMBER); 0 when not a numbered small body.
     */
    NUMBER(): number;
    /**
     * Principal provisional or comet designation of a small body (SBD.DESIGNATION).
     */
    DESIGNATION(): string | null;
    DESIGNATION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * IAU name of the target (SBD.NAME for a small body).
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Right ascension of a fixed target, degrees, ICRS; NaN for a moving target (see LCVSeries.RA).
     */
    RA(): number;
    /**
     * Declination of a fixed target, degrees, ICRS; NaN for a moving target (see LCVSeries.DEC).
     */
    DEC(): number;
    /**
     * Time scale of TIME_JD.
     */
    TIME_SYSTEM(): timingStandard;
    /**
     * Point TIME_JD is referred to.
     */
    TIME_REFERENCE(): lcvTimeReference;
    /**
     * Significance of LIMIT_MAG, standard deviations.
     */
    LIMIT_SIGMA(): number;
    /**
     * Name and version of the quality-bit definitions, e.g. "Q5".
     */
    QUALITY_SCHEME(): string | null;
    QUALITY_SCHEME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Name of each QUALITY bit, bit 0 first.
     */
    QUALITY_BIT_NAMES(index: number): string;
    QUALITY_BIT_NAMES(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    qualityBitNamesLength(): number;
    /**
     * Name of each MOVING_QUALITY bit, bit 0 first.
     */
    MOVING_QUALITY_BIT_NAMES(index: number): string;
    MOVING_QUALITY_BIT_NAMES(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    movingQualityBitNamesLength(): number;
    /**
     * Citation the source asks for.
     */
    CITATION(): string | null;
    CITATION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The curves.
     */
    SERIES(index: number, obj?: LCVSeries): LCVSeries | null;
    seriesLength(): number;
    /**
     * Source, release (SOURCE_VERSION), retrieval time and terms.
     */
    PROVENANCE(obj?: PVN): PVN | null;
    static startLCV(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addTargetKind(builder: flatbuffers.Builder, TARGET_KIND: lcvTargetKind): void;
    static addTargetId(builder: flatbuffers.Builder, TARGET_IDOffset: flatbuffers.Offset): void;
    static addTargetCatalog(builder: flatbuffers.Builder, TARGET_CATALOGOffset: flatbuffers.Offset): void;
    static addDesignations(builder: flatbuffers.Builder, DESIGNATIONSOffset: flatbuffers.Offset): void;
    static createDesignationsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startDesignationsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addNumber(builder: flatbuffers.Builder, NUMBER: number): void;
    static addDesignation(builder: flatbuffers.Builder, DESIGNATIONOffset: flatbuffers.Offset): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addRa(builder: flatbuffers.Builder, RA: number): void;
    static addDec(builder: flatbuffers.Builder, DEC: number): void;
    static addTimeSystem(builder: flatbuffers.Builder, TIME_SYSTEM: timingStandard): void;
    static addTimeReference(builder: flatbuffers.Builder, TIME_REFERENCE: lcvTimeReference): void;
    static addLimitSigma(builder: flatbuffers.Builder, LIMIT_SIGMA: number): void;
    static addQualityScheme(builder: flatbuffers.Builder, QUALITY_SCHEMEOffset: flatbuffers.Offset): void;
    static addQualityBitNames(builder: flatbuffers.Builder, QUALITY_BIT_NAMESOffset: flatbuffers.Offset): void;
    static createQualityBitNamesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startQualityBitNamesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMovingQualityBitNames(builder: flatbuffers.Builder, MOVING_QUALITY_BIT_NAMESOffset: flatbuffers.Offset): void;
    static createMovingQualityBitNamesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startMovingQualityBitNamesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addCitation(builder: flatbuffers.Builder, CITATIONOffset: flatbuffers.Offset): void;
    static addSeries(builder: flatbuffers.Builder, SERIESOffset: flatbuffers.Offset): void;
    static createSeriesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSeriesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addProvenance(builder: flatbuffers.Builder, PROVENANCEOffset: flatbuffers.Offset): void;
    static endLCV(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishLCVBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedLCVBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): LCVT;
    unpackTo(_o: LCVT): void;
}
export declare class LCVT implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    TARGET_KIND: lcvTargetKind;
    TARGET_ID: string | Uint8Array | null;
    TARGET_CATALOG: string | Uint8Array | null;
    DESIGNATIONS: (string)[];
    NUMBER: number;
    DESIGNATION: string | Uint8Array | null;
    NAME: string | Uint8Array | null;
    RA: number;
    DEC: number;
    TIME_SYSTEM: timingStandard;
    TIME_REFERENCE: lcvTimeReference;
    LIMIT_SIGMA: number;
    QUALITY_SCHEME: string | Uint8Array | null;
    QUALITY_BIT_NAMES: (string)[];
    MOVING_QUALITY_BIT_NAMES: (string)[];
    CITATION: string | Uint8Array | null;
    SERIES: (LCVSeriesT)[];
    PROVENANCE: PVNT | null;
    constructor(ID?: string | Uint8Array | null, TARGET_KIND?: lcvTargetKind, TARGET_ID?: string | Uint8Array | null, TARGET_CATALOG?: string | Uint8Array | null, DESIGNATIONS?: (string)[], NUMBER?: number, DESIGNATION?: string | Uint8Array | null, NAME?: string | Uint8Array | null, RA?: number, DEC?: number, TIME_SYSTEM?: timingStandard, TIME_REFERENCE?: lcvTimeReference, LIMIT_SIGMA?: number, QUALITY_SCHEME?: string | Uint8Array | null, QUALITY_BIT_NAMES?: (string)[], MOVING_QUALITY_BIT_NAMES?: (string)[], CITATION?: string | Uint8Array | null, SERIES?: (LCVSeriesT)[], PROVENANCE?: PVNT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=LCV.d.ts.map