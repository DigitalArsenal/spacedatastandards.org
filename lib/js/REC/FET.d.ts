import * as flatbuffers from 'flatbuffers';
import { FETReader, FETReaderT } from './FETReader.js';
import { FETSpan, FETSpanT } from './FETSpan.js';
/**
 * Field Encryption Trailer
 */
export declare class FET implements flatbuffers.IUnpackableObject<FETT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): FET;
    static getRootAsFET(bb: flatbuffers.ByteBuffer, obj?: FET): FET;
    static getSizePrefixedRootAsFET(bb: flatbuffers.ByteBuffer, obj?: FET): FET;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * The encrypted bytes
     */
    SPANS(index: number, obj?: FETSpan): FETSpan | null;
    spansLength(): number;
    /**
     * SHA-256 of the writer's public ML-DSA-65 key (32 bytes)
     */
    SIGNER_KEY_ID(index: number): number | null;
    signerKeyIdLength(): number;
    signerKeyIdArray(): Uint8Array | null;
    /**
     * SHA-256 of "sdn-record-key/1" and the record key (32 bytes). A reader
     * refuses a key that does not match, so every reader opens the same record
     */
    KEY_CHECK(index: number): number | null;
    keyCheckLength(): number;
    keyCheckArray(): Uint8Array | null;
    /**
     * Who can open the record, 1 to 64. The writer is one of them
     */
    READERS(index: number, obj?: FETReader): FETReader | null;
    readersLength(): number;
    static startFET(builder: flatbuffers.Builder): void;
    static addSpans(builder: flatbuffers.Builder, SPANSOffset: flatbuffers.Offset): void;
    static startSpansVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSignerKeyId(builder: flatbuffers.Builder, SIGNER_KEY_IDOffset: flatbuffers.Offset): void;
    static createSignerKeyIdVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startSignerKeyIdVector(builder: flatbuffers.Builder, numElems: number): void;
    static addKeyCheck(builder: flatbuffers.Builder, KEY_CHECKOffset: flatbuffers.Offset): void;
    static createKeyCheckVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startKeyCheckVector(builder: flatbuffers.Builder, numElems: number): void;
    static addReaders(builder: flatbuffers.Builder, READERSOffset: flatbuffers.Offset): void;
    static createReadersVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startReadersVector(builder: flatbuffers.Builder, numElems: number): void;
    static endFET(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishFETBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedFETBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createFET(builder: flatbuffers.Builder, SPANSOffset: flatbuffers.Offset, SIGNER_KEY_IDOffset: flatbuffers.Offset, KEY_CHECKOffset: flatbuffers.Offset, READERSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): FETT;
    unpackTo(_o: FETT): void;
}
export declare class FETT implements flatbuffers.IGeneratedObject {
    SPANS: (FETSpanT)[];
    SIGNER_KEY_ID: (number)[];
    KEY_CHECK: (number)[];
    READERS: (FETReaderT)[];
    constructor(SPANS?: (FETSpanT)[], SIGNER_KEY_ID?: (number)[], KEY_CHECK?: (number)[], READERS?: (FETReaderT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=FET.d.ts.map