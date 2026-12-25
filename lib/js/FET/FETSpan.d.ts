import * as flatbuffers from 'flatbuffers';
/**
 * Field Encryption Trailer (FET)
 * Description
 * Who can open an encrypted record, who wrote it, and which bytes of it are
 * encrypted. It travels behind the record, in the same frame:
 *
 *   uint32 length | record | trailer
 *
 *   trailer = $FET FlatBuffer (without a size prefix)
 *           | 16-byte AES-GCM tag
 *           | ML-DSA-65 signature (3309 bytes)
 *           | zero bytes, until the trailer's length is a multiple of 8
 *           | uint32 length of the $FET FlatBuffer
 *           | uint32 length of the signature
 *           | uint32 length of the whole trailer
 *           | the four bytes "$FET"
 *
 * Integers are little-endian. The leading length counts record and trailer.
 *
 * THE RECORD is the ordinary FlatBuffer of its standard, of the same size,
 * with ciphertext in place of the bytes in SPANS. The first byte of its file
 * identifier is "#" instead of "$" ("#EPM"), and it is stored, sent and
 * queried as the type "<standard>_SEALED" ("EPM_SEALED"). A reader therefore
 * never takes it for a record in the clear, and refuses it when the trailer
 * is missing or damaged. Its CID is the SHA-256 of record and trailer.
 *
 * WHAT IS ENCRYPTED. When the standard's root table marks fields
 * (encrypted): every marked field, those of nested tables included. When it
 * marks none: every field. Offsets, lengths, field presence and union types
 * stay readable. A field that stays readable never shares its value with an
 * encrypted one. A mark means nothing for a record in the clear.
 *
 * CIPHER. AES-256-GCM over the bytes of SPANS, in order. The key is
 * HKDF-SHA256(record key, no salt, "flatbuffers-buffer-gcm" | four zero
 * bytes); the nonce is 12 zero bytes. The additional data is the record with
 * the bytes of SPANS set to zero, then "sdn-record/1", then the SHA-256 of
 * the $FET FlatBuffer. The record key is 32 random bytes, new for every
 * record written.
 *
 * SIGNATURE. ML-DSA-65 with an empty context, over "sdn-sealed-record/1" and
 * the SHA-256 of record, $FET FlatBuffer and tag. The key is a signing key of
 * the writer's $EPM. For an $EPM itself it is the identity key that its
 * TRANSPORT_BINDING_SIGNATURE covers.
 * A run of encrypted bytes. Runs are in order, never empty and never overlap.
 */
export declare class FETSpan implements flatbuffers.IUnpackableObject<FETSpanT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): FETSpan;
    /**
     * First byte, counted from the start of the record
     */
    OFFSET(): number;
    /**
     * Number of bytes
     */
    LENGTH(): number;
    static sizeOf(): number;
    static createFETSpan(builder: flatbuffers.Builder, OFFSET: number, LENGTH: number): flatbuffers.Offset;
    unpack(): FETSpanT;
    unpackTo(_o: FETSpanT): void;
}
export declare class FETSpanT implements flatbuffers.IGeneratedObject {
    OFFSET: number;
    LENGTH: number;
    constructor(OFFSET?: number, LENGTH?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=FETSpan.d.ts.map