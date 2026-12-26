import * as flatbuffers from 'flatbuffers';
/**
 * Where the pixels of a picture lie on the sky: the linear transform and
 * projection of the FITS World Coordinate System, under its keyword names.
 * Pixel axes are those of the source image as FITS counts them: the center of
 * the first pixel is 1.0 on both axes, axis 1 runs along a row and the first row
 * is the bottom one. Row r of SKIBand.VALUES, from 0 at the top, is
 * FRAME_HEIGHT_PIXELS - r on axis 2.
 */
export declare class SKIWcsProjection implements flatbuffers.IUnpackableObject<SKIWcsProjectionT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SKIWcsProjection;
    static getRootAsSKIWcsProjection(bb: flatbuffers.ByteBuffer, obj?: SKIWcsProjection): SKIWcsProjection;
    static getSizePrefixedRootAsSKIWcsProjection(bb: flatbuffers.ByteBuffer, obj?: SKIWcsProjection): SKIWcsProjection;
    /**
     * Coordinate and projection of world axis 1, such as RA---TAN
     */
    CTYPE1(): string | null;
    CTYPE1(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Coordinate and projection of world axis 2, such as DEC--TAN
     */
    CTYPE2(): string | null;
    CTYPE2(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * World coordinate 1 at the reference pixel (degrees), NaN when not stated
     */
    CRVAL1_DEG(): number;
    /**
     * World coordinate 2 at the reference pixel (degrees), NaN when not stated
     */
    CRVAL2_DEG(): number;
    /**
     * Reference pixel on axis 1 (pixels), NaN when not stated
     */
    CRPIX1(): number;
    /**
     * Reference pixel on axis 2 (pixels), NaN when not stated
     */
    CRPIX2(): number;
    /**
     * Change of world coordinate 1 along pixel axis 1 (degrees per pixel). A source that states PCi_j and CDELTi is written
     * as CDi_j = CDELTi * PCi_j. A reader that has the CD matrix never multiplies it by CDELT. NaN when not stated
     */
    CD1_1(): number;
    /**
     * Change of world coordinate 1 along pixel axis 2 (degrees per pixel), NaN when not stated
     */
    CD1_2(): number;
    /**
     * Change of world coordinate 2 along pixel axis 1 (degrees per pixel), NaN when not stated
     */
    CD2_1(): number;
    /**
     * Change of world coordinate 2 along pixel axis 2 (degrees per pixel), NaN when not stated
     */
    CD2_2(): number;
    /**
     * CDELT1 as the source states it (degrees per pixel). Without a CD matrix it is the scale of an unrotated axis 1. NaN when not stated
     */
    CDELT1_DEG(): number;
    /**
     * CDELT2 as the source states it (degrees per pixel). Without a CD matrix it is the scale of an unrotated axis 2. NaN when not stated
     */
    CDELT2_DEG(): number;
    /**
     * Celestial reference system, such as ICRS or FK5
     */
    RADESYS(): string | null;
    RADESYS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Equinox of the celestial system (years), such as 2000. NaN when not stated or, as for ICRS, not needed
     */
    EQUINOX(): number;
    static startSKIWcsProjection(builder: flatbuffers.Builder): void;
    static addCtype1(builder: flatbuffers.Builder, CTYPE1Offset: flatbuffers.Offset): void;
    static addCtype2(builder: flatbuffers.Builder, CTYPE2Offset: flatbuffers.Offset): void;
    static addCrval1Deg(builder: flatbuffers.Builder, CRVAL1_DEG: number): void;
    static addCrval2Deg(builder: flatbuffers.Builder, CRVAL2_DEG: number): void;
    static addCrpix1(builder: flatbuffers.Builder, CRPIX1: number): void;
    static addCrpix2(builder: flatbuffers.Builder, CRPIX2: number): void;
    static addCd11(builder: flatbuffers.Builder, CD1_1: number): void;
    static addCd12(builder: flatbuffers.Builder, CD1_2: number): void;
    static addCd21(builder: flatbuffers.Builder, CD2_1: number): void;
    static addCd22(builder: flatbuffers.Builder, CD2_2: number): void;
    static addCdelt1Deg(builder: flatbuffers.Builder, CDELT1_DEG: number): void;
    static addCdelt2Deg(builder: flatbuffers.Builder, CDELT2_DEG: number): void;
    static addRadesys(builder: flatbuffers.Builder, RADESYSOffset: flatbuffers.Offset): void;
    static addEquinox(builder: flatbuffers.Builder, EQUINOX: number): void;
    static endSKIWcsProjection(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSKIWcsProjection(builder: flatbuffers.Builder, CTYPE1Offset: flatbuffers.Offset, CTYPE2Offset: flatbuffers.Offset, CRVAL1_DEG: number, CRVAL2_DEG: number, CRPIX1: number, CRPIX2: number, CD1_1: number, CD1_2: number, CD2_1: number, CD2_2: number, CDELT1_DEG: number, CDELT2_DEG: number, RADESYSOffset: flatbuffers.Offset, EQUINOX: number): flatbuffers.Offset;
    unpack(): SKIWcsProjectionT;
    unpackTo(_o: SKIWcsProjectionT): void;
}
export declare class SKIWcsProjectionT implements flatbuffers.IGeneratedObject {
    CTYPE1: string | Uint8Array | null;
    CTYPE2: string | Uint8Array | null;
    CRVAL1_DEG: number;
    CRVAL2_DEG: number;
    CRPIX1: number;
    CRPIX2: number;
    CD1_1: number;
    CD1_2: number;
    CD2_1: number;
    CD2_2: number;
    CDELT1_DEG: number;
    CDELT2_DEG: number;
    RADESYS: string | Uint8Array | null;
    EQUINOX: number;
    constructor(CTYPE1?: string | Uint8Array | null, CTYPE2?: string | Uint8Array | null, CRVAL1_DEG?: number, CRVAL2_DEG?: number, CRPIX1?: number, CRPIX2?: number, CD1_1?: number, CD1_2?: number, CD2_1?: number, CD2_2?: number, CDELT1_DEG?: number, CDELT2_DEG?: number, RADESYS?: string | Uint8Array | null, EQUINOX?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SKIWcsProjection.d.ts.map