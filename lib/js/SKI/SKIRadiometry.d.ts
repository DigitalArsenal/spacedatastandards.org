import * as flatbuffers from 'flatbuffers';
/**
 * How pixel values become physical ones, under the archive's keyword names. Each figure is the source's own, NaN when not stated
 */
export declare class SKIRadiometry implements flatbuffers.IUnpackableObject<SKIRadiometryT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SKIRadiometry;
    static getRootAsSKIRadiometry(bb: flatbuffers.ByteBuffer, obj?: SKIRadiometry): SKIRadiometry;
    static getSizePrefixedRootAsSKIRadiometry(bb: flatbuffers.ByteBuffer, obj?: SKIRadiometry): SKIRadiometry;
    /**
     * Unit of a calibrated value, such as MJy/sr or electron/s (FITS BUNIT)
     */
    PIXEL_UNIT(): string | null;
    PIXEL_UNIT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Added to every value of every band after SCALE_FACTOR, in PIXEL_UNIT: calibrated = value * SCALE_FACTOR + ZERO_OFFSET (FITS BZERO).
     * NaN when not stated, and then nothing is added
     */
    ZERO_OFFSET(): number;
    /**
     * Inverse sensitivity: the flux density that gives 1 count or electron per second (erg s-1 cm-2 Angstrom-1)
     */
    PHOTFLAM(): number;
    /**
     * Pivot wavelength of the band (Angstrom)
     */
    PHOTPLAM_ANGSTROM(): number;
    /**
     * Nominal area of a pixel on the sky (steradians)
     */
    PIXAR_SR(): number;
    /**
     * Surface brightness that gives 1 data number per second (MJy/sr), as JWST states it
     */
    PHOTMJSR(): number;
    /**
     * Surface brightness that gives 1 data number per second (MJy/sr), as Spitzer states it
     */
    FLUXCONV(): number;
    static startSKIRadiometry(builder: flatbuffers.Builder): void;
    static addPixelUnit(builder: flatbuffers.Builder, PIXEL_UNITOffset: flatbuffers.Offset): void;
    static addZeroOffset(builder: flatbuffers.Builder, ZERO_OFFSET: number): void;
    static addPhotflam(builder: flatbuffers.Builder, PHOTFLAM: number): void;
    static addPhotplamAngstrom(builder: flatbuffers.Builder, PHOTPLAM_ANGSTROM: number): void;
    static addPixarSr(builder: flatbuffers.Builder, PIXAR_SR: number): void;
    static addPhotmjsr(builder: flatbuffers.Builder, PHOTMJSR: number): void;
    static addFluxconv(builder: flatbuffers.Builder, FLUXCONV: number): void;
    static endSKIRadiometry(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSKIRadiometry(builder: flatbuffers.Builder, PIXEL_UNITOffset: flatbuffers.Offset, ZERO_OFFSET: number, PHOTFLAM: number, PHOTPLAM_ANGSTROM: number, PIXAR_SR: number, PHOTMJSR: number, FLUXCONV: number): flatbuffers.Offset;
    unpack(): SKIRadiometryT;
    unpackTo(_o: SKIRadiometryT): void;
}
export declare class SKIRadiometryT implements flatbuffers.IGeneratedObject {
    PIXEL_UNIT: string | Uint8Array | null;
    ZERO_OFFSET: number;
    PHOTFLAM: number;
    PHOTPLAM_ANGSTROM: number;
    PIXAR_SR: number;
    PHOTMJSR: number;
    FLUXCONV: number;
    constructor(PIXEL_UNIT?: string | Uint8Array | null, ZERO_OFFSET?: number, PHOTFLAM?: number, PHOTPLAM_ANGSTROM?: number, PIXAR_SR?: number, PHOTMJSR?: number, FLUXCONV?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SKIRadiometry.d.ts.map