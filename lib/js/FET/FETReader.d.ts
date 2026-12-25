import * as flatbuffers from 'flatbuffers';
import { ENC, ENCT } from './ENC.js';
/**
 * The record key, encrypted for one reader.
 */
export declare class FETReader implements flatbuffers.IUnpackableObject<FETReaderT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): FETReader;
    static getRootAsFETReader(bb: flatbuffers.ByteBuffer, obj?: FETReader): FETReader;
    static getSizePrefixedRootAsFETReader(bb: flatbuffers.ByteBuffer, obj?: FETReader): FETReader;
    /**
     * KEY_EXCHANGE is X25519_MLKEM768, SYMMETRIC is AES_256_GCM, KEY_DERIVATION
     * is HKDF_SHA256, CONTEXT is "space-data-network/record/v1", and
     * RECIPIENT_KEY_ID is absent: the reader is not named. Anything else is
     * refused.
     *
     * The shared secret is SHA3-256(ML-KEM secret | X25519 secret | X25519
     * ephemeral key | reader's X25519 key | the six bytes 5c 2e 2f 2f 5e 5c).
     * The wrapping key is HKDF-SHA256(shared secret, no salt, CONTEXT). The
     * additional data is "sdn-enc-field-v1", a zero byte, and the ID of
     * WRAPPED_KEY as two big-endian bytes (00 01).
     */
    HEADER(obj?: ENC): ENC | null;
    /**
     * The 32-byte record key, encrypted
     */
    WRAPPED_KEY(index: number): number | null;
    wrappedKeyLength(): number;
    wrappedKeyArray(): Uint8Array | null;
    static startFETReader(builder: flatbuffers.Builder): void;
    static addHeader(builder: flatbuffers.Builder, HEADEROffset: flatbuffers.Offset): void;
    static addWrappedKey(builder: flatbuffers.Builder, WRAPPED_KEYOffset: flatbuffers.Offset): void;
    static createWrappedKeyVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startWrappedKeyVector(builder: flatbuffers.Builder, numElems: number): void;
    static endFETReader(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createFETReader(builder: flatbuffers.Builder, HEADEROffset: flatbuffers.Offset, WRAPPED_KEYOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): FETReaderT;
    unpackTo(_o: FETReaderT): void;
}
export declare class FETReaderT implements flatbuffers.IGeneratedObject {
    HEADER: ENCT | null;
    WRAPPED_KEY: (number)[];
    constructor(HEADER?: ENCT | null, WRAPPED_KEY?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=FETReader.d.ts.map