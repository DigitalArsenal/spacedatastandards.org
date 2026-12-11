/**
 * Encoding carried directly by a surface splat tile. Append only.
 */
export declare enum sptPayloadFormat {
    UNSPECIFIED = 0,
    /**
     * Uncompressed SPZ version 2, little endian, in this tile's ENU frame.
     * The 16-byte NGSP header precedes signed 24-bit fixed-point XYZ triples,
     * then opacity, DC colour, natural-log scales, quaternion XYZ and optional
     * higher-order spherical harmonic coefficients, in SPZ v2 column order.
     * Quaternion W is reconstructed nonnegative. No glTF axis conversion.
     * The header specifies fractional bits, harmonic degree and flags.
     * Transport compression, if used, is removed before reading this field.
     */
    SPZ_V2 = 1
}
//# sourceMappingURL=sptPayloadFormat.d.ts.map