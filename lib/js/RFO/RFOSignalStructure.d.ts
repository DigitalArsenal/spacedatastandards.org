import * as flatbuffers from 'flatbuffers';
import { rfoContentAssessment } from './rfoContentAssessment.js';
import { rfoFecType } from './rfoFecType.js';
/**
 * How a digital signal is built, as an analysis of it found. NaN, and 0 in a
 * count, mean not stated.
 */
export declare class RFOSignalStructure implements flatbuffers.IUnpackableObject<RFOSignalStructureT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): RFOSignalStructure;
    static getRootAsRFOSignalStructure(bb: flatbuffers.ByteBuffer, obj?: RFOSignalStructure): RFOSignalStructure;
    static getSizePrefixedRootAsRFOSignalStructure(bb: flatbuffers.ByteBuffer, obj?: RFOSignalStructure): RFOSignalStructure;
    /**
     * Modulation, such as "BPSK". RFO.MODULATION keeps the sensor's own word for it
     */
    MODULATION_TYPE(): string | null;
    MODULATION_TYPE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * True when the data are in the changes between symbols
     */
    DIFFERENTIAL_CODING(): boolean;
    /**
     * Symbols per second
     */
    SYMBOL_RATE_BAUD(): number;
    /**
     * Interleaver, such as "BLOCK"
     */
    INTERLEAVER_TYPE(): string | null;
    INTERLEAVER_TYPE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Rows and columns of a block interleaver
     */
    INTERLEAVER_ROWS(): number;
    INTERLEAVER_COLS(): number;
    /**
     * Symbols in one interleaver block
     */
    INTERLEAVER_SIZE(): number;
    /**
     * Forward error correction
     */
    FEC_TYPE(): rfoFecType;
    /**
     * Constraint length K of a convolutional code
     */
    FEC_CONSTRAINT_LENGTH(): number;
    /**
     * Code rate as a fraction, such as "1/2"
     */
    FEC_RATE(): string | null;
    FEC_RATE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Generators of the code as the source writes them, such as "171,133 octal"
     */
    FEC_GENERATORS(): string | null;
    FEC_GENERATORS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Scrambler, such as "LFSR"
     */
    SCRAMBLER_TYPE(): string | null;
    SCRAMBLER_TYPE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Stages of the scrambler's shift register
     */
    SCRAMBLER_STAGES(): number;
    /**
     * Taps of the shift register, as the source writes them
     */
    SCRAMBLER_TAPS(): string | null;
    SCRAMBLER_TAPS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Bits after which the scrambler repeats
     */
    SCRAMBLER_PERIOD_BITS(): number;
    /**
     * Symbols of the synchronization marker
     */
    SYNC_MARKER_SYMBOLS(): number;
    /**
     * Size of one record (bytes)
     */
    RECORD_SIZE_BYTES(): number;
    /**
     * Time after which the pattern of records repeats (s)
     */
    SERVICE_CYCLE_S(): number;
    /**
     * Bits of the service field in a cycle
     */
    SERVICE_FIELD_BITS(): number;
    /**
     * Bits of the counter in the service field
     */
    COUNTER_BITS(): number;
    /**
     * What the content looks like
     */
    CONTENT_ASSESSMENT(): rfoContentAssessment;
    /**
     * Software that decodes the signal, where it is and its license
     */
    DECODER_NAME(): string | null;
    DECODER_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    DECODER_URL(): string | null;
    DECODER_URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    DECODER_LICENSE(): string | null;
    DECODER_LICENSE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startRFOSignalStructure(builder: flatbuffers.Builder): void;
    static addModulationType(builder: flatbuffers.Builder, MODULATION_TYPEOffset: flatbuffers.Offset): void;
    static addDifferentialCoding(builder: flatbuffers.Builder, DIFFERENTIAL_CODING: boolean): void;
    static addSymbolRateBaud(builder: flatbuffers.Builder, SYMBOL_RATE_BAUD: number): void;
    static addInterleaverType(builder: flatbuffers.Builder, INTERLEAVER_TYPEOffset: flatbuffers.Offset): void;
    static addInterleaverRows(builder: flatbuffers.Builder, INTERLEAVER_ROWS: number): void;
    static addInterleaverCols(builder: flatbuffers.Builder, INTERLEAVER_COLS: number): void;
    static addInterleaverSize(builder: flatbuffers.Builder, INTERLEAVER_SIZE: number): void;
    static addFecType(builder: flatbuffers.Builder, FEC_TYPE: rfoFecType): void;
    static addFecConstraintLength(builder: flatbuffers.Builder, FEC_CONSTRAINT_LENGTH: number): void;
    static addFecRate(builder: flatbuffers.Builder, FEC_RATEOffset: flatbuffers.Offset): void;
    static addFecGenerators(builder: flatbuffers.Builder, FEC_GENERATORSOffset: flatbuffers.Offset): void;
    static addScramblerType(builder: flatbuffers.Builder, SCRAMBLER_TYPEOffset: flatbuffers.Offset): void;
    static addScramblerStages(builder: flatbuffers.Builder, SCRAMBLER_STAGES: number): void;
    static addScramblerTaps(builder: flatbuffers.Builder, SCRAMBLER_TAPSOffset: flatbuffers.Offset): void;
    static addScramblerPeriodBits(builder: flatbuffers.Builder, SCRAMBLER_PERIOD_BITS: number): void;
    static addSyncMarkerSymbols(builder: flatbuffers.Builder, SYNC_MARKER_SYMBOLS: number): void;
    static addRecordSizeBytes(builder: flatbuffers.Builder, RECORD_SIZE_BYTES: number): void;
    static addServiceCycleS(builder: flatbuffers.Builder, SERVICE_CYCLE_S: number): void;
    static addServiceFieldBits(builder: flatbuffers.Builder, SERVICE_FIELD_BITS: number): void;
    static addCounterBits(builder: flatbuffers.Builder, COUNTER_BITS: number): void;
    static addContentAssessment(builder: flatbuffers.Builder, CONTENT_ASSESSMENT: rfoContentAssessment): void;
    static addDecoderName(builder: flatbuffers.Builder, DECODER_NAMEOffset: flatbuffers.Offset): void;
    static addDecoderUrl(builder: flatbuffers.Builder, DECODER_URLOffset: flatbuffers.Offset): void;
    static addDecoderLicense(builder: flatbuffers.Builder, DECODER_LICENSEOffset: flatbuffers.Offset): void;
    static endRFOSignalStructure(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createRFOSignalStructure(builder: flatbuffers.Builder, MODULATION_TYPEOffset: flatbuffers.Offset, DIFFERENTIAL_CODING: boolean, SYMBOL_RATE_BAUD: number, INTERLEAVER_TYPEOffset: flatbuffers.Offset, INTERLEAVER_ROWS: number, INTERLEAVER_COLS: number, INTERLEAVER_SIZE: number, FEC_TYPE: rfoFecType, FEC_CONSTRAINT_LENGTH: number, FEC_RATEOffset: flatbuffers.Offset, FEC_GENERATORSOffset: flatbuffers.Offset, SCRAMBLER_TYPEOffset: flatbuffers.Offset, SCRAMBLER_STAGES: number, SCRAMBLER_TAPSOffset: flatbuffers.Offset, SCRAMBLER_PERIOD_BITS: number, SYNC_MARKER_SYMBOLS: number, RECORD_SIZE_BYTES: number, SERVICE_CYCLE_S: number, SERVICE_FIELD_BITS: number, COUNTER_BITS: number, CONTENT_ASSESSMENT: rfoContentAssessment, DECODER_NAMEOffset: flatbuffers.Offset, DECODER_URLOffset: flatbuffers.Offset, DECODER_LICENSEOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): RFOSignalStructureT;
    unpackTo(_o: RFOSignalStructureT): void;
}
export declare class RFOSignalStructureT implements flatbuffers.IGeneratedObject {
    MODULATION_TYPE: string | Uint8Array | null;
    DIFFERENTIAL_CODING: boolean;
    SYMBOL_RATE_BAUD: number;
    INTERLEAVER_TYPE: string | Uint8Array | null;
    INTERLEAVER_ROWS: number;
    INTERLEAVER_COLS: number;
    INTERLEAVER_SIZE: number;
    FEC_TYPE: rfoFecType;
    FEC_CONSTRAINT_LENGTH: number;
    FEC_RATE: string | Uint8Array | null;
    FEC_GENERATORS: string | Uint8Array | null;
    SCRAMBLER_TYPE: string | Uint8Array | null;
    SCRAMBLER_STAGES: number;
    SCRAMBLER_TAPS: string | Uint8Array | null;
    SCRAMBLER_PERIOD_BITS: number;
    SYNC_MARKER_SYMBOLS: number;
    RECORD_SIZE_BYTES: number;
    SERVICE_CYCLE_S: number;
    SERVICE_FIELD_BITS: number;
    COUNTER_BITS: number;
    CONTENT_ASSESSMENT: rfoContentAssessment;
    DECODER_NAME: string | Uint8Array | null;
    DECODER_URL: string | Uint8Array | null;
    DECODER_LICENSE: string | Uint8Array | null;
    constructor(MODULATION_TYPE?: string | Uint8Array | null, DIFFERENTIAL_CODING?: boolean, SYMBOL_RATE_BAUD?: number, INTERLEAVER_TYPE?: string | Uint8Array | null, INTERLEAVER_ROWS?: number, INTERLEAVER_COLS?: number, INTERLEAVER_SIZE?: number, FEC_TYPE?: rfoFecType, FEC_CONSTRAINT_LENGTH?: number, FEC_RATE?: string | Uint8Array | null, FEC_GENERATORS?: string | Uint8Array | null, SCRAMBLER_TYPE?: string | Uint8Array | null, SCRAMBLER_STAGES?: number, SCRAMBLER_TAPS?: string | Uint8Array | null, SCRAMBLER_PERIOD_BITS?: number, SYNC_MARKER_SYMBOLS?: number, RECORD_SIZE_BYTES?: number, SERVICE_CYCLE_S?: number, SERVICE_FIELD_BITS?: number, COUNTER_BITS?: number, CONTENT_ASSESSMENT?: rfoContentAssessment, DECODER_NAME?: string | Uint8Array | null, DECODER_URL?: string | Uint8Array | null, DECODER_LICENSE?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=RFOSignalStructure.d.ts.map